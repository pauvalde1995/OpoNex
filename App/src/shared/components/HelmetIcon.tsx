import Svg, { Path } from 'react-native-svg';
import { Colors } from '@/core/theme/colors';

// Casc de bomber (perfil, tradicional: cresta, escut al davant i ala llarga al
// darrere). És l'avatar de Perfil (23/11/2026, Pau).
//
// 🔜 SISTEMA DE NIVELLS (per definir amb Pau): el COLOR del casc dirà el nivell,
// segons la constància i les marques. Per això el color és un paràmetre i no
// està fixat aquí. Quan existeixi, el nivell → color es resol fora d'aquest
// component.
//
// El viewBox retalla l'espai buit del dibuix perquè quedi centrat a la caixa.
type Props = { size?: number; color?: string; badgeColor?: string };

export function HelmetIcon({ size = 44, color = Colors.blue, badgeColor = Colors.surfaceSunken }: Props) {
  return (
    <Svg width={size} height={size * 16 / 21} viewBox="2 3.5 21 15" strokeLinecap="round" strokeLinejoin="round">
      <Path d="M5 15C5 9.8 8.1 6.2 12 6.2C15.9 6.2 18.8 9.6 18.8 15Z" fill={color} />
      <Path d="M7.6 8.2C9.6 4.6 15.2 4.6 17.2 8.6" fill="none" stroke={color} strokeWidth={1.8} />
      <Path d="M2.5 15H18.8C20.6 15 21.8 15.9 22.4 17.8" fill="none" stroke={color} strokeWidth={1.8} />
      <Path d="M7.2 9.6L10 8.9L10.4 12.6L7.9 13.5Z" fill={badgeColor} />
    </Svg>
  );
}
