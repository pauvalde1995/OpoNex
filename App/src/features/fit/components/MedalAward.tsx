import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { IconMedal } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme';
import { fmtMark } from '../types';

// Celebració de MEDALLA NOVA (Pau, 25/11/2026): quan la nota global puja de
// medalla, la medalla apareix gran al centre i després VOLA i s'enganxa al seu
// lloc, al costat de la nota. `target` = centre de la medalla petita, en
// coordenades d'aquesta capa (que cobreix la pantalla del Fit).
const BIG = 128;     // diàmetre de la medalla gran
const SMALL = 34;    // = s.medal de la pantalla Fit

export function MedalAward({ color, label, mark, center, target, onDone }: {
  color: string; label: string; mark: number;
  center: { x: number; y: number };     // on apareix (centre de la capa)
  target: { x: number; y: number };     // on s'enganxa
  onDone: () => void;
}) {
  const backdrop = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;
  const text = useRef(new Animated.Value(0)).current;
  const fly = useRef(new Animated.Value(0)).current;   // 0 = al centre, 1 = al seu lloc
  const flying = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const native = Platform.OS !== 'web';

  const flyHome = () => {
    if (flying.current) return;
    flying.current = true;
    if (timer.current) clearTimeout(timer.current);
    Animated.parallel([
      Animated.timing(text, { toValue: 0, duration: 180, useNativeDriver: native }),
      Animated.timing(fly, { toValue: 1, duration: 650, easing: Easing.inOut(Easing.cubic), useNativeDriver: native }),
      Animated.timing(backdrop, { toValue: 0, duration: 650, useNativeDriver: native }),
    ]).start(() => {
      if (native) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);   // «clic» en enganxar-se
      onDone();
    });
  };

  useEffect(() => {
    if (native) void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Animated.parallel([
      Animated.timing(backdrop, { toValue: 1, duration: 250, useNativeDriver: native }),
      Animated.spring(scale, { toValue: 1, friction: 4, tension: 70, useNativeDriver: native }),
      Animated.timing(text, { toValue: 1, duration: 300, delay: 250, useNativeDriver: native }),
    ]).start();
    timer.current = setTimeout(flyHome, 2000);
    return () => { if (timer.current) clearTimeout(timer.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const k = SMALL / BIG;
  const translateX = fly.interpolate({ inputRange: [0, 1], outputRange: [0, target.x - center.x] });
  const translateY = fly.interpolate({ inputRange: [0, 1], outputRange: [0, target.y - center.y] });
  const shrink = fly.interpolate({ inputRange: [0, 1], outputRange: [1, k] });

  return (
    <TouchableWithoutFeedback onPress={flyHome}>
      <View style={StyleSheet.absoluteFill}>
        <Animated.View style={[StyleSheet.absoluteFill, s.backdrop, { opacity: backdrop }]} />
        <Animated.View style={[s.medal, {
          left: center.x - BIG / 2, top: center.y - BIG / 2,
          backgroundColor: alpha(color, 0.16), borderColor: alpha(color, 0.5),
          transform: [{ translateX }, { translateY }, { scale: Animated.multiply(scale, shrink) }],
        }]}>
          <IconMedal size={68} color={color} strokeWidth={1.6} />
        </Animated.View>
        <Animated.View style={[s.texts, { top: center.y + BIG / 2 + 24, opacity: text }]} pointerEvents="none">
          <Text style={s.kicker}>NOVA MEDALLA</Text>
          <Text style={[s.title, { color }]}>Medalla {label === 'Or' ? "d'or" : `de ${label.toLowerCase()}`}!</Text>
          <Text style={s.sub}>Nota global {fmtMark(mark, 2)}</Text>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const s = StyleSheet.create({
  backdrop: { backgroundColor: alpha(Colors.bgDark, 0.88) },
  medal:    { position: 'absolute', width: BIG, height: BIG, borderRadius: BIG / 2, borderWidth: 3,
              alignItems: 'center', justifyContent: 'center' },
  texts:    { position: 'absolute', left: 0, right: 0, alignItems: 'center', gap: 4 },
  kicker:   { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.textMuted },
  title:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 34 },
  sub:      { fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textDim },
});
