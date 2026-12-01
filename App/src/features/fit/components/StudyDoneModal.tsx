import { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { IconBook } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { WheelPicker } from '@/features/study/components/WheelPicker';
import { STUDY_HOURS, ENTRY_COLORS } from '@/features/fit/planner';

const fmtH = (h: number) => `${String(Math.round(h * 10) / 10).replace('.', ',')} h`;
const OPTS = STUDY_HOURS.map(fmtH);

// En marcar FETA una tasca d'estudi (23/11/2026, Pau): sempre es confirmen les
// hores — el que planifiques i el que fas no sempre coincideix. La rodeta ve
// posada amb el planificat. Si aquell dia ja hi ha hores al registre (crono,
// tests…), es diu, perquè no es comptin dues vegades.
export function StudyDoneModal({ visible, label, planned, alreadyLogged, onConfirm, onCancel }: {
  visible: boolean;
  label: string;
  planned?: number;
  alreadyLogged: number;              // hores ja registrades aquell dia
  onConfirm: (hours: number) => void; // 0 = "ja hi són": es marca sense sumar res
  onCancel: () => void;
}) {
  const [h, setH] = useState(planned ?? 1);
  useEffect(() => { if (visible) setH(planned ?? 1); }, [visible, planned]);
  const c = ENTRY_COLORS.study;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={s.backdrop} onPress={onCancel}>
        <Pressable style={s.card} onPress={() => {}}>
          <View style={s.head}>
            <IconBook size={16} color={c} />
            <Text style={s.title}>Quantes hores has estudiat?</Text>
          </View>
          <Text style={s.label} numberOfLines={2}>{label}</Text>

          <View style={s.wheel}>
            <WheelPicker value={fmtH(h)} options={OPTS} onChange={v => setH(STUDY_HOURS[OPTS.indexOf(v)] ?? 1)} accent={c} />
          </View>

          {alreadyLogged > 0 && (
            <View style={s.note}>
              <Text style={s.noteText}>
                Aquest dia ja tens <Text style={{ color: c }}>{fmtH(alreadyLogged)}</Text> registrades (cronòmetre, tests…).
                Si aquesta tasca ja hi és, no les sumis dues vegades.
              </Text>
              <TouchableOpacity onPress={() => onConfirm(0)} activeOpacity={0.75}>
                <Text style={[s.noteLink, { color: c }]}>Ja hi són: marca-la sense sumar</Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity style={[s.btn, { backgroundColor: c }]} onPress={() => onConfirm(h)} activeOpacity={0.8}>
            <Text style={s.btnText}>Fet · sumar {fmtH(h)}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onCancel} style={s.cancel}>
            <Text style={s.cancelText}>Cancel·lar</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 24 },
  card:     { backgroundColor: Colors.surface, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 16, gap: 12, maxWidth: 380, width: '100%', alignSelf: 'center' },
  head:     { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title:    { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.textPrimary },
  label:    { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, marginTop: -6 },
  wheel:    { width: 150, alignSelf: 'center' },
  note:     { backgroundColor: alpha(ENTRY_COLORS.study, 0.08), borderRadius: 10, padding: 10, gap: 6 },
  noteText: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, lineHeight: 17 },
  noteLink: { fontFamily: 'Barlow-SemiBold', fontSize: 12.5 },
  btn:      { borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
  btnText:  { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.bgDark },
  cancel:   { alignItems: 'center', paddingVertical: 2 },
  cancelText: { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textMuted },
});
