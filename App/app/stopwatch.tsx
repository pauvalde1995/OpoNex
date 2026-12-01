import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, Modal, Pressable, BackHandler, useWindowDimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  IconChevronLeft, IconPlayerPlayFilled, IconPlayerStopFilled, IconFlag, IconPlus, IconMinus,
  IconBarbell, IconTarget, IconTrophy, IconStopwatch, IconAlertTriangle, IconCheck, IconX, IconArrowBackUp, IconRefresh,
  IconArrowRight,
} from '@tabler/icons-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { FitColors, Colors, alpha } from '@/core/theme';
import { CelebrationOverlay } from '@/shared/components/CelebrationOverlay';
import {
  EXERCISE_META, EXERCISE_KEYS, EXERCISE_TRAMS, groupsOf, BAREM_KEY, markFor, fmtTime, fmtMark, isPlausible, minPlausibleSec,
} from '@/features/fit/types';
import type { ExerciseKey, ScoreType, Barem, ScoreEntry } from '@/features/fit/types';
import { EXERCISE_ICON, EXERCISE_COLOR } from '@/features/fit/icons';
import { GymSelect } from '@/features/fit/components/GymSelect';
import { SplitGroupsEditor } from '@/features/fit/components/SplitGroupsEditor';
import { VestToggle } from '@/features/fit/components/VestToggle';
import { useSplitCuts } from '@/features/fit/hooks/useSplitCuts';
import { appendEntries } from '@/features/fit/scores';
import { MemberSelect } from '@/features/fit/components/MemberSelect';
import { loadGuardies, myUid, sendMark, type Guardia, type Member } from '@/features/fit/services/guardia';
import { isoDate } from '@/features/study/hoursLog';
import { markColor } from '@/features/fit/markColor';

// ─── Cronòmetre de prova ──────────────────────────────────────────────────────
// Primer pas abans d'una app de rellotge: el mateix flux, des del mòbil.
//   Començar → [Parcial] tanca la fase i passa a la següent (a l'última, acaba)
//            → [+1 penalització] en qualsevol moment
//            → Aturar acaba encara que no s'hagin marcat totes les fases.
// El temps es DERIVA de timestamps (Date.now()), mai acumulant ticks: si la pantalla
// es bloqueja o l'app passa a segon pla, el compte segueix sent correcte. L'interval
// només repinta. La pantalla es manté encesa mentre corre (expo-keep-awake).

// ready = triar prova i trams · armed = el rellotge a 0:00, esperant COMENÇA (Pau, 25/11/2026:
// primer s'entra a la vista del crono i d'allà es comença) · running · done = resultat
type Stage = 'ready' | 'armed' | 'running' | 'done';

const KEEP_AWAKE_TAG = 'fit-stopwatch';

function tap(kind: 'light' | 'heavy' = 'light') {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(kind === 'heavy' ? Haptics.ImpactFeedbackStyle.Heavy : Haptics.ImpactFeedbackStyle.Light);
}

// mm:ss,d — la dècima només mentre corre: dona sensació de moviment
function fmtRunning(ms: number): { main: string; tenth: string } {
  const total = Math.max(0, ms);
  const sec = Math.floor(total / 1000);
  return { main: fmtTime(sec), tenth: String(Math.floor((total % 1000) / 100)) };
}

// El tribunal registra minuts i segons: s'arrodoneix al segon més proper
const toSec = (ms: number) => Math.round(ms / 1000);

export default function Stopwatch() {
  const router = useRouter();
  const params = useLocalSearchParams<{ ex?: string }>();
  // ?ex només preselecciona: la prova es tria a la pantalla inicial
  const [k, setK] = useState<ExerciseKey>(
    EXERCISE_KEYS.includes(params.ex as ExerciseKey) ? (params.ex as ExerciseKey) : 'vegetacio');
  const meta = EXERCISE_META[k];
  // Parcials = els trams oficials agrupats com vol l'usuari (es canvia a la pantalla inicial)
  const { cuts, toggle: toggleCut } = useSplitCuts();
  const groups = groupsOf(k, cuts[k]);
  const [mode, setMode] = useState<'full' | 'one'>('full');
  // Els parcials triats es guarden pel seu PRIMER TRAM: si s'ajunten o es parteixen caixes,
  // segueixen triats els parcials que contenen aquells trams. Se'n poden triar diversos
  // (Pau, 29/11/2026); sempre en queda com a mínim un
  const [pickTrams, setPickTrams] = useState<number[]>([0]);
  const pickedRaw = groups.map((_, i) => i).filter(i => pickTrams.some(t => groups[i].from <= t && t <= groups[i].to));
  const picked = pickedRaw.length > 0 ? pickedRaw : [0];
  function togglePick(gi: number) {
    const g = groups[gi];
    if (picked.includes(gi)) {
      if (picked.length === 1) return;
      setPickTrams(p => p.filter(t => t < g.from || t > g.to));
    } else setPickTrams(p => [...p.filter(t => t < g.from || t > g.to), g.from]);
  }
  const phases = groups.map(g => g.label);
  const tint = EXERCISE_COLOR[k];
  const Icon = EXERCISE_ICON[k];

  const [stage, setStage]         = useState<Stage>('ready');
  const [startAt, setStartAt]     = useState(0);
  const [endAt, setEndAt]         = useState(0);
  const [laps, setLaps]           = useState<number[]>([]);   // instants en què s'ha tancat cada fase
  const [penalties, setPenalties] = useState(0);
  const [now, setNow]             = useState(Date.now());
  const [barem, setBarem]         = useState<Barem | null>(null);
  const [type, setType]           = useState<ScoreType>('training');
  const [gym, setGym]             = useState('');
  // Guàrdia (27/11/2026): la marca pot ser d'un company. `who = null` = teva
  const [mates, setMates]         = useState<Member[]>([]);
  const [myGuardies, setMyGuardies] = useState<Guardia[]>([]);
  const [who, setWho]             = useState<Member | null>(null);
  const [sendErr, setSendErr]     = useState<string | null>(null);
  useEffect(() => {
    void myUid().then(uid => {
      if (!uid) return;
      void loadGuardies().then(r => {
        if (!r.ok) return;
        // Els companys de cada Guàrdia (sense tu): si n'hi ha diverses, es tria la Guàrdia
        setMyGuardies(r.data.guardies);
        setMates(r.data.members.filter(m => m.userId !== uid));
      });
    });
  }, []);
  const [vest, setVest]           = useState(true);   // Estructural: armilla de 10 kg (per defecte sí)
  const [askExit, setAskExit]     = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [savedRows, setSavedRows] = useState<{ label: string; value: string }[]>([]);
  const [armDiscard, setArmDiscard] = useState(false);   // descartar a dos tocs
  // Correccions al resultat: ajust fi del temps (±1 s) i parcials eliminats (índexs)
  const [adjust, setAdjust]       = useState(0);
  const [removed, setRemoved]     = useState<number[]>([]);
  // PARCIALS SOLTS (Pau, 27/11 i 29/11/2026): es trien abans de començar (un o diversos) i
  // només es cronometren aquells trossos, cadascun pel seu compte i AMB DESCANS entremig:
  // ATURA tanca el parcial i el crono torna a zero fins que es prem COMENÇA per al següent.
  // Es desa com a `partial` + `rested`, sense nota, encara que sigui per sota del mínim
  const [sel, setSel]             = useState<number[] | null>(null);   // índexs dels grups, o null = prova sencera
  const [parts, setParts]         = useState<number[]>([]);            // durada (ms) de cada parcial ja fet
  const resting = sel !== null && stage === 'armed' && parts.length > 0;
  const curSel = sel ? sel[Math.min(parts.length, sel.length - 1)] : 0;   // grup que toca ara
  const tick = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    AsyncStorage.getItem(BAREM_KEY).then(b => { if (b) setBarem(JSON.parse(b)); });
  }, []);

  // Repintat + pantalla encesa només mentre corre
  useEffect(() => {
    if (stage !== 'running') return;
    tick.current = setInterval(() => setNow(Date.now()), 100);
    activateKeepAwakeAsync(KEEP_AWAKE_TAG).catch(() => {});
    return () => {
      clearInterval(tick.current);
      deactivateKeepAwake(KEEP_AWAKE_TAG).catch(() => {});
    };
  }, [stage]);

  const elapsed = (stage === 'done' ? endAt : now) - startAt;
  const phaseIdx = Math.min(laps.length, phases.length - 1);   // fase en curs
  const isLastPhase = sel !== null || laps.length >= phases.length - 1;

  // Durada de cada fase: entre marques consecutives. Les que no s'han tancat → null.
  const bounds = [startAt, ...laps, ...(stage === 'done' ? [endAt] : [])];
  // En segons: s'arrodoneix el temps ACUMULAT i es resta, no cada fase per separat.
  // Així la suma dels parcials és exactament el temps total (si no, podia fallar ±1 s).
  const cumSec = bounds.map(b => toSec(b - startAt));
  // Sense cap Parcial premut és una marca NOMÉS de total: no hi ha parcials (si no,
  // tot el temps quedaria apuntat com a "fase 1")
  const partSec = parts.map(toSec);
  const splitSec: (number | null)[] = sel
    ? groups.map((_, i) => { const j = sel.indexOf(i); return j >= 0 && j < partSec.length ? partSec[j] : null; })
    : phases.map((_, i) =>
      laps.length > 0 && cumSec[i + 1] !== undefined ? cumSec[i + 1] - cumSec[i] : null);
  // ATURAR abans de l'últim parcial: l'últim tros va de l'últim Parcial fins al final, així
  // que cobreix TOTS els trams que quedaven. Abans es desava com si fos només el tram
  // següent (i els altres buits): un 2 de 2:30 que en realitat era 2+3 (validació 25/11/2026)
  const early = stage === 'done' && laps.length > 0 && laps.length < groups.length - 1;
  const segGroups = early
    ? [...groups.slice(0, laps.length), {
        from: groups[laps.length].from, to: groups[groups.length - 1].to,
        // noms curts: barrejar el nom llarg d'un tram amb els curts dels altres no es llegia
        label: EXERCISE_TRAMS[k].slice(groups[laps.length].from).map(t => t.short).join(' + '),
      }]
    : groups;

  function start() {
    const t = Date.now();
    if (resting) {   // després del descans: el parcial següent (les penalitzacions es mantenen)
      setStartAt(t); setNow(t); setStage('running'); tap('heavy');
      return;
    }
    setParts([]);
    setStartAt(t); setNow(t); setLaps([]); setPenalties(0); setAdjust(0); setRemoved([]); setStage('running');
    tap('heavy');
  }

  // Entrar a la vista del crono, a zero (encara no corre)
  function arm() {
    // l'armilla NO es reinicia: es tria abans, a la configuració (Pau, 25/11/2026)
    setSel(mode === 'one' ? picked : null); setParts([]);
    setStartAt(0); setNow(0); setEndAt(0); setLaps([]); setPenalties(0); setAdjust(0); setRemoved([]);
    setStage('armed');
  }

  // RESET: torna a 0:00 sense sortir de la vista. Mentre corre, a dos tocs (no es perd
  // una prova per un toc sense voler)
  const [armReset, setArmReset] = useState(false);
  function reset() {
    if ((stage === 'running' || resting) && !armReset) {
      setArmReset(true);
      setTimeout(() => setArmReset(false), 2500);
      tap();
      return;
    }
    setArmReset(false);
    arm();
    tap('heavy');
  }

  function finish() {
    if (sel) {
      const np = [...parts, Date.now() - startAt];
      setParts(np);
      if (np.length < sel.length) {   // queden parcials: descans, crono a zero
        setStartAt(0); setNow(0); setStage('armed'); tap('heavy');
        return;
      }
    }
    setEndAt(Date.now());
    setStage('done');
    tap('heavy');
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }

  // Parcial: tanca la fase en curs. L'última fase la tanca ATURAR (que també serveix
  // per fer només el total, sense parcials)
  function lap() {
    // Parcials solts: corrent, tanca el parcial (com ATURA); al descans, acaba
    if (sel) { if (stage === 'running') finish(); else if (resting) endEarly(); return; }
    if (isLastPhase) return;
    setLaps(l => [...l, Date.now()]);
    tap();
  }

  // Al descans: acabar ja, amb els parcials fets (no cal fer-los tots)
  function endEarly() {
    setEndAt(Date.now());
    setStage('done');
    tap('heavy');
  }

  function addPenalty(d: 1 | -1) {
    setPenalties(p => Math.max(0, p + d));
    tap(d === 1 ? 'heavy' : 'light');
  }

  function leave() {
    router.navigate('/fit');
  }

  // Validació 26/11/2026: des del RESULTAT, enrere sortia sense avisar i es perdia la marca
  // (Descartar demana dos tocs, la fletxa cap). Ara pregunta igual que amb el crono en marxa
  function back() {
    if (celebrating) return;
    if (stage === 'running' || stage === 'done' || resting) setAskExit(true);
    else if (stage === 'armed') setStage('ready');   // enrere = tornar a triar prova/trams
    else leave();
  }

  // Botó enrere d'Android: abans tancava la pantalla sense preguntar, fins i tot corrent
  const backRef = useRef(back);
  backRef.current = back;
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { backRef.current(); return true; });
    return () => sub.remove();
  }, []);

  // Descartar: el primer toc arma, el segon torna a la pantalla inicial (es pot repetir)
  function discard() {
    if (!armDiscard) {
      setArmDiscard(true);
      setTimeout(() => setArmDiscard(false), 2500);
      return;
    }
    setArmDiscard(false);
    arm();   // descartar = tornar al crono a zero, a punt per repetir
  }

  // ── Resultat ──
  const MAX_ADJUST = 15;   // "lleugerament": és per corregir un toc tardà, no per reescriure la marca
  // Parcials finals: sense els eliminats, i l'ajust del temps va a l'últim que quedi
  // (si no, la suma dels parcials deixaria de quadrar amb el total)
  const keptSplits = splitSec.map((v, i) => (removed.includes(i) ? null : v));
  // Parcials solts: el temps és la suma dels que es desen
  const timeSec = sel
    ? Math.max(0, keptSplits.reduce<number>((a, v) => a + (v ?? 0), 0) + adjust)
    : Math.max(0, toSec(elapsed) + adjust);
  const lastKept = keptSplits.reduce<number>((acc, v, i) => (v !== null ? i : acc), -1);
  const finalSplits = keptSplits.map((v, i) => (i === lastKept && v !== null ? Math.max(0, v + adjust) : v));
  const anyRemoved = removed.length > 0;
  // Validació automàtica: un temps impossible (crono aturat per error) no es desa
  // Un sol parcial: no és la prova sencera, el mínim no hi aplica
  const plausible = sel !== null ? timeSec > 0 : isPlausible(k, timeSec);
  const total = timeSec + penalties * meta.penaltySec;
  // sense armilla (Estructural) tampoc té nota oficial
  // D'un company: amb el SEU barem (Dones/Resta). Si no se sap, sense nota
  const markBarem = who ? who.barem : barem;
  const mark = sel === null && markBarem && isPlausible(k, timeSec) && (k !== 'estructural' || vest) ? markFor(k, markBarem, total) : null;   // un temps impossible no té nota

  const saving = useRef(false);   // doble toc ràpid = dues marques iguals (validació 26/11/2026)
  async function save() {
    if (!plausible || saving.current) return;
    saving.current = true;
    // Cada parcial diu fins a quin tram arriba: així sempre sumen i es poden comparar
    // Parcials solts: tots els grups, i només els fets amb temps
    const splits = sel !== null
      ? groups.map((g, i) => ({ to: g.to, sec: finalSplits[i] ?? null }))
      : segGroups.map((g, i) => ({ to: g.to, sec: finalSplits[i] ?? null }));
    const entry: ScoreEntry = {
      id: Date.now().toString(), timeSec, penalties,
      date: isoDate(), place: gym, type,
      ...(splits.some(p => p.sec !== null) ? { splits } : {}),
      ...(k === 'estructural' ? { vest } : {}),
      ...(sel !== null ? { partial: true, rested: true } : {}),
    };
    const savedValue = sel !== null
      ? `${groups.filter((_, i) => finalSplits[i] != null).map(g => g.label).join(' + ')} · ${fmtTime(total)}`
      : `${fmtTime(total)}${mark !== null ? ` · ${fmtMark(mark)}` : ''}`;
    if (who) {
      // D'un company: va a la seva safata (ell l'accepta). Res es desa aquí
      setSendErr(null);
      const r = await sendMark(who, k, entry);
      if (!r.ok) { setSendErr(r.error); saving.current = false; return; }
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSavedRows([{ label: meta.label, value: savedValue }, { label: 'Enviada a', value: who.alias }]);
      setCelebrating(true);
      return;
    }
    await appendEntries([{ k, entry }]);
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSavedRows([{ label: meta.label, value: savedValue }]);
    setCelebrating(true);
  }

  const run = fmtRunning(elapsed);
  const { width: winW } = useWindowDimensions();
  const ring = Math.min(300, winW - 60);

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      {/* iOS: sense lliscar enrere amb el crono en marxa o un resultat per desar */}
      <Stack.Screen options={{ gestureEnabled: stage === 'ready' || (stage === 'armed' && !resting) }} />

      <View style={s.nav}>
        <TouchableOpacity onPress={back} style={s.navBtn}>
          <IconChevronLeft size={20} color={Colors.textMuted} />
        </TouchableOpacity>
        <View style={s.navTitleRow}>
          {stage === 'ready'
            ? <IconStopwatch size={16} color={Colors.orange} />
            : <Icon size={16} color={tint} />}
          <Text style={s.navTitle}>{stage === 'ready' ? 'Cronòmetre de prova' : meta.title}</Text>
        </View>
        <View style={s.navBtn} />
      </View>

      {stage === 'ready' ? (
        <View style={s.body}>
          <Text style={s.sectionLabel}>QUINA PROVA FAS?</Text>
          <View style={s.pickRow}>
            {EXERCISE_KEYS.map(key => {
              const I = EXERCISE_ICON[key];
              const c = EXERCISE_COLOR[key];
              const on = key === k;
              return (
                <TouchableOpacity
                  key={key}
                  style={[s.pick, { borderColor: alpha(c, on ? 0.7 : 0.22), backgroundColor: alpha(c, on ? 0.16 : 0.05) }]}
                  onPress={() => setK(key)}
                  activeOpacity={0.8}
                >
                  <I size={22} color={c} />
                  <Text style={[s.pickText, on && { color: FitColors.text }]}>{EXERCISE_META[key].label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Prova sencera o UN parcial sol (amb descans) */}
          <View style={[s.typeTrack, { marginTop: 18 }]}>
            {([['full', 'Prova sencera'], ['one', 'Parcials']] as const).map(([m, label]) => (
              <TouchableOpacity key={m} style={[s.typeOpt, mode === m && s.typeOptOn]} onPress={() => setMode(m)} activeOpacity={0.8}>
                <Text style={[s.typeText, mode === m && s.typeTextOn]}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {mode === 'full' ? (<>
            {/* Cada caixa és un parcial: 🔗 ajunta dues caixes, ✂ en parteix una */}
            <Text style={[s.sectionLabel, { marginTop: 14 }]}>PARCIALS · {phases.length}</Text>
            <ScrollView style={s.lapList}>
              <SplitGroupsEditor k={k} cuts={cuts[k]} onToggle={i => toggleCut(k, i)} tint={tint} />
            </ScrollView>
          </>) : (<>
            <Text style={[s.sectionLabel, { marginTop: 14 }]}>QUINS PARCIALS CRONOMETRES? · TOCA&apos;LS</Text>
            <ScrollView style={s.lapList}>
              <SplitGroupsEditor k={k} cuts={cuts[k]} onToggle={i => toggleCut(k, i)} tint={tint}
                selected={picked} onSelect={togglePick} />
            </ScrollView>
            <Text style={s.hint}>Cada parcial es cronometra sol, amb descans entremig: queda a l&apos;historial com a parcials, sense nota.</Text>
          </>)}
          {/* Armilla de 10 kg (Estructural) es tria ABANS, amb la resta de la configuració:
              queda desada a la marca sense haver-ho de dir al final (Pau, 25/11/2026) */}
          {k === 'estructural' && <View style={{ marginTop: 12 }}><VestToggle value={vest} onChange={setVest} /></View>}
          <Text style={s.hint}>+{meta.penaltySec} s per penalització</Text>

          <TouchableOpacity style={[s.startBtn, { backgroundColor: Colors.orange }]} onPress={arm} activeOpacity={0.85}>
            <Text style={s.startText}>CONTINUA</Text>
            <IconArrowRight size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      ) : stage === 'armed' || stage === 'running' ? (
        <View style={s.body}>
          {/* Rellotge dins d'un anell que fa la volta cada minut, com una agulla de segons
              (estil, Pau 27/11/2026). A dalt, l'estat: A PUNT / EN MARXA */}
          <View style={s.clockWrap}>
            <ClockRing size={ring} tint={tint} running={stage === 'running'} ms={elapsed}>
              <View style={[s.statusChip, { backgroundColor: alpha(stage === 'running' ? tint : Colors.textMuted, 0.14) }]}>
                <View style={[s.statusDot, { backgroundColor: stage === 'running' ? tint : Colors.textMuted }]} />
                <Text style={[s.statusTxt, { color: stage === 'running' ? tint : Colors.textMuted }]}>{stage === 'running' ? 'EN MARXA' : resting ? 'DESCANS' : 'A PUNT'}</Text>
              </View>
              <View style={s.clockRow}>
                <Text style={[s.clock, ring < 280 && { fontSize: 76, lineHeight: 80 }]}>{run.main}</Text>
                <Text style={s.tenth}>,{run.tenth}</Text>
              </View>
              {penalties > 0 ? (
                <Text style={s.penLine}>+{penalties * meta.penaltySec} s → {fmtTime(toSec(elapsed) + penalties * meta.penaltySec)}</Text>
              ) : <Text style={s.penLine}> </Text>}
            </ClockRing>
          </View>

          {/* Parcials solts: barres dels triats + el que toca (al descans, «Següent») */}
          {sel !== null ? (
            <View style={s.phases}>
              {sel.length > 1 && (
                <View style={s.phaseBars}>
                  {sel.map((g, i) => (
                    <View key={g} style={[s.phaseBar, { backgroundColor: i < parts.length ? tint : i === parts.length && stage === 'running' ? alpha(tint, 0.45) : Colors.surface }]} />
                  ))}
                </View>
              )}
              <Text style={s.phaseName}>
                {resting && <Text style={{ color: Colors.textMuted }}>Següent · </Text>}
                <Text style={{ color: tint }}>Parcial {curSel + 1}/{groups.length}</Text> · {groups[curSel]?.label}
              </Text>
            </View>
          ) : (
          /* Fases: barres que s'omplen + nom de la fase en curs */
          <View style={s.phases}>
            <View style={s.phaseBars}>
              {phases.map((_, i) => (
                <View
                  key={i}
                  style={[
                    s.phaseBar,
                    { backgroundColor: i < laps.length ? tint : i === phaseIdx && stage === 'running' ? alpha(tint, 0.45) : Colors.surface },
                  ]}
                />
              ))}
            </View>
            <Text style={s.phaseName}>
              <Text style={{ color: tint }}>Tram {phaseIdx + 1}/{phases.length}</Text> · {phases[phaseIdx]}
            </Text>
          </View>
          )}

          {/* Parcials ja tancats */}
          <ScrollView style={s.lapList} contentContainerStyle={{ gap: 4 }}>
            {sel !== null ? partSec.map((v, i) => (
              <View key={i} style={[s.lapRow, s.lapCard, { borderLeftColor: tint }]}>
                <Text style={[s.lapIdx, { color: tint }]}>{sel[i] + 1}</Text>
                <Text style={s.lapName} numberOfLines={1}>{groups[sel[i]]?.label}</Text>
                <Text style={s.lapTime}>{fmtTime(v)}</Text>
              </View>
            )) : laps.map((_, i) => (
              <View key={i} style={[s.lapRow, s.lapCard, { borderLeftColor: tint }]}>
                <Text style={[s.lapIdx, { color: tint }]}>{i + 1}</Text>
                <Text style={s.lapName} numberOfLines={1}>{phases[i]}</Text>
                <Text style={s.lapTime}>{fmtTime(splitSec[i] ?? 0)}</Text>
              </View>
            ))}
          </ScrollView>

          {/* Controls */}
          <View style={s.controls}>
            <View style={s.controlsRow}>
              {/* Penalització: vermell, és temps que se suma. El "−" viu DINS del botó */}
              <View style={s.penBtn}>
                <TouchableOpacity style={[s.penMain, stage === 'armed' && s.lapBtnOff]} onPress={() => addPenalty(1)}
                  disabled={stage === 'armed'} activeOpacity={0.7}>
                  <IconPlus size={22} color={Colors.error} />
                  <Text style={s.penBtnText}>Penalització</Text>
                  <Text style={s.penCount}>{penalties}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={s.penMinus}
                  onPress={() => addPenalty(-1)}
                  disabled={penalties === 0}
                  activeOpacity={0.7}
                  accessibilityLabel="Treure penalització"
                >
                  <IconMinus size={18} color={penalties === 0 ? alpha(Colors.error, 0.3) : Colors.error} />
                </TouchableOpacity>
              </View>

              {/* Parcial → fase següent. A l'última fase ja no n'hi ha: la tanca ATURAR */}
              <TouchableOpacity
                style={[s.lapBtn, { backgroundColor: alpha(tint, 0.18), borderColor: tint }, (sel !== null ? stage === 'armed' && !resting : isLastPhase || stage === 'armed') && s.lapBtnOff]}
                onPress={lap}
                disabled={sel !== null ? stage === 'armed' && !resting : isLastPhase || stage === 'armed'}
                activeOpacity={0.8}
              >
                {sel !== null && resting ? <IconCheck size={26} color={tint} /> : <IconFlag size={26} color={tint} />}
                <Text style={[s.lapBtnText, { color: FitColors.text }]}>{sel !== null && resting ? 'Acabar' : 'Parcial'}</Text>
                <Text style={s.lapBtnSub}>{sel !== null
                  ? resting ? `desa ${parts.length === 1 ? 'el fet' : `els ${parts.length} fets`}` : parts.length >= sel.length - 1 ? 'l\'últim · acaba' : '→ descans'
                  : isLastPhase ? 'últim tram · atura per acabar' : `→ tram ${phaseIdx + 2}`}</Text>
              </TouchableOpacity>
            </View>

            {/* RESET + COMENÇA/ATURA al mateix lloc (Pau, 25/11/2026). Per fer només el
                total n'hi ha prou amb COMENÇA i ATURA */}
            <View style={s.mainRow}>
              <TouchableOpacity style={[s.resetBtn, stage === 'armed' && !resting && s.lapBtnOff, armReset && s.resetArmed]}
                onPress={reset} disabled={stage === 'armed' && !resting} activeOpacity={0.8} accessibilityLabel="Reset">
                <IconRefresh size={22} color={armReset ? Colors.error : FitColors.text} />
                <Text style={[s.resetTxt, armReset && { color: Colors.error }]}>{armReset ? 'Segur?' : 'Reset'}</Text>
              </TouchableOpacity>
              {stage === 'armed' ? (
                <TouchableOpacity style={[s.stopBtn, { flex: 1, backgroundColor: Colors.orange }]} onPress={start} activeOpacity={0.85}>
                  <IconPlayerPlayFilled size={26} color="#fff" />
                  <Text style={s.startText}>{resting ? 'SEGÜENT' : 'COMENÇA'}</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={[s.stopBtn, { flex: 1 }]} onPress={finish} activeOpacity={0.85}>
                  <IconPlayerStopFilled size={26} color="#fff" />
                  <Text style={s.startText}>ATURA</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      ) : (
        // ── Resultat ──
        <ScrollView contentContainerStyle={s.result} keyboardShouldPersistTaps="handled">
          <View style={[s.resultCard, { borderColor: alpha(tint, 0.5) }]}>
            <Text style={s.resultLabel}>{sel !== null
              ? partSec.length === 1 ? `PARCIAL · ${groups[sel[0]]?.label.toUpperCase()}` : `${partSec.length} PARCIALS · SUMA`
              : 'TEMPS TOTAL'}</Text>
            <View style={s.adjRow}>
              <TouchableOpacity
                style={s.adjBtn}
                onPress={() => setAdjust(a => Math.max(-MAX_ADJUST, a - 1))}
                disabled={adjust <= -MAX_ADJUST}
                accessibilityLabel="Restar un segon"
              >
                <IconMinus size={18} color={Colors.textSecondary} />
              </TouchableOpacity>
              <Text style={s.resultTime}>{fmtTime(total)}</Text>
              <TouchableOpacity
                style={s.adjBtn}
                onPress={() => setAdjust(a => Math.min(MAX_ADJUST, a + 1))}
                disabled={adjust >= MAX_ADJUST}
                accessibilityLabel="Sumar un segon"
              >
                <IconPlus size={18} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
            {adjust !== 0 && (
              <TouchableOpacity onPress={() => setAdjust(0)} hitSlop={8}>
                <Text style={s.adjNote}>Ajustat {adjust > 0 ? '+' : '−'}{Math.abs(adjust)} s · desfer</Text>
              </TouchableOpacity>
            )}
            {penalties > 0 && (
              <Text style={s.resultPen}>{fmtTime(timeSec)} + {penalties} {penalties === 1 ? 'penalització' : 'penalitzacions'} ({penalties * meta.penaltySec} s)</Text>
            )}
            {/* Penalitzacions editables abans de desar: última confirmació (Pau, 25/11/2026) */}
            <View style={s.resPenRow}>
              <Text style={s.resPenLabel}>Penalitzacions <Text style={s.resPenHint}>· +{meta.penaltySec} s</Text></Text>
              <TouchableOpacity style={s.adjBtn} onPress={() => addPenalty(-1)} disabled={penalties === 0}
                accessibilityLabel="Treure penalització">
                <IconMinus size={16} color={penalties === 0 ? alpha(Colors.error, 0.3) : Colors.error} />
              </TouchableOpacity>
              <Text style={[s.resPenVal, penalties > 0 && { color: Colors.error }]}>{penalties}</Text>
              <TouchableOpacity style={s.adjBtn} onPress={() => addPenalty(1)} accessibilityLabel="Afegir penalització">
                <IconPlus size={16} color={Colors.error} />
              </TouchableOpacity>
            </View>
            {sel === null ? (
              <View style={[s.markPill, { backgroundColor: alpha(mark !== null ? markColor(mark) : Colors.textMuted, 0.14) }]}>
                <Text style={s.markPillLabel}>{mark !== null ? 'NOTA' : 'SENSE NOTA'}</Text>
                {mark !== null && <Text style={[s.markPillValue, { color: markColor(mark) }]}>{fmtMark(mark)}</Text>}
              </View>
            ) : (
              <Text style={s.adjNote}>{partSec.length > 1 ? 'Parcials' : 'Parcial'} amb descans · sense nota</Text>
            )}
          </View>

          {/* Parcials: si n'hi ha cap d'erroni, es pot treure (i recuperar) abans de desar */}
          {splitSec.some(v => v !== null) && (
            <>
              <Text style={s.sectionLabel}>PARCIALS</Text>
              <View style={s.box}>
                {segGroups.map(({ label: name }, i) => {
                  if (sel !== null && splitSec[i] === null) return null;   // els no triats no surten
                  const off = removed.includes(i);
                  const v = finalSplits[i];
                  return (
                    <View key={name} style={[s.splitRow, i < segGroups.length - 1 && s.splitBorder]}>
                      <Text style={[s.lapIdx, { color: off ? Colors.textVeryMuted : tint }]}>{i + 1}</Text>
                      <Text style={[s.lapName, off && s.strike]} numberOfLines={1}>{name}</Text>
                      <Text style={[s.lapTime, (v === null) && { color: Colors.textVeryMuted }]}>
                        {v !== null ? fmtTime(v) : '—'}
                      </Text>
                      {splitSec[i] !== null ? (
                        <TouchableOpacity
                          style={s.splitAct}
                          hitSlop={8}
                          onPress={() => setRemoved(r => (off ? r.filter(x => x !== i) : [...r, i]))}
                          accessibilityLabel={off ? 'Recuperar parcial' : 'Eliminar parcial'}
                        >
                          {off
                            ? <IconArrowBackUp size={16} color={Colors.textMuted} />
                            : <IconX size={16} color={Colors.textMuted} />}
                        </TouchableOpacity>
                      ) : <View style={s.splitAct} />}
                    </View>
                  );
                })}
              </View>
              {anyRemoved && <Text style={s.adjNote}>Els parcials eliminats no es desaran</Text>}
            </>
          )}

          {/* Tipus — mateix selector neutre que a "Nova marca" */}
          <View style={s.typeTrack}>
            {([
              { t: 'training' as const,  label: 'Entrenament', I: IconBarbell },
              { t: 'simulacro' as const, label: 'Simulacre',   I: IconTarget },
            ]).map(({ t, label, I }) => {
              const on = type === t;
              return (
                <TouchableOpacity key={t} style={[s.typeOpt, on && s.typeOptOn]} onPress={() => setType(t)} activeOpacity={0.8}>
                  <I size={16} color={on ? Colors.orange : Colors.textMuted} />
                  <Text style={[s.typeText, on && s.typeTextOn]}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {k === 'estructural' && <VestToggle value={vest} onChange={setVest} />}

          <View style={s.box}>
            {mates.length > 0 && (
              <>
                <MemberSelect guardies={myGuardies} members={mates} value={who} onChange={m => { setWho(m); setSendErr(null); }} />
                <View style={s.boxDivider} />
              </>
            )}
            <GymSelect value={gym} onChange={setGym} />
          </View>
          {sendErr && <Text style={s.sendErr}>{sendErr}</Text>}

          {!plausible && sel === null && (
            <View style={s.warn}>
              <IconAlertTriangle size={16} color={Colors.error} />
              <Text style={s.warnText}>
                {fmtTime(timeSec)} és massa poc per a aquesta prova (mínim {fmtTime(minPlausibleSec(k))}).
                Segur que el crono no s&apos;ha aturat abans d&apos;hora? Aquesta marca no es pot desar.
              </Text>
            </View>
          )}

          <View style={s.finalRow}>
            <TouchableOpacity
              style={[s.discardBtn, armDiscard && s.discardArmed]}
              onPress={discard}
              activeOpacity={0.8}
            >
              <Text style={[s.discardText, armDiscard && { color: Colors.error }]}>
                {armDiscard ? 'Toca per confirmar' : 'Descartar'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[s.saveBtn, !plausible && s.saveOff]}
              onPress={save}
              activeOpacity={0.8}
              disabled={celebrating || !plausible}
            >
              <IconCheck size={16} color="#fff" />
              <Text style={s.saveText}>{who ? 'ENVIAR MARCA' : 'GUARDAR MARCA'}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {/* Sortir amb el crono en marxa: es pregunta (Alert.alert no fa res a web) */}
      <Modal visible={askExit} transparent animationType="fade" onRequestClose={() => setAskExit(false)}>
        <Pressable style={s.backdrop} onPress={() => setAskExit(false)}>
          <Pressable style={s.dialog} onPress={() => {}}>
            <Text style={s.dialogTitle}>{stage === 'done' ? 'La marca no està desada' : 'El cronòmetre està en marxa'}</Text>
            <Text style={s.dialogText}>Si surts, es perd aquest intent.</Text>
            <TouchableOpacity style={s.dialogPrimary} onPress={() => setAskExit(false)}>
              <Text style={s.dialogPrimaryText}>Continuar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.dialogSecondary} onPress={() => { setAskExit(false); leave(); }}>
              <Text style={s.dialogSecondaryText}>Sortir sense desar</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      {celebrating && (
        <CelebrationOverlay
          icon={<IconTrophy size={38} color={Colors.orange} />}
          accent={Colors.orange}
          title={who ? 'MARCA ENVIADA!' : 'MARCA GUARDADA!'}
          rows={savedRows}
          onDone={leave}
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: FitColors.background },

  nav:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, paddingTop: 4 },
  navBtn:      { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  navTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  navTitle:    { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },

  body: { flex: 1, paddingHorizontal: 20, paddingBottom: 16 },

  clockWrap: { alignItems: 'center', paddingTop: 12, gap: 4 },
  statusChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, marginBottom: 2 },
  statusDot:  { width: 6, height: 6, borderRadius: 3 },
  statusTxt:  { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5 },
  lapCard:    { backgroundColor: FitColors.surface, borderRadius: 10, borderLeftWidth: 3, paddingHorizontal: 12, paddingVertical: 8 },
  clockRow:  { flexDirection: 'row', alignItems: 'baseline' },
  clock:     { fontFamily: 'BarlowCondensed-Bold', fontSize: 96, lineHeight: 100, color: FitColors.text },
  tenth:     { fontFamily: 'BarlowCondensed-Bold', fontSize: 40, color: Colors.textMuted },
  penLine:   { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.error },

  phases:    { paddingTop: 22, gap: 10 },
  phaseBars: { flexDirection: 'row', gap: 5 },
  phaseBar:  { flex: 1, height: 6, borderRadius: 3 },
  phaseName: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text, textAlign: 'center' },

  lapList: { flex: 1, marginTop: 14 },
  lapRow:  { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6, paddingHorizontal: 4 },
  lapIdx:  { width: 14, fontFamily: 'BarlowCondensed-Bold', fontSize: 15, textAlign: 'center' },
  lapName: { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textSecondary },
  lapTime: { fontFamily: 'BarlowCondensed-Bold', fontSize: 18, color: FitColors.text },

  startBtn:  { height: 92, borderRadius: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
  startText: { fontFamily: 'Barlow-SemiBold', fontSize: 18, letterSpacing: 2, color: '#fff' },

  controls:    { gap: 12 },
  controlsRow: { flexDirection: 'row', gap: 12, alignItems: 'stretch' },
  penBtn: {
    flex: 1, minHeight: 146, borderRadius: 22, borderWidth: 1, overflow: 'hidden',
    borderColor: alpha(Colors.error, 0.5), backgroundColor: alpha(Colors.error, 0.1),
  },
  penMain:  { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4 },
  penMinus: {
    height: 40, alignItems: 'center', justifyContent: 'center',
    borderTopWidth: 1, borderTopColor: alpha(Colors.error, 0.3), backgroundColor: alpha(Colors.error, 0.06),
  },
  penBtnText:  { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textSecondary },
  penCount:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 26, color: Colors.error, lineHeight: 28 },
  lapBtn: {
    flex: 1.4, minHeight: 146, borderRadius: 22, borderWidth: 1.5,
    alignItems: 'center', justifyContent: 'center', gap: 4,
  },
  lapBtnText: { fontFamily: 'BarlowCondensed-Bold', fontSize: 30, lineHeight: 32 },
  lapBtnSub:  { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  stopBtn: {
    height: 92, borderRadius: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12,
    backgroundColor: Colors.error,
  },
  lapBtnOff: { opacity: 0.35 },
  resPenRow:   {
    flexDirection: 'row', alignItems: 'center', gap: 10, alignSelf: 'stretch', marginTop: 6, marginHorizontal: 16,
    paddingTop: 10, borderTopWidth: 1, borderTopColor: Colors.divider,
  },
  resPenLabel: { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 13, color: FitColors.text },
  resPenHint:  { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  resPenVal:   { minWidth: 20, textAlign: 'center', fontFamily: 'BarlowCondensed-Bold', fontSize: 20, color: Colors.textMuted },
  mainRow:   { flexDirection: 'row', gap: 12 },
  resetBtn:  {
    width: 92, height: 92, borderRadius: 24, alignItems: 'center', justifyContent: 'center', gap: 4,
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
  },
  resetArmed: { borderColor: Colors.error, backgroundColor: alpha(Colors.error, 0.12) },
  resetTxt:  { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: FitColors.text },
  adjRow:   { flexDirection: 'row', alignItems: 'center', gap: 14 },
  adjBtn:   { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.surfaceSunken },
  adjNote:  { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, textAlign: 'center' },
  strike:   { textDecorationLine: 'line-through', color: Colors.textVeryMuted },
  splitAct: { width: 24, alignItems: 'center' },

  // Resultat
  result:      { paddingHorizontal: 16, paddingBottom: 40, gap: 10 },
  resultCard:  { backgroundColor: FitColors.surface, borderRadius: 18, borderWidth: 1, alignItems: 'center', paddingVertical: 22, gap: 6, marginTop: 8 },
  resultLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.textMuted },
  resultTime:  { fontFamily: 'BarlowCondensed-Bold', fontSize: 64, lineHeight: 68, color: FitColors.text },
  resultPen:   { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.error },
  markPill:      { flexDirection: 'row', alignItems: 'baseline', gap: 6, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 12, marginTop: 6 },
  markPillLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.textMuted },
  markPillValue: { fontFamily: 'BarlowCondensed-Bold', fontSize: 28, color: FitColors.text },

  sectionLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.textMuted, paddingHorizontal: 4, paddingTop: 8 },
  box:          { backgroundColor: FitColors.surface, borderRadius: 14, borderWidth: 1, borderColor: FitColors.border },
  boxDivider:   { height: 1, backgroundColor: FitColors.border, marginHorizontal: 14 },
  sendErr:      { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.amber, textAlign: 'center' },
  splitRow:     { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 12 },
  splitBorder:  { borderBottomWidth: 1, borderBottomColor: Colors.divider },

  typeTrack:  { flexDirection: 'row', backgroundColor: Colors.surfaceSunken, borderRadius: 14, padding: 4, gap: 4, marginTop: 6 },
  typeOpt:    { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 11, borderRadius: 10 },
  typeOptOn:  { backgroundColor: Colors.surfaceRaised },
  typeText:   { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textMuted },
  typeTextOn: { color: FitColors.text },

  finalRow:     { flexDirection: 'row', gap: 10, marginTop: 8 },
  saveBtn:      { flex: 1.6, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 12, backgroundColor: Colors.orange },
  saveOff:      { opacity: 0.3 },
  discardBtn:   { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: FitColors.border, backgroundColor: Colors.surface },
  discardArmed: { borderColor: alpha(Colors.error, 0.6), backgroundColor: alpha(Colors.error, 0.12) },
  discardText:  { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textSecondary },
  warn:     { flexDirection: 'row', gap: 10, alignItems: 'flex-start', padding: 12, borderRadius: 12, backgroundColor: alpha(Colors.error, 0.1), borderWidth: 1, borderColor: alpha(Colors.error, 0.35) },
  warnText: { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 13, lineHeight: 18, color: FitColors.text },

  pickRow:  { flexDirection: 'row', gap: 8, marginTop: 10 },
  pick:     { flex: 1, alignItems: 'center', gap: 8, paddingVertical: 16, borderRadius: 16, borderWidth: 1 },
  pickText: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textMuted },
  hint:     { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, textAlign: 'center', marginVertical: 12 },

  saveText: { fontFamily: 'Barlow-SemiBold', fontSize: 13, letterSpacing: 1.5, color: '#fff' },


  backdrop:            { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  dialog:              { width: '100%', maxWidth: 340, backgroundColor: Colors.surface, borderRadius: 20, borderWidth: 1, borderColor: Colors.border, padding: 20, gap: 10 },
  dialogTitle:         { fontFamily: 'Barlow-SemiBold', fontSize: 16, color: FitColors.text },
  dialogText:          { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textSecondary, marginBottom: 6 },
  dialogPrimary:       { alignItems: 'center', paddingVertical: 13, borderRadius: 12, backgroundColor: Colors.orange },
  dialogPrimaryText:   { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: '#fff' },
  dialogSecondary:     { alignItems: 'center', paddingVertical: 11 },
  dialogSecondaryText: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textMuted },
});

/** Anell del crono: una pista fina i un arc del color de la prova que fa la volta cada minut */
function ClockRing({ size, tint, running, ms, children }: {
  size: number; tint: string; running: boolean; ms: number; children: React.ReactNode;
}) {
  const sw = 6, r = (size - sw) / 2, c = 2 * Math.PI * r;
  const frac = (Math.max(0, ms) % 60000) / 60000;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={alpha(tint, 0.12)} strokeWidth={sw} fill="none" />
        {(running || ms > 0) && (
          <Circle cx={size / 2} cy={size / 2} r={r} stroke={tint} strokeWidth={sw} fill="none" strokeLinecap="round"
            strokeDasharray={`${c} ${c}`} strokeDashoffset={c * (1 - frac)}
            transform={`rotate(-90 ${size / 2} ${size / 2})`} />
        )}
      </Svg>
      {children}
    </View>
  );
}
