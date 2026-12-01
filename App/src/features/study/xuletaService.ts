import { XULETA } from './xuletaData';

// XULETA de fórmules (Pau, 30/11/2026): no és un test, és un lloc on CONSULTAR fórmules,
// propietats i unitats. Model: el full que Pau es va fer a l'opo passada.
//
// v2: font pròpia, `OPOVAULT/Bombers_GENE/01_Temario/_Xuleta.md` (fórmules en LaTeX, valors
// en taules). `npm run xuleta` la valida i genera `xuletaData.ts` amb l'HTML ja fet (MathML):
// l'app no porta KaTeX i funciona sense xarxa.

export type XuletaCat = 'formules' | 'propietats' | 'unitats';

export const XULETA_CATS: { id: XuletaCat; label: string }[] = [
  { id: 'formules',   label: 'Fórmules' },
  { id: 'propietats', label: 'Propietats físiques' },
  { id: 'unitats',    label: 'Unitats i valors' },
];

export type XuletaItem = {
  key: string;
  tema: number;
  materia: string;        // «Física», «Hidràulica i bombes»…
  titol: string;
  cat: XuletaCat;
  cita: string | null;    // '3.1' → obre el tema en aquell apartat
  annex: boolean;         // el bloc sencer no surt al manual 2026
  html: string;           // taules i notes, amb les fórmules en MathML
  search: string;         // text pla sense accents, per al cercador
};

export const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function xuletaItems(): XuletaItem[] {
  return XULETA;
}
