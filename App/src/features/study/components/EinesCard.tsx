import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { IconClipboardCheck, IconTargetArrow, IconMathFunction } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { TEST_PURPOSES } from '../testPurposes';
import { SectionCard } from './SectionCard';
import { TiempoEstudioContent } from './TiempoEstudioCard';

const PRIMARY      = Colors.green; // verde primario Study (CTA "Posa't a prova")
const PRIMARY_TEXT = Colors.onGreen; // texto sobre el verde

// 3 iconos + contador: el "+2" se DERIVA de TEST_PURPOSES, así que añadir un
// propósito 6º lo actualiza solo (si no, el número caduca en silencio).
const PURPOSE_ICON = 18;

// EINES — caja partida en dos por una línea vertical: esquerra (1/3) "TEST"
// amb el botó "Posa't a prova" a tota l'alçada; dreta (2/3) "TIEMPO DE ESTUDIO".
type Props = {
  todayHours: number;
  onOpenTimer?: () => void;
};

export function EinesCard({ todayHours, onOpenTimer }: Props) {
  const router = useRouter();
  return (
    <SectionCard label="EINES">
      <View style={s.row}>
        {/* esquerra (1/3): POSA'T A PROVA (títol = acció; el botó queda només amb la icona) */}
        <View style={s.col1}>
          <Text style={s.colTitle}>POSA&apos;T A PROVA</Text>
          <TouchableOpacity style={s.testBtn} onPress={() => router.push({ pathname: '/study/test', params: { mode: 'entreno' } })} activeOpacity={0.85}>
            {/* Graella 2×2: el porta-retalls sol era la icona del Test —UN dels cinc
                propòsits—, i el botó promet més que això. Aquí s'ensenyen tres icones
                REALS de `testPurposes.ts` (test · simulacre · fórmules) i un "+2" per
                als que no hi caben: la graella diu "aquí dins hi ha varietat" sense
                mentir sobre quants n'hi ha. */}
            <View style={s.purposeGrid}>
              <IconClipboardCheck size={PURPOSE_ICON} color={PRIMARY_TEXT} />
              <IconTargetArrow    size={PURPOSE_ICON} color={PRIMARY_TEXT} />
              <IconMathFunction   size={PURPOSE_ICON} color={PRIMARY_TEXT} />
              <Text style={s.purposeMore}>+{TEST_PURPOSES.length - 3}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* separador vertical */}
        <View style={s.vsep} />

        {/* dreta (2/3): TIEMPO DE ESTUDIO */}
        <View style={s.col2}>
          <Text style={s.colTitle}>TEMPS D&apos;ESTUDI</Text>
          <TiempoEstudioContent
            todayHours={todayHours}
            onOpenTimer={onOpenTimer}
          />
        </View>
      </View>
    </SectionCard>
  );
}

const s = StyleSheet.create({
  row:      { flexDirection: 'row', gap: 12, alignItems: 'stretch' },
  col1:     { flex: 1, gap: 8 },
  col2:     { flex: 2, gap: 8 },
  colTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 9.5, letterSpacing: 1, color: Colors.textMuted, textAlign: 'center' },
  vsep:     { width: 1, alignSelf: 'stretch', backgroundColor: Colors.border },

  // 1/3 — botón principal solo icono, llena la altura de la columna
  testBtn:     { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: PRIMARY, borderRadius: 12, paddingVertical: 16, paddingHorizontal: 6 },

  // graella 2×2 dins del botó — les 4 caselles medeixen igual perquè no ballin
  purposeGrid: { flexDirection: 'row', flexWrap: 'wrap', width: PURPOSE_ICON * 2 + 10, justifyContent: 'space-between', rowGap: 10 },
  purposeMore: { width: PURPOSE_ICON, height: PURPOSE_ICON, textAlign: 'center', lineHeight: PURPOSE_ICON, fontFamily: 'Barlow-SemiBold', fontSize: 12, color: PRIMARY_TEXT },
});
