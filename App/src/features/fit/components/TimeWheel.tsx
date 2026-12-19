import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconRotate } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme';
import { WheelPicker } from '@/features/study/components/WheelPicker';
import type { TimeDraft } from '../timeDraft';

// Temps amb RODETES MIN · SEG (24/11/2026, Pau), com la resta de diàlegs de l'app.
// Sempre visible i SENSE atenuar (atenuada semblava desactivada): moure-la o tocar-ne
// una fila ja dona el valor per bo (`onChange`). `onClear`: botó de RESET (neutre, sense
// vermell — Pau) al costat de la rodeta per esborrar el temps que s'hi està editant.
const SEC_OPTS = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));   // 00–59

export const draftFromSec = (sec: number): TimeDraft =>
  ({ min: String(Math.floor(sec / 60)), sec: String(sec % 60).padStart(2, '0') });

// `maxSec`: el temps límit de la prova + marge (`maxWheelSec`): els minuts no hi passen
export function TimeWheel({ sec, onChange, tint, maxSec, onClear }: {
  sec: number; onChange: (sec: number) => void; tint: string; maxSec: number;
  onClear?: () => void;   // només quan hi ha alguna cosa a esborrar
}) {
  const maxMin = Math.floor(maxSec / 60);
  const minOpts = Array.from({ length: maxMin + 1 }, (_, i) => String(i));
  const m = Math.min(maxMin, Math.floor(sec / 60));
  const ss = sec % 60;
  return (
    <View style={s.row}>
      <View style={s.col}>
        <Text style={s.lbl}>MIN</Text>
        <WheelPicker value={String(m)} options={minOpts} accent={tint}
          onChange={v => onChange(Number(v) * 60 + ss)} onTap={() => onChange(sec)} />
      </View>
      <Text style={s.colon}>:</Text>
      <View style={s.col}>
        <Text style={s.lbl}>SEG</Text>
        <WheelPicker value={String(ss).padStart(2, '0')} options={SEC_OPTS} accent={tint}
          onChange={v => onChange(m * 60 + Number(v))} onTap={() => onChange(sec)} />
      </View>
      {/* Reset al costat de la rodeta; el lloc hi és sempre perquè la rodeta no salti */}
      <View style={s.clearSlot}>
        {onClear && (
          <TouchableOpacity style={s.clear} onPress={onClear} hitSlop={8} activeOpacity={0.7}
            accessibilityLabel="Esborrar aquest temps">
            <IconRotate size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  row:   { flexDirection: 'row', alignItems: 'flex-end', gap: 8, paddingLeft: 40 },
  clearSlot: { width: 32, height: 102, justifyContent: 'center', alignItems: 'center' },
  clear: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
           backgroundColor: Colors.surfaceSunken, borderWidth: 1, borderColor: Colors.border },
  col:   { width: 78, gap: 4 },
  lbl:   { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1, color: Colors.textMuted, textAlign: 'center' },
  colon: { fontFamily: 'Barlow-SemiBold', fontSize: 20, color: Colors.textMuted, marginBottom: 44 },
});
