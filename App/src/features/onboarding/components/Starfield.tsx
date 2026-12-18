import { memo, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming,
} from 'react-native-reanimated';
import Svg, { Line } from 'react-native-svg';

// Fons d'estrelles de l'entrada (Pau, 18/12/2026): el mateix «univers» que la web
// (opovers.com) — punts blancs que apareixen de mica en mica, alguns parpellegen, i unes
// constel·lacions molt suaus. Posicions fixes (llavor), així no canvien a cada obertura.

const STAR_COUNT = 70;
const WHITE = '#FFFFFF';

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Star = { x: number; y: number; r: number; o: number; delay: number; twinkle: boolean };

function makeStars(): Star[] {
  const rand = rng(81);
  return Array.from({ length: STAR_COUNT }, () => ({
    x: rand(), y: rand(),
    r: 0.6 + rand() * 1.0,
    o: 0.18 + rand() * 0.42,
    delay: rand() * 2600,
    twinkle: rand() < 0.22,
  }));
}

// Tres constel·lacions PETITES a les vores (lluny del logo i dels botons): punts en
// fracció de la pantalla, units en ordre. Els vèrtexs també són estrelles, una mica més clares
const CONSTELLATIONS: [number, number][][] = [
  [[0.08, 0.10], [0.17, 0.06], [0.25, 0.12], [0.21, 0.20], [0.30, 0.24]],
  [[0.74, 0.16], [0.83, 0.12], [0.92, 0.19], [0.86, 0.27]],
  [[0.10, 0.62], [0.18, 0.56], [0.27, 0.60], [0.22, 0.69]],
];
// Sense deformar-se en pantalles d'una altra proporció (iPad…, Pau 18/12/2026): el 1r punt
// fa d'àncora (fracció de la pantalla) i la forma es dibuixa en píxels del mòbil de
// referència (390 × 844), escalada igual en x i en y
const REF_W = 390, REF_H = 844;
function constellationPoints(w: number, h: number): [number, number][][] {
  const k = w / REF_W;
  return CONSTELLATIONS.map(c => {
    const [ax, ay] = c[0];
    return c.map(([x, y]) => [ax * w + (x - ax) * REF_W * k, ay * h + (y - ay) * REF_H * k]);
  });
}

const StarDot = memo(function StarDot({ s, w, h, still }: { s: Star; w: number; h: number; still: boolean }) {
  const op = useSharedValue(still ? s.o : 0);
  useEffect(() => {
    if (still) return;
    const appear = withTiming(s.o, { duration: 1600, easing: Easing.out(Easing.quad) });
    op.value = withDelay(s.delay, s.twinkle
      ? withSequence(appear, withRepeat(withSequence(
          withTiming(s.o * 0.25, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
          withTiming(s.o, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
        ), -1))
      : appear);
  }, [op, s, still]);
  const style = useAnimatedStyle(() => ({ opacity: op.value }));
  const d = s.r * 2;
  return (
    <Animated.View style={[{
      position: 'absolute', left: s.x * w - s.r, top: s.y * h - s.r,
      width: d, height: d, borderRadius: s.r, backgroundColor: WHITE,
    }, style]} />
  );
});

export function Starfield() {
  // Mida de la CAPA, no de la finestra: en tauleta i ordinador l'app és una columna de 520 px
  const [{ w, h }, setSize] = useState({ w: 0, h: 0 });
  const still = useReducedMotion();
  const pts = useMemo(() => constellationPoints(w, h), [w, h]);
  const stars = useMemo(() => [
    ...makeStars(),
    ...pts.flat().map(([x, y], i) => ({ x: x / w, y: y / h, r: 1.3, o: 0.55, delay: 900 + i * 110, twinkle: i % 4 === 1 })),
  ], [pts, w, h]);
  const lines = useSharedValue(still ? 1 : 0);
  useEffect(() => {
    if (!still) lines.value = withDelay(2400, withTiming(1, { duration: 2000 }));
  }, [lines, still]);
  const linesStyle = useAnimatedStyle(() => ({ opacity: lines.value }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none"
      onLayout={e => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {w > 0 && <>
      <Animated.View style={[StyleSheet.absoluteFill, linesStyle]}>
        <Svg width={w} height={h}>
          {pts.flatMap((c, ci) => c.slice(1).map(([x2, y2], i) => (
            <Line key={`${ci}-${i}`} x1={c[i][0]} y1={c[i][1]} x2={x2} y2={y2}
              stroke={WHITE} strokeOpacity={0.1} strokeWidth={1} strokeLinecap="round" />
          )))}
        </Svg>
      </Animated.View>
      {stars.map((s, i) => <StarDot key={i} s={s} w={w} h={h} still={still} />)}
      </>}
    </View>
  );
}
