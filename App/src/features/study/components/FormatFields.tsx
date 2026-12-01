import { View, Text, StyleSheet } from 'react-native';
import { Colors, SharedColors } from '@/core/theme/colors';
import { Dropdown } from './Dropdown';
import { WheelPicker } from './WheelPicker';
import { TEMARI_SURFACE_DEEP } from '../temariTheme';
import { QUESTION_COUNT_OPTIONS, TEMPS_OPTIONS, TEMPS_EXAMEN, examMinutesFor } from '../types';

const NUM_OPTS = QUESTION_COUNT_OPTIONS;

// 🧪 Prova (23/11/2026, Pau): rodeta tipus cadenat en comptes de desplegable.
// Si no convenç, `false` torna al Dropdown de sempre (i retallar les opcions de
// `types.ts` a 5–30 preguntes / 60 min si es vol el rang d'abans).
const USE_WHEEL = true;

// Bloque "Format" — nº de preguntes + temps. Lo heredan los 5 propósitos de
// test, así que vive aquí y no dentro de un configurador concreto.
type Props = {
  preguntes: string;
  temps: string;
  onPreguntes: (v: string) => void;
  onTemps: (v: string) => void;
  label?: string;   // por defecto "Format"; el simulacre no lo usa (formato fijo)
};

// "34 min 17 s" — el que dona "Examen" per a aquestes preguntes
function fmtExam(n: number): string {
  const sec = Math.round(examMinutesFor(n) * 60);
  const m = Math.floor(sec / 60), r = sec % 60;
  return r ? `${m} min ${r} s` : `${m} min`;
}

export function FormatFields({ preguntes, temps, onPreguntes, onTemps, label = 'Format' }: Props) {
  const nPreg = Number(preguntes);
  return (
    <View style={s.wrap}>
      <Text style={s.label}>{label}</Text>
      <View style={s.row}>
        <View style={s.field}>
          <Text style={s.fieldLabel}>Preguntes</Text>
          {USE_WHEEL ? (
            <WheelPicker value={preguntes} options={NUM_OPTS} onChange={onPreguntes} />
          ) : (
            <Dropdown
              value={preguntes} options={NUM_OPTS} onChange={onPreguntes}
              surface={TEMARI_SURFACE_DEEP} valueColor={SharedColors.white}
            />
          )}
        </View>
        <View style={s.field}>
          <Text style={s.fieldLabel}>Temps</Text>
          {USE_WHEEL ? (
            <WheelPicker value={temps} options={TEMPS_OPTIONS} onChange={onTemps} />
          ) : (
            <Dropdown
              value={temps} options={TEMPS_OPTIONS} onChange={onTemps}
              surface={TEMARI_SURFACE_DEEP} valueColor={SharedColors.white}
            />
          )}
          {temps === TEMPS_EXAMEN && nPreg > 0 && (
            <Text style={s.hint}>{fmtExam(nPreg)} · ritme de l&apos;examen</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap:      { gap: 8 },
  label:     { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textDim, fontVariant: ['small-caps'] },
  // zIndex: los menús de los dropdowns deben flotar sobre lo que venga debajo
  row:       { flexDirection: 'row', gap: 10, zIndex: 20 },
  field:     { flex: 1, gap: 5 },
  hint:      { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.teal, textAlign: 'center' },
  fieldLabel:{ fontFamily: 'Barlow-Medium', fontSize: 11, color: Colors.textMuted, fontVariant: ['small-caps'], paddingHorizontal: 2 },
});
