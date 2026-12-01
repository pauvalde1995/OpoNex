import type { ComponentType } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/core/theme/colors';

// Filtres amb l'idioma dels gràfics de Fit (Pau, 01/12/2026): una caixa enfonsada
// amb icona i opcions de text petites; l'activa, en color. Mateix aspecte que
// `[📅 Dies · Setm. · Mesos]` i `[▤ Tot · 1 · 2 · 3]` d'ExerciseSection.

type Icon = ComponentType<{ size?: number; color?: string }>;

/** `[icona  Opció · Opció · Opció]` — triar-ne una. */
export function FilterTabs<T extends string>({ icon: I, options, value, onChange, color = Colors.teal }: {
  icon?: Icon;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  color?: string;
}) {
  return (
    <View style={s.box}>
      {I ? <I size={13} color={Colors.textMuted} /> : null}
      {options.map(o => (
        <TouchableOpacity key={o.value} onPress={() => onChange(o.value)} hitSlop={6}>
          <Text style={[s.tab, o.value === value && { color }]}>{o.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

/**
 * `[icona  Tot · A · B · C …]` — selecció MÚLTIPLE amb un color per opció (com els
 * trams de Fit). Cap triada = Tot; triar-les totes també torna a Tot.
 */
export function FilterChips({ icon: I, options, picked, onChange }: {
  icon?: Icon;
  options: { key: string; label: string; color: string }[];
  picked: string[];
  onChange: (next: string[]) => void;
}) {
  const toggle = (k: string) => {
    const next = picked.includes(k) ? picked.filter(x => x !== k) : [...picked, k];
    onChange(next.length === options.length ? [] : next);
  };
  return (
    <View style={s.box}>
      {I ? <I size={13} color={Colors.textMuted} /> : null}
      <TouchableOpacity onPress={() => onChange([])} hitSlop={6}>
        <Text style={[s.tab, picked.length === 0 && { color: Colors.teal }]}>Tot</Text>
      </TouchableOpacity>
      {options.map(o => {
        const on = picked.includes(o.key);
        return (
          <TouchableOpacity key={o.key} onPress={() => toggle(o.key)} hitSlop={4}
            style={[s.chip, on && { backgroundColor: o.color }]}>
            <Text style={[s.tab, on && { color: Colors.bgDark }]}>{o.label}</Text>
          </TouchableOpacity>
        );
      })}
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
  box: {
    flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, alignSelf: 'center',
    backgroundColor: Colors.surfaceSunken, borderRadius: 9, paddingHorizontal: 9, minHeight: 30, paddingVertical: 4,
  },
  tab:  { fontFamily: 'Barlow-SemiBold', fontSize: 11.5, color: Colors.textVeryMuted },
  chip: { minWidth: 18, alignItems: 'center', paddingHorizontal: 4, paddingVertical: 2, borderRadius: 5 },
  seg:    { flexDirection: 'row', gap: 2 },
  opt:    { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 6, paddingVertical: 3, borderRadius: 6 },
  optOn:  { backgroundColor: Colors.surfaceRaised },
  optTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 10.5, color: Colors.textMuted },
});
