import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing, runOnJS, type SharedValue, useAnimatedProps, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { OPONEX_COLORS, OponexLogo } from './OpoNexLogo';
import { WORDMARK } from './wordmark';

// Entrada dinàmica de l'splash (Pau, 18/12/2026), com la intro de la web:
//  1. La V es dibuixa GRAN al mig de la pantalla (braç teal d'Estudi, després el taronja de Fit).
//  2. S'encongeix i vola fins al seu lloc dins «opovers», mentre apareixen les lletres.
//  3. Quan hi arriba, la V passa a ser la del logotip (la de l'animació desapareix).
// Es dibuixa movent els PUNTS del traç (no escalant una imatge): a qualsevol mida, nítida.
// Amb «reduir el moviment», tot surt ja al lloc.

const AnimatedPath = Animated.createAnimatedComponent(Path);

export const INTRO = { draw: 200, drawDur: 650, fly: 1150, flyDur: 850, letters: 1550 };
/** Quan ha acabat la V: a partir d'aquí entra la resta de l'splash */
export const INTRO_END = INTRO.fly + INTRO.flyDur;

// Geometria de la V del logotip (unitats de la font, veure wordmark.ts)
const nums = (d: string) => d.match(/-?\d+(\.\d+)?/g)!.map(Number);
const [LX1, LY1, VX, VY] = nums(WORDMARK.vL);   // braç esquerre: dalt → punta
const [RX1, RY1] = nums(WORDMARK.vR);           // braç dret: dalt → punta
const VCX = VX, VCY = (LY1 + VY) / 2;           // centre de la V
const VW = RX1 - LX1;                           // amplada de la V
const TOP = -Number(WORDMARK.viewBox.split(' ')[1]);  // la línia de base és a y = TOP px·u

type Box = { x: number; y: number };

function FlyingArm({ x1, y1, color, start, box, u, W, H, draw, fly }: {
  x1: number; y1: number; color: string; start: number;
  box: Box; u: number; W: number; H: number;
  draw: SharedValue<number>; fly: SharedValue<number>;
}) {
  // Inici: V gran centrada (62 % de l'amplada); final: el lloc exacte dins el logotip
  const k0 = (0.62 * W) / (VW * u);
  const c0x = W / 2, c0y = H * 0.44;
  const props = useAnimatedProps(() => {
    const p = fly.value;
    const k = k0 + (1 - k0) * p;
    // centre de la V a cada moment: de c0 a la seva posició al logotip
    const fx = box.x + VCX * u, fy = box.y + (VCY + TOP) * u;
    const cx = c0x + (fx - c0x) * p, cy = c0y + (fy - c0y) * p;
    const ax = cx + (x1 - VCX) * u * k, ay = cy + (y1 - VCY) * u * k;
    const bx = cx + (VX - VCX) * u * k, by = cy + (VY - VCY) * u * k;
    const len = Math.hypot(bx - ax, by - ay) + 1;
    const t = Math.min(1, Math.max(0, (draw.value - start) / (1 - start) * 1.6));
    return {
      d: `M${ax} ${ay} L${bx} ${by}`,
      strokeWidth: WORDMARK.stroke * u * k,
      strokeDasharray: [len, len],
      strokeDashoffset: len * (1 - t),
      strokeOpacity: t > 0 ? 1 : 0,
    };
  });
  return <AnimatedPath fill="none" stroke={color} strokeLinecap="round" animatedProps={props} />;
}

/** Logotip «opovers» amb l'entrada de la V. Torna dues peces: `logo` (al seu lloc del
 *  layout) i `overlay` (la capa on vola la V: s'ha de posar com a últim fill de la pantalla,
 *  que ocupi tota la pantalla). `size` = mida de la lletra */
export function useWordmarkIntro(size: number): { logo: ReactNode; overlay: ReactNode } {
  const still = useReducedMotion();
  const [done, setDone] = useState(still);
  const [logoAt, setLogoAt] = useState<Box | null>(null);
  const [layer, setLayer] = useState<(Box & { w: number; h: number }) | null>(null);
  const wrap = useRef<View>(null);
  const layerRef = useRef<View>(null);
  const draw = useSharedValue(0);
  const fly = useSharedValue(0);
  const letters = useSharedValue(still ? 1 : 0);
  const u = size / 1000;

  // Posicions a la finestra: del logotip i de la capa (a web l'app és una columna centrada)
  const measureLogo = useCallback(() => {
    wrap.current?.measureInWindow((x, y) => setLogoAt({ x, y }));
  }, []);
  const measureLayer = useCallback(() => {
    layerRef.current?.measureInWindow((x, y, w, h) => setLayer({ x, y, w, h }));
  }, []);

  const ready = !!logoAt && !!layer;
  useEffect(() => {
    if (still || !ready) return;
    draw.value = withDelay(INTRO.draw, withTiming(1, { duration: INTRO.drawDur, easing: Easing.out(Easing.cubic) }));
    fly.value = withDelay(INTRO.fly, withTiming(1, { duration: INTRO.flyDur, easing: Easing.inOut(Easing.cubic) },
      fin => { if (fin) runOnJS(setDone)(true); }));
    letters.value = withDelay(INTRO.letters, withTiming(1, { duration: 500 }));
  }, [still, ready, draw, fly, letters]);

  const lettersStyle = useAnimatedStyle(() => ({ opacity: letters.value }));

  const logo = (
    <Animated.View ref={wrap} onLayout={measureLogo} style={lettersStyle}>
      <OponexLogo variant="split" size={size} alignOnV hideV={!done} />
    </Animated.View>
  );
  const box = logoAt && layer ? { x: logoAt.x - layer.x, y: logoAt.y - layer.y } : null;
  const overlay = done ? null : (
    <View ref={layerRef} onLayout={measureLayer} style={StyleSheet.absoluteFill} pointerEvents="none">
      {box && layer && (
        <Svg width={layer.w} height={layer.h}>
          <FlyingArm x1={LX1} y1={LY1} color={OPONEX_COLORS.tealOnDark} start={0}
            box={box} u={u} W={layer.w} H={layer.h} draw={draw} fly={fly} />
          <FlyingArm x1={RX1} y1={RY1} color={OPONEX_COLORS.orange} start={0.35}
            box={box} u={u} W={layer.w} H={layer.h} draw={draw} fly={fly} />
        </Svg>
      )}
    </View>
  );
  return { logo, overlay };
}

/** Apareix pujant 12 px al cap de `delay` ms */
export function Rise({ delay, children }: { delay: number; children: ReactNode }) {
  const still = useReducedMotion();
  const t = useSharedValue(still ? 1 : 0);
  useEffect(() => {
    if (!still) t.value = withDelay(delay, withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) }));
  }, [t, delay, still]);
  const style = useAnimatedStyle(() => ({ opacity: t.value, transform: [{ translateY: (1 - t.value) * 12 }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}
