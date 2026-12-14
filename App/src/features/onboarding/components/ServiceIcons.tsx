// ServiceIcons.tsx
// Custom Oponex service icons. Setup:  npx expo install react-native-svg
//
//   <FitIcon />      barbell      (default Colors.orange)
//   <StudyIcon />    open book    (default Colors.teal)
//   <ConnectIcon />  network      (default Colors.blue)
//
// Los defaults son TOKENS de la paleta, no los colores del logo: estos iconos
// son UI (tab bar, filas, chips), y la marca vive en OpoNexLogo.
//   <ModuleMark />   la X de OpoNex con un brazo encendido según el módulo
//
// All accept { size?: number; color?: string }.

import React from 'react';
import Svg, { Path, Circle, Line } from 'react-native-svg';
import { Colors } from '@/core/theme/colors';
import { BRAND_MARK } from './OpoNexLogo';

type IconProps = { size?: number; color?: string };

// ── ModuleMark ────────────────────────────────────────────────────────────
// La X de la marca (misma geometría que OponexMark) usada como icono de módulo:
// se enciende el trazo de la disciplina y el otro queda atenuado. Así el icono
// dice dos cosas a la vez: "esto es OpoNex" y "estás en Fit / en Study".
//
//   trazo "\" (30,30 → 70,70) = STUDY   ·   trazo "/" (30,70 → 70,30) = FIT
//
// Colores de UI (Colors.orange/teal), NO los de marca: este icono convive con
// el resto de la pantalla, que ya va en esos tonos (ver CLAUDE.md — el naranja
// de marca #ff6a2b y el de UI #E8651A son distintos a propósito).
//
// Opacidades (NO transparencia: 1 = opaco, 0 = invisible).
//   LIVE = trazo de la disciplina activa — 0.85 lo suaviza un punto, sin apagarlo.
//   DIM  = el otro brazo — apenas una sombra del logo.
const LIVE_ALPHA = 0.85;
const DIM_ALPHA  = 0.2;

type ModuleMarkProps = { module: 'fit' | 'study'; size?: number };

export function ModuleMark({ module, size = 30 }: ModuleMarkProps) {
  const isFit = module === 'fit';
  // Marca de dos brazos (V de Opovers o Δ de OpoDelta, ver OpoNexLogo)
  if (BRAND_MARK) {
    const mark = BRAND_MARK;
    return (
      // El braç ENCÈS es pinta l'últim: amb el traç gruixut (20) l'apagat li tapava la punta
      <Svg width={size} height={size} viewBox="0 0 100 100">
        {(isFit ? (['study', 'fit'] as const) : (['fit', 'study'] as const)).map(arm => (
          <Path
            key={arm} d={mark[arm]} fill="none"
            stroke={arm === 'fit' ? Colors.orange : Colors.teal}
            strokeOpacity={(arm === 'fit') === isFit ? LIVE_ALPHA : DIM_ALPHA}
            strokeWidth={mark.stroke} strokeLinecap="round" strokeLinejoin="round"
          />
        ))}
      </Svg>
    );
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {/* "\" — Study */}
      <Line
        x1="30" y1="30" x2="70" y2="70"
        stroke={Colors.teal} strokeOpacity={isFit ? DIM_ALPHA : LIVE_ALPHA}
        strokeWidth={16} strokeLinecap="round"
      />
      {/* "/" — Fit */}
      <Line
        x1="30" y1="70" x2="70" y2="30"
        stroke={Colors.orange} strokeOpacity={isFit ? LIVE_ALPHA : DIM_ALPHA}
        strokeWidth={16} strokeLinecap="round"
      />
    </Svg>
  );
}

export function FitIcon({ size = 26, color = Colors.orange }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10" />
    </Svg>
  );
}

export function StudyIcon({ size = 26, color = Colors.teal }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M12 7C9 5 5 5 4 6v12c1-1 5-1 8 1 3-2 7-2 8-1V6c-1-1-5-1-8 1Z" />
      <Path d="M12 7v12" />
    </Svg>
  );
}

export function ConnectIcon({ size = 26, color = Colors.blue }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <Circle cx={6} cy={12} r={2.5} />
      <Circle cx={18} cy={6} r={2.5} />
      <Circle cx={18} cy={18} r={2.5} />
      <Path d="M8.2 10.8 15.8 7.2M8.2 13.2l7.6 3.6" />
    </Svg>
  );
}
