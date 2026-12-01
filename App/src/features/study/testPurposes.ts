import {
  IconClipboardCheck, IconTargetArrow, IconBuildingBank, IconBook2, IconMathFunction,
  IconRefreshDot,
} from '@tabler/icons-react-native';
import type { TablerIcon, TestPurpose } from './types';
import { SHOW_OFICIAL } from '@/core/config';

// Catálogo de los 5 propósitos de test — fuente de verdad del orden y los textos
// de la pantalla /study/test. Añadir un propósito = añadir una entrada aquí.
export type TestPurposeMeta = {
  id: TestPurpose;
  label: string;
  hint: string;         // una línea: qué es, para que no haga falta abrirlo
  icon: TablerIcon;
  givesMark: boolean;   // si da nota para la media → lleva toggle "Ets de sucre"
};

const ALL_PURPOSES: TestPurposeMeta[] = [
  {
    id: 'test',
    label: 'Test',
    hint: 'Tries els temes i el format. El de sempre.',
    icon: IconClipboardCheck,
    givesMark: true,
  },
  {
    // Va SEGUNDO, pegado al Test: es lo que más veces vas a querer hacer después
    // de uno. Se ve siempre, también con 0 pendientes (Pau, 01/12/2026): así se
    // entiende qué es antes de fallar nada.
    id: 'repas',
    // "Pendents" y no "falladas": desde el simulacre también entran aquí las
    // que dejaste EN BLANC, y llamarlo falladas dejaría fuera la mitad.
    label: 'Repàs de pendents',
    hint: 'Les que has fallat o has deixat en blanc.',
    icon: IconRefreshDot,
    givesMark: false,
  },
  {
    id: 'simulacre',
    label: 'Simulacre',
    hint: "Rèplica de l'examen oficial, cronometrada.",
    icon: IconTargetArrow,
    givesMark: true,
  },
  {
    id: 'oficial',
    label: 'Examen oficial',
    hint: 'Un examen real, adaptat al temari 2026.',
    icon: IconBuildingBank,
    givesMark: true,   // compta com un simulacre (Pau, 30/11/2026)
  },
  {
    id: 'vocabulari',
    label: 'Vocabulari',
    hint: 'Surt la paraula, tries la definició.',
    icon: IconBook2,
    givesMark: false,
  },
  {
    id: 'formules',
    label: 'Xuleta',   // abans «Fórmules i magnituds» (Pau, 01/12/2026)
    hint: 'Totes les fórmules i propietats del temari.',
    icon: IconMathFunction,
    givesMark: false,
  },
];

// `SHOW_OFICIAL` amaga l'examen oficial mentre es revisen les claus.
export const TEST_PURPOSES = ALL_PURPOSES.filter(p => SHOW_OFICIAL || p.id !== 'oficial');
