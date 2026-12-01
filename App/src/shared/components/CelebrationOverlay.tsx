import { useEffect, useRef, type ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withSpring, withDelay, withSequence,
} from 'react-native-reanimated';
import { Colors, alpha } from '@/core/theme/colors';

// Celebración del core loop (regla nº2): registrar progreso NUNCA es silencioso.
// Nació en fit/add-score y ahora la comparte Study (sesión de estudio guardada),
// así que la recompensa se siente igual en los dos módulos. El único parámetro es
// el color de acento — naranja en Fit, teal en Study.
const CONFETTI_ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320, 350];

function confettiColors(accent: string) {
  return [accent, Colors.teal, Colors.textPrimary, Colors.gold];
}

function Particle({ angle, color, delay }: { angle: number; color: string; delay: number }) {
  const dist    = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    dist.value    = withDelay(delay, withSpring(88, { damping: 9, stiffness: 70 }));
    opacity.value = withDelay(delay, withSequence(
      withTiming(1, { duration: 60 }),
      withDelay(380, withTiming(0, { duration: 380 })),
    ));
  }, [delay, dist, opacity]);

  const style = useAnimatedStyle(() => {
    const rad = (angle * Math.PI) / 180;
    return {
      opacity: opacity.value,
      transform: [
        { translateX: Math.cos(rad) * dist.value },
        { translateY: Math.sin(rad) * dist.value },
      ],
    };
  });

  return <Animated.View style={[s.particle, { backgroundColor: color }, style]} />;
}

type Props = {
  icon:    ReactNode;                            // ya viene coloreado por quien lo usa
  accent:  string;
  title:   string;
  rows?:   { label: string; value: string }[];   // el detalle de lo que se ha guardado
  kicker?: string;                               // línia petita a dalt del títol («TEST ACABAT»)
  // Xifra destacada sota el títol (p. ex. «+10» preguntes) i una línia (p. ex. el tema)
  hero?:   { value: string; label: string; sub?: string };
  onDone:  () => void;
  durationMs?: number;   // total en pantalla (def. 2400)
};

// Tiempo TOTAL en pantalla, de que aparece a que se va (no el "hold"): es lo que
// el usuario percibe y por tanto lo único que tiene sentido poder ajustar.
const DEFAULT_DURATION_MS = 2000;

// desvanecido de salida — se descuenta del total para que el número de arriba sea real
const EXIT_MS = 280;

export function CelebrationOverlay({ icon, accent, title, rows = [], kicker, hero, onDone, durationMs = DEFAULT_DURATION_MS }: Props) {
  const holdMs = Math.max(0, durationMs - EXIT_MS);
  const bgOpacity   = useSharedValue(0);
  const cardScale   = useSharedValue(0.6);
  const cardOpacity = useSharedValue(0);

  // ⚠️ `onDone` suele llegar como flecha nueva en cada render del padre. Si entrara
  // en las deps del efecto, cualquier re-render (y guardar provoca uno: cambian las
  // horas) REINICIARÍA la cuenta atrás y la celebración duraría más de lo pedido.
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    bgOpacity.value   = withTiming(1, { duration: 220 });
    cardScale.value   = withSpring(1, { damping: 13, stiffness: 160 });
    cardOpacity.value = withTiming(1, { duration: 180 });

    // salida automática: la celebración no se cierra a mano, no es un diálogo
    const t = setTimeout(() => {
      bgOpacity.value   = withTiming(0, { duration: EXIT_MS });
      cardOpacity.value = withTiming(0, { duration: EXIT_MS });
      setTimeout(() => onDoneRef.current(), EXIT_MS);
    }, holdMs);
    return () => clearTimeout(t);
  }, [bgOpacity, cardScale, cardOpacity, holdMs]);

  const bgStyle   = useAnimatedStyle(() => ({ opacity: bgOpacity.value }));
  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ scale: cardScale.value }],
  }));

  const palette = confettiColors(accent);

  return (
    <Animated.View style={[s.backdrop, bgStyle]} pointerEvents="none">
      <Animated.View style={[s.card, cardStyle]}>
        <View style={s.particleOrigin}>
          {CONFETTI_ANGLES.map((angle, i) => (
            <Particle key={i} angle={angle} color={palette[i % palette.length]} delay={i * 30} />
          ))}
        </View>

        <View style={[s.iconWrap, { backgroundColor: accent + '1F', borderColor: accent + '55' }]}>
          {icon}
        </View>

        {kicker ? <Text style={[s.kicker, { color: accent }]}>{kicker}</Text> : null}
        <Text style={s.title}>{title}</Text>

        {hero ? (
          <View style={s.hero}>
            <View style={s.heroRow}>
              <Text style={[s.heroVal, { color: accent }]}>{hero.value}</Text>
              <Text style={s.heroLabel}>{hero.label}</Text>
            </View>
            {hero.sub ? <Text style={s.heroSub} numberOfLines={2}>{hero.sub}</Text> : null}
          </View>
        ) : null}

        {rows.length > 0 && (
          <View style={s.rows}>
            {rows.map(r => (
              <View key={r.label} style={s.row}>
                <Text style={s.rowLabel}>{r.label}</Text>
                <Text style={[s.rowValue, { color: accent }]}>{r.value}</Text>
              </View>
            ))}
          </View>
        )}
      </Animated.View>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: alpha(Colors.bgDark, 0.92),
    alignItems: 'center', justifyContent: 'center',
    zIndex: 100,
  },
  card: { alignItems: 'center', paddingHorizontal: 30, paddingVertical: 26, minWidth: 240 },

  particleOrigin: { position: 'absolute', top: 52, left: '50%', width: 0, height: 0 },
  particle: { position: 'absolute', width: 8, height: 8, borderRadius: 4 },

  iconWrap: { width: 78, height: 78, borderRadius: 39, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },

  title: { fontFamily: 'BarlowCondensed-Bold', fontSize: 26, letterSpacing: 1, color: Colors.textPrimary, textAlign: 'center' },

  kicker:    { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2.5, marginBottom: 4 },
  hero:      { marginTop: 12, alignItems: 'center', gap: 2 },
  heroRow:   { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  heroVal:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 52, lineHeight: 54 },
  heroLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 16, color: Colors.textPrimary },
  heroSub:   { fontFamily: 'Barlow-Medium', fontSize: 14, color: Colors.textSecondary, textAlign: 'center', maxWidth: 260 },
  rows:     { marginTop: 14, gap: 6, alignSelf: 'stretch' },
  row:      { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 18 },
  rowLabel: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  rowValue: { fontFamily: 'Barlow-SemiBold', fontSize: 15 },
});
