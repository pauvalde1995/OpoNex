import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { CONVOCATORIES } from '../types';
import type { ConvocatoriaId } from '../types';

const TEAL = Colors.teal;

// Selector de convocatorias (multi-selección). Una sola = esa convocatoria;
// varias = media ponderada entre ellas. "Totes" alterna entre todas y ninguna.
// Nunca se permite dejarlo vacío desde los chips: deseleccionar el último no
// hace nada (una muestra vacía no dice nada al usuario).
type Props = {
  selected: ConvocatoriaId[];
  onChange: (next: ConvocatoriaId[]) => void;
};

export function ConvocatoriaPicker({ selected, onChange }: Props) {
  const allOn = selected.length === CONVOCATORIES.length;

  function toggle(id: ConvocatoriaId) {
    const on = selected.includes(id);
    if (on && selected.length === 1) return;   // no dejar la muestra vacía
    const next = on ? selected.filter(c => c !== id) : [...selected, id];
    // se reordena según CONVOCATORIES para que el orden no dependa del clic
    onChange(CONVOCATORIES.filter(c => next.includes(c)));
  }

  return (
    <View style={s.wrap}>
      <TouchableOpacity
        style={[s.chip, allOn && s.chipOn]}
        onPress={() => onChange(allOn ? [CONVOCATORIES[CONVOCATORIES.length - 1]] : [...CONVOCATORIES])}
        activeOpacity={0.7}
      >
        <Text style={[s.chipText, allOn && s.chipTextOn]}>Totes</Text>
      </TouchableOpacity>

      <View style={s.sep} />

      {CONVOCATORIES.map(id => {
        const on = selected.includes(id);
        return (
          <TouchableOpacity
            key={id}
            style={[s.chip, on && s.chipOn]}
            onPress={() => toggle(id)}
            activeOpacity={0.7}
          >
            <Text style={[s.chipText, on && s.chipTextOn]}>{id}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  wrap:       { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  chip:       { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.bgDark },
  chipOn:     { borderColor: TEAL, backgroundColor: alpha(Colors.teal, 0.12) },
  chipText:   { fontFamily: 'Barlow-Medium', fontSize: 11, color: Colors.textMuted },
  chipTextOn: { color: TEAL },
  sep:        { width: 1, height: 16, backgroundColor: Colors.border, marginHorizontal: 2 },
});
