import { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Pressable,
  TextInput, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  IconChevronLeft, IconChevronDown, IconChevronUp, IconTrophy, IconMinus, IconPlus, IconCalendar, IconBarbell, IconTarget,
} from '@tabler/icons-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { FitColors, Colors, alpha } from '@/core/theme';
import { CelebrationOverlay } from '@/shared/components/CelebrationOverlay';
import {
  EXERCISE_META, EXERCISE_KEYS, EXERCISE_TRAMS, groupsOf, BAREM_KEY, BAREM_LABEL,
  markFor, fmtTime, fmtMark, isPlausible, minPlausibleSec, SCORES_KEY, BAREMS, maxWheelSec, lastSplitFor, partsOf,
} from '@/features/fit/types';
import type { ExerciseKey, ScoreEntry, ScoreType, Barem } from '@/features/fit/types';
import { EXERCISE_ICON, EXERCISE_COLOR } from '@/features/fit/icons';
import { timeDraftToSec, timeDraftInvalid } from '@/features/fit/components/TimeField';
import type { TimeDraft } from '@/features/fit/components/TimeField';
import { GymSelect } from '@/features/fit/components/GymSelect';
import { TimeWheel, draftFromSec } from '@/features/fit/components/TimeWheel';
import { VestToggle } from '@/features/fit/components/VestToggle';
import { useSplitCuts } from '@/features/fit/hooks/useSplitCuts';
import { appendEntries, replaceEntry } from '@/features/fit/scores';
import { SplitGroupsEditor } from '@/features/fit/components/SplitGroupsEditor';
import { isoDate } from '@/features/study/hoursLog';

// `parts`: els parcials d'aquesta marca, cobrint TOTS els trams en ordre. Cada un
// pot ajuntar trams consecutius (`from`–`to`); `sec` null = sense temps.
// Arrenquen amb l'agrupació del cronòmetre (`cuts`). `vest`: només Estructural.
type Part = { from: number; to: number; sec: number | null };
// `together`: els parcials es van fer SEGUITS, en una sola prova (cronometrant voltes),
// o per separat AMB DESCANS (25/11/2026, Pau). Només seguits i tots plens fan un total.
type Draft = { time: TimeDraft; penalties: number; parts: Part[]; vest: boolean; together: boolean };

// L'última tria es recorda (la primera vegada, Seguits)
const TOGETHER_KEY = 'fit:splitsTogether';

/** Temps de prova: el total escrit o, si els parcials són seguits i hi són tots, la seva suma */
function effectiveSec(d: Draft): number | null {
  const typed = timeDraftToSec(d.time);
  if (typed !== null) return typed;
  if (!d.together || d.parts.some(p => p.sec === null)) return null;
  return d.parts.reduce<number>((a, p) => a + (p.sec ?? 0), 0);
}

const partsFromCuts = (k: ExerciseKey, cuts?: boolean[]): Part[] =>
  groupsOf(k, cuts).map(g => ({ from: g.from, to: g.to, sec: null }));

const emptyDraft = (k: ExerciseKey, cuts?: boolean[]): Draft => ({
  time: { min: '', sec: '' },
  penalties: 0,
  parts: partsFromCuts(k, cuts),
  vest: true,
  together: true,
});

// ─── Temps: xips (Total · parcials) + UNA rodeta ──────────────────────────────
// 25/11/2026 (Pau): tocar un xip tria NOMÉS aquell (abans era selecció múltiple i
// costava anotar parcials seguits). Per AJUNTAR o SEPARAR trams: mantenir premut un
// parcial → editor de trams (🔗 / ✂, el mateix del cronòmetre).
// El TOTAL és només per a la prova feta sencera: els parcials ja no l'omplen sols.
// La seva suma es mostra a part, i es pot passar al total amb un toc.

/** Tria: el total, o un parcial (índex de `parts`) */
type Sel = 'total' | number;

/** Talls equivalents als parcials d'un esborrany: cuts[i] = el parcial acaba al tram i */
const cutsOfParts = (k: ExerciseKey, parts: Part[]) =>
  EXERCISE_TRAMS[k].slice(0, -1).map((_, i) => parts.some(p => p.to === i));

/** Ajunta o separa al tram i. Ajuntar suma els temps (si n'hi ha als dos); separar els buida */
function toggleCut(parts: Part[], i: number): Part[] {
  const at = parts.findIndex(p => p.to === i);
  if (at >= 0 && at < parts.length - 1) {
    const a = parts[at], b = parts[at + 1];
    const merged: Part = { from: a.from, to: b.to, sec: a.sec !== null && b.sec !== null ? a.sec + b.sec : null };
    return [...parts.slice(0, at), merged, ...parts.slice(at + 2)];
  }
  const j = parts.findIndex(p => p.from <= i && p.to > i);
  if (j < 0) return parts;
  const p = parts[j];
  return [...parts.slice(0, j), { from: p.from, to: i, sec: null }, { from: i + 1, to: p.to, sec: null }, ...parts.slice(j + 1)];
}

function TimeChips({ parts, sel, onSel, onLong, total, tint }: {
  parts: Part[]; sel: Sel; onSel: (i: Sel) => void; onLong: () => void; total: number | null; tint: string;
}) {
  const chip = (key: string, label: string, v: number | null, on: boolean, flex: number, onPress: () => void, long?: () => void) => (
    <TouchableOpacity key={key} onPress={onPress} onLongPress={long} delayLongPress={350} activeOpacity={0.75}
      style={[s.chip, { flex }, on && { borderColor: tint, backgroundColor: alpha(tint, 0.14) }]}>
      <Text style={[s.chipLbl, on && { color: tint }]} numberOfLines={1}>{label}</Text>
      <Text style={[s.chipVal, v === null && s.chipEmpty]} numberOfLines={1}>{v !== null ? fmtTime(v) : '—'}</Text>
    </TouchableOpacity>
  );
  return (
    <View style={s.chips}>
      {chip('total', 'TOTAL', total, sel === 'total', 1.5, () => onSel('total'))}
      {parts.map((p, i) => chip(String(p.from), p.from === p.to ? String(p.from + 1) : `${p.from + 1}–${p.to + 1}`,
        p.sec, sel === i, p.to - p.from + 1, () => onSel(i), onLong))}
    </View>
  );
}

// ─── Targeta d'una prova: temps · penalitzacions · nota en directe ────────────

// `update` rep una funció sobre l'esborrany MÉS RECENT, no un esborrany ja calculat:
// així dos canvis seguits (teclejar ràpid) no es trepitgen.
function ExerciseCard({ k, draft, barem, update, startSec, history, onTogether, open, onToggle }: {
  k: ExerciseKey; draft: Draft; barem: Barem | null; update: (fn: (d: Draft) => Draft) => void;
  onTogether: (v: boolean) => void;
  // Plegada per defecte (Pau, 25/11/2026): s'obre tocant la capçalera. Així, baixant
  // cap a GUARDAR no es mou sense voler la rodeta d'una altra prova
  open: boolean; onToggle?: () => void;
  startSec: number;   // on arrenca la rodeta: la teva última marca (o el temps del 5)
  history: ScoreEntry[];   // marques d'aquesta prova, la més nova primer
}) {
  const meta = EXERCISE_META[k];
  const Icon = EXERCISE_ICON[k];
  const tint = EXERCISE_COLOR[k];

  const typedSec = timeDraftToSec(draft.time);
  const sec = effectiveSec(draft);   // amb parcials seguits i complets, la suma ja és el total
  const total = sec !== null ? sec + draft.penalties * meta.penaltySec : null;

  // Què edita la rodeta i amb quin valor arrenca
  const [sel, setSel] = useState<Sel>('total');
  const [editing, setEditing] = useState(false);   // editor de trams (mantenir premut un parcial)
  const parts = draft.parts;
  const trams = EXERCISE_TRAMS[k];
  const cur = sel === 'total' ? null : parts[sel] ?? null;
  const others = parts.filter(p => p !== cur);
  const setOthers = others.reduce<number>((a, p) => a + (p.sec ?? 0), 0);
  const emptyOthers = others.filter(p => p.sec === null).length;
  const selStart = Math.max(0, Math.round(((sec ?? startSec) - setOthers) / (emptyOthers + 1)));
  // Parcial buit: arrenca a l'ÚLTIM temps registrat d'aquell tram o bloc (Pau, 24/11/2026);
  // si no s'ha fet mai, al que queda del total repartit entre els buits
  const lastSel = cur ? lastSplitFor(k, history, cur.from, cur.to) : null;
  const wheelSec = !cur ? (sec ?? startSec) : (cur.sec ?? lastSel ?? selStart);
  const selName = !cur ? 'Temps total · prova sencera'
    : cur.from === cur.to ? `Tram ${cur.from + 1} · ${trams[cur.from].name}`
      : trams[cur.from].short.startsWith('Tram')   // Vegetació: els noms curts ja són «Tram N»
        ? `Trams ${cur.from + 1}–${cur.to + 1}`
        : `Trams ${cur.from + 1}–${cur.to + 1} · ${trams.slice(cur.from, cur.to + 1).map(t => t.short).join(' + ')}`;

  function setWheel(v: number) {
    if (sel === 'total') { update(d => ({ ...d, time: draftFromSec(v) })); return; }
    update(d => ({ ...d, parts: d.parts.map((p, i) => (i === sel ? { ...p, sec: v } : p)) }));
  }
  // Reset: al total, la prova deixa de comptar (tot buit); a un parcial, només el seu temps
  function clearSel() {
    if (sel === 'total') {
      update(d => ({ ...d, time: { min: '', sec: '' }, parts: d.parts.map(p => ({ ...p, sec: null })) }));
      return;
    }
    update(d => ({ ...d, parts: d.parts.map((p, i) => (i === sel ? { ...p, sec: null } : p)) }));
  }
  function onCut(i: number) {
    update(d => ({ ...d, parts: toggleCut(d.parts, i) }));
    setSel('total');
  }
  const canClear = sel === 'total' ? sec !== null : cur?.sec != null;
  const partsSum = parts.reduce<number>((acc, p) => acc + (p.sec ?? 0), 0);
  const anyEmpty = parts.some(p => p.sec === null);
  const anySet = parts.some(p => p.sec !== null);
  // sense armilla (Estructural): no compta per a la nota oficial
  const mark = total !== null && barem && (k !== 'estructural' || draft.vest) ? markFor(k, barem, total) : null;
  // Amb descans i tots els trams: nota «de mentida», entre cometes (no compta)
  const fictMark = mark === null && !draft.together && parts.length > 1 && !anyEmpty && barem && (k !== 'estructural' || draft.vest)
    ? markFor(k, barem, partsSum + draft.penalties * meta.penaltySec) : null;
  const active = sec !== null;

  return (
    <View
      style={[
        s.exCard,
        { borderColor: alpha(tint, active ? 0.6 : 0.25) },
      ]}
    >
      {/* Capçalera: prova a l'esquerra, nota en directe a la dreta (una píndola). Tocar-la plega/desplega */}
      <TouchableOpacity style={s.exHead} onPress={onToggle} disabled={!onToggle} activeOpacity={0.75}>
        <View style={[s.exIcon, { backgroundColor: alpha(tint, 0.14) }]}>
          <Icon size={16} color={tint} />
        </View>
        <Text style={s.exTitle}>{meta.title}</Text>
        <View style={[s.markPill, { backgroundColor: alpha(tint, mark !== null ? 0.16 : 0.06) }]}>
          <Text style={s.markLabel}>Nota</Text>
          <Text style={[s.mark, mark !== null && { color: FitColors.text }]}>
            {mark !== null ? fmtMark(mark) : fictMark !== null ? `≈${fmtMark(fictMark)}` : '—'}
          </Text>
        </View>
        {onToggle && (open
          ? <IconChevronUp size={18} color={Colors.textMuted} />
          : <IconChevronDown size={18} color={Colors.textMuted} />)}
      </TouchableOpacity>

      {/* Plegada: només el resum del que ja hi ha (o res) */}
      {!open && (sec !== null || anySet) && (
        <Text style={s.foldSum}>
          {sec !== null ? fmtTime(total ?? sec) : `Σ ${fmtTime(partsSum)}`}
          {parts.filter(p => p.sec !== null).length > 0 ? ` · ${parts.filter(p => p.sec !== null).length} parcials` : ''}
          {draft.penalties > 0 ? ` · +${draft.penalties * meta.penaltySec} s` : ''}
        </Text>
      )}

      {open && (<>

      {/* El temps: xips per triar què s'edita + una sola rodeta, protagonista i centrada */}
      <TimeChips parts={parts} sel={sel} tint={tint} total={sec} onSel={setSel}
        onLong={() => {
          if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          setEditing(true);
        }} />
      {editing ? (
        // Editor de trams: el mateix del cronòmetre, aplicat a aquesta marca
        <View style={s.editBox}>
          <View style={s.editHead}>
            <Text style={s.editTitle}>Ajunta o separa trams</Text>
            <TouchableOpacity onPress={() => setEditing(false)} hitSlop={8}>
              <Text style={[s.editDone, { color: tint }]}>Fet</Text>
            </TouchableOpacity>
          </View>
          <SplitGroupsEditor k={k} cuts={cutsOfParts(k, parts)} onToggle={onCut} tint={tint} />
        </View>
      ) : (
        <>
          <View style={s.selRow}>
            <Text style={s.selName} numberOfLines={1}>{selName}</Text>
          </View>
          <View style={s.exBody}>
            <TimeWheel sec={wheelSec} onChange={setWheel} tint={tint} maxSec={maxWheelSec(k)}
              onClear={canClear ? clearSel : undefined} />
          </View>
          {/* La suma dels parcials NO és un total: es diu a part (Pau, 25/11/2026) */}
          {anySet && (
            <View style={s.sumRow}>
              <Text style={s.sumTxt}>
                Σ parcials {fictMark !== null ? `≈${fmtTime(partsSum)}` : fmtTime(partsSum)}{anyEmpty ? ' · incompleta' : ''}
              </Text>
              {/* Seguits o amb descans: no és el mateix fer la prova sencera que els trams
                  descansant entre ells. Per defecte, l'última tria. Amb un TOTAL escrit
                  no surt: un total vol dir prova seguida (Pau, 26/11/2026) */}
              {parts.length > 1 && typedSec === null && (
                <View style={s.modeRow}>
                  {([[true, 'Seguits'], [false, 'Amb descans']] as const).map(([v, label]) => (
                    <TouchableOpacity key={label} onPress={() => onTogether(v)} activeOpacity={0.75}
                      style={[s.modeOpt, draft.together === v && s.modeOptOn]}>
                      <Text style={[s.modeTxt, draft.together === v && { color: FitColors.text }]}>{label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          )}
          {!anySet && (
            <Text style={s.hint2}>Mantén premut un parcial per ajuntar o separar trams</Text>
          )}
        </>
      )}
      {sec === null && anySet && (
        <Text style={s.hint2}>
          {draft.together
            ? 'Es desarà com a parcials, sense nota: falten trams per fer la prova sencera'
            : 'Amb descans no és la prova sencera: es desarà com a parcials, sense nota'}
        </Text>
      )}
      {typedSec === null && sec !== null && (
        <Text style={s.hint2}>Fets seguits: la suma compta com a temps de la prova</Text>
      )}
      {sec !== null && anyEmpty && partsSum > sec && (
        <Text style={s.tooLow}>Els parcials sumen més que el total ({fmtTime(partsSum)})</Text>
      )}
      {/* Tots els parcials + un total escrit que no hi quadra (±1 s d'arrodoniment): avís,
          no bloqueig — pot ser el total oficial (validació 25/11/2026) */}
      {typedSec !== null && !anyEmpty && parts.length > 1 && Math.abs(partsSum - typedSec) > 1 && (
        <Text style={s.tooLow}>Els parcials sumen {fmtTime(partsSum)} i el total és {fmtTime(typedSec)}</Text>
      )}

      {k === 'estructural' && (
        <VestToggle value={draft.vest} onChange={vest => update(d => ({ ...d, vest }))} />
      )}


      {/* Penalitzacions amb un toc de vermell: és temps que se suma */}
      <View style={s.penRow}>
        <Text style={s.penLabel}>
          Penalitzacions <Text style={s.penHint}>· +{meta.penaltySec} s</Text>
        </Text>
        <View style={s.stepper}>
          <TouchableOpacity
            style={s.stepBtn}
            onPress={() => update(d => ({ ...d, penalties: Math.max(0, d.penalties - 1) }))}
            disabled={draft.penalties === 0}
          >
            <IconMinus size={14} color={draft.penalties === 0 ? Colors.textVeryMuted : Colors.error} />
          </TouchableOpacity>
          <Text style={[s.penValue, draft.penalties > 0 && s.penValueOn]}>{draft.penalties}</Text>
          <TouchableOpacity
            style={s.stepBtn}
            onPress={() => update(d => ({ ...d, penalties: d.penalties + 1 }))}
          >
            <IconPlus size={14} color={Colors.error} />
          </TouchableOpacity>
        </View>
      </View>
      {sec !== null && !isPlausible(k, sec) && (
        <Text style={s.tooLow}>Massa baix per ser real · mínim {fmtTime(minPlausibleSec(k))}</Text>
      )}
      {total !== null && draft.penalties > 0 && (
        <Text style={s.totalLine}>Temps total: {fmtTime(total)} (+{draft.penalties * meta.penaltySec} s)</Text>
      )}
      </>)}
    </View>
  );
}

// ─── Pàgina ───────────────────────────────────────────────────────────────────

/** Esborrany a partir d'una marca desada (per editar-la) */
function draftOf(k: ExerciseKey, e: ScoreEntry, cuts?: boolean[]): Draft {
  let from = 0;
  const parts: Part[] = partsOf(k, e).map(p => { const part = { from, to: p.to, sec: p.sec }; from = p.to + 1; return part; });
  return {
    time: e.partial ? { min: '', sec: '' } : draftFromSec(e.timeSec),
    penalties: e.penalties,
    parts: parts.length ? parts : partsFromCuts(k, cuts),
    vest: e.vest !== false,
    together: !e.rested,
  };
}

export default function AddScore() {
  const router = useRouter();
  // ?edit=<id>&ex=<prova>: EDITAR una marca de l'historial (Pau, 25/11/2026) — la
  // mateixa pantalla amb només aquella prova, i en desar se substitueix
  const params = useLocalSearchParams<{ edit?: string; ex?: string }>();
  const editK = params.edit && EXERCISE_KEYS.includes(params.ex as ExerciseKey) ? (params.ex as ExerciseKey) : null;
  const editId = editK ? params.edit! : null;
  const [editing, setEditing] = useState<ScoreEntry | null>(null);
  // Targetes obertes: totes plegades, llevat de la prova d'on vens (?ex=) — en editar, sempre oberta
  const [openK, setOpenK] = useState<Set<ExerciseKey>>(() =>
    new Set(EXERCISE_KEYS.includes(params.ex as ExerciseKey) ? [params.ex as ExerciseKey] : []));
  const toggleOpen = (k: ExerciseKey) => setOpenK(prev => {
    const n = new Set(prev);
    if (n.has(k)) n.delete(k); else n.add(k);
    return n;
  });
  const [type, setType]     = useState<ScoreType>('training');
  const [barem, setBarem]   = useState<Barem | null>(null);
  const [drafts, setDrafts] = useState<Record<ExerciseKey, Draft>>(
    () => Object.fromEntries(EXERCISE_KEYS.map(k => [k, emptyDraft(k)])) as Record<ExerciseKey, Draft>,
  );
  const [date, setDate]     = useState(isoDate());
  const [place, setPlace]   = useState('');
  const [celebrating, setCelebrating] = useState(false);
  const [savedRows, setSavedRows] = useState<{ label: string; value: string }[]>([]);
  const dateInputRef = useRef<any>(null);

  const { cuts, ready: cutsReady } = useSplitCuts();
  // Quan arriba l'agrupació desada, les proves encara sense parcials l'agafen
  useEffect(() => {
    if (!cutsReady) return;
    setDrafts(prev => Object.fromEntries(EXERCISE_KEYS.map(k => [k,
      prev[k].parts.some(p => p.sec !== null) ? prev[k] : { ...prev[k], parts: partsFromCuts(k, cuts[k]) },
    ])) as Record<ExerciseKey, Draft>);
  }, [cutsReady]);   // eslint-disable-line react-hooks/exhaustive-deps
  // Marques desades: d'aquí arrenca la rodeta (última del total i de cada parcial)
  const [history, setHistory] = useState<Partial<Record<ExerciseKey, ScoreEntry[]>>>({});
  useEffect(() => {
    AsyncStorage.getItem(BAREM_KEY).then(b => { if (b) setBarem(JSON.parse(b)); });
    AsyncStorage.getItem(SCORES_KEY).then(raw => {
      if (!raw) return;
      try {
        const sc = JSON.parse(raw) as Partial<Record<ExerciseKey, ScoreEntry[]>>;
        if (editK && editId) {
          const e = sc[editK]?.find(x => x.id === editId);
          if (e) {
            setEditing(e);
            setDrafts(prev => ({ ...prev, [editK]: draftOf(editK, e) }));
            setType(e.type); setDate(e.date); setPlace(e.place);
          }
          // la rodeta dels parcials no ha d'arrencar a la mateixa marca que s'edita
          setHistory({ ...sc, [editK]: (sc[editK] ?? []).filter(x => x.id !== editId) });
        } else setHistory(sc);
      } catch { /* sense historial: arrenca al temps del 5 */ }
    });
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps -- només en obrir
  // Seguits / amb descans: per defecte, l'última tria
  useEffect(() => {
    AsyncStorage.getItem(TOGETHER_KEY).then(v => {
      if (v === 'false' && !editId) setDrafts(prev => Object.fromEntries(EXERCISE_KEYS.map(k => [k, { ...prev[k], together: false }])) as Record<ExerciseKey, Draft>);
    });
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps -- només en obrir
  function setTogether(k: ExerciseKey, v: boolean) {
    setDrafts(prev => ({ ...prev, [k]: { ...prev[k], together: v } }));
    AsyncStorage.setItem(TOGETHER_KEY, String(v));
  }
  // Sense marques: el temps que dona un 5 amb el teu barem (índex 10 de la taula)
  const startSecOf = (k: ExerciseKey) => history[k]?.find(e => !e.partial)?.timeSec ?? BAREMS[k][barem ?? 'resta'][10];

  function chooseBarem(b: Barem) {
    setBarem(b);
    AsyncStorage.setItem(BAREM_KEY, JSON.stringify(b));
  }

  // Una prova es desa amb TOTAL, o NOMÉS AMB PARCIALS (Pau, 25/11/2026): llavors
  // `partial` i el temps és la suma dels anotats; no té nota.
  const shown = editK ? [editK] : EXERCISE_KEYS;
  const parsed = shown.flatMap(k => {
    const d = drafts[k];
    const total = effectiveSec(d);
    if (total !== null) return [{ k, sec: total, d, partial: false }];
    const set = d.parts.filter(p => p.sec !== null);
    return set.length ? [{ k, sec: set.reduce((a, p) => a + (p.sec ?? 0), 0), d, partial: true }] : [];
  });
  const hasInvalid = EXERCISE_KEYS.some(k => timeDraftInvalid(drafts[k].time));
  // Data: al mòbil s'escriu a mà (AAAA-MM-DD). Una data mal escrita trencava l'ordre i els
  // gràfics; una de futura no és una marca feta (validació 25/11/2026)
  const dateOk = /^\d{4}-\d{2}-\d{2}$/.test(date) && isoDate(new Date(date + 'T00:00')) === date   // 31/02 no
    && date <= isoDate();
  // Validació automàtica: temps impossibles (mateixa regla que el cronòmetre)
  const implausible = parsed.filter(x => !x.partial && !isPlausible(x.k, x.sec));
  // Sense barem no hi ha nota: es demana abans de guardar, no se suposa
  const canSave = (!editK || editing !== null) && parsed.length > 0 && !hasInvalid && dateOk && implausible.length === 0 && barem !== null && !celebrating;

  const saving = useRef(false);   // doble toc ràpid = marques duplicades (validació 26/11/2026)
  async function save() {
    if (!canSave || !barem || saving.current) return;
    saving.current = true;

    const ts = Date.now();
    const items: { k: ExerciseKey; entry: ScoreEntry }[] = [];
    const rows: { label: string; value: string }[] = [];
    parsed.forEach(({ k, sec, d, partial }, i) => {
      // Cada parcial diu fins a quin tram arriba (els talls de l'usuari)
      // Cada parcial diu fins a quin tram arriba: sempre sumen i es poden comparar
      const splits = d.parts.map(p => ({ to: p.to, sec: p.sec }));
      const entry: ScoreEntry = {
        id: (ts + i).toString(), timeSec: sec, penalties: d.penalties,
        date, place: place.trim(), type,
        ...(splits.some(p => p.sec !== null) ? { splits } : {}),
        ...(k === 'estructural' ? { vest: d.vest } : {}),
        ...(partial ? { partial: true } : {}),
        // amb descans: els parcials no es comparen amb els d'una prova seguida
        ...(partial && !d.together && d.parts.filter(p => p.sec !== null).length > 1 ? { rested: true } : {}),
      };
      items.push({ k, entry });
      const total = sec + d.penalties * EXERCISE_META[k].penaltySec;
      rows.push({ label: EXERCISE_META[k].label, value: partial
        ? `parcials · ${fmtTime(total)}`
        : `${fmtTime(total)} · ${k === 'estructural' && !d.vest ? 'sense armilla' : fmtMark(markFor(k, barem, total))}` });
    });
    if (editing && editK) {
      // Editar: es manté l'id (i el lloc a la llista); res de celebració, no és progrés nou
      await replaceEntry(editK, { ...items[0].entry, id: editing.id });
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.navigate('/fit/score-history');
      return;
    }
    await appendEntries(items);

    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setSavedRows(rows);
    setCelebrating(true);
  }

  const saveLabel = editK ? 'GUARDAR CANVIS' : parsed.length === 0
    ? 'GUARDAR'
    : `GUARDAR ${parsed.length} ${parsed.length === 1 ? 'MARCA' : 'MARQUES'}`;

  return (
    <SafeAreaView style={s.root} edges={['top']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

        <View style={s.nav}>
          <TouchableOpacity onPress={() => (router.canGoBack() ? router.back() : router.navigate('/fit'))} style={s.backBtn}>
            <IconChevronLeft size={20} color={Colors.textMuted} />
          </TouchableOpacity>
          <Text style={s.navTitle}>{editK ? 'EDITAR MARCA' : 'NOVA MARCA'}</Text>
          <View style={s.backBtn} />
        </View>

        <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">

          {/* Tipus — carril fosc + opció activa en un to més clar de la mateixa família.
              Res de fons taronja: sobre el petroli feia un marró apagat. El taronja de Fit
              queda només a la icona de l'opció triada. */}
          <View style={s.typeTrack}>
            {([
              { t: 'training' as const,  label: 'Entrenament', Icon: IconBarbell },
              { t: 'simulacro' as const, label: 'Simulacre',   Icon: IconTarget },
            ]).map(({ t, label, Icon }) => {
              const on = type === t;
              return (
                <TouchableOpacity
                  key={t}
                  style={[s.typeOpt, on && s.typeOptOn]}
                  onPress={() => setType(t)}
                  activeOpacity={0.8}
                >
                  <Icon size={16} color={on ? Colors.orange : Colors.textMuted} />
                  <Text style={[s.typeText, on && s.typeTextOn]}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Barem — normalment ve del gènere de l'onboarding; només es pregunta si falta */}
          {barem === null && (
            <View style={s.askCard}>
              <Text style={s.askText}>Quin barem t&apos;aplica?</Text>
              <View style={s.seg}>
                {(['dones', 'resta'] as const).map(b => (
                  <TouchableOpacity key={b} style={s.segOpt} onPress={() => chooseBarem(b)}>
                    <Text style={s.segText}>{BAREM_LABEL[b]}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {!editK && <Text style={s.hint}>Toca una prova per afegir-hi la marca</Text>}

          {shown.map(k => (
            <ExerciseCard startSec={startSecOf(k)} history={history[k] ?? []}
              onTogether={v => setTogether(k, v)}
              open={!!editK || openK.has(k)}
              onToggle={editK ? undefined : () => toggleOpen(k)}
              key={editing ? `${k}-${editing.id}` : k}
              k={k}
              draft={drafts[k]}
              barem={barem}
              update={fn => setDrafts(prev => ({ ...prev, [k]: fn(prev[k]) }))}
            />
          ))}

          {/* Sessió — data i lloc en una sola caixa */}
          <View style={s.sessionCard}>
            <Pressable
              style={[s.sessionRow, s.sessionBorder]}
              onPress={() => { if (Platform.OS === 'web') dateInputRef.current?.showPicker?.(); }}
            >
              <IconCalendar size={16} color={Colors.textMuted} />
              {Platform.OS === 'web' ? (
                <View style={s.dateWrap}>
                  <Text style={s.dateText}>{new Date(date + 'T00:00').toLocaleDateString('ca-ES', { weekday: 'short', day: 'numeric', month: 'long' })}</Text>
                  <input
                    ref={dateInputRef}
                    type="date"
                    value={date}
                    max={isoDate()}
                    onChange={(e: any) => e.target.value && setDate(e.target.value)}
                    style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' }}
                  />
                </View>
              ) : (
                <TextInput
                  style={s.sessionInput}
                  value={date}
                  onChangeText={setDate}
                  placeholder="AAAA-MM-DD"
                  placeholderTextColor={Colors.textVeryMuted}
                />
              )}
            </Pressable>
            {/* Gimnàs en comptes de lloc lliure: llista tancada + "Afegir" */}
            <GymSelect value={place} onChange={setPlace} />
          </View>

          <TouchableOpacity
            style={[s.saveBtn, !canSave && s.saveBtnDisabled]}
            onPress={save}
            activeOpacity={0.7}
            disabled={!canSave}
          >
            <Text style={s.saveBtnText}>{saveLabel}</Text>
          </TouchableOpacity>
          {hasInvalid && <Text style={s.error}>Els segons han de ser de 00 a 59</Text>}
          {!dateOk && (
            <Text style={s.error}>{date > isoDate() ? 'La data no pot ser futura' : 'Data no vàlida · format AAAA-MM-DD'}</Text>
          )}
          {implausible.map(({ k }) => (
            <Text key={k} style={s.error}>
              {EXERCISE_META[k].label}: temps massa baix (mínim {fmtTime(minPlausibleSec(k))})
            </Text>
          ))}

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Mateixa celebració que el temps d'estudi */}
      {celebrating && (
        <CelebrationOverlay
          icon={<IconTrophy size={38} color={Colors.orange} />}
          accent={Colors.orange}
          title="MARQUES GUARDADES!"
          rows={savedRows}
          // destí explícit: en web, back() pot anar a l'inici si s'ha entrat per URL
          onDone={() => router.navigate('/fit')}
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root:     { flex: 1, backgroundColor: FitColors.background },
  nav:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, paddingTop: 4 },
  backBtn:  { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  navTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.textMuted },
  content:  { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 48, gap: 10 },

  seg:       { flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: 12, padding: 3, borderWidth: 1, borderColor: FitColors.border },
  segOpt:    { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 9 },
  segText:   { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textMuted },

  typeTrack:  { flexDirection: 'row', backgroundColor: Colors.surfaceSunken, borderRadius: 14, padding: 4, gap: 4 },
  typeOpt:    { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 11, borderRadius: 10 },
  typeOptOn:  { backgroundColor: Colors.surfaceRaised },
  typeText:   { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textMuted },
  typeTextOn: { color: FitColors.text },

  askCard: { gap: 8, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: alpha(Colors.orange, 0.5) },
  askText: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: FitColors.text },

  hint: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textDim, paddingHorizontal: 4, paddingTop: 4 },

  // Targeta de prova
  exCard:  { backgroundColor: FitColors.surface, borderRadius: 16, borderWidth: 1, padding: 14, gap: 12 },
  exHead:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  foldSum: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: FitColors.text, marginTop: -4, paddingLeft: 42 },
  exIcon:  { width: 30, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  exTitle: { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },
  exBody:  { alignItems: 'center', paddingVertical: 2 },

  markPill:  { flexDirection: 'row', alignItems: 'baseline', gap: 6, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  markLabel: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  mark:      { fontFamily: 'BarlowCondensed-Bold', fontSize: 22, lineHeight: 26, color: Colors.textVeryMuted },

  // Xips Total · 1 · 2 …: el triat és el que edita la rodeta
  chips:     { flexDirection: 'row', gap: 4, marginTop: 4 },
  chip:      { alignItems: 'center', paddingVertical: 5, borderRadius: 8, borderWidth: 1,
               borderColor: Colors.border, backgroundColor: Colors.surfaceSunken },
  chipLbl:   { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 0.8, color: Colors.textMuted },
  chipVal:   { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: FitColors.text },
  chipEmpty: { color: Colors.textVeryMuted },
  hint2:     { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, textAlign: 'center' },
  selRow:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  editBox:   { gap: 8, paddingTop: 4 },
  editHead:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  editTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textMuted },
  editDone:  { fontFamily: 'Barlow-SemiBold', fontSize: 13 },
  sumRow:    { alignItems: 'center', gap: 6 },
  modeRow:   { flexDirection: 'row', backgroundColor: Colors.surfaceSunken, borderRadius: 9, padding: 3, gap: 3 },
  modeOpt:   { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 7 },
  modeOptOn: { backgroundColor: Colors.surfaceRaised },
  modeTxt:   { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textMuted },
  sumTxt:    { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textDim },
  selName:   { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, flexShrink: 1 },

  penRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: 10, borderTopWidth: 1, borderTopColor: Colors.divider,
  },
  penLabel:   { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textSecondary },
  penHint:    { fontFamily: 'Barlow-Regular', color: Colors.textMuted },
  stepper:    { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepBtn:    { width: 30, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: alpha(Colors.error, 0.12) },
  penValue:   { minWidth: 18, textAlign: 'center', fontFamily: 'BarlowCondensed-Bold', fontSize: 20, color: FitColors.text },
  penValueOn: { color: Colors.error },
  totalLine:  { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.error, textAlign: 'right', marginTop: -4 },

  // Sessió
  sessionCard:   { backgroundColor: FitColors.surface, borderRadius: 14, borderWidth: 1, borderColor: FitColors.border, marginTop: 4 },
  sessionRow:    { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, minHeight: 48 },
  sessionBorder: { borderBottomWidth: 1, borderBottomColor: Colors.divider },
  sessionInput:  { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text, padding: 0 },
  dateText:      { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },
  dateWrap:      { flex: 1, height: 48, justifyContent: 'center', position: 'relative' as any },

  saveBtn:         { alignItems: 'center', justifyContent: 'center', marginTop: 10, paddingVertical: 16, borderRadius: 12, backgroundColor: Colors.orange },
  saveBtnDisabled: { opacity: 0.3 },
  saveBtnText:     { fontFamily: 'Barlow-SemiBold', fontSize: 13, letterSpacing: 1.5, color: '#fff' },
  tooLow: { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.error, textAlign: 'center' },
  error:           { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textSecondary, textAlign: 'center' },
});
