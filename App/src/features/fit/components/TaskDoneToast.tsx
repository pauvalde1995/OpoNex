import { useEffect } from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withSpring, withDelay, withSequence, runOnJS,
} from 'react-native-reanimated';
import { IconCheck } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme';
import { GOLDEN_COLOR } from '../planner';

// Enhorabona en marcar QUALSEVOL tasca del Planning com a feta (Pau, 10/12/2026).
// Les estrelles del tick es quedaven curtes: ara surt una targeta al centre amb el
// tick del color de la tasca, «Ben fet!» i els punts que dona. És curta (1,4 s) i no
// tapa el «DIA COMPLET!», que continua sent la gran.
const TOTAL_MS = 1400;

export type TaskToast = { key: number; label: string; color: string; pts: number };

export function TaskDoneToast({ toast, onDone }: { toast: TaskToast; onDone: () => void }) {
  const o = useSharedValue(0);
  const sc = useSharedValue(0.6);
  const tick = useSharedValue(0);

  useEffect(() => {
    o.value = withSequence(
      withTiming(1, { duration: 140 }),
      withDelay(TOTAL_MS - 420, withTiming(0, { duration: 280 }, f => { if (f) runOnJS(onDone)(); })),
    );
    sc.value = withSpring(1, { damping: 11, stiffness: 180 });
    tick.value = withDelay(90, withSpring(1, { damping: 7, stiffness: 160 }));
  }, [toast.key]);   // eslint-disable-line react-hooks/exhaustive-deps

  const card = useAnimatedStyle(() => ({ opacity: o.value, transform: [{ scale: sc.value }] }));
  const circle = useAnimatedStyle(() => ({ transform: [{ scale: tick.value }] }));

  return (
    <Modal transparent visible animationType="none" onRequestClose={onDone}>
      <View style={s.wrap} pointerEvents="none">
        <Animated.View style={[s.card, card]}>
          <Animated.View style={[s.circle, { backgroundColor: toast.color }, circle]}>
            <IconCheck size={26} color={Colors.bgDark} strokeWidth={3} />
          </Animated.View>
          <Text style={s.title}>Ben fet!</Text>
          <Text style={s.label} numberOfLines={1}>{toast.label}</Text>
          {toast.pts > 0 && <Text style={s.pts}>+{toast.pts} pts</Text>}
        </Animated.View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  wrap:   { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card:   {
    minWidth: 180, maxWidth: 260, alignItems: 'center', gap: 4, paddingVertical: 16, paddingHorizontal: 20,
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 18,
  },
  circle: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  title:  { fontFamily: 'BarlowCondensed-Bold', fontSize: 22, color: Colors.textPrimary, letterSpacing: 0.5 },
  label:  { fontFamily: 'Barlow-Medium', fontSize: 12, color: Colors.textDim },
  pts:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 16, color: GOLDEN_COLOR, marginTop: 2 },
});
