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
