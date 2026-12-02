import { useMemo, useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ModuleMark } from '@/features/onboarding/components/ServiceIcons';
import { Colors } from '@/core/theme/colors';
import { ProgresoCard } from '@/features/study/components/ProgresoCard';
import { EinesCard } from '@/features/study/components/EinesCard';
import { TemarioCard } from '@/features/study/components/TemarioCard';
import { AddHoursModal } from '@/features/study/components/AddHoursModal';
import { TimerModal } from '@/features/study/components/TimerModal';
import { useRouter } from 'expo-router';
import { MOCK_BLOCS, MOCK_TEMES } from '@/features/study/mock';
import { testAverage, simulacreAverage, questionsStats, blocsWithProgress, buildPersonalStats } from '@/features/study/resultsLog';
import { useTestResults } from '@/features/study/hooks/useTestResults';
import { getProfile, profileFromSession } from '@/features/study/profileService';
import { useStudyHours } from '@/features/study/hooks/useStudyHours';
import type { StudyStats } from '@/features/study/types';

export default function StudyPage() {
  const router = useRouter();
  const [addOpen,   setAddOpen]   = useState(false);
  const [timerOpen, setTimerOpen] = useState(false);

  // Horas, semana y racha salen del log de horas; las medias de notas, del log
  // de resultados. Todo real: ya no queda nada mock en esta pantalla.
  const { stats: hours, goalHours, add } = useStudyHours();
  const { results } = useTestResults();

  // El perfil d'Estudi (user:profile) surt del compte: el test el fa servir per
  // atribuir les sessions. Si el dispositiu encara no el té, es pren de la sessió.
  useEffect(() => {
    void (async () => { if (!(await getProfile())) await profileFromSession(); })();
  }, []);

  const stats = useMemo<StudyStats>(() => ({
    ...hours,
    goalHours,
    testAvg: testAverage(results),
    simulacroAvg: simulacreAverage(results),
    weekQuestions:  questionsStats(results).week,
    totalQuestions: questionsStats(results).total,
  }), [hours, goalHours, results]);

  // Los tiles del Temari llevan la nota y los temes vistos REALES del usuario.
  const blocs = useMemo(() => blocsWithProgress(MOCK_BLOCS, results), [results]);
  // Per a la vista «Temes» de la targeta Temari: última nota de cada un dels 34
  const temes = useMemo(() => buildPersonalStats(
    MOCK_BLOCS, results, (b, n) => MOCK_TEMES[b.id]?.find(t => t.numero === n)?.name ?? `Tema ${n}`,
  ).temes, [results]);

  return (
    <SafeAreaView style={s.root} edges={['top']}>

      {/* header — la X de OpoNex con el brazo de Study encendido */}
      <View style={s.header}>
        <View style={s.headerIcon}>
          <ModuleMark module="study" size={42} />
        </View>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <ProgresoCard
          stats={stats}
          onOpenHours={() => router.push('/study/hours')}
          onAddHours={() => setAddOpen(true)}
        />
        <EinesCard
          todayHours={stats.todayHours}
          onOpenTimer={() => setTimerOpen(true)}
        />
        <TemarioCard blocs={blocs} temes={temes} />
      </ScrollView>

      <AddHoursModal
        visible={addOpen}
        todayHours={stats.todayHours}
        onClose={() => setAddOpen(false)}
        onAdd={(h, tema) => add(h, 'manual', tema)}
      />

      {/* només configura: en començar salta a /focus, que és qui cronometra i registra */}
      <TimerModal visible={timerOpen} onClose={() => setTimerOpen(false)} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root:   { flex: 1, backgroundColor: Colors.bgDark },
  scroll: { paddingHorizontal: 16, paddingBottom: 32, gap: 6 },

  // 'center': sin el chip de racha el icono ya no necesita espaciador que lo equilibre
  header:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 4, paddingHorizontal: 16, paddingTop: 8 },
  // sin fondo: la X sola codifica el módulo (el chip de color lo decía dos veces)
  headerIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
});
