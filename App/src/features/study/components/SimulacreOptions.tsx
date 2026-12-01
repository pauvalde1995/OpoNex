import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconCircleFilled, IconCircleHalf2 } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { SIMULACRE_SPECS } from '../types';
import { TEMARI } from '../temariTheme';
import type { SimulacreSize } from '../types';

const PRIMARY      = Colors.green;
const PRIMARY_TEXT = Colors.onGreen;

// Estado SIMULACRE — formato oficial fijo, siempre avaluació.
// Dos tarjetas seleccionables (radio): Complet / Mig.
type Props = {
  size: SimulacreSize;
  onSelect: (s: SimulacreSize) => void;
  onStart: () => void;
};

const OPTIONS: { value: SimulacreSize; label: string; Icon: typeof IconCircleFilled }[] = [
  { value: 'complet', label: 'Complet', Icon: IconCircleFilled },
  { value: 'mig',     label: 'Mig',     Icon: IconCircleHalf2 },
];

export function SimulacreOptions({ size, onSelect, onStart }: Props) {
  return (
    <View style={s.wrap}>
      <View style={s.cards}>
        {OPTIONS.map(({ value, label, Icon }) => {
          const active = value === size;
          const spec = SIMULACRE_SPECS[value];
          return (
            <TouchableOpacity
              key={value}
              style={[s.card, active && s.cardActive]}
              onPress={() => onSelect(value)}
              activeOpacity={0.85}
            >
              <Icon size={26} color={active ? PRIMARY : Colors.textMuted} />
              <Text style={[s.label, active && { color: Colors.textPrimary }]}>{label}</Text>
              <Text style={s.spec}>{spec.preguntes}p · {spec.minuts}min</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={s.note}>Format oficial: fix · sempre avaluació</Text>

      <TouchableOpacity style={s.startBtn} onPress={onStart} activeOpacity={0.85}>
        <Text style={s.startText}>Començar simulacre</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  wrap:       { gap: 12 },
  cards:      { flexDirection: 'row', gap: 10 },
  card:       { flex: 1, alignItems: 'center', gap: 5, paddingVertical: 16, borderRadius: 12, borderWidth: 1, borderColor: TEMARI.border, backgroundColor: TEMARI.elevated2 },
  cardActive: { borderColor: PRIMARY, backgroundColor: alpha(Colors.green, 0.10) },
  label:      { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textSecondary },
  spec:       { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  note:       { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted, textAlign: 'center' },
  startBtn:   { backgroundColor: PRIMARY, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  startText:  { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: PRIMARY_TEXT },
});
