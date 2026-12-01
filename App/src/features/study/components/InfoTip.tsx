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
      style={[s.row, !open && s.rowClosed]} accessibilityLabel={label}>
      <IconInfoCircle size={13} color={Colors.textMuted} style={s.icon} />
      {open && <Text style={s.txt}>{text}</Text>}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  // a l'esquerra (Pau, 01/12/2026): el text es llegeix millor alineat que centrat
  row: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'flex-start', gap: 5, marginTop: 2 },
  // tancada, la ⓘ sola va centrada; oberta, icona + text a l'esquerra (Pau, 01/12/2026)
  rowClosed: { justifyContent: 'center' },
  icon: { marginTop: 1 },
  txt: { flexShrink: 1, fontFamily: 'Barlow-Regular', fontSize: 11, lineHeight: 15, color: Colors.textMuted, textAlign: 'left' },
});
