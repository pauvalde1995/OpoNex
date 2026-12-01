import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { IconChevronLeft, IconArrowsSort, IconClockHour4, IconMathAvg, IconStack2, IconTrendingUp, IconTrendingDown } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { SectionCard } from '@/features/study/components/SectionCard';
import { Dropdown } from '@/features/study/components/Dropdown';
import { StatBar } from '@/features/study/components/StatBar';
import { FilterTabs, IconSeg } from '@/features/study/components/Filters';
import {
  buildPersonalStats, buildUserTestStats, recentNotes, recentSimulacreNotes,
  testAverage, simulacreAverage, scoringCounts, accuracyTrend, timePerQuestion, EXAM_MINUTES,
} from '@/features/study/resultsLog';
import { useTestResults } from '@/features/study/hooks/useTestResults';
import { MOCK_BLOCS, MOCK_TEMES } from '@/features/study/mock';
import type {
  ScoreMode, ScoreSort, StatGroupBy, TemaScore,
} from '@/features/study/types';

const TEAL = Colors.teal;

const SORT_LABELS: Record<ScoreSort, string> = { desc: 'Millor nota', asc: 'Pitjor nota' };
const SORT_BY_LABEL = (label: string): ScoreSort => (label === SORT_LABELS.asc ? 'asc' : 'desc');


// «Mitjana · Últim», amb l'aspecte del «Millor · Mitjana» de Fit. Mitjana = últims 3.
const kindSeg = (value: ScoreMode, onChange: (m: ScoreMode) => void) => (
  <IconSeg<ScoreMode>
    options={[
      { value: 'mean', label: 'Mitjana', icon: IconMathAvg },
      { value: 'latest', label: 'Últim', icon: IconClockHour4 },
    ]}
    value={value}
    onChange={onChange}
  />
);

const blocById = (id: string) => MOCK_BLOCS.find(b => b.id === id)!;
const fmt = (n: number | null) => (n === null ? '—' : n.toFixed(1).replace('.', ','));

// Estadísticas de Study. Dos vistas conmutadas arriba:
//   PERSONAL — KPI generales + nota por bloc/tema (última o media, con tendencia).
//   OFICIAL  — cuánto pesa cada bloc/tema en las convocatorias elegidas.
// Ambas comparten granularidad bloc/tema y la misma fila-barra (StatBar).
export default function StudyStatsScreen() {
  const router = useRouter();

  const [groupBy, setGroupBy] = useState<StatGroupBy>('bloc');
  const [mode,    setMode]    = useState<ScoreMode>('mean');
  const [kindMode, setKindMode] = useState<ScoreMode>('mean');   // filtre de TESTS I SIMULACRES
  const [sort,    setSort]    = useState<ScoreSort>('desc');
  const [openId,  setOpenId]  = useState<string | null>(null);   // bloc desplegado

  // Notas y KPIs salen del registro LOCAL de resultados, no de un mock.
  const { results } = useTestResults();
  const temaName = (b: typeof MOCK_BLOCS[number], n: number) =>
    MOCK_TEMES[b.id]?.find(t => t.numero === n)?.name ?? `Tema ${n}`;

  const personal = useMemo(() => buildPersonalStats(MOCK_BLOCS, results, temaName), [results]);
  const userStats = useMemo(() => buildUserTestStats(results), [results]);
  // Tests i simulacres per separat (Pau, 01/12/2026): són dues proves diferents
  // i barrejar-les amagava com vas en cadascuna.
  const kinds = useMemo(() => {
    const c = scoringCounts(results);
    return [
      // Tests: mitjana de les notes de cada tema (cadascuna, dels seus últims 3).
      // Simulacres: els últims 3. Amb «Últim», l'últim de cada tema / l'últim simulacre.
      { key: 'test', label: 'TESTS', avg: testAverage(results, kindMode), notes: recentNotes(results), count: c.tests,
        sub: kindMode === 'mean' ? 'per tema, últims 3' : "per tema, l'últim" },
      { key: 'sim', label: 'SIMULACRES', avg: simulacreAverage(results, kindMode), notes: recentSimulacreNotes(results), count: c.simulacres,
        sub: kindMode === 'mean' ? 'mitjana dels últims 3' : "l'últim" },
    ];
  }, [results, kindMode]);
  const tpq = useMemo(() => timePerQuestion(results), [results]);

  const acc = useMemo(() => accuracyTrend(results), [results]);
  const accDelta = acc.all !== null && acc.recent !== null ? acc.recent - acc.all : null;

  const groupControl = (
    <FilterTabs<StatGroupBy>
      icon={IconStack2}
      options={[{ value: 'bloc', label: 'Blocs' }, { value: 'tema', label: 'Temes' }]}
      value={groupBy}
      onChange={setGroupBy}
    />
  );

  // ── vista PERSONAL ──
  // La nota mostrada depende del modo; la barra se llena sobre 10 (escala
  // absoluta: aquí un 5 SIEMPRE se ve como medio, no relativo al mejor bloc).
  type Scored = { last: number | null; avg: number | null; latest: number | null };
  // «Mitjana» = els últims 3 de cada tema (`last`) · «Últim» = l'últim test (`latest`)
  const scoreOf = (x: Scored) => (mode === 'mean' ? x.last : x.latest);
  // tendencia = últims 3 − tots. Només té sentit mirant la mitjana.
  const trendOf = (x: Scored) =>
    mode === 'mean' && x.last !== null && x.avg !== null ? x.last - x.avg : null;

  function sortByScore<T extends Scored>(items: T[]): T[] {
    // sin nota siempre al final, en ambos sentidos: no son "un 0"
    return [...items].sort((a, b) => {
      const sa = scoreOf(a), sb = scoreOf(b);
      if (sa === null && sb === null) return 0;
      if (sa === null) return 1;
      if (sb === null) return -1;
      return sort === 'desc' ? sb - sa : sa - sb;
    });
  }

  const personalRows = useMemo(() => {
    if (groupBy === 'tema') return sortByScore(personal.temes);
    return sortByScore(personal.blocs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [personal, groupBy, mode, sort]);

  function renderTema(tema: TemaScore, compact: boolean) {
    const score = scoreOf(tema);
    return (
      <StatBar
        key={tema.numero}
        color={blocById(tema.blocId).color}
        icon={compact ? undefined : blocById(tema.blocId).icon}
        label={`T${String(tema.numero).padStart(2, '0')} · ${tema.name}`}
        value={fmt(score)}
        fillPct={score === null ? 0 : score * 10}
        trend={trendOf(tema)}
        compact={compact}
        onPress={() => router.push({ pathname: '/study/bloc', params: { bloc: tema.blocId } })}
      />
    );
  }

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      {/* Només les TEVES notes. «Què va caure als exàmens passats» viu a la targeta
          Temari (Pau, 01/12/2026). */}
      <TouchableOpacity style={s.back} onPress={() => router.back()} activeOpacity={0.7}>
        <IconChevronLeft size={22} color={Colors.textSecondary} />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

        <>
            {/* Tests i simulacres: mitjana (últims 3) + les últimes 10 notes */}
            <SectionCard label="TESTS I SIMULACRES" right={kindSeg(kindMode, setKindMode)}>
              <View style={s.kindRow}>
                {kinds.map((k, i) => (
                  <View key={k.key} style={s.kindCell}>
                    {i > 0 && <View style={s.kpiDivider} />}
                    <View style={s.kind}>
                      <Text style={s.kindLabel}>{k.label}</Text>
                      <View style={s.kpiValueRow}>
                        <Text style={s.kpiValue}>{fmt(k.avg)}</Text>
                        <Text style={s.kpiUnit}>/10</Text>
                      </View>
                      <Text style={s.kpiLabel}>{k.count ? k.sub : 'encara cap'}</Text>
                      {k.count ? <Text style={s.kindAll}>{k.count} {k.count === 1 ? 'fet' : 'fets'}</Text> : null}
                      {/* Escala fixa 0–10 amb la ratlla del 5: aquí importa si aproves */}
                      <View style={s.bars}>
                        <View style={s.barsPass} />
                        {k.notes.map((n, j) => (
                          <View key={j} style={[s.bar, {
                            height: `${Math.max(4, n * 10)}%`,
                            backgroundColor: j === k.notes.length - 1 ? TEAL : Colors.surfaceRaised,
                          }]} />
                        ))}
                      </View>
                      <Text style={s.barsCaption}>
                        {k.notes.length ? `Últims ${k.notes.length} · el més nou a la dreta` : ' '}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </SectionCard>

            {/* KPI generales */}
            <SectionCard label="EL TEU RENDIMENT">
              <View style={s.kpiRow}>
                {([
                  { value: `${userStats.accuracy}`, unit: '%',   label: 'Encerts', trend: accDelta },
                  { value: `${userStats.temesSeen}`, unit: `/${userStats.temesTotal}`, label: 'Temes vistos', trend: null },
                  // Temps per pregunta (Pau, 01/12/2026) en comptes del total de preguntes
                  { value: tpq ? `${tpq.sec}` : '—', unit: 's', label: 'Per pregunta', trend: null },
                ]).map((kpi, i) => (
                  <View key={kpi.label} style={s.kpiCell}>
                    {i > 0 && <View style={s.kpiDivider} />}
                    <View style={s.kpi}>
                      <View style={s.kpiValueRow}>
                        <Text style={s.kpiValue}>{kpi.value}</Text>
                        <Text style={s.kpiUnit}>{kpi.unit}</Text>
                      </View>
                      <Text style={s.kpiLabel}>{kpi.label}</Text>
                      {/* Encerts: puja o baixa? Els últims 3 tests contra tots. Gris si baixa (no alarmar) */}
                      {kpi.trend !== null && Math.abs(kpi.trend) >= 1 ? (
                        <View style={s.trendRow}>
                          {kpi.trend > 0
                            ? <IconTrendingUp size={12} color={TEAL} />
                            : <IconTrendingDown size={12} color={Colors.textMuted} />}
                          <Text style={[s.trendTxt, kpi.trend > 0 && { color: TEAL }]}>
                            {kpi.trend > 0 ? '+' : '−'}{Math.abs(kpi.trend)} als últims 3
                          </Text>
                        </View>
                      ) : null}
                    </View>
                  </View>
                ))}
              </View>
              {tpq ? (
                <Text style={s.examTime}>
                  A aquest ritme, l&apos;examen (77 preguntes) et duria{' '}
                  <Text style={[s.examTimeNum, tpq.examMin <= EXAM_MINUTES && { color: TEAL }]}>≈{tpq.examMin} min</Text>
                  {' '}de {EXAM_MINUTES}.
                </Text>
              ) : null}
              <View style={s.divider} />
              <Text style={s.footnote}>
                {userStats.testsDone} tests i simulacres · sense els de sucre ni els deixats a mitges
              </Text>
            </SectionCard>

            {/* Nota por bloc/tema */}
            <SectionCard
              label="LA TEVA NOTA"
              right={
                <Dropdown
                  value={SORT_LABELS[sort]}
                  options={[SORT_LABELS.desc, SORT_LABELS.asc]}
                  onChange={label => setSort(SORT_BY_LABEL(label))}
                  icon={IconArrowsSort}
                  transparent
                />
              }
            >
              {/* granularidad a la izquierda; qué nota se muestra, como filtro discreto */}
              <View style={s.controls}>
                {groupControl}
                {/* Com es llegeix la nota: com el «Millor · Mitjana» de Fit */}
                {kindSeg(mode, setMode)}
              </View>

              <Text style={s.note}>
                {mode === 'mean'
                  ? 'Mitjana dels teus últims 3 tests de cada tema. La fletxa diu si vas millor o pitjor que la mitjana de tots. El bloc és la mitjana dels seus temes fets.'
                  : "La nota de l'últim test de cada tema. El bloc és la mitjana dels seus temes fets."}
              </Text>
              <View style={s.divider} />

              <View style={s.list}>
                {groupBy === 'tema'
                  ? (personalRows as TemaScore[]).map(tema => renderTema(tema, false))
                  : personal.blocs.length === 0 ? null : sortByScore(personal.blocs).map(bloc => {
                      const b = blocById(bloc.blocId);
                      const score = scoreOf(bloc);
                      return (
                        <StatBar
                          key={bloc.blocId}
                          color={b.color}
                          icon={b.icon}
                          label={b.name}
                          value={fmt(score)}
                          fillPct={score === null ? 0 : score * 10}
                          trend={trendOf(bloc)}
                          note={bloc.tests === 0 ? 'sense test' : undefined}
                          expanded={openId === bloc.blocId}
                          onToggle={() => setOpenId(id => (id === bloc.blocId ? null : bloc.blocId))}
                        >
                          {sortByScore(bloc.temes).map(tema => renderTema(tema, true))}
                        </StatBar>
                      );
                    })}
              </View>
            </SectionCard>
        </>

      </ScrollView>

    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root:   { flex: 1, backgroundColor: Colors.bgDark },
  scroll: { paddingHorizontal: 16, paddingBottom: 32, gap: 6 },
  back:   { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' },


  kpiRow:      { flexDirection: 'row', alignItems: 'center' },
  kpiCell:     { flex: 1, flexDirection: 'row', alignItems: 'center' },
  kpi:         { flex: 1, alignItems: 'center', gap: 2 },
  kpiDivider:  { width: 1, height: 30, backgroundColor: Colors.border },
  kpiValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 2 },
  kpiValue:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 30, lineHeight: 32, color: TEAL },
  kpiUnit:     { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  kpiLabel:    { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textMuted },

  // margen negativo = ancho completo de la card (compensa el padding 14 del SectionCard)
  divider:  { height: 1, backgroundColor: Colors.border, marginVertical: 2, marginHorizontal: -14 },
  footnote: { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textVeryMuted, textAlign: 'center' },
  note:     { fontFamily: 'Barlow-Regular', fontSize: 11, lineHeight: 15, color: Colors.textMuted },

  // zIndex: el menú del filtro debe flotar sobre la lista de barras de abajo
  controls:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, zIndex: 20 },
  examTime:     { fontFamily: 'Barlow-Regular', fontSize: 11.5, lineHeight: 16, color: Colors.textMuted, textAlign: 'center' },
  examTimeNum:  { fontFamily: 'Barlow-SemiBold', color: Colors.textSecondary },

  list:     { gap: 2 },

  kindRow:     { flexDirection: 'row', alignItems: 'stretch' },
  kindCell:    { flex: 1, flexDirection: 'row', alignItems: 'center' },
  kind:        { flex: 1, alignItems: 'center', gap: 3, paddingHorizontal: 8 },
  kindAll:     { fontFamily: 'Barlow-Regular', fontSize: 10.5, color: Colors.textMuted },
  trendRow:    { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 1 },
  trendTxt:    { fontFamily: 'Barlow-SemiBold', fontSize: 9.5, color: Colors.textMuted },
  kindLabel:   { fontFamily: 'Barlow-SemiBold', fontSize: 10.5, letterSpacing: 0.6, color: Colors.textMuted },
  bars:        { alignSelf: 'stretch', height: 54, marginTop: 6, flexDirection: 'row', alignItems: 'flex-end', gap: 3 },
  barsPass:    { position: 'absolute', left: 0, right: 0, bottom: '50%', borderTopWidth: 1, borderStyle: 'dashed', borderColor: Colors.border },
  bar:         { flex: 1, maxWidth: 14, borderRadius: 2 },
  barsCaption: { fontFamily: 'Barlow-Regular', fontSize: 9.5, color: Colors.textVeryMuted },
});
