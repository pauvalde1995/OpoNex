import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { IconChevronRight, IconClipboardCheck } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme';
import { StudyIcon } from '@/features/onboarding/components/ServiceIcons';
import { STUDY_SUBJECTS } from '@/features/fit/planner';
import { fmtMark } from '@/features/fit/types';
import { testAverage, recentNotes, weakestTema, questionsStats, type TestResult } from '../resultsLog';

// Caixa d'ESTUDI de l'Inici (Pau, 29/11/2026). Les hores ja surten al hero: aquí, COM
// estàs (nota dels tests sobre quantes preguntes) i QUÈ et toca (el tema més fluix, amb
// un test ràpid). El tema fluix va en neutre: res de vermell (no alarmar)
const QUICK_N = 10;
const tint = Colors.teal;
const fmtInt = (n: number) => n.toLocaleString('ca-ES');

export function HomeStudyCard({ results }: { results: TestResult[] }) {
  const router = useRouter();
  const avg = testAverage(results);
  const notes = recentNotes(results);
  const lo = Math.min(...notes), hi = Math.max(...notes);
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
      {/* Nota dels tests + sobre quantes preguntes (el número que creix cada dia) */}
      <View style={s.markRow}>
        <Text style={s.label}>Tests</Text>
        <Text style={[s.big, { color: avg === null ? Colors.textMuted : tint }]}>{avg === null ? '—' : fmtMark(avg)}</Text>
      </View>
      <Text style={s.sub} numberOfLines={1}>
        <Text style={s.subStrong}>{fmtInt(q.total)}</Text> {q.total === 1 ? 'pregunta' : 'preguntes'}{q.week > 0 ? ` · +${fmtInt(q.week)} setm.` : ''}
      </Text>

      {/* Minigràfica: els últims 10 tests (alçada = nota) */}
      <View style={s.spark}>
        {notes.length === 0
          ? <View style={s.sparkEmpty} />
          : notes.map((n, i) => (
            <View key={i} style={[s.sparkBar, {
              // escala entre la pitjor i la millor (amb 0–10 totes semblaven iguals)
              height: `${hi > lo ? 20 + (80 * (n - lo)) / (hi - lo) : 60}%`,
              backgroundColor: alpha(tint, i === notes.length - 1 ? 1 : 0.45),
            }]} />
          ))}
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
  spark:      { height: 26, flexDirection: 'row', alignItems: 'flex-end', gap: 3 },
  sparkBar:   { flex: 1, borderRadius: 2 },
  sparkEmpty: { flex: 1, height: 2, borderRadius: 1, backgroundColor: Colors.divider },
  weak:       { gap: 5 },
  weakRow:    { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  weakTema:   { flex: 1, fontFamily: 'Barlow-Medium', fontSize: 12, color: Colors.textSecondary },
  weakNota:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 16, color: Colors.textSecondary },
});
