import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/core/theme/colors';

const PRIMARY      = Colors.green;   // verde primario Study — "arrencar un test"
const PRIMARY_TEXT = Colors.onGreen;

// CTA de arranque. Lo heredan los 5 propósitos: mismo verde, mismo peso, misma
// posición (al final de la config). El verde SIEMPRE significa "comença un test".
type Props = {
  label?: string;
  onPress: () => void;
};

export function StartTestButton({ label = 'Començar test', onPress }: Props) {
  return (
    <TouchableOpacity style={s.btn} onPress={onPress} activeOpacity={0.85}>
      <Text style={s.text}>{label}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  btn:  { backgroundColor: PRIMARY, borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginTop: 2 },
  text: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: PRIMARY_TEXT },
});
