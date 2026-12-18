// Marca — logotipo (OponexLogo) y símbolo (OponexMark)
//
// El interruptor BRAND (src/core/config.ts) decide la marca:
//   'opovers'  símbolo V (la X partida) · logotipo «opo·V·ers» en minúsculas
//   'opodelta' símbolo Δ · OPODELTA       'oponex' la X · OPONEX (la original)
// Regla de color de los dos brazos: «\» teal = Study · «/» naranja = Fit.
//
// <OponexLogo variant="split" />  nombre a color (splash, momentos de marca)
//             variant="white"     todo en un color (UI pequeña)
//             variant="whiteIcon" el símbolo hace de letra dentro del nombre (OPONEX / OPODELTA)
// Fuentes Barlow_600SemiBold / Barlow_700Bold, cargadas en app/_layout.tsx
// (este componente NO llama useFonts). OPOVERS no usa fuentes: son contornos.

import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';
import { BRAND } from '@/core/config';
import { WORDMARK } from './wordmark';

// Símbolos de dos brazos en viewBox 100: "/" naranja = Fit · "\" teal = Study (la regla de la X).
// · Δ: triángulo cerrado (Pau 02/12: sin cruce en la cima).
// · V: los dos brazos se juntan abajo, sin punto (Pau 03/12).
// `name` es el resto del nombre tras OPO; `after` lo que sigue cuando el icono hace de letra.
type BrandMark = { fit: string; study: string; stroke: number; name: string; after: string };
const MARKS: Record<'opodelta' | 'opovers', BrandMark> = {
  opodelta: { fit: 'M50 26 L26 70 L50 70', study: 'M50 26 L74 70 L50 70', stroke: 13, name: 'DELTA', after: 'ELTA' },
  opovers:  { fit: 'M76 26 L50 76',        study: 'M24 26 L50 76',        stroke: 20, name: 'VERS',  after: 'ERS'  },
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
  /** Centra la V (y no la palabra) en el eje: para ir debajo del símbolo (splash). */
  alignOnV?: boolean;
  size?:    number;
  variant?: Variant;
  onLight?: boolean;
  mono?:    boolean;
  /** Sense la V (transparent): l'entrada de l'splash la hi porta volant (18/12/2026) */
  hideV?:   boolean;
};

export function OponexLogo({ size = 32, variant = 'split', onLight = false, mono = false, alignOnV = false, hideV = false }: Props) {
  const C = OPONEX_COLORS;
  const base   = onLight ? C.textOnLight : C.textOnDark;
  const teal   = onLight ? C.tealOnLight : C.tealOnDark;
  const orange = C.orange;

  const opoColor     = mono ? base : variant === 'split' ? orange : base;
  const nexColor     = mono ? base : variant === 'split' ? teal   : base;
  const xLetterColor = mono ? base : variant === 'split' ? teal   : base;
  const useIconX     = variant === 'whiteIcon';

  if (BRAND === 'opovers') {
    // «opo» i «ers» en blanc i només la V de colors, com a la web (Pau, 18/12/2026)
    return <OpoversWordmark size={size} alignOnV={alignOnV}
      opo={base}
      ers={base}
      vLeft={hideV ? 'transparent' : mono ? base : teal} vRight={hideV ? 'transparent' : mono ? base : orange} />;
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

// «opo» teal · V (brazo izquierdo teal, derecho naranja) · «ers» naranja.
function OpoversWordmark({ size, alignOnV, opo, ers, vLeft, vRight }: {
  size: number; alignOnV: boolean; opo: string; ers: string; vLeft: string; vRight: string;
}) {
  // La V cae a la derecha del centro de la palabra: con alignOnV se añade el doble
  // de ese desvío como padding a la derecha y, centrada, la V queda en el eje.
  const vShift = alignOnV ? 2 * size * (WORDMARK.vx - WORDMARK.w / 2) / 1000 : 0;
  return (
    <View style={{ paddingRight: vShift }}>
      <Svg width={size * WORDMARK.w / 1000} height={size * WORDMARK.h / 1000} viewBox={WORDMARK.viewBox}>
        <Path d={WORDMARK.opo} fill={opo} />
        <Path d={WORDMARK.vL} fill="none" stroke={vLeft}  strokeWidth={WORDMARK.stroke} strokeLinecap="round" />
        <Path d={WORDMARK.vR} fill="none" stroke={vRight} strokeWidth={WORDMARK.stroke} strokeLinecap="round" />
        <Path d={WORDMARK.ers} fill={ers} />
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
