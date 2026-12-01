import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  IconChevronLeft, IconChevronRight, IconTrendingUp, IconTrendingDown, IconMathAvg, IconClockHour4,
} from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { SectionCard } from '@/features/study/components/SectionCard';
import { StartTestButton } from '@/features/study/components/StartTestButton';
import { MOCK_BLOCS, MOCK_TEMES } from '@/features/study/mock';
import {
  historyByTema, temaTotals, temaNoteRaw,
} from '@/features/study/resultsLog';
import { IconSeg } from '@/features/study/components/Filters';
import { InfoTip } from '@/features/study/components/InfoTip';
import type { ScoreMode } from '@/features/study/types';
import { useTestResults } from '@/features/study/hooks/useTestResults';

// Fitxa d'un BLOC (Pau, 01/12/2026) — substitueix el llançador de «Test ràpid»,
// que repetia la pestanya Test. Entrada: tocar un bloc a la targeta Temari.
// Respon «com vaig en aquest bloc?»: per tema, nota (Mitjana o Últim, com a
// Estadístiques), preguntes fetes i % d'encerts. Res d'exàmens passats ni del repàs
// (Pau, 01/12/2026).
// ⚠️ Sense vermell ni taronja (regla «no alarmar»): baixar es diu en gris.

const fmt = (n: number | null) => (n === null ? '—' : n.toFixed(1).replace('.', ','));

export default function BlocScreen() {
  const router = useRouter();
  const { bloc: blocParam } = useLocalSearchParams<{ bloc?: string }>();
  const bloc = MOCK_BLOCS.find(b => b.id === blocParam) ?? MOCK_BLOCS[0];

  const { results } = useTestResults();
  const [mode, setMode] = useState<ScoreMode>('mean');
  const hist     = useMemo(() => historyByTema(results), [results]);
  const totals   = useMemo(() => temaTotals(results), [results]);

  const temes = bloc.temes.map(numero => {
    const h = hist[numero] ?? [];
    const mean3 = temaNoteRaw(h);                       // mitjana dels últims 3
    const all = h.length ? h.reduce((a, b) => a + b, 0) / h.length : null;
    const latest = h.length ? h[h.length - 1] : null;
    const t = totals[numero];
    // Nota segons el filtre. Fletxa, com a Estadístiques: a Mitjana, els últims 3 contra
    // tots (amb més de 3); a Últim, l'últim contra la mitjana dels últims 3 (amb 2+)
    const raw = mode === 'mean' ? mean3 : latest;
    const trend = mode === 'mean'
      ? (mean3 !== null && all !== null && h.length > 3 ? mean3 - all : null)
      : (latest !== null && mean3 !== null && h.length > 1 ? latest - mean3 : null);
    return {
      numero,
      name: MOCK_TEMES[bloc.id]?.find(x => x.numero === numero)?.name ?? `Tema ${numero}`,
      raw, note: raw === null ? null : Math.round(raw * 10) / 10, trend,
      // Preguntes, no tests (Pau): un test pot tenir-ne 3 o 50 d'aquest tema
      questions: t?.total ?? 0,
      encerts: t?.encerts ?? 0,
      accuracy: t?.total ? Math.round((t.encerts / t.total) * 100) : null,
    };
  });

  // Nota del bloc = mitjana de les notes dels temes AMB test (un tema sense test no és
  // un 0, és una absència — mateix criteri que Estadístiques). Segueix el filtre.
  const withNote = temes.filter(t => t.raw !== null);
  const blocNote = withNote.length ? withNote.reduce((a, t) => a + t.raw!, 0) / withNote.length : null;
  const nFets = withNote.length;
  // % d'encerts del bloc: sobre totes les preguntes dels seus temes (en lloc de les
  // «preguntes per examen», que venien dels exàmens passats: Pau, 01/12/2026)
  const qBloc = temes.reduce((n, t) => n + t.questions, 0);
  const blocAcc = qBloc ? Math.round((temes.reduce((n, t) => n + t.encerts, 0) / qBloc) * 100) : null;
  const Icon = bloc.icon;

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      <TouchableOpacity style={s.back} onPress={() => router.back()} activeOpacity={0.7}>
        <IconChevronLeft size={22} color={Colors.textSecondary} />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.head}>
          <View style={[s.headIcon, { backgroundColor: alpha(bloc.color, 0.16) }]}>
            <Icon size={24} color={bloc.color} />
          </View>
          <View style={s.headText}>
            <Text style={s.kicker}>BLOC {bloc.letter} · {bloc.temes.length} TEMES</Text>
            <Text style={s.title}>{bloc.name}</Text>
          </View>
        </View>

        <SectionCard>
          {/* Mitjana · Últim, el mateix filtre i al mateix lloc que a VISIÓ GLOBAL */}
          <View style={s.segRow}>
            <IconSeg<ScoreMode>
              options={[
                { value: 'mean', label: 'Mitjana', icon: IconMathAvg },
                { value: 'latest', label: 'Últim', icon: IconClockHour4 },
              ]}
              value={mode}
              onChange={setMode}
            />
          </View>
          <View style={s.kpiRow}>
            {([
              { value: fmt(blocNote), unit: '/10', label: 'Nota del bloc' },
              { value: String(nFets), unit: `/${bloc.temes.length}`, label: 'Temes amb test' },
              { value: blocAcc === null ? '—' : String(blocAcc), unit: '%', label: 'Encerts' },
            ]).map((kpi, i) => (
              <View key={kpi.label} style={s.kpiCell}>
                {i > 0 && <View style={s.kpiDivider} />}
                <View style={s.kpi}>
                  <View style={s.kpiValueRow}>
                    <Text style={s.kpiValue}>{kpi.value}</Text>
                    <Text style={s.kpiUnit}>{kpi.unit}</Text>
                  </View>
                  <Text style={s.kpiLabel}>{kpi.label}</Text>
                </View>
              </View>
            ))}
          </View>
          <InfoTip text={'Mitjana: els últims 3 tests de cada tema; el bloc, la mitjana dels seus temes fets.\nÚltim: l\'últim test de cada tema.\nUn test de diversos temes dona una nota a cada tema, amb només les seves preguntes.'} />
        </SectionCard>

        <SectionCard label="TEMA A TEMA" right={<Text style={s.colHint}>{mode === 'mean' ? 'NOTA · MITJANA' : 'NOTA · ÚLTIM'}</Text>}>
          <View style={s.list}>
            {temes.map((t, i) => {
              const up = t.trend !== null && t.trend >= 0.05;
              const down = t.trend !== null && t.trend <= -0.05;
              const facts = t.questions
                ? `${t.questions} ${t.questions === 1 ? 'pregunta' : 'preguntes'} · ${t.accuracy} % encerts`
                : 'Sense test';
              return (
                <View key={t.numero}>
                  {i > 0 && <View style={s.rowDivider} />}
                  {/* Tocar el tema obre el temari per llegir-lo */}
                  <TouchableOpacity
                    style={s.row}
                    onPress={() => router.push({ pathname: '/tema', params: { tema: String(t.numero) } })}
                    activeOpacity={0.7}
                  >
                    <View style={s.rowMain}>
                      <View style={s.rowTop}>
                        <Text style={s.rowLabel} numberOfLines={1}>
                          <Text style={s.rowNum}>T{t.numero} · </Text>{t.name}
                        </Text>
                        {up ? <IconTrendingUp size={15} color={Colors.teal} /> : null}
                        {down ? <IconTrendingDown size={15} color={Colors.textMuted} /> : null}
                        <Text style={[s.rowNote, t.note === null && s.rowNoteNone]}>{fmt(t.note)}</Text>
                      </View>
                      <View style={s.track}>
                        <View style={[s.fill, { width: `${(t.note ?? 0) * 10}%`, backgroundColor: bloc.color }]} />
                      </View>
                      <Text style={s.facts}>{facts}</Text>
                    </View>
                    <IconChevronRight size={16} color={Colors.textVeryMuted} />
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        </SectionCard>

        {/* Botó (Pau): porta a la pestanya Test amb el bloc ja triat */}
        <StartTestButton
          label="Fer un test d'aquest bloc"
          onPress={() => router.push({ pathname: '/study/test', params: { bloc: bloc.id } })}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root:   { flex: 1, backgroundColor: Colors.bgDark },
  scroll: { paddingHorizontal: 16, paddingBottom: 32, gap: 10 },
  back:   { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start', marginLeft: 6 },

  head:     { flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 4 },
  headIcon: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  headText: { flex: 1, gap: 1 },
  kicker:   { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 0.6, color: Colors.textMuted },
  title:    { fontFamily: 'Barlow-SemiBold', fontSize: 20, lineHeight: 25, color: Colors.textPrimary },

  kpiRow:      { flexDirection: 'row', alignItems: 'center' },
  kpiCell:     { flex: 1, flexDirection: 'row', alignItems: 'center' },
  kpi:         { flex: 1, alignItems: 'center', gap: 2 },
  kpiDivider:  { width: 1, height: 30, backgroundColor: Colors.border },
  kpiValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 2 },
  kpiValue:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 30, lineHeight: 32, color: Colors.teal },
  kpiUnit:     { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  kpiLabel:    { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textMuted },

  list:       { gap: 0 },
  rowDivider: { height: 1, backgroundColor: Colors.border, marginHorizontal: -14 },
  row:        { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 11 },
  rowMain:    { flex: 1, gap: 6 },
  rowTop:     { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rowLabel:   { flex: 1, fontFamily: 'Barlow-Medium', fontSize: 14, color: Colors.textPrimary },
  rowNum:     { fontFamily: 'Barlow-SemiBold', color: Colors.textMuted },
  rowNote:    { minWidth: 30, textAlign: 'right', fontFamily: 'BarlowCondensed-Bold', fontSize: 20, lineHeight: 22, color: Colors.textPrimary },
  rowNoteNone: { color: Colors.textVeryMuted },
  track:      { height: 4, borderRadius: 2, backgroundColor: Colors.border, overflow: 'hidden' },
  fill:       { height: 4, borderRadius: 2 },
  facts:      { fontFamily: 'Barlow-Regular', fontSize: 11.5, lineHeight: 15, color: Colors.textMuted },

  segRow:  { alignItems: 'center', marginTop: -4, marginBottom: -2 },
  colHint: { fontFamily: 'Barlow-SemiBold', fontSize: 9.5, letterSpacing: 0.6, color: Colors.textVeryMuted },
});
