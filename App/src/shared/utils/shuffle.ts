/**
 * Barreja imparcial (Fisher–Yates): totes les ordenacions són igual de probables.
 *
 * 🔴 No fer servir `sort(() => Math.random() - 0.5)`: amb l'algorisme de V8 els
 * elements es queden a prop de la seva posició original. Mesurat el 22/11/2026
 * sobre el banc ordenat per tema: en tests de 10 preguntes el T1 sortia ~10
 * vegades més que el T30.
 */
export function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Barreja les opcions d'una pregunta i recol·loca `correcta` (Pau, 02/12/2026):
 * així no es memoritza «aquesta era la B». `ordre` guarda d'on ve cada opció.
 */
export function shuffleOptions<Q extends { opcions: string[]; correcta: number }>(q: Q): Q & { ordre: number[] } {
  const ordre = shuffle(q.opcions.map((_, i) => i));
  return { ...q, opcions: ordre.map(i => q.opcions[i]), correcta: ordre.indexOf(q.correcta), ordre };
}
