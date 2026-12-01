import { useEffect, useRef, useState } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withTiming, withSpring } from 'react-native-reanimated';
import { IconCheck, IconArrowBackUp } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { StarBurst } from './StarBurst';

// Check de "fet" (23/11/2026): quadrat arrodonit amb el check sempre visible (tènue
// mentre no està fet); en marcar-lo s'omple del color de la tasca, fa un bot i surten estrelles. Només les estrelles quan PASSA a fet.
// `armed`: ja feta i tocada un cop → mostra ↺ (un 2n toc la desmarca)
export function TickButton({ done, armed = false, color, size = 22, onPress }: {
  done: boolean; armed?: boolean; color: string; size?: number; onPress: () => void;
}) {
  const was = useRef(done);
  const [burst, setBurst] = useState(0);
  const sc = useSharedValue(1);
  useEffect(() => {
    if (done && !was.current) {
      setBurst(b => b + 1);
      sc.value = withSequence(withTiming(1.35, { duration: 120 }), withSpring(1, { damping: 8, stiffness: 260 }));
    }
    was.current = done;
  }, [done]);   // eslint-disable-line react-hooks/exhaustive-deps
  const st = useAnimatedStyle(() => ({ transform: [{ scale: sc.value }] }));
  return (
    <TouchableOpacity onPress={onPress} hitSlop={10} activeOpacity={0.7} style={s.wrap}>
      <Animated.View style={[s.tick, { width: size, height: size, borderRadius: size * 0.28, borderColor: color }, done && !armed && { backgroundColor: color }, st]}>
        {armed
          ? <IconArrowBackUp size={size * 0.68} color={color} strokeWidth={2.5} />
          : <IconCheck size={size * 0.68} color={done ? Colors.bgDark : alpha(color, 0.45)} strokeWidth={3} />}
      </Animated.View>
      {burst > 0 && <StarBurst key={burst} color={color} />}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  tick: { borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
});
