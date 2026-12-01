import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  IconChevronLeft, IconChevronRight, IconTrendingUp, IconTrendingDown,
} from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { SectionCard } from '@/features/study/components/SectionCard';
import { StartTestButton } from '@/features/study/components/StartTestButton';
import { MOCK_BLOCS, MOCK_TEMES } from '@/features/study/mock';
import {
  historyByTema, temaTotals, temaNote, temaNoteRaw,
} from '@/features/study/resultsLog';
import { buildExamStats } from '@/features/study/examStats';
import { useTestResults } from '@/features/study/hooks/useTestResults';

// Fitxa d'un BLOC (Pau, 01/12/2026) — substitueix el llançador de «Test ràpid»,
// que repetia la pestanya Test. Entrada: tocar un bloc a la targeta Temari.
// Respon «com vaig en aquest bloc?»: per tema, nota (última + mitjana), volum,
// encerts i quantes preguntes en cauen per examen. (El repàs NO hi va: Pau, 01/12.)
// ⚠️ Sense vermell ni taronja (regla «no alarmar»): baixar es diu en gris.

const fmt = (n: number | null) => (n === null ? '—' : n.toFixed(1).replace('.', ','));
// «Cau un 1,8 %» no s'entenia (Pau): es diu en preguntes d'un examen de 70 (bases 81/26)
const EXAM_N = 70;
const perExam = (pct: number) => {
  const n = (pct * EXAM_N) / 100;
  return n >= 10 ? String(Math.round(n)) : n.toFixed(1).replace('.', ',').replace(',0', '');
};

export default function BlocScreen() {
  const router = useRouter();
  const { bloc: blocParam } = useLocalSearchParams<{ bloc?: string }>();
  const bloc = MOCK_BLOCS.find(b => b.id === blocParam) ?? MOCK_BLOCS[0];

  const { results } = useTestResults();
  const hist     = useMemo(() => historyByTema(results), [results]);
  const totals   = useMemo(() => temaTotals(results), [results]);
  const exam     = useMemo(() => buildExamStats(MOCK_BLOCS), []);
  const examBloc = exam.blocs.find(b => b.blocId === bloc.id);

  const temes = bloc.temes.map(numero => {
    const h = hist[numero] ?? [];
    const last = temaNote(h);   // mitjana dels últims 3
    const avg = h.length ? h.reduce((a, b) => a + b, 0) / h.length : null;
    const t = totals[numero];
    return {
      numero,
      name: MOCK_TEMES[bloc.id]?.find(x => x.numero === numero)?.name ?? `Tema ${numero}`,
      last, avg, raw: temaNoteRaw(h),
      // fletxa: els últims 3 contra tots (només si n'hi ha més de 3, si no són el mateix)
      trend: last !== null && avg !== null && h.length > 3 ? last - avg : null,
      tests: t?.tests ?? 0,
      accuracy: t?.total ? Math.round((t.encerts / t.total) * 100) : null,
      freq: examBloc?.temes.find(x => x.numero === numero),
    };
  });

  // Nota del bloc = mitjana de les últimes notes dels temes AMB test (un tema sense
  // test no és un 0, és una absència — mateix criteri que Estadístiques).
  const withNote = temes.filter(t => t.raw !== null);
  const blocNote = withNote.length ? withNote.reduce((a, t) => a + t.raw!, 0) / withNote.length : null;
  const nFets = withNote.length;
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
          <View style={s.kpiRow}>
            {([
              { value: fmt(blocNote), unit: '/10', label: 'Nota del bloc' },
              { value: String(nFets), unit: `/${bloc.temes.length}`, label: 'Temes amb test' },
              { value: examBloc?.hasHistory ? `≈${perExam(examBloc.pct)}` : '—', unit: `/${EXAM_N}`, label: 'Preguntes per examen' },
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
        </SectionCard>

        <SectionCard label="TEMA A TEMA" right={<Text style={s.colHint}>NOTA · ÚLTIMS 3</Text>}>
          <View style={s.list}>
            {temes.map((t, i) => {
              const up = t.trend !== null && t.trend >= 0.05;
              const down = t.trend !== null && t.trend <= -0.05;
              const facts = [
                t.tests ? `${t.tests} ${t.tests === 1 ? 'test' : 'tests'}` : 'Sense test',
                t.accuracy !== null ? `${t.accuracy} % encerts` : null,
                t.freq ? (t.freq.hasHistory ? `≈${perExam(t.freq.pct)} preg. per examen` : 'mai ha sortit a examen') : null,
              ].filter(Boolean).join(' · ');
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
                        <Text style={[s.rowNote, t.last === null && s.rowNoteNone]}>{fmt(t.last)}</Text>
                      </View>
                      <View style={s.track}>
                        <View style={[s.fill, { width: `${(t.last ?? 0) * 10}%`, backgroundColor: bloc.color }]} />
                      </View>
                      <Text style={s.facts}>
                        {facts}
                        {t.avg !== null && t.tests > 3 ? ` · de tots ${fmt(t.avg)}` : ''}
                      </Text>
                    </View>
                    <IconChevronRight size={16} color={Colors.textVeryMuted} />
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        </SectionCard>

        {/* Què vol dir cada cosa (Pau no entenia «dominat» ni el %) */}
        <View style={s.legendBox}>
          <Text style={s.legend}>
            <Text style={s.legendStrong}>Nota del tema:</Text> la mitjana dels teus últims 3 tests del tema (amb la
            penalització de l&apos;examen). Si n&apos;has fet més, la fletxa diu si vas millor o pitjor que la mitjana de tots.
          </Text>
          <Text style={s.legend}>
            <Text style={s.legendStrong}>Nota del bloc:</Text> la mitjana de les notes dels temes que ja has fet
            (els que no has tocat no compten com un 0).
          </Text>
          <Text style={s.legend}>
            <Text style={s.legendStrong}>Preguntes per examen:</Text> quantes en surten de mitjana en un examen de {EXAM_N},
            segons les 6 últimes convocatòries (2019–2025).
          </Text>
        </View>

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

  colHint: { fontFamily: 'Barlow-SemiBold', fontSize: 9.5, letterSpacing: 0.6, color: Colors.textVeryMuted },
  legendBox:    { gap: 6, paddingHorizontal: 4, paddingBottom: 4 },
  legend:       { fontFamily: 'Barlow-Regular', fontSize: 11.5, lineHeight: 16, color: Colors.textMuted },
  legendStrong: { fontFamily: 'Barlow-SemiBold', color: Colors.textSecondary },
});
