import Svg, { Path } from 'react-native-svg';

// Icona del PARC (18/12/2026, Pau): un parc de bombers (teulada, dues cotxeres) amb una
// mancuerna a la façana, perquè el Parc és el gimnàs on entrena el Torn. Substitueix
// `IconBuildingStore` de Tabler (semblava una botiga). Mateixes props que les de Tabler.
// És la mateixa icona que fa servir opovers.com.
export const PARC_ICON_PATH =
  'M3 21h18 M3 10l9-6.5 9 6.5 M5 8.6V21 M19 8.6V21 M7.5 21v-4.5h3.5V21 M13 21v-4.5h3.5V21 ' +
  'M10.5 11.5h3 M9.5 9.8v3.4 M14.5 9.8v3.4 M8 10.6v1.8 M16 10.6v1.8';

export function IconParc({ size = 24, color = 'currentColor', strokeWidth = 2 }: {
  size?: number; color?: string; strokeWidth?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <Path d={PARC_ICON_PATH} />
    </Svg>
  );
}
