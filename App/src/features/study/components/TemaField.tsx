import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconPlus, IconX, IconBook2 } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { temaLabel } from '../blocs';

const PRIMARY = Colors.green;

// Campo OPCIONAL de tema, compartido por el TimerModal y el AddHoursModal.
// Discreto a propósito (borde tenue, texto atenuado, nada de asteriscos ni de
// "obligatorio"): decir qué tema estudias es un extra que enriquece las
// estadísticas, no un peaje antes de poder empezar. Sin tocarlo, todo funciona.
type Props = {
  tema: number | null;
  onOpen: () => void;
  onClear: () => void;
};

export function TemaField({ tema, onOpen, onClear }: Props) {
  if (tema === null) {
    return (
      <TouchableOpacity style={s.empty} onPress={onOpen} activeOpacity={0.75}>
        <IconPlus size={14} color={Colors.textMuted} />
        <Text style={s.emptyText}>Afegir tema <Text style={s.optional}>(opcional)</Text></Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={s.filled}>
      <IconBook2 size={14} color={PRIMARY} />
      <TouchableOpacity style={s.label} onPress={onOpen} activeOpacity={0.75}>
        <Text style={s.labelText} numberOfLines={1}>{temaLabel(tema)}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onClear} hitSlop={8} activeOpacity={0.7}>
        <IconX size={14} color={Colors.textMuted} />
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  empty:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: Colors.border },
  emptyText: { fontFamily: 'Barlow-Medium', fontSize: 12.5, color: Colors.textMuted },
  optional:  { fontFamily: 'Barlow-Regular', color: Colors.textVeryMuted },

  filled:    { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: alpha(Colors.green, 0.35), backgroundColor: alpha(Colors.green, 0.08) },
  label:     { flex: 1 },
  labelText: { fontFamily: 'Barlow-SemiBold', fontSize: 12.5, color: PRIMARY },
});
