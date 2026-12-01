import AsyncStorage from '@react-native-async-storage/async-storage';
import { EMPTY_SCORES, SCORES_KEY, EXERCISE_KEYS } from './types';
import type { ExerciseKey, FitScores, ScoreEntry } from './types';
import { recordMarksInPlan, type FitSubKey } from './planner';
import { isoDate } from '@/features/study/hoursLog';

// Única porta d'entrada per DESAR marques (registre a mà i cronòmetre de prova):
// la més recent primer, com llegeixen la home, l'historial i els gràfics.
export async function appendEntries(items: { k: ExerciseKey; entry: ScoreEntry }[]): Promise<void> {
  const raw = await AsyncStorage.getItem(SCORES_KEY);
  const scores: FitScores = raw ? { ...EMPTY_SCORES, ...JSON.parse(raw) } : { ...EMPTY_SCORES };
  // Ordenat per DATA (la més recent primer), no per quan s'ha desat: una marca d'un dia
  // passat no pot passar per «l'última» (nota global, barres de progrés). Sort estable:
  // dins el mateix dia, la que s'acaba de desar queda primer (validació 25/11/2026)
  for (const { k, entry } of items) {
    scores[k] = [entry, ...(scores[k] ?? [])].sort((a, b) => b.date.localeCompare(a.date));
  }
  await AsyncStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  // Constància al Planning: sessions fetes + marques no planificades (24/11/2026)
  await recordMarksInPlan(
    items.map(({ k, entry }) => ({ date: entry.date, prova: k as FitSubKey, simulacre: entry.type === 'simulacro' })),
    iso => new Set(EXERCISE_KEYS.filter(k => scores[k].some(e => e.date === iso))),
  );
}

/** Substitueix una marca ja desada (editar des de l'historial), al mateix lloc de la llista.
 *  Si en canvia la data, la llista es torna a ordenar perquè la més recent continuï primer */
export async function replaceEntry(k: ExerciseKey, entry: ScoreEntry): Promise<void> {
  const raw = await AsyncStorage.getItem(SCORES_KEY);
  const scores: FitScores = raw ? { ...EMPTY_SCORES, ...JSON.parse(raw) } : { ...EMPTY_SCORES };
  scores[k] = (scores[k] ?? []).map(e => (e.id === entry.id ? entry : e))
    .sort((a, b) => b.date.localeCompare(a.date));   // sort estable: el mateix dia no es remena
  await AsyncStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  await recordMarksInPlan(
    [{ date: entry.date, prova: k as FitSubKey, simulacre: entry.type === 'simulacro' }],
    iso => new Set(EXERCISE_KEYS.filter(kk => scores[kk].some(e => e.date === iso))),
  );
}

/** Proves amb marca d'avui (per obrir el cronòmetre a la que falta) */
export async function provesMarkedToday(): Promise<Set<string>> {
  try {
    const raw = await AsyncStorage.getItem(SCORES_KEY);
    const scores: FitScores = raw ? { ...EMPTY_SCORES, ...JSON.parse(raw) } : EMPTY_SCORES;
    const today = isoDate();
    return new Set(EXERCISE_KEYS.filter(k => scores[k].some(e => e.date === today)));
  } catch { return new Set(); }
}

/** Totes les marques desades (buides si no n'hi ha) */
export async function readScores(): Promise<FitScores> {
  try {
    const raw = await AsyncStorage.getItem(SCORES_KEY);
    return raw ? { ...EMPTY_SCORES, ...JSON.parse(raw) } : { ...EMPTY_SCORES };
  } catch { return { ...EMPTY_SCORES }; }
}
