import Slider from '@react-native-community/slider';
import type { StyleProp, ViewStyle } from 'react-native';

export type RangeSliderProps = {
  value: number;
  minimumValue: number;
  maximumValue: number;
  step?: number;
  onValueChange: (v: number) => void;
  minimumTrackTintColor: string;
  maximumTrackTintColor: string;
  thumbTintColor: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * Slider natiu (iOS/Android). Al web s'agafa `RangeSlider.web.tsx`: la versió
 * web de `@react-native-community/slider` 4.5.6 crida `findDOMNode`, que React 19
 * ja no té, i l'onboarding es quedava penjat al pas d'objectius (22/11/2026).
 */
export function RangeSlider(p: RangeSliderProps) {
  return <Slider {...p} />;
}
