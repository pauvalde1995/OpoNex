import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  IconChevronLeft, IconMinus, IconPlus, IconClock, IconHourglass, IconRepeat,
  IconPencilPlus, IconClipboardCheck, IconCalendarCheck, IconBook,
} from '@tabler/icons-react-native';
import * as Haptics from 'expo-haptics';
import { Colors, alpha } from '@/core/theme/colors';
import { DeleteButton } from '@/shared/components/DeleteButton';
import { SectionCard } from '@/features/study/components/SectionCard';
import { SegmentedControl } from '@/features/study/components/SegmentedControl';
import { HoursChart } from '@/features/study/components/HoursChart';
import { useStudyHours } from '@/features/study/hooks/useStudyHours';
import { bucketHours, computeAverages, fmtDuration, GOAL_MAX, GOAL_MIN, isoDate } from '@/features/study/hoursLog';
import { temaLabel } from '@/features/study/blocs';
import type { Granularity, HourSource } from '@/features/study/hoursLog';
import type { TablerIcon } from '@/features/study/types';

const TEAL = Colors.teal;

const GOAL_STEP = 1;

// De dónde salió cada hora — y de qué TIPO de sesión. Que se vea es lo que hace el
// registro auditable: si una sesión se quedó corriendo sola, el usuario la
// reconoce y la borra. 'focus' es legacy (antes no se distinguía el tipo).
const SOURCE_META: Record<HourSource, { icon: TablerIcon; label: string }> = {
  crono:    { icon: IconClock,          label: 'Cronòmetre' },
  timer:    { icon: IconHourglass,      label: 'Temporitzador' },
  pomodoro: { icon: IconRepeat,         label: 'Pomodoro' },
  manual:   { icon: IconPencilPlus,     label: 'Afegit a mà' },
  test:     { icon: IconClipboardCheck, label: 'Test' },
  focus:    { icon: IconClock,          label: 'Sessió' },
  plan:     { icon: IconCalendarCheck,  label: 'Planificació' },
};

const fmtH = (h: number) => `${String(h).replace('.', ',')}h`;

// dd/mm — y "Avui" / "Ahir", que es como el usuario piensa los últimos días
function dayLabel(date: string, today: Date): string {
  const y = new Date(today); y.setDate(y.getDate() - 1);
  if (date === isoDate(today)) return 'Avui';
  if (date === isoDate(y))     return 'Ahir';
  const [, m, d] = date.split('-');
  return `${d}/${m}`;
}

// Estadísticas del TIEMPO de estudio (no de las notas — ésas están en /study/stats).
// Tres cosas y ninguna más: subir el objetivo, ver el volumen, y borrar lo que no
// aplica. El registro es editable a propósito: si el usuario no puede corregir una
// sesión fantasma, deja de fiarse de sus propios números.
export default function StudyHoursPage() {
  const router = useRouter();
  const { log, stats, goalHours, remove, setGoal } = useStudyHours();

  const [gran, setGran] = useState<Granularity>('day');

  const today   = new Date();
  const buckets = useMemo(() => bucketHours(log, gran, today), [log, gran]);      // eslint-disable-line react-hooks/exhaustive-deps
  const avg     = useMemo(() => computeAverages(log, today), [log]);              // eslint-disable-line react-hooks/exhaustive-deps

  // el registro se lee de lo más nuevo a lo más viejo: lo último que hiciste es
  // lo que querrás corregir
  const entries = useMemo(
    () => [...log].reverse(),
    [log],
  );

  const pct = Math.min(100, Math.round((stats.weekHours / goalHours) * 100));
  const testH     = stats.weekTestHours ?? 0;
  const studyOnly = stats.weekStudyOnly ?? stats.weekHours;

  function bumpGoal(delta: number) {
    const next = goalHours + delta;
    if (next < GOAL_MIN || next > GOAL_MAX) return;
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setGoal(next);
  }

  return (
    <SafeAreaView style={s.root} edges={['top']}>
      <View style={s.header}>
        <TouchableOpacity style={s.back} onPress={() => router.back()} hitSlop={10} activeOpacity={0.7}>
          <IconChevronLeft size={22} color={Colors.textMuted} />
        </TouchableOpacity>
        <Text style={s.title}>TEMPS D&apos;ESTUDI</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

        {/* 1. Objetivo semanal — editable aquí, que es donde miras si llegas */}
        <SectionCard label="OBJECTIU SETMANAL">
          <View style={s.goalRow}>
            <TouchableOpacity
              style={[s.stepBtn, goalHours <= GOAL_MIN && s.stepBtnOff]}
              onPress={() => bumpGoal(-GOAL_STEP)}
              activeOpacity={0.8}
            >
              <IconMinus size={18} color={goalHours <= GOAL_MIN ? Colors.textVeryMuted : TEAL} />
            </TouchableOpacity>

            <View style={s.goalCenter}>
              <View style={s.goalValRow}>
                <Text style={s.goalVal}>{goalHours}</Text>
                <Text style={s.goalUnit}>h / setmana</Text>
              </View>
              <Text style={s.goalSub}>
                {fmtH(stats.weekHours)} aquesta setmana · {pct}%
              </Text>
            </View>

            <TouchableOpacity
              style={[s.stepBtn, goalHours >= GOAL_MAX && s.stepBtnOff]}
              onPress={() => bumpGoal(+GOAL_STEP)}
              activeOpacity={0.8}
            >
              <IconPlus size={18} color={goalHours >= GOAL_MAX ? Colors.textVeryMuted : TEAL} />
            </TouchableOpacity>
          </View>

          {/* Partida com a PROGRÉS (Pau, 24/11/2026): estudi ple + tests clar */}
          <View style={s.track}>
            <View style={[s.fill, { width: `${Math.min(100, (studyOnly / goalHours) * 100)}%` as any }]} />
            <View style={[s.fill, s.fillTest, { width: `${Math.max(0, Math.min(100 - (studyOnly / goalHours) * 100, (testH / goalHours) * 100))}%` as any }]} />
          </View>
          <View style={s.splitRow}>
            <View style={s.splitItem}>
              <IconBook size={12} color={TEAL} />
              <Text style={s.splitVal}>{fmtH(Math.round(studyOnly * 10) / 10)}</Text><Text style={s.splitLbl}>Estudi</Text>
            </View>
            <View style={s.splitItem}>
              <IconClipboardCheck size={12} color={alpha(TEAL, 0.6)} />
              <Text style={[s.splitVal, { color: alpha(TEAL, 0.75) }]}>{fmtH(Math.round(testH * 10) / 10)}</Text><Text style={s.splitLbl}>Test</Text>
            </View>
          </View>
        </SectionCard>

        {/* 2. Volumen — por días, semanas o meses */}
        <SectionCard label="VOLUM">
          <SegmentedControl<Granularity>
            options={[
              { value: 'day',   label: 'Dies' },
              { value: 'week',  label: 'Setmanes' },
              { value: 'month', label: 'Mesos' },
            ]}
            value={gran}
            onChange={setGran}
            activeColor={TEAL}
          />
          <View style={s.chartWrap}>
            <HoursChart buckets={buckets} granularity={gran} goalHours={goalHours} />
          </View>

          {/* Medias de RITMO — sobre los días transcurridos desde el primer registro,
              no sobre los días que estudiaste (si no, saltarte una semana te subiría
              la media). Por eso las tres son coherentes entre sí.
              "MITJANA" va una sola vez arriba: repetirla en las tres columnas era
              decir tres veces lo mismo. */}
          <View style={s.divider} />
          <View style={s.kpiHead}>
            <Text style={s.kpiHeadText}>MITJANA</Text>
            {avg.spanDays > 0 && (
              <Text style={s.kpiHeadSub}>sobre {avg.spanDays} {avg.spanDays === 1 ? 'dia' : 'dies'}</Text>
            )}
          </View>
          <View style={s.kpiRow}>
            <View style={s.kpi}>
              <Text style={s.kpiVal}>{fmtH(avg.daily)}</Text>
              <Text style={s.kpiLabel}>DIÀRIA</Text>
            </View>
            <View style={s.vsep} />
            <View style={s.kpi}>
              <Text style={s.kpiVal}>{fmtH(avg.weekly)}</Text>
              <Text style={s.kpiLabel}>SETMANAL</Text>
            </View>
            <View style={s.vsep} />
            <View style={s.kpi}>
              <Text style={s.kpiVal}>{fmtH(avg.monthly)}</Text>
              <Text style={s.kpiLabel}>MENSUAL</Text>
            </View>
          </View>
        </SectionCard>

        {/* 3. Registro — de dónde sale cada hora, y borrado de lo que no aplica */}
        <SectionCard label="REGISTRE">
          {entries.length === 0 ? (
            <Text style={s.empty}>Encara no hi ha hores registrades.</Text>
          ) : (
            entries.map((e, i) => {
              const meta  = SOURCE_META[e.source ?? 'manual'];
              const Icon  = meta.icon;
              const first = i === 0 || entries[i - 1].date !== e.date;
              return (
                <View key={e.id ?? `${e.date}-${i}`}>
                  {first && <Text style={s.dayHead}>{dayLabel(e.date, today)}</Text>}
                  <View style={s.entry}>
                    <Icon size={15} color={Colors.textDim} />
                    <View style={s.entryText}>
                      <Text style={s.entrySource}>{meta.label}</Text>
                      {/* el tema solo si lo dijo: es opcional, y su ausencia no se anuncia */}
                      {e.tema !== undefined && (
                        <Text style={s.entryTema} numberOfLines={1}>{temaLabel(e.tema)}</Text>
                      )}
                    </View>
                    <Text style={s.entryHours}>{fmtDuration(e.hours)}</Text>
                    <DeleteButton onConfirm={() => e.id && remove(e.id)} />
                  </View>
                </View>
              );
            })
          )}
        </SectionCard>

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root:   { flex: 1, backgroundColor: Colors.bgDark },
  scroll: { paddingHorizontal: 16, paddingBottom: 32, gap: 6 },

  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  back:   { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 12, letterSpacing: 2, color: Colors.textPrimary },

  // objetivo: − [valor] + , con la barra de la semana debajo
  goalRow:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stepBtn:    { width: 42, height: 42, borderRadius: 12, borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  stepBtnOff: { borderColor: Colors.divider },
  goalCenter: { alignItems: 'center', gap: 2 },
  goalValRow: { flexDirection: 'row', alignItems: 'baseline', gap: 5 },
  goalVal:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 40, lineHeight: 42, color: TEAL },
  goalUnit:   { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted },
  goalSub:    { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },

  track: { width: '100%', height: 5, borderRadius: 3, backgroundColor: Colors.border, overflow: 'hidden', marginTop: 4, flexDirection: 'row' },
  fill:  { height: '100%', backgroundColor: TEAL },
  fillTest:  { backgroundColor: alpha(TEAL, 0.45) },
  splitRow:  { flexDirection: 'row', gap: 16, marginTop: 6 },
  splitItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  splitVal:  { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: TEAL },
  splitLbl:  { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },

  chartWrap: { marginTop: 12 },

  // margen negativo = ancho completo de la card (compensa el padding 14 del SectionCard)
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 6, marginHorizontal: -14 },

  kpiRow:    { flexDirection: 'row', alignItems: 'stretch' },
  kpi:       { flex: 1, alignItems: 'center', gap: 2 },
  vsep:      { width: 1, alignSelf: 'stretch', backgroundColor: Colors.border },
  kpiVal:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 22, lineHeight: 24, color: Colors.textPrimary },
  kpiLabel:  { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 1, color: Colors.textMuted },

  // "MITJANA" una sola vez, con el denominador al lado (sin él, la media no se puede interpretar)
  kpiHead:     { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'center', gap: 6, marginBottom: 6 },
  kpiHeadText: { fontFamily: 'Barlow-SemiBold', fontSize: 9.5, letterSpacing: 1.6, color: Colors.textDim },
  kpiHeadSub:  { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textVeryMuted },

  dayHead: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.4, color: Colors.textMuted, marginTop: 8, marginBottom: 2 },
  entry:     { flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: Colors.divider },
  entryText: { flex: 1 },
  entrySource: { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textPrimary },
  entryTema:   { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textVeryMuted, marginTop: 1 },
  entryHours:  { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: TEAL },

  empty: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, textAlign: 'center', paddingVertical: 10 },
});
