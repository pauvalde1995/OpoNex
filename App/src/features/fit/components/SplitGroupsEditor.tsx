import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { IconCheck, IconLink, IconScissors } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme';
import { EXERCISE_TRAMS, groupsOf, type ExerciseKey } from '../types';

// Agrupar els trams en parcials (24/11/2026, Pau): cada CAIXA és un parcial (el
// que tanca el botó «Parcial» del cronòmetre). Entre dues caixes, 🔗 les ajunta;
// dins d'una caixa amb diversos trams, ✂ la parteix. Els trams no es parteixen mai.
// Amb `onSelect` (crono «Parcials», 27/11/2026) cada caixa també es tria tocant-la.
// 29/11/2026 (Pau): se'n poden triar diversos (casella, no ràdio)
export function SplitGroupsEditor({ k, cuts, onToggle, tint, selected, onSelect }: {
  k: ExerciseKey; cuts: boolean[]; onToggle: (i: number) => void; tint: string;
  selected?: number[]; onSelect?: (groupIdx: number) => void;
}) {
  const trams = EXERCISE_TRAMS[k];
  const groups = groupsOf(k, cuts);
  const toggle = (i: number) => {
    if (Platform.OS !== 'web') void Haptics.selectionAsync();
    onToggle(i);
  };

  return (
    <View>
      {groups.map((g, gi) => { const on = !!selected?.includes(gi); return (
        <View key={g.from}>
          <TouchableOpacity disabled={!onSelect} activeOpacity={0.8} onPress={() => onSelect?.(gi)}
            style={[s.box, { borderColor: alpha(tint, 0.35), backgroundColor: alpha(tint, 0.06) },
              onSelect && on && { borderColor: tint, backgroundColor: alpha(tint, 0.16) }]}>
            <Text style={[s.num, { color: tint }]}>{gi + 1}</Text>
            <View style={s.trams}>
              {trams.slice(g.from, g.to + 1).map((t, j) => {
                const i = g.from + j;
                return (
                  <View key={t.name}>
                    {j > 0 && (
                      // dins del parcial: ✂ el parteix just abans d'aquest tram
                      <TouchableOpacity style={s.cut} onPress={() => toggle(i - 1)} hitSlop={4} activeOpacity={0.6}
                        accessibilityLabel={`Separar ${trams[i - 1].short} i ${t.short}`}>
                        <View style={[s.cutLine, { borderColor: alpha(tint, 0.3) }]} />
                        <IconScissors size={12} color={Colors.textMuted} />
                        <View style={[s.cutLine, { borderColor: alpha(tint, 0.3) }]} />
                      </TouchableOpacity>
                    )}
                    <Text style={s.name} numberOfLines={1}>{t.name}</Text>
                  </View>
                );
              })}
            </View>
            {onSelect && (
              <View style={[s.radio, on && { borderColor: tint, backgroundColor: tint }]}>
                {on && <IconCheck size={13} color="#fff" strokeWidth={3} />}
              </View>
            )}
          </TouchableOpacity>
          {gi < groups.length - 1 && (
            // entre parcials: 🔗 ajunta aquest amb el següent
            <TouchableOpacity style={s.join} onPress={() => toggle(g.to)} hitSlop={4} activeOpacity={0.6}
              accessibilityLabel={`Ajuntar el parcial ${gi + 1} amb el ${gi + 2}`}>
              <IconLink size={12} color={Colors.textMuted} />
              <Text style={s.joinTxt}>ajuntar</Text>
            </TouchableOpacity>
          )}
        </View>
      ); })}
    </View>
  );
}

const s = StyleSheet.create({
  box:     { flexDirection: 'row', gap: 10, borderWidth: 1, borderRadius: 10, paddingVertical: 8, paddingHorizontal: 12 },
  num:     { fontFamily: 'Barlow-SemiBold', fontSize: 14, width: 14, marginTop: 1 },
  trams:   { flex: 1 },
  name:    { fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textPrimary, paddingVertical: 2 },
  cut:     { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 2 },
  cutLine: { flex: 1, borderTopWidth: 1, borderStyle: 'dashed' },
  join:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, height: 22 },
  radio:    { width: 20, height: 20, borderRadius: 6, borderWidth: 2, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  joinTxt: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
});
