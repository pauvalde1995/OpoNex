import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { IconChevronRight, IconClipboardCheck } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme';
import { StudyIcon } from '@/features/onboarding/components/ServiceIcons';
import { STUDY_SUBJECTS } from '@/features/fit/planner';
import { fmtMark } from '@/features/fit/types';
import { testAverage, simulacreAverage, weakestTema, questionsStats, type TestResult } from '../resultsLog';

// Caixa d'ESTUDI de l'Inici (Pau, 29/11/2026). Les hores ja surten al hero: aquí, COM
// estàs (nota dels tests sobre quantes preguntes) i QUÈ et toca (el tema més fluix, amb
// un test ràpid). El tema fluix va en neutre: res de vermell (no alarmar)
const QUICK_N = 10;
const tint = Colors.teal;
const fmtInt = (n: number) => n.toLocaleString('ca-ES');

export function HomeStudyCard({ results }: { results: TestResult[] }) {
  const router = useRouter();
  // Les dues notes de VISIÓ GLOBAL (Estadístiques, «Mitjana»): tests per tema i simulacres
  const marks = [
    { label: 'Tests', value: testAverage(results) },
    { label: 'Simulacres', value: simulacreAverage(results) },
  ];
  const q = questionsStats(results);
  const weak = weakestTema(results);
  const weakTitle = weak ? STUDY_SUBJECTS.find(t => t.num === weak.tema)?.title ?? '' : '';

  return (
    <TouchableOpacity style={s.card} activeOpacity={0.85} onPress={() => router.push('/study')}>
      <View style={s.head}>
        <View style={s.titleRow}>
          <StudyIcon size={15} color={tint} />
          <Text style={[s.title, { color: tint }]}>ESTUDI</Text>
        </View>
        <IconChevronRight size={11} color={Colors.textVeryMuted} />
      </View>

      {/* Bloc de dalt d'ALÇADA FIXA, igual que a la caixa d'Entrenament: les dues ratlles
          divisòries queden alineades (Pau, 29/11/2026) */}
      <View style={s.top}>
      {/* Tests i simulacres, com a Estadístiques (Pau, 01/12/2026). La minigràfica dels
          últims 10 tests, fora: eren notes soltes i podia pujar mentre la nota baixava */}
      <View style={s.marks}>
        {marks.map((m, i) => (
          <View key={m.label} style={[s.markCell, i > 0 && s.markCellSep]}>
            <Text style={s.label}>{m.label}</Text>
            <Text style={[s.big, { color: m.value === null ? Colors.textMuted : tint }]}>{m.value === null ? '—' : fmtMark(m.value)}</Text>
          </View>
        ))}
      </View>
      {/* «+32 setm.» es llegia com «32 setmanes» (Pau): total de preguntes contestades i,
          a sota, quantes d'aquesta setmana */}
      <View>
        <Text style={s.sub} numberOfLines={1}>
          <Text style={s.subStrong}>{fmtInt(q.total)}</Text> {q.total === 1 ? 'pregunta contestada' : 'preguntes contestades'}
        </Text>
        {q.week > 0 ? <Text style={s.sub} numberOfLines={1}>+{fmtInt(q.week)} aquesta setmana</Text> : null}
      </View>
      </View>

      <View style={s.divider} />

      {/* El repte: el tema més fluix → test ràpid d'aquell tema */}
      {weak ? (
        <View style={s.weak}>
          <Text style={s.label}>Més fluix</Text>
          <View style={s.weakRow}>
            <Text style={s.weakTema} numberOfLines={1}>
              <Text style={{ color: tint }}>T{weak.tema}</Text> {weakTitle}
            </Text>
            <Text style={s.weakNota}>{fmtMark(weak.nota)}</Text>
          </View>
          <TouchableOpacity style={s.btn} activeOpacity={0.8}
            onPress={() => router.push({ pathname: '/test-run', params: { n: String(QUICK_N), sucre: '0', temes: String(weak.tema) } })}>
            <IconClipboardCheck size={14} color={tint} />
            <Text style={[s.btnTxt, { color: tint }]}>Test ràpid</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={s.weak}>
          <Text style={s.hint}>Fes tests per saber quin tema et costa més</Text>
          <TouchableOpacity style={s.btn} activeOpacity={0.8}
            onPress={() => router.push({ pathname: '/test-run', params: { n: String(QUICK_N), sucre: '0' } })}>
            <IconClipboardCheck size={14} color={tint} />
            <Text style={[s.btnTxt, { color: tint }]}>Test ràpid</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
}

export const homeCardStyles = StyleSheet.create({
  card:      { flex: 1, backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 10, paddingVertical: 10, gap: 6 },
  head:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titleRow:  { flexDirection: 'row', alignItems: 'center', gap: 5 },
  title:     { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5 },
  markRow:   { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 2 },
  label:     { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 0.5, textTransform: 'uppercase', color: Colors.textMuted },
  big:       { fontFamily: 'BarlowCondensed-Bold', fontSize: 30, lineHeight: 32 },
  sub:       { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  subStrong: { fontFamily: 'Barlow-SemiBold', color: Colors.textSecondary },
  divider:   { height: 1, backgroundColor: Colors.divider },
  top:       { height: 96, justifyContent: 'space-between' },
  hint:      { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  btn:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, borderRadius: 8, paddingVertical: 6, backgroundColor: Colors.surfaceSunken },
  btnTxt:    { fontFamily: 'Barlow-SemiBold', fontSize: 12 },
});

const s = StyleSheet.create({
  ...homeCardStyles,
  marks:       { flexDirection: 'row', marginTop: 4 },
  markCell:    { flex: 1, gap: 2 },
  markCellSep: { borderLeftWidth: 1, borderLeftColor: Colors.divider, paddingLeft: 8 },
  weak:       { gap: 5 },
  weakRow:    { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  weakTema:   { flex: 1, fontFamily: 'Barlow-Medium', fontSize: 12, color: Colors.textSecondary },
  weakNota:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 16, color: Colors.textSecondary },
});
