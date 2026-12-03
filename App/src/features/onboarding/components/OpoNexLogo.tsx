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
//
// MARCA (src/core/config.ts): con BRAND = 'opovers' el símbolo es la V —la X
// partida por la mitad— y el nombre OPOVERS; con 'opodelta', la Δ cerrada y
// OPODELTA. Con 'oponex' vuelve todo tal cual estaba.

import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';
import { BRAND } from '@/core/config';

// Símbolos de dos brazos en viewBox 100: "/" naranja = Fit · "\" teal = Study (la regla de la X).
// · Δ: triángulo cerrado (Pau 02/12: sin cruce en la cima).
// · V: los dos brazos se juntan abajo, sin punto (Pau 03/12).
// `name` es el resto del nombre tras OPO; `after` lo que sigue cuando el icono hace de letra.
type BrandMark = { fit: string; study: string; stroke: number; name: string; after: string };
const MARKS: Record<'opodelta' | 'opovers', BrandMark> = {
  opodelta: { fit: 'M50 26 L26 70 L50 70', study: 'M50 26 L74 70 L50 70', stroke: 13, name: 'DELTA', after: 'ELTA' },
  opovers:  { fit: 'M76 26 L50 76',        study: 'M24 26 L50 76',        stroke: 14, name: 'VERS',  after: 'ERS'  },
};
/** Marca de dos brazos activa, o null con la X de OpoNex. */
export const BRAND_MARK: BrandMark | null = BRAND === 'oponex' ? null : MARKS[BRAND];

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

  // OPOVERS (Pau 03/12): «opo» teal · V con el brazo izquierdo teal y el derecho
  // naranja · «ers» naranja, en minúsculas. La V hace de letra: alta como la x y
  // apoyada en la línea de base (alignItems 'baseline': un hijo sin texto se
  // alinea por su borde inferior).
  if (BRAND === 'opovers') {
    const opo = mono ? base : variant === 'split' ? teal : base;
    const ers = mono ? base : variant === 'split' ? orange : base;
    const vH = size * 0.52;
    return (
      <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
        <Text style={{ fontFamily: 'Barlow_600SemiBold', fontSize: size, color: opo }}>opo</Text>
        <Svg width={size * 0.55} height={vH} viewBox="0 0 60 57" style={{ marginHorizontal: size * 0.015 }}>
          <Path d="M7 6.5 L30 50.5" fill="none" stroke={mono ? base : teal}   strokeWidth={13} strokeLinecap="round" />
          <Path d="M53 6.5 L30 50.5" fill="none" stroke={mono ? base : orange} strokeWidth={13} strokeLinecap="round" />
        </Svg>
        <Text style={{ fontFamily: 'Barlow_600SemiBold', fontSize: size, color: ers }}>ers</Text>
      </View>
    );
  }

  const ls    = size * 0.10;
  const xSize = size * 0.86;

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text style={{ fontFamily: 'Barlow_600SemiBold', fontSize: size, letterSpacing: ls, color: base }}>
        <Text style={{ color: opoColor }}>OPO</Text>
        {BRAND_MARK ? (
          !useIconX && <Text style={{ fontFamily: 'Barlow_700Bold', color: nexColor }}>{BRAND_MARK.name}</Text>
        ) : (
          <>
            <Text style={{ fontFamily: 'Barlow_700Bold', color: nexColor }}>NE</Text>
            {!useIconX && <Text style={{ fontFamily: 'Barlow_700Bold', color: xLetterColor }}>X</Text>}
          </>
        )}
      </Text>

      {useIconX && (
        <Svg
          width={xSize} height={xSize} viewBox="0 0 60 60"
          style={{ marginLeft: ls, marginBottom: size * 0.05 }}
        >
          {BRAND_MARK ? (
            <>
              <Path d={BRAND_MARK.study} transform="scale(0.6)" fill="none" stroke={mono ? base : teal}   strokeWidth={BRAND_MARK.stroke} strokeLinecap="round" strokeLinejoin="round" />
              <Path d={BRAND_MARK.fit}   transform="scale(0.6)" fill="none" stroke={mono ? base : orange} strokeWidth={BRAND_MARK.stroke} strokeLinecap="round" strokeLinejoin="round" />
            </>
          ) : (
            <>
              <Line x1="14" y1="14" x2="46" y2="46" stroke={mono ? base : teal}   strokeWidth={13} strokeLinecap="round" />
              <Line x1="14" y1="46" x2="46" y2="14" stroke={mono ? base : orange} strokeWidth={13} strokeLinecap="round" />
            </>
          )}
        </Svg>
      )}
      {/* OPO·Δ·ELTA / OPO·V·ERS: el símbolo hace de letra cuando va dentro del nombre */}
      {useIconX && BRAND_MARK && (
        <Text style={{ fontFamily: 'Barlow_700Bold', fontSize: size, letterSpacing: ls, color: base, marginLeft: ls }}>{BRAND_MARK.after}</Text>
      )}
    </View>
  );
}

export function OponexMark({ size = 40, mono = false }: { size?: number; mono?: boolean }) {
  const teal   = mono ? '#eaf0f7' : '#2fe0a8';
  const orange = mono ? '#eaf0f7' : '#ff6a2b';
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {BRAND_MARK ? (
        <>
          <Path d={BRAND_MARK.study} fill="none" stroke={teal}   strokeWidth={BRAND_MARK.stroke} strokeLinecap="round" strokeLinejoin="round" />
          <Path d={BRAND_MARK.fit}   fill="none" stroke={orange} strokeWidth={BRAND_MARK.stroke} strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <Line x1="30" y1="30" x2="70" y2="70" stroke={teal}   strokeWidth={16} strokeLinecap="round" />
          <Line x1="30" y1="70" x2="70" y2="30" stroke={orange} strokeWidth={16} strokeLinecap="round" />
        </>
      )}
    </Svg>
  );
}
