// Marca Opovers — logotipo (OponexLogo) y símbolo (OponexMark)
//
// Símbolo = V (la X de OpoNex partida): «\» teal = Study · «/» naranja = Fit.
// Logotipo «opo·V·ers» en minúsculas: un solo SVG con los contornos de Barlow
// SemiBold (`wordmark.ts`), sin fuentes. Los nombres (`Oponex…`) son históricos.
// 🧹 19/12/2026: fuera OpoNex (X) y OpoDelta (Δ); recuperables del git (commit 551db30).

import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { WORDMARK } from './wordmark';

// La V en viewBox 100: los dos brazos se juntan abajo, sin punto (Pau 03/12), traç 20 (10/12)
type BrandMark = { fit: string; study: string; stroke: number };
export const BRAND_MARK: BrandMark = { fit: 'M76 26 L50 76', study: 'M24 26 L50 76', stroke: 20 };

// Colores de MARCA: no se re-tiñen con el tema (≠ Colors.orange / Colors.teal de la UI)
export const OPONEX_COLORS = {
  textOnDark:  '#eaf0f7',
  textOnLight: '#0f1a2b',
  orange:      '#ff6a2b',
  tealOnDark:  '#2fe0a8',
  tealOnLight: '#0f9d72',
};

type Props = {
  /** Centra la V (y no la palabra) en el eje: para ir debajo del símbolo (splash). */
  alignOnV?: boolean;
  size?:    number;
  onLight?: boolean;
  /** Todo en un color, también la V */
  mono?:    boolean;
  /** Sense la V (transparent): l'entrada de l'splash la hi porta volant (18/12/2026) */
  hideV?:   boolean;
};

/** «opo» i «ers» en blanc i només la V de colors, com a la web (Pau, 18/12/2026) */
export function OponexLogo({ size = 32, onLight = false, mono = false, alignOnV = false, hideV = false }: Props) {
  const C = OPONEX_COLORS;
  const base = onLight ? C.textOnLight : C.textOnDark;
  const teal = onLight ? C.tealOnLight : C.tealOnDark;
  const vLeft  = hideV ? 'transparent' : mono ? base : teal;
  const vRight = hideV ? 'transparent' : mono ? base : C.orange;
  // La V cae a la derecha del centro de la palabra: con alignOnV se añade el doble
  // de ese desvío como padding a la derecha y, centrada, la V queda en el eje.
  const vShift = alignOnV ? 2 * size * (WORDMARK.vx - WORDMARK.w / 2) / 1000 : 0;
  return (
    <View style={{ paddingRight: vShift }}>
      <Svg width={size * WORDMARK.w / 1000} height={size * WORDMARK.h / 1000} viewBox={WORDMARK.viewBox}>
        <Path d={WORDMARK.opo} fill={base} />
        <Path d={WORDMARK.vL} fill="none" stroke={vLeft}  strokeWidth={WORDMARK.stroke} strokeLinecap="round" />
        <Path d={WORDMARK.vR} fill="none" stroke={vRight} strokeWidth={WORDMARK.stroke} strokeLinecap="round" />
        <Path d={WORDMARK.ers} fill={base} />
      </Svg>
    </View>
  );
}

export function OponexMark({ size = 40, mono = false }: { size?: number; mono?: boolean }) {
  const C = OPONEX_COLORS;
  const teal   = mono ? C.textOnDark : C.tealOnDark;
  const orange = mono ? C.textOnDark : C.orange;
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Path d={BRAND_MARK.study} fill="none" stroke={teal}   strokeWidth={BRAND_MARK.stroke} strokeLinecap="round" strokeLinejoin="round" />
      <Path d={BRAND_MARK.fit}   fill="none" stroke={orange} strokeWidth={BRAND_MARK.stroke} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
