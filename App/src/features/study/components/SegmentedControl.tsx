import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/core/theme/colors';
import type { TablerIcon } from '../types';
import type { SurfaceOverride } from '../temariTheme';

// Control segmentado reutilizable (2+ opciones, selección única).
// `surface` permite que una pantalla (p. ej. Temari) sobreescriba sus tonos
// sin tocar el theme global; sin ella usa los tokens compartidos.
type Option<T extends string> = { value: T; label: string; icon?: TablerIcon };
type Props<T extends string> = {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  surface?: SurfaceOverride;
  activeColor?: string;   // color del label + icono cuando está seleccionado (def: textPrimary)
  activeBg?: string;      // fondo de la pill seleccionada (def: surface.raised / Colors.surface); sin borde
};

export function SegmentedControl<T extends string>({ options, value, onChange, surface, activeColor, activeBg }: Props<T>) {
  return (
    <View style={[s.wrap, surface && { backgroundColor: surface.recessed }]}>
      {options.map(opt => {
        const active = opt.value === value;
        const Icon = opt.icon;
        const onColor = activeColor ?? Colors.textPrimary;
        const fill = activeBg ?? surface?.raised ?? Colors.surface;
        return (
          <TouchableOpacity
            key={opt.value}
            style={[s.seg, active && { backgroundColor: fill }]}
            onPress={() => onChange(opt.value)}
            activeOpacity={0.8}
          >
            {Icon && <Icon size={15} color={active ? onColor : Colors.textMuted} />}
            <Text style={[s.label, active && { color: onColor }]}>{opt.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  wrap:        { flexDirection: 'row', backgroundColor: Colors.bgDark, borderRadius: 10, padding: 3, gap: 3 },
  seg:         { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 9, borderRadius: 8 },
  label:       { fontFamily: 'Barlow-SemiBold', fontSize: 12.5, color: Colors.textMuted },
});
