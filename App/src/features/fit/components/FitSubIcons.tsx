import Svg, { Path } from 'react-native-svg';
import { View, StyleSheet } from 'react-native';
import { IconLungs } from '@tabler/icons-react-native';
import { EXERCISE_ICON } from '@/features/fit/icons';
import type { FitSubKey } from '@/features/fit/planner';

type IconProps = { size?: number; color?: string; strokeWidth?: number };

// Bíceps (braç flexionat) dibuixat a mà: Tabler no en té (23/11/2026).
// Mateix llenguatge que les icones de Tabler: traç 2, extrems rodons, viewBox 24.
export function BicepsIcon({ size = 24, color = '#fff', strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M3 12C5 9 8.5 7 11.5 8.3c1.5.6 2.4 1.7 2.8 2.9" />
      <Path d="M14.3 11.2 14 7.5c-.1-1.6.6-2.8 1.8-3.4l1.6-.7c.9-.4 1.9.1 2.1 1.1L20.4 14c.4 3-1.7 5.5-4.7 5.5H3" />
      <Path d="M15.8 4.1l.6 2.4" />
      <Path d="M7.5 14.5C9 13 11 12.6 13 13.2" />
    </Svg>
  );
}

// Una icona per tipus d'entrenament: les 3 proves fan servir les MATEIXES que la
// pantalla de Fit (arbres · flama · nedador); Cardio = pulmons, Força = bíceps.
export const FIT_SUB_ICON: Record<FitSubKey, (p: IconProps) => React.ReactElement> = {
  vegetacio:   p => <EXERCISE_ICON.vegetacio {...p} />,
  estructural: p => <EXERCISE_ICON.estructural {...p} />,
  aquatic:     p => <EXERCISE_ICON.aquatic {...p} />,
  cardio:      p => <IconLungs {...p} />,
  forca:       p => <BicepsIcon {...p} />,
};

/** Les icones d'una sessió, en fila (una per tipus que s'hi fa) */
export function FitSubIconRow({ keys, size = 12, color, gap = 3 }: {
  keys: FitSubKey[]; size?: number; color: string; gap?: number;
}) {
  if (keys.length === 0) return null;
  return (
    <View style={[s.row, { gap }]}>
      {keys.map(k => <View key={k}>{FIT_SUB_ICON[k]({ size, color })}</View>)}
    </View>
  );
}

const s = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center' } });
