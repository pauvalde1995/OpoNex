import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { IconCheck, IconBook, IconX, IconArrowBackUp } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { DAY_FULL, ENTRY_COLORS, dateAt, fitSubsOf, isTickable, type PlanEntry } from '../planner';
import { FitSubIconRow } from './FitSubIcons';

// "Què vas fer aquest dia?" — s'obre des del tick d'un dia passat a la vista mes
// (23/11/2026, Pau). Una fila per tasca amb el seu tick a la dreta.
export function DayConfirmModal({ visible, w, d, entries, armedId = null, onToggle, onClose }: {
  visible: boolean; w: number; d: number; entries: PlanEntry[]; armedId?: string | null;
  onToggle: (e: PlanEntry) => void; onClose: () => void;
}) {
  const date = dateAt(w, d).toLocaleDateString('ca-ES', { day: 'numeric', month: 'long' });
  const list = entries.filter(isTickable);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.card} onPress={() => {}}>
          {/* Creu a dalt a la dreta (Pau, 23/11/2026): així l'únic botó gran és el tick */}
          <TouchableOpacity onPress={onClose} style={s.close} hitSlop={10} activeOpacity={0.7} accessibilityLabel="Tancar">
            <IconX size={18} color={Colors.textMuted} />
          </TouchableOpacity>
          <Text style={s.title}>Què vas fer?</Text>
          <Text style={s.sub}>{DAY_FULL[d]}, {date}</Text>
          <View style={s.list}>
            {list.map(e => {
              const c = ENTRY_COLORS[e.type];
              const keys = fitSubsOf(e);
              return (
                <View key={e.id} style={[s.row, { borderLeftColor: c, backgroundColor: c + '14' }]}>
                  {keys.length > 0 && <FitSubIconRow keys={keys} size={13} color={c} gap={4} />}
                  {e.type === 'study' && <IconBook size={14} color={c} />}
                  <Text style={[s.label, { color: c }, e.done && { textDecorationLine: 'line-through', opacity: 0.55 }]} numberOfLines={2}>{e.label}</Text>
                  {e.hours !== undefined && <Text style={[s.hours, { color: c }]}>{String(e.hours).replace('.', ',')}h</Text>}
                  <TouchableOpacity onPress={() => onToggle(e)} hitSlop={10} activeOpacity={0.7}
                    style={[s.tick, { borderColor: c }, e.done && armedId !== e.id && { backgroundColor: c }]}>
                    {armedId === e.id
                      ? <IconArrowBackUp size={16} color={c} strokeWidth={2.5} />
                      : <IconCheck size={16} color={e.done ? Colors.bgDark : alpha(c, 0.45)} strokeWidth={3} />}
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 24 },
  card:  { backgroundColor: Colors.surface, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 16, gap: 10, maxWidth: 380, width: '100%', alignSelf: 'center' },
  title: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.textPrimary, paddingRight: 40 },
  sub:   { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, marginTop: -8 },
  list:  { gap: 8 },
  row:   { flexDirection: 'row', alignItems: 'center', gap: 8, borderLeftWidth: 3, borderTopRightRadius: 6, borderBottomRightRadius: 6, paddingVertical: 10, paddingHorizontal: 10 },
  label: { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 13 },
  hours: { fontFamily: 'Barlow-SemiBold', fontSize: 12 },
  tick:  { width: 24, height: 24, borderRadius: 7, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  close: { position: 'absolute', top: 12, right: 12, zIndex: 1, width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: alpha(Colors.textMuted, 0.12) },
});
