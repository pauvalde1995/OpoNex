import { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay, withSequence, Easing,
} from 'react-native-reanimated';
import { IconStarFilled } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';

// Petita explosió d'estrelles en marcar una tasca com a FETA (23/11/2026).
// És la recompensa de cada tick; la gran (confeti) queda per al dia complet.
const ANGLES = [-90, -30, 30, 90, 150, 210];

function Star({ angle, color, i }: { angle: number; color: string; i: number }) {
  const t = useSharedValue(0);
  const o = useSharedValue(0);
  useEffect(() => {
    t.value = withDelay(i * 18, withTiming(1, { duration: 520, easing: Easing.out(Easing.cubic) }));
    o.value = withDelay(i * 18, withSequence(withTiming(1, { duration: 80 }), withDelay(260, withTiming(0, { duration: 260 }))));
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps
  const rad = (angle * Math.PI) / 180;
  const st = useAnimatedStyle(() => ({
    opacity: o.value,
    transform: [
      { translateX: Math.cos(rad) * 22 * t.value },
      { translateY: Math.sin(rad) * 22 * t.value },
      { scale: 0.5 + t.value * 0.6 },
      { rotate: `${t.value * 90}deg` },
    ],
  }));
  return (
    <Animated.View style={[s.star, st]}>
      <IconStarFilled size={9} color={i % 2 ? Colors.gold : color} />
    </Animated.View>
  );
}

/** Es pinta centrat sobre el seu pare (que ha de tenir mida). Canvia `k` per tornar-la a llançar. */
export function StarBurst({ color }: { color: string }) {
  return (
    <View pointerEvents="none" style={s.wrap}>
      {ANGLES.map((a, i) => <Star key={i} angle={a} color={color} i={i} />)}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', overflow: 'visible' },
  star: { position: 'absolute' },
});
