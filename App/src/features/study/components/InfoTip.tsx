import { useState } from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconInfoCircle } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';

// ⓘ plegat, com el «Com es calcula» de Fit (fit/index.tsx): un toc obre el text i
// un altre el tanca. Per explicar com surt un número sense omplir la caixa de text.
export function InfoTip({ text, label = 'Com es calcula' }: { text: string; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <TouchableOpacity onPress={() => setOpen(v => !v)} hitSlop={8} activeOpacity={0.7}
      style={s.row} accessibilityLabel={label}>
      <IconInfoCircle size={13} color={Colors.textMuted} />
      {open && <Text style={s.txt}>{text}</Text>}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingHorizontal: 12, marginTop: 2 },
  txt: { flexShrink: 1, fontFamily: 'Barlow-Regular', fontSize: 11, lineHeight: 15, color: Colors.textMuted, textAlign: 'center' },
});
