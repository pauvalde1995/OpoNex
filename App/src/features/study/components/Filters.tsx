import type { ComponentType } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, type ViewStyle } from 'react-native';
import { Colors } from '@/core/theme/colors';

// Filtres amb l'idioma dels gràfics de Fit (Pau, 01/12/2026): una caixa enfonsada
// amb icona i opcions de text petites; l'activa, en color. Mateix aspecte que
// `[📅 Dies · Setm. · Mesos]` d'ExerciseSection. Alineats a l'esquerra (Pau, 01/12).

type Icon = ComponentType<{ size?: number; color?: string }>;

/** `[icona  Opció · Opció · Opció]` — triar-ne una. */
export function FilterTabs<T extends string>({ icon: I, options, value, onChange, color = Colors.teal, style }: {
  icon?: Icon;
  style?: ViewStyle;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  color?: string;
}) {
  return (
    <View style={[s.box, style]}>
      {I ? <I size={13} color={Colors.textMuted} /> : null}
      {options.map(o => (
        <TouchableOpacity key={o.value} onPress={() => onChange(o.value)} hitSlop={6}>
          <Text style={[s.tab, o.value === value && { color }]}>{o.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

/** `[🏆 Millor] [⌀ Mitjana]` — dues o tres maneres de llegir el mateix, amb icona. */
export function IconSeg<T extends string>({ options, value, onChange, color = Colors.teal }: {
  options: { value: T; label: string; icon: Icon }[];
  value: T;
  onChange: (v: T) => void;
  color?: string;
}) {
  return (
    <View style={s.seg}>
      {options.map(({ value: v, label, icon: I }) => {
        const on = v === value;
        return (
          <TouchableOpacity key={v} onPress={() => onChange(v)} hitSlop={4} style={[s.opt, on && s.optOn]}>
            <I size={12} color={on ? color : Colors.textMuted} />
            <Text style={[s.optTxt, on && { color }]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  // alçada FIXA de 30 (com Fit): amb minHeight + padding el text quedava desplaçat
  box: {
    flexDirection: 'row', alignItems: 'center', gap: 10, alignSelf: 'flex-start',
    backgroundColor: Colors.surfaceSunken, borderRadius: 9, paddingHorizontal: 9, height: 30,
  },
  tab:  { fontFamily: 'Barlow-SemiBold', fontSize: 11.5, color: Colors.textVeryMuted },
  seg:    { flexDirection: 'row', gap: 2 },
  opt:    { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 6, paddingVertical: 3, borderRadius: 6 },
  optOn:  { backgroundColor: Colors.surfaceRaised },
  optTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 10.5, color: Colors.textMuted },
});
