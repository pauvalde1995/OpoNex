// OponexLogo — componente de marca oficial
//
// ICON  -> <OponexMark />                 X duotono sólido (teal + naranja)
// LOGOS -> <OponexLogo variant="..." />
//   "white"      OPONEX todo blanco, X = letra plana       (UI pequeña / favicons)
//   "whiteIcon"  OPONE blanco + X = icono duotono          (wordmark en solitario)
//   "split"      OPO naranja · NEX teal, X = letra teal    (splash / momentos de marca)
//
// Fuentes: Barlow_600SemiBold (OPO) y Barlow_700Bold (NEX)
// Cargadas en app/_layout.tsx — este componente NO llama useFonts.

import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Line } from 'react-native-svg';

export const OPONEX_COLORS = {
  textOnDark:  '#eaf0f7',
  textOnLight: '#0f1a2b',
  orange:      '#ff6a2b',
  tealOnDark:  '#2fe0a8',
  tealOnLight: '#0f9d72',
};

type Variant = 'white' | 'whiteIcon' | 'split';
type Props = {
  size?:    number;
  variant?: Variant;
  onLight?: boolean;
  mono?:    boolean;
};

export function OponexLogo({ size = 32, variant = 'split', onLight = false, mono = false }: Props) {
  const C = OPONEX_COLORS;
  const base   = onLight ? C.textOnLight : C.textOnDark;
  const teal   = onLight ? C.tealOnLight : C.tealOnDark;
  const orange = C.orange;

  const opoColor     = mono ? base : variant === 'split' ? orange : base;
  const nexColor     = mono ? base : variant === 'split' ? teal   : base;
  const xLetterColor = mono ? base : variant === 'split' ? teal   : base;
  const useIconX     = variant === 'whiteIcon';

  const ls    = size * 0.10;
  const xSize = size * 0.86;

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text style={{ fontFamily: 'Barlow_600SemiBold', fontSize: size, letterSpacing: ls, color: base }}>
        <Text style={{ color: opoColor }}>OPO</Text>
        <Text style={{ fontFamily: 'Barlow_700Bold', color: nexColor }}>NE</Text>
        {!useIconX && <Text style={{ fontFamily: 'Barlow_700Bold', color: xLetterColor }}>X</Text>}
      </Text>

      {useIconX && (
        <Svg
          width={xSize} height={xSize} viewBox="0 0 60 60"
          style={{ marginLeft: ls, marginBottom: size * 0.05 }}
        >
          <Line x1="14" y1="14" x2="46" y2="46" stroke={mono ? base : teal}   strokeWidth={13} strokeLinecap="round" />
          <Line x1="14" y1="46" x2="46" y2="14" stroke={mono ? base : orange} strokeWidth={13} strokeLinecap="round" />
        </Svg>
      )}
    </View>
  );
}

export function OponexMark({ size = 40, mono = false }: { size?: number; mono?: boolean }) {
  const teal   = mono ? '#eaf0f7' : '#2fe0a8';
  const orange = mono ? '#eaf0f7' : '#ff6a2b';
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Line x1="30" y1="30" x2="70" y2="70" stroke={teal}   strokeWidth={16} strokeLinecap="round" />
      <Line x1="30" y1="70" x2="70" y2="30" stroke={orange} strokeWidth={16} strokeLinecap="round" />
    </Svg>
  );
}
