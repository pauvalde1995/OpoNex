import { useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { IconX, IconPlayerPlay, IconClock } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { useStudySession } from '../SessionProvider';
import { SegmentedControl } from './SegmentedControl';
import { Dropdown } from './Dropdown';
import { TemaField } from './TemaField';
import { TemaPickerModal } from './TemaPickerModal';

const PRIMARY      = Colors.green;
const PRIMARY_TEXT = Colors.onGreen;

type TimerMode = 'crono' | 'timer' | 'pomodoro';

const MIN_OPTS   = ['15 min', '25 min', '30 min', '45 min', '60 min', '90 min'];
const BREAK_OPTS = ['3 min', '5 min', '10 min', '15 min'];
const CYCLE_OPTS = ['2', '3', '4', '5', '6'];

const mins = (label: string) => parseInt(label, 10);

// Configurador de la sesión de estudio. NO cronometra: al darle a Començar
// entrega el relevo a /focus, que corre a pantalla completa y sin tab bar.
// Separarlos es intencionado — el temporizador no puede vivir en una cajita
// encima de la home si lo que buscamos es quitar distracciones.
type Props = {
  visible: boolean;
  onClose: () => void;
};

export function TimerModal({ visible, onClose }: Props) {
  const router = useRouter();
  const { start: startSession } = useStudySession();

  const [mode,       setMode]       = useState<TimerMode>('pomodoro');
  const [timerLabel, setTimerLabel] = useState(MIN_OPTS[1]);   // 25 min
  const [workLabel,  setWorkLabel]  = useState(MIN_OPTS[1]);   // 25 min
  const [breakLabel, setBreakLabel] = useState(BREAK_OPTS[1]); // 5 min
  const [cycleLabel, setCycleLabel] = useState(CYCLE_OPTS[2]); // 4

  // tema OPCIONAL: no bloquea nada, solo enriquece el registro
  const [tema,      setTema]      = useState<number | null>(null);
  const [temaOpen,  setTemaOpen]  = useState(false);

  function start() {
    onClose();
    // arranca la sesión GLOBAL (sobrevive a minimizar el foco y a salir de la app)
    // y solo después abre la pantalla que la pinta
    startSession(mode, {
      durMin:   mins(timerLabel),
      workMin:  mins(workLabel),
      breakMin: mins(breakLabel),
      cycles:   Number(cycleLabel),
    }, tema ?? undefined);
    setTema(null);
    router.push('/focus');
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.card} onPress={() => {}}>
          <View style={s.header}>
            <View style={s.titleRow}>
              <IconClock size={16} color={PRIMARY} />
              <Text style={s.title}>Temps d&apos;estudi</Text>
            </View>
            <TouchableOpacity style={s.close} onPress={onClose} hitSlop={8}>
              <IconX size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>

          <SegmentedControl<TimerMode>
            options={[
              { value: 'crono',    label: 'Cronòmetre' },
              { value: 'timer',    label: 'Temporitzador' },
              { value: 'pomodoro', label: 'Pomodoro' },
            ]}
            value={mode}
            onChange={setMode}
            activeColor={PRIMARY}
          />

          {mode === 'crono' && (
            <Text style={s.hint}>Compta amunt, sense límit. Atura quan acabis.</Text>
          )}

          {mode === 'timer' && (
            <View style={s.field}>
              <Text style={s.fieldLabel}>Durada</Text>
              <Dropdown value={timerLabel} options={MIN_OPTS} onChange={setTimerLabel} valueColor={Colors.textPrimary} />
            </View>
          )}

          {mode === 'pomodoro' && (
            <View style={s.fieldRow}>
              <View style={s.field}>
                <Text style={s.fieldLabel}>Treball</Text>
                <Dropdown value={workLabel} options={MIN_OPTS} onChange={setWorkLabel} valueColor={Colors.textPrimary} />
              </View>
              <View style={s.field}>
                <Text style={s.fieldLabel}>Descans</Text>
                <Dropdown value={breakLabel} options={BREAK_OPTS} onChange={setBreakLabel} valueColor={Colors.textPrimary} />
              </View>
              <View style={s.field}>
                <Text style={s.fieldLabel}>Cicles</Text>
                <Dropdown value={cycleLabel} options={CYCLE_OPTS} onChange={setCycleLabel} valueColor={Colors.textPrimary} />
              </View>
            </View>
          )}

          <TemaField
            tema={tema}
            onOpen={() => setTemaOpen(true)}
            onClear={() => setTema(null)}
          />

          <TouchableOpacity style={s.startBtn} onPress={start} activeOpacity={0.85}>
            <IconPlayerPlay size={17} color={PRIMARY_TEXT} fill={PRIMARY_TEXT} />
            <Text style={s.startText}>Començar</Text>
          </TouchableOpacity>

          <TemaPickerModal
            visible={temaOpen}
            value={tema}
            onClose={() => setTemaOpen(false)}
            onSelect={setTema}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card:     { width: '100%', maxWidth: 360, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 20, padding: 20, gap: 14 },

  header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  title:    { fontFamily: 'Barlow-SemiBold', fontSize: 16, color: Colors.textPrimary },
  close:    { width: 30, height: 30, alignItems: 'center', justifyContent: 'center', borderRadius: 9 },

  // zIndex: los menús de los dropdowns deben flotar sobre el botón de abajo
  fieldRow:   { flexDirection: 'row', gap: 8, zIndex: 20 },
  field:      { flex: 1, gap: 5, zIndex: 20 },
  fieldLabel: { fontFamily: 'Barlow-Medium', fontSize: 11, color: Colors.textMuted, fontVariant: ['small-caps'], paddingHorizontal: 2 },
  hint:       { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, textAlign: 'center', paddingVertical: 6 },

  startBtn:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: PRIMARY, borderRadius: 14, paddingVertical: 15 },
  startText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: PRIMARY_TEXT },
});
