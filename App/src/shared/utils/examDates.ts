import AsyncStorage from '@react-native-async-storage/async-storage';

// Dates d'examen (23/11/2026, Pau). Totes dues les pot canviar l'usuari a Perfil:
// - TEÒRIC: per defecte la data oficial de la convocatòria 81/26 (30/01/2027).
//   Si se'n posa una altra, el compte enrere de l'Inici la segueix.
// - PROVA FÍSICA: encara no convocada → absent fins que cadascú la posa.
// Viuen només al dispositiu: `profiles` no té columnes per a elles.
export const THEORY_EXAM_DEFAULT = '2027-01-30';
export const THEORY_EXAM_KEY   = 'study:examDate';        // 'YYYY-MM-DD' o absent (= per defecte)
export const PHYSICAL_EXAM_KEY = 'fit:physicalExamDate';  // 'YYYY-MM-DD' o absent

const ISO = /^\d{4}-\d{2}-\d{2}$/;

async function read(key: string): Promise<string | null> {
  try {
    const v = await AsyncStorage.getItem(key);
    return v && ISO.test(v) ? v : null;
  } catch {
    return null;
  }
}

async function write(key: string, iso: string | null): Promise<void> {
  if (iso) await AsyncStorage.setItem(key, iso);
  else await AsyncStorage.removeItem(key);
}

export const readTheoryExamDate   = async () => (await read(THEORY_EXAM_KEY)) ?? THEORY_EXAM_DEFAULT;
export const saveTheoryExamDate   = (iso: string) => write(THEORY_EXAM_KEY, iso === THEORY_EXAM_DEFAULT ? null : iso);
export const readPhysicalExamDate = () => read(PHYSICAL_EXAM_KEY);
export const savePhysicalExamDate = (iso: string | null) => write(PHYSICAL_EXAM_KEY, iso);

/** '2027-03-14' → '14/03/2027' */
export function fmtExamDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

/**
 * 'YYYY-MM-DD' → Date a mitjanit LOCAL. ⚠️ No `new Date(iso)`: la cadena es
 * llegeix com a mitjanit UTC, i a l'hivern (UTC+1) el compte enrere s'avançaria.
 */
export function localDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Avui en 'YYYY-MM-DD' local */
export function todayIso(): string {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
}
