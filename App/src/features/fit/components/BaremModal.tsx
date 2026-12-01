import { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, ScrollView } from 'react-native';
import { IconX } from '@tabler/icons-react-native';
import { FitColors, Colors, alpha } from '@/core/theme';
import {
  EXERCISE_KEYS, EXERCISE_META, BAREMS, BAREM_LABEL, PASS_MARK, fmtTime, fmtMark,
} from '../types';
import type { ExerciseKey, Barem } from '../types';
import { EXERCISE_ICON, EXERCISE_COLOR } from '../icons';

// Consulta dels barems oficials (bases 81/26, annex 3). Per defecte s'obre amb el barem
// de l'usuari (el gènere de l'onboarding), però es pot mirar l'altre: és només consulta,
// no canvia res.

type Row = { mark: number; range: string };

function rowsFor(key: ExerciseKey, barem: Barem): Row[] {
  const lim = BAREMS[key][barem];
  const rows: Row[] = lim.map((max, i) => ({
    mark: 10 - i * 0.5,
    range: i === 0 ? `≤ ${fmtTime(max)}` : `${fmtTime(lim[i - 1] + 1)} – ${fmtTime(max)}`,
  }));
  rows.push({ mark: 0, range: `≥ ${fmtTime(lim[lim.length - 1] + 1)}` });
  return rows;
}

export function BaremModal({ visible, onClose, initialExercise, userBarem, latestTotals }: {
  visible: boolean;
  onClose: () => void;
  initialExercise: ExerciseKey;
  userBarem: Barem | null;
  latestTotals: Partial<Record<ExerciseKey, number>>;   // per marcar on ets ara
}) {
  const [ex, setEx]       = useState<ExerciseKey>(initialExercise);
  const [barem, setBarem] = useState<Barem>(userBarem ?? 'resta');

  // Cada cop que s'obre, torna a l'exercici des d'on s'ha obert i al barem propi
  useEffect(() => {
    if (visible) { setEx(initialExercise); setBarem(userBarem ?? 'resta'); }
  }, [visible, initialExercise, userBarem]);

  const tint = EXERCISE_COLOR[ex];
  const rows = rowsFor(ex, barem);
  const total = barem === userBarem ? latestTotals[ex] : undefined;
  // La fila on cau la teva última marca (només en el teu barem: en l'altre no t'aplica)
  const lim = BAREMS[ex][barem];
  const youIdx = total === undefined ? -1 : (() => { const i = lim.findIndex(m => total <= m); return i === -1 ? rows.length - 1 : i; })();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.card} onPress={() => {}}>
          <View style={s.header}>
            <Text style={s.title}>BAREMS</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}>
              <IconX size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>

          {/* Exercici */}
          <View style={s.exRow}>
            {EXERCISE_KEYS.map(k => {
              const Icon = EXERCISE_ICON[k];
              const c = EXERCISE_COLOR[k];
              const on = k === ex;
              return (
                <TouchableOpacity
                  key={k}
                  style={[s.exChip, { borderColor: alpha(c, on ? 0.6 : 0.2), backgroundColor: alpha(c, on ? 0.14 : 0.04) }]}
                  onPress={() => setEx(k)}
                >
                  <Icon size={14} color={c} />
                  <Text style={[s.exChipText, on && { color: FitColors.text }]}>{EXERCISE_META[k].label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Dones / Resta — per defecte el propi, però es pot consultar l'altre */}
          <View style={s.seg}>
            {(['dones', 'resta'] as const).map(b => (
              <TouchableOpacity key={b} style={[s.segOpt, barem === b && s.segOptOn]} onPress={() => setBarem(b)}>
                <Text style={[s.segText, barem === b && s.segTextOn]}>
                  {BAREM_LABEL[b]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={s.note}>
            Temps total amb penalitzacions (+{EXERCISE_META[ex].penaltySec} s cadascuna). Mínim de la prova: {PASS_MARK} de mitjana.
          </Text>

          <View style={s.tableHead}>
            <Text style={[s.th, s.colMark]}>Nota</Text>
            <Text style={[s.th, s.colTime]}>Temps</Text>
          </View>
          <ScrollView style={s.table} showsVerticalScrollIndicator={false}>
            {rows.map((r, i) => {
              const you = i === youIdx;
              return (
                <View
                  key={r.mark}
                  style={[
                    s.tr,
                    r.mark === PASS_MARK && s.trPass,
                    you && { backgroundColor: alpha(tint, 0.16) },
                  ]}
                >
                  <Text style={[s.td, s.colMark, s.tdMark]}>{fmtMark(r.mark)}</Text>
                  <Text style={[s.td, s.colTime]}>{r.range}</Text>
                  {you && <Text style={[s.you, { color: tint }]}>tu</Text>}
                </View>
              );
            })}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: {
    width: '100%', maxWidth: 380, maxHeight: '88%',
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: 20, padding: 18, gap: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.textMuted },

  exRow:      { flexDirection: 'row', gap: 6 },
  exChip:     { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingVertical: 8, borderRadius: 10, borderWidth: 1 },
  exChipText: { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textMuted },

  seg:       { flexDirection: 'row', backgroundColor: Colors.bgDark, borderRadius: 10, padding: 3 },
  segOpt:    { flex: 1, alignItems: 'center', paddingVertical: 7, borderRadius: 8 },
  segOptOn:  { backgroundColor: alpha(Colors.orange, 0.16) },
  segText:   { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textMuted },
  segTextOn: { color: Colors.orange },

  note: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textDim },

  tableHead: { flexDirection: 'row', paddingHorizontal: 10 },
  th:        { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1, color: Colors.textMuted, textTransform: 'uppercase' },
  table:     { flexGrow: 0 },
  tr:        { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8 },
  trPass:    { borderTopWidth: 1, borderBottomWidth: 1, borderColor: Colors.divider, borderStyle: 'dashed' },
  colMark:   { width: 56 },
  colTime:   { flex: 1 },
  td:        { fontFamily: 'Barlow-Regular', fontSize: 14, color: FitColors.text },
  tdMark:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 16 },
  you:       { fontFamily: 'Barlow-SemiBold', fontSize: 11 },
});
