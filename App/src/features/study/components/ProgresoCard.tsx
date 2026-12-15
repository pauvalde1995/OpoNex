import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconClipboardCheck, IconTargetArrow, IconHistory, IconPlus, IconClock, IconBook, IconListCheck } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { SectionCard } from './SectionCard';
import type { StudyStats, TablerIcon } from '../types';

const TEAL = Colors.teal;

// PROGRESO — KPI horas de la semana (barra hacia objetivo) y, adjunto debajo,
// las dos medias (tests · simulacros) como información secundaria.
//
// El bloque de horas es el acceso a /study/hours (volumen, objetivo y registro):
// se pulsa justo el número que quieres entender mejor. Las medias NO navegan —
// son de las notas, y su sitio es /study/stats.
type Props = {
  stats: StudyStats;
  onOpenHours?: () => void;   // gràfica → /study/hours
  onAddHours?: () => void;    // + → AddHoursModal
};

// Una media. Los iconos son LOS MISMOS que los de testPurposes.ts (portapapeles =
// Test, diana = Simulacre): si aquí cambiaran, el usuario no reconocería de qué
// tipo de prueba le estamos dando la nota.
// ⚠️ Sin nota, NO se enseña "— /10 · últims 3". El guion con su denominador y
// su apostilla parece un número que ha fallado al cargar; "encara cap test"
// dice que aún no has empezado, que es la verdad y además sugiere qué hacer.
function AvgCell({ icon: Icon, title, value, emptyText }: {
  icon: TablerIcon; title: string; value: number | null; emptyText: string;
}) {
  const has = value !== null;
  return (
    <View style={s.avgCell}>
      <View style={s.avgTitleRow}>
        <Icon size={11} color={TEAL} />
        <Text style={s.avgTitle}>{title}</Text>
      </View>
      {has ? (
        <View style={s.avgScoreRow}>
          <Text style={s.avgScore}>{value!.toFixed(1).replace('.', ',')}</Text>
          <Text style={s.avgMax}>/10</Text>
          <Text style={s.avgSub}>· últims 3</Text>
        </View>
      ) : (
        <Text style={s.avgEmpty}>{emptyText}</Text>
      )}
    </View>
  );
}

const fmtH = (h: number) => String(Math.round(h * 10) / 10).replace('.', ',');

export function ProgresoCard({ stats, onOpenHours, onAddHours }: Props) {
  const pct = Math.round((stats.weekHours / stats.goalHours) * 100);
  const goal  = stats.goalHours || 1;
  const test  = stats.weekTestHours ?? 0;
  const study = stats.weekStudyOnly ?? stats.weekHours;

  return (
    <SectionCard label="PROGRÉS">
      {/* Cabecera CALCADA de la card MARCAS ACTUALES de Fit: icono + label a la
          izquierda, botones-icono a la derecha (gràfica → /study/hours · + → afegir
          hores). Misma card (padding 14, gap 10) y mismo iconBtn (28px, radio 8,
          acento al 12%); lo único que cambia es el acento naranja → teal. */}
      <View style={s.headRow}>
        <View style={s.headLeft}>
          <IconClock size={14} color={TEAL} />
          <Text style={s.headLabel}>HORES AQUESTA SETMANA</Text>
        </View>
        <View style={s.headActions}>
          {onOpenHours && (
            // Historial: mateixa icona que el de Fit (rellotge amb fletxa, Pau 01/12/2026)
            <TouchableOpacity style={s.iconBtn} onPress={onOpenHours} activeOpacity={0.75}>
              <IconHistory size={14} color={TEAL} />
            </TouchableOpacity>
          )}
          {onAddHours && (
            <TouchableOpacity style={s.iconBtn} onPress={onAddHours} activeOpacity={0.75}>
              <IconPlus size={14} color={TEAL} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* KPI y % en la MISMA línea; el % cae justo donde acaba la barra */}
      <View style={s.hoursRow}>
        <View style={s.hoursLeft}>
          <Text style={s.hoursValue}>{String(stats.weekHours).replace('.', ',')}</Text>
          <Text style={s.hoursUnit}>h</Text>
          <Text style={s.hoursGoal}>/ {stats.goalHours}h setmana</Text>
        </View>
        <Text style={s.pct}>{pct}%</Text>
      </View>

      {/* Barra partida en els 2 blocs (Pau, 23/11/2026): estudi (ple) + tests
          (clar). Junts fan el global, que és el que compta per a l'objectiu. */}
      <View style={s.track}>
        <View style={[s.fill, { width: `${Math.min(100, (study / goal) * 100)}%` as any }]} />
        <View style={[s.fill, s.fillTest, { width: `${Math.max(0, Math.min(100 - (study / goal) * 100, (test / goal) * 100))}%` as any }]} />
      </View>
      <View style={s.splitRow}>
        <View style={s.splitItem}>
          <IconBook size={12} color={TEAL} />
          <Text style={s.splitVal}>{fmtH(study)}h</Text>
          <Text style={s.splitLbl}>Estudi</Text>
        </View>
        <View style={s.splitItem}>
          <IconClipboardCheck size={12} color={alpha(TEAL, 0.6)} />
          <Text style={[s.splitVal, { color: alpha(TEAL, 0.75) }]}>{fmtH(test)}h</Text>
          <Text style={s.splitLbl}>Test</Text>
        </View>
      </View>

      {/* sub-bloque adjunto: las dos medias, partidas por línea vertical (info secundaria) */}
      <View style={s.divider} />
      <View style={s.avgRow}>
        <AvgCell icon={IconClipboardCheck} title="MITJANA TESTS"      value={stats.testAvg}      emptyText="Encara cap test" />
        <View style={s.vsep} />
        <AvgCell icon={IconTargetArrow}    title="MITJANA SIMULACRES" value={stats.simulacroAvg} emptyText="Encara cap simulacre" />
      </View>

      {/* Preguntes respostes — volum de feina, motiva veure-ho créixer */}
      <View style={s.divider} />
      <View style={s.qRow}>
        <View style={s.avgTitleRow}>
          <IconListCheck size={11} color={TEAL} />
          <Text style={s.avgTitle}>PREGUNTES RESPOSTES</Text>
        </View>
        <View style={s.avgScoreRow}>
          <Text style={s.avgScore}>{(stats.totalQuestions ?? 0).toLocaleString('ca-ES')}</Text>
          {(stats.weekQuestions ?? 0) > 0 && <Text style={s.qWeek}>+{stats.weekQuestions} aquesta setmana</Text>}
        </View>
      </View>
    </SectionCard>
  );
}

const s = StyleSheet.create({
  // cabecera — mismas medidas que `cardRow` / `row` / `cardLabel` de Fit
  headRow:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headLeft:    { flexDirection: 'row', alignItems: 'center', gap: 6 },
  headActions: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  headLabel:   { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.textMuted },
  // idéntico al iconBtn de Fit (fit/index.tsx) — solo cambia el acento
  iconBtn:     { width: 28, height: 28, borderRadius: 8, backgroundColor: alpha(Colors.teal, 0.12), alignItems: 'center', justifyContent: 'center' },

  // el % alineado a la derecha, justo donde acaba la barra (misma caja de contenido)
  hoursRow:   { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  hoursLeft:  { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  hoursValue: { fontFamily: 'BarlowCondensed-Bold', fontSize: 46, lineHeight: 48, color: TEAL },
  hoursUnit:  { fontFamily: 'Barlow-Regular', fontSize: 18, color: Colors.textMuted },
  hoursGoal:  { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, marginLeft: 2 },
  pct:        { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },

  track:      { width: '100%', height: 5, borderRadius: 3, backgroundColor: Colors.border, overflow: 'hidden', marginTop: 2, flexDirection: 'row' },
  fill:       { height: '100%', backgroundColor: TEAL },
  fillTest:   { backgroundColor: alpha(TEAL, 0.45) },
  splitRow:   { flexDirection: 'row', gap: 16, marginTop: 2 },
  splitItem:  { flexDirection: 'row', alignItems: 'center', gap: 4 },   // 'baseline' desquadrava la icona (Pau, 14/12)
  splitVal:   { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: TEAL },
  splitLbl:   { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  qRow:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  qWeek:      { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted, marginLeft: 6 },

  // margen negativo = ancho completo de la card (compensa el padding 14 del SectionCard)
  divider:    { height: 1, backgroundColor: Colors.border, marginVertical: 4, marginHorizontal: -14 },

  // dos medias a mitades, partidas por línea vertical (mismo idioma que EinesCard)
  avgRow:      { flexDirection: 'row', alignItems: 'stretch' },
  avgCell:     { flex: 1, gap: 2 },
  vsep:        { width: 1, alignSelf: 'stretch', backgroundColor: Colors.border, marginHorizontal: 12 },
  avgTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  avgTitle:    { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 1.2, color: Colors.textMuted },
  avgScoreRow: { flexDirection: 'row', alignItems: 'baseline', gap: 3 },
  avgScore:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 20, lineHeight: 22, color: TEAL },
  avgMax:      { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  avgEmpty:  { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textVeryMuted, paddingTop: 3 },
  avgSub:      { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textMuted, marginLeft: 2 },
});
