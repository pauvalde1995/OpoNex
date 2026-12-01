import { IconRefresh, IconCheck, IconStar, IconMedal } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import type { TablerIcon } from './types';

// Recompensa por tramos de nota (regla nº2 del producto: registrar progreso
// nunca es silencioso — pero tampoco todos los resultados valen lo mismo).
//
// Tres decisiones que sostienen esto:
//
//  1. UN SUSPENSO NO SE CELEBRA, PERO TAMPOCO SE CASTIGA. Va en azul, no en
//     rojo, y el mensaje mira hacia delante ("ja saps què repassar"). El rojo
//     ya lo ha visto en cada pregunta fallada; repetirlo al final solo
//     desanima, y quien suspende un test es justo quien tiene que volver.
//  2. LA ESCALA ES LA ACADÉMICA ESPAÑOLA (5 / 7 / 9), la que el usuario ya
//     tiene interiorizada. Inventar tramos propios obligaría a explicarlos.
//  3. EL SALTO SE NOTA EN TRES CANALES A LA VEZ — color, icono y duración —,
//     no solo en el color: un 9 tiene que SENTIRSE distinto de un 7, y el
//     ámbar y el oro se parecen demasiado para cargar ellos solos con eso.

export type RewardTier = 'suspens' | 'aprovat' | 'notable' | 'excellent';

export type Reward = {
  tier: RewardTier;
  icon: TablerIcon;
  accent: string;
  title: string;      // el titular de la celebración
  label: string;      // nombre del tramo, para la pantalla de resultado
  durationMs: number;
};

const GOLD = Colors.gold;     // el mismo dorado de la racha del dashboard
const AMBER = Colors.amber;

const TIERS: (Reward & { min: number })[] = [
  {
    min: 0, tier: 'suspens',
    icon: IconRefresh, accent: Colors.blue, label: 'Suspès',
    title: 'Ja saps què repassar', durationMs: 2000,
  },
  {
    min: 5, tier: 'aprovat',
    icon: IconCheck, accent: Colors.teal, label: 'Aprovat',
    title: 'Aprovat!', durationMs: 2200,
  },
  {
    min: 7, tier: 'notable',
    icon: IconStar, accent: AMBER, label: 'Notable',
    title: 'Notable!', durationMs: 2600,
  },
  {
    min: 9, tier: 'excellent',
    icon: IconMedal, accent: GOLD, label: 'Excel·lent',
    title: 'Excel·lent!', durationMs: 3200,
  },
];

// Nota → recompensa. Busca de mayor a menor y devuelve el primer tramo que
// alcanza: añadir un tramo es una línea en TIERS y nada más.
export function rewardFor(nota: number): Reward {
  for (let i = TIERS.length - 1; i >= 0; i--) {
    if (nota >= TIERS[i].min) return TIERS[i];
  }
  return TIERS[0];
}

