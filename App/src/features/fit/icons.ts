import { IconTrees, IconFlame, IconSwimming } from '@tabler/icons-react-native';
import { FitColors } from '@/core/theme';
import type { ExerciseKey } from './types';

// Una icona i un color per exercici de la prova física — compartits per home, historial i gràfiques
export const EXERCISE_ICON: Record<ExerciseKey, typeof IconTrees> = {
  vegetacio: IconTrees, estructural: IconFlame, aquatic: IconSwimming,
};

export const EXERCISE_COLOR: Record<ExerciseKey, string> = {
  vegetacio: FitColors.vegetacio, estructural: FitColors.estructural, aquatic: FitColors.aquatic,
};
