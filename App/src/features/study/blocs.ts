import {
  IconBuildingBank, IconShieldHalfFilled, IconAtom, IconPlug, IconEngine,
  IconAlertTriangle, IconFlame, IconHeartbeat, IconMountain,
} from '@tabler/icons-react-native';
import type { StudyBloc, StudyTema } from './types';
import { DEFAULT_TEMA_PREGUNTES } from './types';

// ESTRUCTURA DEL TEMARI — no son datos de usuario.
//
// 🔴 ESTRUCTURA OFICIAL: los 9 blocs (A–I) y los 34 temes salen de la
// Resolució ISP/2428/2026, vía `OPOVAULT/.../01_Temario/_Index_Temari.md`. Eso
// NO se inventa aquí: si cambia el temario oficial, se regenera desde el vault.
// Antes había 13 blocs propios y 32 temes con OTRA numeración (T8 era Física,
// hoy es Teoria del foc): las preguntas del vault se anclan por número, así que
// una numeración distinta metía cada pregunta en el tema equivocado en silencio.
//
// `seenTemes`, `mark` y `score` van a 0/null (🧹 19/12/2026: antes llevaban notas
// inventadas): el progreso real lo calcula `blocsWithProgress()` desde
// `study:resultsLog` y devuelve una copia. La estructura del temari es fija; el progreso es del
// usuario — mezclarlos haría que la estructura pareciera variable.
//
// Los rangos de tema son CONTIGUOS por bloc (A=1–5, B=6–7, C=8–11, D=12–15,
// E=16–20, F=21–23, G=24–27, H=28–29, I=30–34): el bloc de un tema se puede
// derivar de su número, así que si algún día hace falta el mapeo NO se escribe
// una tabla aparte — se deriva, o se desincronizará.
// bgColor/textColor solo en blocs con test; los "sin test" (mark null) usan el
// estado neutro del tile.

export const BLOCS: StudyBloc[] = [
  { id: 'lleis-generals',     letter: 'A', name: 'Legislació general',              short: 'Lleis gen.',  icon: IconBuildingBank,     color: '#7F77DD', bgColor: '#3C3489', textColor: '#EEEDFE', temes: [1, 2, 3, 4, 5],       seenTemes: 0, mark: null },
  { id: 'lleis-especifiques', letter: 'B', name: 'Legislació específica',           short: 'Lleis esp.',  icon: IconShieldHalfFilled, color: '#534AB7', temes: [6, 7],                seenTemes: 0, mark: null },
  { id: 'foc-ciencies',       letter: 'C', name: 'Foc i ciències',                  short: 'Foc i cièn.', icon: IconAtom,             color: '#1D9E75', bgColor: '#0F6E56', textColor: '#E1F5EE', temes: [8, 9, 10, 11],        seenTemes: 0, mark: null },
  { id: 'installacions',      letter: 'D', name: 'Instal·lacions i entorn físic',   short: 'Instal·l.',   icon: IconPlug,             color: '#BA7517', bgColor: '#854F0B', textColor: '#FAEEDA', temes: [12, 13, 14, 15],      seenTemes: 0, mark: null },
  { id: 'mitjans',            letter: 'E', name: 'Mitjans i suport a la intervenció', short: 'Mitjans',   icon: IconEngine,           color: '#888780', temes: [16, 17, 18, 19, 20],  seenTemes: 0, mark: null },
  { id: 'gestio',             letter: 'F', name: 'Gestió, comandament i prevenció', short: 'Gestió',      icon: IconAlertTriangle,    color: '#D85A30', bgColor: '#993C1D', textColor: '#FAECE7', temes: [21, 22, 23],          seenTemes: 0, mark: null },
  { id: 'incendis',           letter: 'G', name: 'Intervenció en incendis i NRBQ',  short: 'Incendis',    icon: IconFlame,            color: '#E24B4A', bgColor: '#A32D2D', textColor: '#FCEBEB', temes: [24, 25, 26, 27],      seenTemes: 0, mark: null },
  { id: 'sanitari',           letter: 'H', name: 'Assistència sanitària',           short: 'Sanitari',    icon: IconHeartbeat,        color: '#D4537E', bgColor: '#72243E', textColor: '#FBEAF0', temes: [28, 29],              seenTemes: 0, mark: null },
  { id: 'salvaments',         letter: 'I', name: 'Salvaments i rescats',            short: 'Salvaments',  icon: IconMountain,         color: '#639922', bgColor: '#3F6316', textColor: '#EAF3DE', temes: [30, 31, 32, 33, 34],  seenTemes: 0, mark: null },
];

// Temes del temari oficial 2026 (nombres literales de `_Index_Temari.md`).
// defaultPreguntes uniforme de momento.
const t = (numero: number, name: string): StudyTema =>
  ({ numero, name, score: null, defaultPreguntes: DEFAULT_TEMA_PREGUNTES });

export const TEMES: Record<string, StudyTema[]> = {
  'lleis-generals':     [t(1, 'Constitució, Estatut i Administració'), t(2, 'Funció pública'), t(3, 'PRL i EPI'), t(4, 'Igualtat'), t(5, 'Política lingüística')],
  'lleis-especifiques': [t(6, 'SPEIS i protecció civil'), t(7, "Guàrdia i reestructuració d'Interior")],
  'foc-ciencies':       [t(8, 'Teoria del foc i agents extintors'), t(9, 'Física'), t(10, 'Química'), t(11, 'Electricitat')],
  'installacions':      [t(12, 'Instal·lacions'), t(13, 'Hidràulica i bombes'), t(14, 'Cartografia i orientació'), t(15, 'Construcció')],
  'mitjans':            [t(16, 'Assistències tècniques'), t(17, 'Comunicacions per ràdio'), t(18, "Vehicles d'intervenció"), t(19, 'Conducció i mecànica de vehicles'), t(20, 'Equips de protecció individual')],
  'gestio':             [t(21, "Gestió d'emergències i protecció civil"), t(22, 'Sistema de Comandament (SISCOM)'), t(23, "Prevenció bàsica d'incendis")],
  'incendis':           [t(24, 'Incendis estructurals'), t(25, 'Incendis forestals'), t(26, 'Incendis diversos'), t(27, 'Riscos NRBQ')],
  'sanitari':           [t(28, 'Assistència sanitària'), t(29, 'Incidents de múltiples víctimes')],
  'salvaments':         [t(30, 'Estructures col·lapsades'), t(31, 'Salvaments al medi natural terrestre'), t(32, 'Accidents de mobilitat viària'), t(33, 'Rescat urbà'), t(34, 'Inundacions')],
};

// Índice plano de temes por número — lo necesita cualquiera que guarde un tema
// (una sesión de estudio, una entrada de horas) y luego tenga que mostrar su
// nombre. El log guarda solo el número: el nombre se resuelve aquí.
export type TemaRef = { numero: number; name: string; blocId: string; blocName: string };

export const TEMA_INDEX: TemaRef[] = BLOCS.flatMap(bloc =>
  (TEMES[bloc.id] ?? []).map(tema => ({
    numero: tema.numero,
    name: tema.name,
    blocId: bloc.id,
    blocName: bloc.name,
  })),
).sort((a, b) => a.numero - b.numero);

export const temaByNum = (n: number): TemaRef | undefined => TEMA_INDEX.find(t => t.numero === n);

// "T13 · Hidràulica i bombes" — formato corto para el registro y la celebración
export function temaLabel(n: number): string {
  const t = temaByNum(n);
  return t ? `T${t.numero} · ${t.name}` : `T${n}`;
}

