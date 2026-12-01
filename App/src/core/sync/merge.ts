// Fusió de llistes quan DOS llocs han canviat la mateixa dada (26/11/2026, Pau:
// «les marques han d'estar vinculades al compte, més que al dispositiu»).
//
// Fusió a 3 bandes: `base` és l'última versió que tots dos coneixien.
//  · a les dues bandes                → es queda (si s'ha editat, guanya la local)
//  · només a una i NO a la base       → és nova: es queda
//  · a la base però falta a una banda → s'ha esborrat: fora (no ressuscita)
// Sense base (dispositiu amb dades d'abans de sincronitzar): unió, sense repetir.

type Item = Record<string, unknown>;
const idOf = (x: unknown) =>
  (x && typeof x === 'object' && typeof (x as Item).id === 'string') ? (x as Item).id as string : JSON.stringify(x);

function parse<T>(s: string | null): T | null {
  if (s === null) return null;
  try { return JSON.parse(s) as T; } catch { return null; }
}

export function mergeList(base: unknown[] | null, local: unknown[], remote: unknown[]): unknown[] {
  const B = new Set((base ?? []).map(idOf));
  const L = new Map(local.map(x => [idOf(x), x]));
  const R = new Map(remote.map(x => [idOf(x), x]));
  const out: unknown[] = [];
  const seen = new Set<string>();
  // Ordre: el del núvol, i després les noves d'aquí
  for (const [id, x] of [...R, ...L]) {
    if (seen.has(id)) continue;
    seen.add(id);
    const inL = L.has(id), inR = R.has(id);
    if (B.has(id) && !(inL && inR)) continue;          // esborrada en una banda
    out.push(inL ? L.get(id) : x);
  }
  return out;
}

const byDateDesc = (a: unknown, b: unknown) =>
  String((b as Item)?.date ?? '').localeCompare(String((a as Item)?.date ?? ''));

/** fit:physical — {vegetacio: [...], estructural: [...], aquatic: [...]}, la més recent primer */
function mergeScores(base: string | null, local: string, remote: string): string | null {
  const b = parse<Record<string, unknown[]>>(base), l = parse<Record<string, unknown[]>>(local),
    r = parse<Record<string, unknown[]>>(remote);
  if (!l || !r) return null;
  const out: Record<string, unknown[]> = {};
  for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) {
    out[k] = mergeList(b?.[k] ?? null, l[k] ?? [], r[k] ?? []).sort(byDateDesc);
  }
  return JSON.stringify(out);
}

/** Llistes planes (hores d'estudi, resultats de tests, gimnasos propis) */
function mergeArrays(base: string | null, local: string, remote: string): string | null {
  const l = parse<unknown[]>(local), r = parse<unknown[]>(remote);
  if (!Array.isArray(l) || !Array.isArray(r)) return null;
  const b = parse<unknown[]>(base);
  return JSON.stringify(mergeList(Array.isArray(b) ? b : null, l, r));
}

/** rank:state — el casc. Un dispositiu nou crea un estat «Bomber des d'avui» abans de baixar
 *  el del compte; si guanyés per ser el més nou, esborraria el casc real. Guanya el que va
 *  començar ABANS (el llinatge de debò); amb el mateix inici, el local */
function mergeRank(_base: string | null, local: string, remote: string): string | null {
  const l = parse<{ start?: string }>(local), r = parse<{ start?: string }>(remote);
  if (!l?.start || !r?.start) return null;
  return r.start < l.start ? remote : local;
}

/** Claus que es poden fusionar. `null` = no s'ha pogut: guanya la més nova */
export const MERGERS: Record<string, (base: string | null, local: string, remote: string) => string | null> = {
  'fit:physical':     mergeScores,
  'study:hoursLog':   mergeArrays,
  'study:resultsLog': mergeArrays,
  'fit:gyms':         mergeArrays,
  'rank:state':       mergeRank,
};
