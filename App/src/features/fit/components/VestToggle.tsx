import { Text, StyleSheet, TouchableOpacity, View, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { IconCheck } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme';

// Incendi estructural amb ARMILLA de 10 kg (24/11/2026, Pau). Les bases l'exigeixen,
// així que per defecte està marcada; desmarcar-la deixa constància que la marca es
// va fer sense (no és comparable amb el barem tal qual).
export function VestToggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <TouchableOpacity style={s.row} activeOpacity={0.75} accessibilityRole="checkbox" accessibilityState={{ checked: value }}
      onPress={() => { if (Platform.OS !== 'web') void Haptics.selectionAsync(); onChange(!value); }}>
      <View style={[s.box, value && s.boxOn]}>
        {value && <IconCheck size={13} color={Colors.bgDark} strokeWidth={3} />}
      </View>
      <Text style={s.label}>Amb armilla de 10 kg</Text>
      {!value && <Text style={s.off}>sense armilla</Text>}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  row:   { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6 },
  box:   { width: 20, height: 20, borderRadius: 6, borderWidth: 1.5, borderColor: Colors.orange,
           alignItems: 'center', justifyContent: 'center' },
  boxOn: { backgroundColor: Colors.orange },
  label: { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textSecondary },
  off:   { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted,
           backgroundColor: alpha(Colors.orange, 0.1), paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, overflow: 'hidden' },
});
