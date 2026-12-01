import { createElement } from 'react';
import { View } from 'react-native';
import type { RangeSliderProps } from './RangeSlider';

/**
 * Web: `<input type="range">` del navegador. Veure `RangeSlider.tsx` per què
 * no es fa servir el slider de la comunitat.
 */
export function RangeSlider({
  value, minimumValue, maximumValue, step = 1, onValueChange,
  minimumTrackTintColor, style,
}: RangeSliderProps) {
  return (
    <View style={[{ justifyContent: 'center' }, style]}>
      {createElement('input', {
        type: 'range',
        min: minimumValue,
        max: maximumValue,
        step,
        value,
        onChange: (e: { target: { value: string } }) => onValueChange(Number(e.target.value)),
        style: { width: '100%', margin: 0, accentColor: minimumTrackTintColor, cursor: 'pointer' },
      })}
    </View>
  );
}
