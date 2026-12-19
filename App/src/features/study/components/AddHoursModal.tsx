import { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, Platform } from 'react-native';
import { IconX, IconClock, IconTrophy } from '@tabler/icons-react-native';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/core/theme/colors';
import { CelebrationOverlay } from '@/shared/components/CelebrationOverlay';
import { fmtDuration } from '../hoursLog';
import { temaLabel } from '../blocs';
import { WheelPicker } from './WheelPicker';
import { STUDY_HOURS, STUDY_SUBJECTS } from '@/features/fit/planner';

// Verde primario Study (mismo que el cronómetro / CTA de Temari)
const PRIMARY      = Colors.green;
const PRIMARY_TEXT = Colors.onGreen;

// 🔄 23/11/2026 (Pau): les MATEIXES rodetes que la Planificació — tema a
// l'esquerra, hores a la dreta — en lloc del stepper gran + xips. Estil net:
// títol petit en Barlow, sense xifres gegants.
function fmtH(h: number): string {
  return `${String(Math.round(h * 10) / 10).replace('.', ',')} h`;
}
const GENERAL    = 'Estudi general';
const temaOpt    = (t: { num: number; title: string }) => `T${t.num} · ${t.title}`;
const TEMA_OPTS  = [GENERAL, ...STUDY_SUBJECTS.map(temaOpt)];
const HOURS_OPTS = STUDY_HOURS.map(fmtH);

type Props = {
  visible: boolean;
  todayHours: number;
  onClose: () => void;
  onAdd: (hours: number, tema?: number) => void;
};

export function AddHoursModal({ visible, todayHours, onClose, onAdd }: Props) {
  const [hours, setHours] = useState(1);
  const [done,  setDone]  = useState(false);
  const [tema,  setTema]  = useState<number | null>(null);   // OPCIONAL

  // resetea el estado cada vez que se abre
  useEffect(() => {
    if (visible) { setHours(1); setDone(false); setTema(null); }
  }, [visible]);

  function confirm() {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    onAdd(hours, tema ?? undefined);
    setDone(true);   // el overlay se cierra solo y llama a onClose
  }

  // Afegir hores ES registrar progrés: es celebra igual que una sessió cronometrada.
  if (done) {
    const rows = [{ label: 'Temps afegit', value: fmtDuration(hours) }];
    if (tema !== null) rows.push({ label: 'Tema', value: temaLabel(tema) });
    return (
      <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
        <CelebrationOverlay
          icon={<IconTrophy size={38} color={Colors.teal} />}
          accent={Colors.teal}
          title="TEMPS REGISTRAT!"
          rows={rows}
          onDone={onClose}
        />
      </Modal>
    );
  }

  const subj = STUDY_SUBJECTS.find(x => x.num === tema) ?? null;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.card} onPress={() => {}}>
          <View style={s.header}>
            <View style={s.titleRow}>
              <IconClock size={15} color={PRIMARY} />
              <Text style={s.title}>Afegir hores</Text>
            </View>
            <TouchableOpacity style={s.close} onPress={onClose} hitSlop={8} accessibilityLabel="Tancar">
              <IconX size={16} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>

          <View style={s.wheels}>
            <View style={s.wheelTema}>
              <Text style={s.wheelLabel}>TEMA</Text>
              <WheelPicker
                value={subj ? temaOpt(subj) : GENERAL}
                options={TEMA_OPTS}
                align="left"
                onChange={v => setTema(STUDY_SUBJECTS[TEMA_OPTS.indexOf(v) - 1]?.num ?? null)}
                accent={PRIMARY}
              />
            </View>
            <View style={s.wheelHours}>
              <Text style={s.wheelLabel}>HORES</Text>
              <WheelPicker
                value={fmtH(hours)}
                options={HOURS_OPTS}
                onChange={v => setHours(STUDY_HOURS[HOURS_OPTS.indexOf(v)] ?? 1)}
                accent={PRIMARY}
              />
            </View>
          </View>

          {/* el nom sencer (a la rodeta només hi cap el començament) i el total d'avui */}
          <Text style={s.full} numberOfLines={2}>{subj ? temaOpt(subj) : GENERAL} · {fmtH(hours)}</Text>
          <Text style={s.preview}>
            Avui {fmtH(todayHours)} <Text style={s.previewArrow}>→</Text> <Text style={s.previewNew}>{fmtH(todayHours + hours)}</Text>
          </Text>

          <TouchableOpacity style={s.confirm} onPress={confirm} activeOpacity={0.85}>
            <Text style={s.confirmText}>Afegir {fmtH(hours)}</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  card:     { width: '100%', maxWidth: 380, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 16, padding: 16, gap: 12 },

  header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  title:    { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.textPrimary },
  close:    { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: Colors.bgDark },

  wheels:     { flexDirection: 'row', gap: 10 },
  wheelTema:  { flex: 1.55, gap: 6 },
  wheelHours: { flex: 1, gap: 6 },
  wheelLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 1.5, color: Colors.textMuted },

  full:         { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textSecondary, textAlign: 'center' },
  preview:      { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, textAlign: 'center', marginTop: -6 },
  previewArrow: { color: Colors.textVeryMuted },
  previewNew:   { fontFamily: 'Barlow-SemiBold', color: Colors.textSecondary },

  confirm:     { backgroundColor: PRIMARY, borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
  confirmText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: PRIMARY_TEXT },
});
