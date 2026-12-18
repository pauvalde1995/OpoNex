import { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import {
  IconPlus, IconHistory, IconTarget, IconMedal, IconStopwatch, IconChevronRight, IconTable, IconInfoCircle, IconMathAvg,
  IconUsersGroup, IconTrophy,
} from '@tabler/icons-react-native';
import { ModuleMark } from '@/features/onboarding/components/ServiceIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FitColors, Colors, alpha, mix } from '@/core/theme';
import {
  EXERCISE_META, EXERCISE_KEYS, EMPTY_SCORES, SCORES_KEY, BAREM_KEY, PASS_MARK,
  computeGlobalMark, entryMark, averageOfficialMark, bestOfficial, latestOfficial, currentOfficial, CURRENT_WINDOW_DAYS, totalSec, secsToMark, fmtTime, fmtMark,
} from '@/features/fit/types';
import { markColor, markTier, hasMedal, medalRank, MEDAL_SEEN_KEY } from '@/features/fit/markColor';
import { MedalAward } from '@/features/fit/components/MedalAward';
import type { FitScores, Barem, ExerciseKey } from '@/features/fit/types';
import { EXERCISE_ICON, EXERCISE_COLOR } from '@/features/fit/icons';
import { ExerciseSection } from '@/features/fit/components/ExerciseSection';
import { BaremModal } from '@/features/fit/components/BaremModal';
import { PendingMarksBanner } from '@/features/fit/components/PendingMarks';
import { loadGuardies, pendingMarks, myUid, publishSummary, type PendingMark, type Guardia } from '@/features/fit/services/guardia';
import { CelebrationOverlay } from '@/shared/components/CelebrationOverlay';

export default function FitPage() {
  const router = useRouter();
  const [scores, setScores]       = useState<FitScores>(EMPTY_SCORES);
  const [barem, setBarem]         = useState<Barem | null>(null);
  const [baremFor, setBaremFor]   = useState<ExerciseKey | null>(null);
  const [info, setInfo]           = useState(false);   // ⓘ com es calcula la nota

  // Guàrdia (27/11/2026): marques que t'han cronometrat els companys + resum del grup
  const [pending, setPending]   = useState<PendingMark[]>([]);
  const [myGuardies, setMyGuardies] = useState<(Guardia & { n: number })[]>([]);
  const [acceptedN, setAcceptedN]   = useState(0);   // > 0 = celebrar

  const loadScores = useCallback(() => {
    Promise.all([
      AsyncStorage.getItem(SCORES_KEY),
      AsyncStorage.getItem(BAREM_KEY),
    ]).then(([s, b]) => {
      if (s) setScores({ ...EMPTY_SCORES, ...JSON.parse(s) });
      if (b) setBarem(JSON.parse(b));
    });
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadScores();
      // El meu resum de notes per al rànquing de la Guàrdia (només si ha canviat)
      void publishSummary();
      let alive = true;
      void pendingMarks().then(p => alive && setPending(p));
      void myUid().then(uid => {
        if (!uid) return;
        void loadGuardies().then(r => {
          if (!alive || !r.ok) return;
          const { guardies, members } = r.data;
          setMyGuardies(guardies.map(g => ({ ...g, n: members.filter(m => m.guardiaId === g.id).length })));
        });
      });
      return () => { alive = false; };
    }, [loadScores])
  );

  const globalMark = barem ? computeGlobalMark(scores, barem) : null;
  // Proves sense cap marca que COMPTI (sencera i, a l'Estructural, amb armilla): les de
  // només parcials no fan nota (abans es comptaven i sortia «Mínim per passar» amb «—»)
  const missing = EXERCISE_KEYS.filter(k => !latestOfficial(scores[k])).length;
  // Proves sense cap marca als últims 30 dies: la nota surt de l'última (es diu a la ⓘ)
  const staleProves = EXERCISE_KEYS.flatMap(k => {
    const last = latestOfficial(scores[k]);
    return last && !bestOfficial(k, scores[k], CURRENT_WINDOW_DAYS) ? [{ k, date: last.date }] : [];
  });

  // ── Medalla nova: es celebra NOMÉS en pujar de medalla (Pau, 25/11/2026) ──
  const rootRef = useRef<View>(null);
  const medalRef = useRef<View>(null);
  const [award, setAward] = useState<{ center: { x: number; y: number }; target: { x: number; y: number } } | null>(null);
  const [awardPending, setAwardPending] = useState(false);   // amaga la petita fins que s'hi enganxa
  const rank = globalMark !== null ? medalRank(globalMark) : 0;
  useEffect(() => {
    if (globalMark === null) return;
    let alive = true;
    AsyncStorage.getItem(MEDAL_SEEN_KEY).then(raw => {
      if (!alive) return;
      const seen = raw ? Number(JSON.parse(raw)) : 0;
      if (rank !== seen) void AsyncStorage.setItem(MEDAL_SEEN_KEY, JSON.stringify(rank));
      if (rank > seen) setAwardPending(true);   // baixar només s'apunta, no es celebra
    }).catch(() => {});
    return () => { alive = false; };
  }, [rank, globalMark]);
  // Quan la medalla petita ja és al seu lloc (invisible), es mesura i arrenca la celebració
  useEffect(() => {
    if (!awardPending || award) return;
    const t = setTimeout(() => {
      rootRef.current?.measureInWindow((rx, ry, rw, rh) => {
        medalRef.current?.measureInWindow((mx, my, mw, mh) => {
          setAward({
            center: { x: rw / 2, y: rh * 0.4 },
            target: { x: mx - rx + mw / 2, y: my - ry + mh / 2 },
          });
        });
      });
    }, 120);
    return () => clearTimeout(t);
  }, [awardPending, award]);

  return (
    <SafeAreaView style={s.root} edges={['top']}>
      <View ref={rootRef} style={{ flex: 1 }} collapsable={false}>

      {/* Cabecera — la X de OpoNex con el brazo de Fit encendido */}
      <View style={s.header}>
        <View style={s.headerIcon}>
          <ModuleMark module="fit" size={42} />
        </View>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

      {/* Marques que t'han cronometrat els companys: per acceptar */}
      <PendingMarksBanner key={pending.map(p => p.id).join()} marks={pending}
        onResolved={n => { loadScores(); void publishSummary(); setPending([]); void pendingMarks().then(setPending); if (n) setAcceptedN(n); }} />

      {/* ── PROVES ── la foto d'ara: nota global + on és cada prova. Abans «PROGRÉS» /
          «PROVA FÍSICA»; Pau (25/11/2026): el progrés és l'evolució, als gràfics de sota */}
      <Text style={s.sectionLabel}>PROVES</Text>
      <View style={s.card}>
        <View style={s.cardRow}>
          <View style={s.row}>
            <IconTarget size={14} color={Colors.orange} />
            <Text style={s.cardLabel}>NOTA GLOBAL</Text>
          </View>
          <View style={s.row}>
            {/* BAREM amb text, ben visible (Pau, 25/11/2026: abans era a cada gràfic). També
                s'obre tocant la fila de cada prova, ja posicionat en aquella prova */}
            <TouchableOpacity style={s.baremBtn} onPress={() => setBaremFor('vegetacio')} activeOpacity={0.7}>
              <IconTable size={13} color={Colors.orange} />
              <Text style={s.baremText}>Barem</Text>
            </TouchableOpacity>
            {/* Historial (totes les marques, on s'esborren) al costat del + — decisió de Pau */}
            <TouchableOpacity style={s.iconBtn} onPress={() => router.push('/fit/score-history')}>
              <IconHistory size={14} color={Colors.orange} />
            </TouchableOpacity>
            <TouchableOpacity style={s.iconBtn} onPress={() => router.push('/fit/add-score')}>
              <IconPlus size={14} color={Colors.orange} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Nota de la prova = suma / 3. Sense els tres exercicis no n'hi ha */}
        <View style={s.kpi}>
          <View style={s.kpiValueRow}>
            {/* contrapès de la medalla: la nota es queda centrada */}
            {globalMark !== null && hasMedal(globalMark) && <View style={s.medalSpacer} />}
            <Text style={[s.kpiScore, globalMark !== null && { color: markColor(globalMark) }]}>{globalMark !== null ? fmtMark(globalMark, 2) : '—'}</Text>
            {globalMark !== null && <Text style={s.kpiMax}>/10</Text>}
            {/* Medalla de la nota global, a la dreta de la marca (Pau, 25/11/2026) */}
            {globalMark !== null && hasMedal(globalMark) && (
              <View ref={medalRef} collapsable={false} style={[s.medal, awardPending && { opacity: 0 }, { backgroundColor: alpha(markColor(globalMark), 0.16), borderColor: alpha(markColor(globalMark), 0.5) }]}
                accessibilityLabel={`Medalla ${markTier(globalMark).label.toLowerCase()}`}>
                <IconMedal size={18} color={markColor(globalMark)} strokeWidth={2} />
              </View>
            )}
          </View>
          {/* Aprovat: res a sota (el color i la medalla ja ho diuen — Pau, 25/11/2026) */}
          {!(barem && missing === 0 && globalMark !== null && globalMark >= PASS_MARK) && (
            <Text style={s.kpiSub}>
              {!barem
                ? 'Completa el gènere al perfil per calcular la nota'
                : missing > 0
                  ? `Registra ${missing === 3 ? 'els tres exercicis' : `${missing} exercici${missing > 1 ? 's' : ''} més`} per tenir la nota`
                  : `Mínim per passar: ${PASS_MARK}`}
            </Text>
          )}
        </View>

        {/* Una BARRA de progrés per prova (Pau, 25/11/2026 — opció A): la nota sobre 10,
            el tros del mig punt següent (més clar) i quant temps falta per arribar-hi.
            La ratlla vertical és el 5. */}
        <View style={s.bars}>
          {EXERCISE_KEYS.map(k => {
            const e = currentOfficial(k, scores[k]);   // la que compta: la millor dels últims 30 dies
            const Icon = EXERCISE_ICON[k];
            const tint = EXERCISE_COLOR[k];
            const total = e ? totalSec(k, e) : null;
            const mark = e && barem ? entryMark(k, barem, e) : null;
            const next = mark !== null && mark < 10 && total !== null && barem
              ? secsToMark(k, barem, total, mark + 0.5) : 0;
            // Mitjana dels últims 30 dies: una osca dins la barra (l'objectiu és que toqui la millor)
            const avg = mark !== null && barem ? averageOfficialMark(k, scores[k], barem) : null;
            return (
              <TouchableOpacity key={k} onPress={() => setBaremFor(k)} activeOpacity={0.7}
                accessibilityLabel={`Barem de ${EXERCISE_META[k].label}`}>
                <View style={s.barHead}>
                  <Icon size={15} color={tint} />
                  <Text style={s.barName} numberOfLines={1}>{EXERCISE_META[k].label}</Text>
                  <Text style={s.barTime}>
                    {total !== null ? fmtTime(total) : ''}
                    {/* penalitzacions com a l'historial: el temps que sumen, no «3p» */}
                    {e && e.penalties > 0 ? <Text style={s.barPen}>{` (+${e.penalties * EXERCISE_META[k].penaltySec} s)`}</Text> : null}
                  </Text>
                  <Text style={[s.barMark, { color: mark !== null ? tint : Colors.textMuted }]}>
                    {mark !== null ? fmtMark(mark) : '—'}
                  </Text>
                </View>
                <View style={s.track}>
                  {mark !== null && <View style={[s.fill, { width: `${mark * 10}%`, backgroundColor: tint }]} />}
                  {mark !== null && mark < 10 && (
                    <View style={[s.gap, { left: `${mark * 10}%`, backgroundColor: alpha(tint, 0.3), borderColor: alpha(tint, 0.7) }]} />
                  )}
                  <View style={s.five} />
                  {avg && <View style={[s.avgTick, { left: `${avg.avg * 10}%`, backgroundColor: mix(tint, Colors.bgDark, 0.55) }]} />}
                </View>
                {/* Què falta per al següent mig punt — motiva sense alarmar */}
                {/* La fila es pot tocar (obre el seu barem), sense pista visible: el botó
                    «Barem» de dalt ja ho diu (Pau, 25/11/2026) */}
                <View style={s.hintRow}>
                  {avg ? (
                    <View style={s.avgRow} accessibilityLabel={`Mitjana ${fmtMark(avg.avg)}`}>
                      <IconMathAvg size={12} color={mix(tint, Colors.textMuted, 0.5)} strokeWidth={2.2} />
                      <Text style={s.avgTxt}>{fmtMark(avg.avg)}</Text>
                    </View>
                  ) : <View />}
                  <Text style={[s.barHint, { color: mark === null ? Colors.textMuted : tint }]}>
                    {next > 0 ? `−${next} s → ${fmtMark(mark! + 0.5)}` : mark === null ? 'Sense marca encara' : ' '}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ⓘ Com es calcula, plegat (Pau, 25/11/2026): un toc l'obre i el tanca. Des del
            18/12/2026 al peu de la caixa, i explica també la mitjana de les barres */}
        <TouchableOpacity onPress={() => setInfo(v => !v)} hitSlop={8} activeOpacity={0.7}
          style={[s.infoRow, info && s.infoRowOpen]} accessibilityLabel="Com es calcula la nota">
          <IconInfoCircle size={13} color={Colors.textMuted} style={{ marginTop: 1 }} />
          {info && (
            <View style={s.infoList}>
              <Text style={s.infoTxt}>• Millor marca de la prova durant els últims {CURRENT_WINDOW_DAYS} dies.</Text>
              <Text style={s.infoTxt}>
                • La barra vertical fosca representa la mitjana dels teus últims {CURRENT_WINDOW_DAYS} dies. Com més a prop de l&apos;extrem de la barra, més constant ets.
              </Text>
              {staleProves.map(({ k, date }) => (
                <Text key={k} style={s.infoTxt}>
                  • {EXERCISE_META[k].label}: cap marca en els últims {CURRENT_WINDOW_DAYS} dies, compta l&apos;última ({date.split('-').reverse().join('/')}).
                </Text>
              ))}
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* ── CRONÒMETRE ── — caixa petita: la prova es tria a dins */}
      <TouchableOpacity style={s.crono} onPress={() => router.push('/stopwatch')} activeOpacity={0.8}>
        <View style={s.cronoIcon}>
          <IconStopwatch size={20} color={Colors.orange} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.cronoTitle}>Cronòmetre de prova</Text>
          <Text style={s.cronoSub}>Temps, parcials i penalitzacions en directe</Text>
        </View>
        <IconChevronRight size={18} color={Colors.textMuted} />
      </TouchableOpacity>

      {/* ── GUÀRDIA ── — el teu equip d'entrenament (27/11/2026, Pau). Sense Guàrdia, convida
          a crear-ne una; amb Guàrdia, el botó és ella (nom + membres) i el + per una altra */}
      {myGuardies.length === 0 ? (
        <TouchableOpacity style={s.crono} onPress={() => router.push({ pathname: '/fit/guardia', params: { add: '1' } })} activeOpacity={0.8}>
          <View style={s.cronoIcon}>
            <IconUsersGroup size={20} color={Colors.orange} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.cronoTitle}>Crea el teu Torn</Text>
            <Text style={s.cronoSub}>Entrena en equip i cronometreu-vos entre vosaltres</Text>
          </View>
          <IconChevronRight size={18} color={Colors.textMuted} />
        </TouchableOpacity>
      ) : (
        // Tots els Torns dins d'UNA sola barra (Pau, 27/11/2026): un tros per Torn,
        // separats per una ratlla, i el + al final. Amb un sol Torn es veu com abans
        // Tocar la barra (fora d'un Torn) → la vista de Torns, tots plegats; tocar un Torn → aquell, obert
        <TouchableOpacity style={s.crono} activeOpacity={0.8} onPress={() => router.push('/fit/guardia')}>
          <View style={s.cronoIcon}>
            <IconUsersGroup size={20} color={Colors.orange} />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={s.tornSegs}>
            {myGuardies.map((g, i) => (
              <View key={g.id} style={s.tornSegWrap}>
                {i > 0 && <View style={s.tornSep} />}
                <TouchableOpacity style={[s.tornSeg, myGuardies.length === 1 && { minWidth: 200 }]} activeOpacity={0.7}
                  onPress={() => router.push({ pathname: '/fit/guardia', params: { id: g.id } })}>
                  <Text style={s.cronoTitle} numberOfLines={1}>{g.name}</Text>
                  <Text style={s.cronoSub} numberOfLines={1}>
                    {g.n} {g.n === 1 ? 'membre' : 'membres'}{myGuardies.length === 1 && g.parc ? ` · Parc ${g.parc.name}` : ''}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
          <TouchableOpacity style={s.iconBtn} onPress={() => router.push({ pathname: '/fit/guardia', params: { add: '1' } })} hitSlop={6}>
            <IconPlus size={14} color={Colors.orange} />
          </TouchableOpacity>
        </TouchableOpacity>
      )}

      {/* ── PROGRÉS ── — l'evolució de cada prova, amb els gràfics */}
      <Text style={s.sectionLabel}>PROGRÉS</Text>
      {EXERCISE_KEYS.map(k => (
        <ExerciseSection
          key={k}
          k={k}
          entries={scores[k]}
          barem={barem}
          onAdd={() => router.push({ pathname: '/fit/add-score', params: { ex: k } })}
        />
      ))}

      <BaremModal
        visible={baremFor !== null}
        onClose={() => setBaremFor(null)}
        initialExercise={baremFor ?? 'vegetacio'}
        userBarem={barem}
        latestTotals={Object.fromEntries(
          EXERCISE_KEYS.flatMap(k => { const e = currentOfficial(k, scores[k]); return e ? [[k, totalSec(k, e)]] : []; }),
        )}
      />

      </ScrollView>

      {award && globalMark !== null && (
        <MedalAward color={markColor(globalMark)} label={markTier(globalMark).label} mark={globalMark}
          center={award.center} target={award.target}
          onDone={() => { setAward(null); setAwardPending(false); }} />
      )}

      {acceptedN > 0 && (
        <CelebrationOverlay
          icon={<IconTrophy size={38} color={Colors.orange} />}
          accent={Colors.orange}
          title={acceptedN === 1 ? 'MARCA AFEGIDA!' : `${acceptedN} MARQUES AFEGIDES!`}
          onDone={() => setAcceptedN(0)}
        />
      )}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: FitColors.background },
  scroll: { paddingHorizontal: 16, paddingBottom: 32, gap: 8 },
  sectionLabel: {
    fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5,
    color: Colors.textMuted, paddingHorizontal: 4, paddingTop: 10, paddingBottom: 4,
  },

  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 4, paddingHorizontal: 16, paddingTop: 8 },
  headerIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },

  crono: {
    flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8,
    backgroundColor: FitColors.surface, borderRadius: 14, borderWidth: 1, borderColor: FitColors.border,
    paddingVertical: 12, paddingHorizontal: 14,
  },
  guardiaMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  tornSegs:    { alignItems: 'center' },
  tornSegWrap: { flexDirection: 'row', alignItems: 'center' },
  tornSep:     { width: 1, height: 30, backgroundColor: FitColors.border, marginHorizontal: 12 },
  tornSeg:     { maxWidth: 170, paddingVertical: 2 },
  cronoIcon:  { width: 38, height: 38, borderRadius: 10, backgroundColor: alpha(Colors.orange, 0.12), alignItems: 'center', justifyContent: 'center' },
  cronoTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },
  cronoSub:   { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },

  card: {
    backgroundColor: FitColors.surface, borderRadius: 14,
    borderWidth: 1, borderColor: FitColors.border, padding: 14, gap: 10,
  },
  cardRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  row:     { flexDirection: 'row', alignItems: 'center', gap: 6 },
  medalSpacer: { width: 52 },
  medal:     { width: 34, height: 34, borderRadius: 17, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginLeft: 18, alignSelf: 'center', marginTop: 10 },
  cardLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: Colors.textMuted },
  iconBtn: {
    width: 28, height: 28, borderRadius: 8,
    backgroundColor: alpha(Colors.orange, 0.12),
    alignItems: 'center', justifyContent: 'center',
  },

  kpi: { alignItems: 'center', paddingVertical: 4, gap: 2 },
  kpiValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 3 },
  kpiScore: { fontFamily: 'BarlowCondensed-Bold', fontSize: 52, color: Colors.textMuted, lineHeight: 54 },
  kpiMax:   { fontFamily: 'Barlow-Regular', fontSize: 20, color: Colors.textMuted },
  kpiSub:   { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textDim, textAlign: 'center' },
  // Plegada, la ⓘ va centrada; oberta, a l'esquerra amb el text (Pau, 18/12/2026)
  infoRow:  { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center', gap: 6, marginTop: 6 },
  infoRowOpen: { justifyContent: 'flex-start' },
  infoList: { flexShrink: 1, gap: 4 },
  infoTxt:  { fontFamily: 'Barlow-Regular', fontSize: 11, lineHeight: 15, color: Colors.textMuted },

  bars:     { gap: 12, marginTop: 4 },
  barHead:  { flexDirection: 'row', alignItems: 'center', gap: 6 },
  barName:  { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 13, color: FitColors.text },
  barTime:  { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  barPen:   { color: Colors.error },
  barMark:  { fontFamily: 'BarlowCondensed-Bold', fontSize: 22, minWidth: 32, textAlign: 'right' },
  track:    { height: 10, borderRadius: 5, backgroundColor: alpha(Colors.textMuted, 0.12), marginTop: 4 },
  fill:     { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 5 },
  gap:      { position: 'absolute', top: 0, bottom: 0, width: '5%', borderTopRightRadius: 5, borderBottomRightRadius: 5,
              borderWidth: 1, borderLeftWidth: 0, borderStyle: 'dashed' },
  five:     { position: 'absolute', left: '50%', top: -3, bottom: -3, width: 1.5, backgroundColor: alpha(Colors.textMuted, 0.7) },
  barHint:  { fontFamily: 'Barlow-SemiBold', fontSize: 11, textAlign: 'right' },
  hintRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  avgRow:   { flexDirection: 'row', alignItems: 'center', gap: 4 },
  avgTxt:   { fontFamily: 'Barlow-Medium', fontSize: 11, color: Colors.textMuted },
  // Osca de la mitjana: el to fosc de la prova (el color es posa a la fila)
  avgTick:  { position: 'absolute', top: -2, bottom: -2, width: 3, marginLeft: -1.5, borderRadius: 1.5 },
  baremBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4, height: 28, paddingHorizontal: 9, borderRadius: 8,
    backgroundColor: alpha(Colors.orange, 0.12),
  },
  baremText: { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.orange },

});
