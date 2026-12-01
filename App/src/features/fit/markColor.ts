import { Colors } from '@/core/theme';

// Color de la NOTA GLOBAL (mitjana de les 3 proves) per trams, com MEDALLES
// (Pau, 25/11/2026): or de 9 a 10, plata de 8 a 9, bronze de 7 a 8 i blanc per
// sota del 7 — neutre, sense vermell ni taronja d'alarma. Només la nota global.
export const MARK_TIERS = [
  { min: 9,   color: Colors.gold, label: 'Or' },
  { min: 8,   color: '#B4C2CE', label: 'Plata' },
  { min: 7,   color: '#C98A55', label: 'Bronze' },
  { min: 0,   color: '#FFFFFF', label: 'Sense medalla' },
] as const;

export const markTier = (mark: number) =>
  MARK_TIERS.find(t => mark >= t.min) ?? MARK_TIERS[MARK_TIERS.length - 1];
export const markColor = (mark: number): string => markTier(mark).color;
/** Hi ha medalla (≥ 7): per sota, blanc i cap símbol */
export const hasMedal = (mark: number) => mark >= 7;

/** 0 = sense medalla · 1 bronze · 2 plata · 3 or. Per saber si s'ha PUJAT de medalla */
export const medalRank = (mark: number): number => (mark >= 9 ? 3 : mark >= 8 ? 2 : mark >= 7 ? 1 : 0);
// L'última medalla que l'usuari ja ha vist celebrar (rang): així només es celebra en pujar
export const MEDAL_SEEN_KEY = 'fit:medalSeen';
