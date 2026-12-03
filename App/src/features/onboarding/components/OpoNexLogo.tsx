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
// Logotip OPOVERS en unidades de la fuente (1000 = 1 em, línea de base en y=0).
// Letras = contornos de Barlow SemiBold (fontTools, 03/12/2026). La V: alta como
// la x (511) con el mismo overshoot que la «o»; trazo algo más grueso que el palo.
const WORDMARK = {
  w: 3625, h: 730, vx: 1954,   // vx = eje de la V
  viewBox: '0 -530 3625 730', stroke: 136,   // 03/12: V más gruesa que las letras (Pau)
  vL: 'M1758 -451 L1954 -60',
  vR: 'M2150 -451 L1954 -60',
  opo: 'M64 -143Q47 -197 47 -257Q47 -321 63 -371Q86 -441 143 -480Q200 -519 280 -519Q356 -519 412 -480Q467 -441 490 -372Q508 -324 508 -258Q508 -195 491 -144Q468 -73 412 -32Q356 8 279 8Q200 8 144 -32Q87 -72 64 -143ZM381 -172Q391 -205 391 -256Q391 -310 381 -340Q370 -378 343 -398Q316 -419 277 -419Q240 -419 213 -398Q186 -378 174 -340Q164 -305 164 -256Q164 -207 174 -172Q185 -134 212 -113Q240 -92 279 -92Q316 -92 342 -113Q369 -134 381 -172ZM1069 -254Q1069 -183 1052 -132Q1030 -66 982 -29Q933 8 859 8Q788 8 745 -43Q743 -45 741 -44Q739 -43 739 -40V177Q739 182 736 186Q732 189 727 189H635Q630 189 626 186Q623 182 623 177V-499Q623 -504 626 -508Q630 -511 635 -511H727Q732 -511 736 -508Q739 -504 739 -499V-469Q739 -466 741 -465Q743 -464 745 -467Q789 -519 860 -519Q931 -519 980 -482Q1029 -445 1051 -379Q1069 -328 1069 -254ZM951 -256Q951 -329 927 -371Q899 -420 842 -420Q790 -420 764 -372Q741 -333 741 -256Q741 -177 766 -136Q792 -92 841 -92Q894 -92 921 -134Q951 -180 951 -256ZM1183 -143Q1166 -197 1166 -257Q1166 -321 1182 -371Q1205 -441 1262 -480Q1319 -519 1399 -519Q1475 -519 1530 -480Q1586 -441 1609 -372Q1627 -324 1627 -258Q1627 -195 1610 -144Q1587 -73 1531 -32Q1475 8 1398 8Q1319 8 1262 -32Q1206 -72 1183 -143ZM1500 -172Q1510 -205 1510 -256Q1510 -310 1500 -340Q1489 -378 1462 -398Q1435 -419 1396 -419Q1359 -419 1332 -398Q1305 -378 1293 -340Q1283 -305 1283 -256Q1283 -207 1293 -172Q1304 -134 1332 -113Q1359 -92 1398 -92Q1435 -92 1462 -113Q1488 -134 1500 -172Z',
  ers: 'M2712 -257 2711 -226Q2711 -214 2699 -214H2386Q2381 -214 2381 -209Q2384 -176 2390 -164Q2414 -92 2507 -91Q2575 -91 2615 -147Q2619 -153 2625 -153Q2629 -153 2632 -150L2694 -99Q2703 -92 2697 -83Q2666 -39 2614 -15Q2563 9 2500 9Q2422 9 2367 -26Q2313 -61 2288 -124Q2265 -178 2265 -274Q2265 -332 2277 -368Q2297 -438 2352 -478Q2408 -519 2486 -519Q2683 -519 2708 -313Q2712 -288 2712 -257ZM2390 -349Q2384 -332 2382 -305Q2380 -300 2386 -300H2589Q2594 -300 2594 -305Q2592 -330 2588 -343Q2579 -379 2552 -399Q2526 -419 2486 -419Q2449 -419 2424 -400Q2400 -382 2390 -349ZM3112 -504Q3120 -500 3118 -489L3101 -399Q3100 -387 3087 -392Q3072 -397 3052 -397Q3039 -397 3032 -396Q2990 -394 2962 -366Q2934 -339 2934 -295V-12Q2934 -7 2930 -4Q2927 0 2922 0H2830Q2825 0 2821 -4Q2818 -7 2818 -12V-499Q2818 -504 2821 -508Q2825 -511 2830 -511H2922Q2927 -511 2930 -508Q2934 -504 2934 -499V-454Q2934 -450 2935 -450Q2937 -449 2939 -452Q2981 -517 3056 -517Q3088 -517 3112 -504ZM3174 -136V-145Q3174 -150 3177 -154Q3181 -157 3186 -157H3274Q3279 -157 3282 -154Q3286 -150 3286 -145V-143Q3286 -118 3313 -100Q3341 -81 3383 -81Q3423 -81 3448 -98Q3473 -114 3473 -139Q3473 -162 3452 -174Q3432 -185 3386 -198L3348 -210Q3297 -225 3262 -242Q3227 -259 3203 -288Q3179 -318 3179 -364Q3179 -434 3234 -476Q3289 -517 3379 -517Q3440 -517 3486 -498Q3532 -478 3557 -444Q3582 -409 3582 -365Q3582 -360 3578 -356Q3575 -353 3570 -353H3485Q3480 -353 3476 -356Q3473 -360 3473 -365Q3473 -391 3447 -408Q3422 -426 3378 -426Q3339 -426 3314 -412Q3290 -397 3290 -371Q3290 -347 3313 -334Q3337 -322 3392 -307L3414 -301Q3467 -285 3503 -268Q3539 -252 3564 -222Q3589 -193 3589 -146Q3589 -75 3533 -34Q3477 6 3384 6Q3321 6 3273 -12Q3226 -31 3200 -64Q3174 -96 3174 -136Z',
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
};

export function OponexLogo({ size = 32, variant = 'split', onLight = false, mono = false, alignOnV = false }: Props) {
  const C = OPONEX_COLORS;
  const base   = onLight ? C.textOnLight : C.textOnDark;
  const teal   = onLight ? C.tealOnLight : C.tealOnDark;
  const orange = C.orange;

  const opoColor     = mono ? base : variant === 'split' ? orange : base;
  const nexColor     = mono ? base : variant === 'split' ? teal   : base;
  const xLetterColor = mono ? base : variant === 'split' ? teal   : base;
  const useIconX     = variant === 'whiteIcon';

  // OPOVERS (Pau 03/12): «opo» teal · V con el brazo izquierdo teal y el derecho
  // naranja · «ers» naranja, en minúsculas. TODO es un único SVG (las letras son
  // los contornos de Barlow SemiBold, ver WORDMARK): con <Text> + <Svg> la V
  // quedaba más baja en Android, que coloca la línea de base distinto que la web.
  if (BRAND === 'opovers') {
    const opo = mono ? base : variant === 'split' ? teal : base;
    const ers = mono ? base : variant === 'split' ? orange : base;
    // La V cae a la derecha del centro de la palabra: con alignOnV se añade el
    // doble de ese desvío como padding a la derecha y, centrada, la V queda en el eje.
    const vShift = alignOnV ? 2 * size * (WORDMARK.vx - WORDMARK.w / 2) / 1000 : 0;
    return (
      <View style={{ paddingRight: vShift }}>
      <Svg width={size * WORDMARK.w / 1000} height={size * WORDMARK.h / 1000} viewBox={WORDMARK.viewBox}>
        <Path d={WORDMARK.opo} fill={opo} />
        <Path d={WORDMARK.vL} fill="none" stroke={mono ? base : teal}   strokeWidth={WORDMARK.stroke} strokeLinecap="round" />
        <Path d={WORDMARK.vR} fill="none" stroke={mono ? base : orange} strokeWidth={WORDMARK.stroke} strokeLinecap="round" />
        <Path d={WORDMARK.ers} fill={ers} />
      </Svg>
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
