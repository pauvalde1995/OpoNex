import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  SCORES_KEY, BAREM_KEY, EMPTY_SCORES, EXERCISE_KEYS, computeGlobalMark, currentOfficial, entryMark,
  type Barem, type FitScores, type ExerciseKey,
} from '../types';
import { isoDate, mondayOf } from '@/features/study/hoursLog';
import { loadWeeks, isFitSession, todayIndex, type PlanEntry, type WeekPlan } from '../planner';

// Sessions d'entrenament PLANIFICADES aquesta setmana: totes i fins avui (Inici, 29/11/2026)
function plannedSessions(plan: WeekPlan): { week: number; toDate: number } {
  let week = 0, toDate = 0;
  const today = todayIndex();
  for (let d = 0; d < 7; d++) {
    const n = ((plan[d] ?? []) as PlanEntry[]).filter(isFitSession).length;
    week += n;
    if (d <= today) toDate += n;
  }
  return { week, toDate };
}

// Sessions FETES al Planning (23/11/2026, Pau): cada entrada marcada = 1 sessió.
// Un dia amb marca registrada i SENSE res planificat també compta (entreno
// improvisat); si el dia ja té una sessió feta, la marca no la duplica.
function weekSessions(plan: WeekPlan, scores: FitScores, mon: Date): number {
  let n = 0;
  for (let d = 0; d < 7; d++) {
    const day = new Date(mon); day.setDate(mon.getDate() + d);
    const iso = isoDate(day);
    const fitPlanned = ((plan[d] ?? []) as PlanEntry[]).filter(isFitSession);
    const done = fitPlanned.filter(e => e.done).length;
    const marked = EXERCISE_KEYS.some(k => scores[k].some(e => e.date === iso));
    // La marca sola només compta si el dia NO tenia cap sessió planificada (entreno
    // improvisat). Si n'hi havia, compta quan està feta: amb varies proves, quan
    // totes tenen marca (es marca sola, `syncFitDoneToday`) — Pau, 24/11/2026
    n += done > 0 ? done : marked && fitPlanned.length === 0 ? 1 : 0;
  }
  return n;
}

// Resum de Fit per a pantalles de fora de Fit (l'Inici):
//   · mark — nota de la prova física (suma / 3). `null` = encara no hi ha els
//     tres exercicis (o no hi ha barem): es mostra "—", mai un número inventat.
//   · weekSessions / lastWeekSessions — SESSIONS d'aquesta setmana i l'anterior.
//
// 🔴 Per què sessions i no hores (20/11/2026, Pau): Fit no té registre d'hores.
// Una sessió = un DIA amb alguna marca (entrenament o simulacre): desar les tres
// proves d'una tirada és una sola sessió, no tres. Quan arribi Strava / Garmin
// hi haurà hores de debò i es podrà passar a hores, com l'Estudi.
// hasPrior: hi ha alguna sessió ABANS d'aquesta setmana. Sense, no es compara
// amb l'anterior (Pau, 23/11/2026: un "+1" la primera setmana no té sentit)
// totalSessions: totes les sessions des de sempre (2 anys enrere), per al Perfil (Pau, 27/11/2026)
// marks: la nota de cada prova (la que compta ara) · planned: sessions planificades (setmana / fins avui)
export type FitSummary = {
  mark: number | null; weekSessions: number; lastWeekSessions: number; hasPrior: boolean; totalSessions: number;
  marks: Record<ExerciseKey, number | null>; planned: { week: number; toDate: number };
};

const NO_MARKS = { vegetacio: null, estructural: null, aquatic: null };
const EMPTY: FitSummary = { mark: null, weekSessions: 0, lastWeekSessions: 0, hasPrior: false, totalSessions: 0, marks: NO_MARKS, planned: { week: 0, toDate: 0 } };
const TOTAL_WEEKS = 104;

export function sessionsBetween(scores: FitScores, from: string, to: string): number {
  const days = new Set<string>();
  for (const k of EXERCISE_KEYS) {
    for (const e of scores[k]) if (e.date >= from && e.date < to) days.add(e.date);
  }
  return days.size;
}

export function useFitSummary(): FitSummary & { reload: () => void } {
  const [sum, setSum] = useState<FitSummary>(EMPTY);
  const load = useCallback(() => {
    void (async () => {
      try {
        const [rawS, rawB, weeks] = await Promise.all([
          AsyncStorage.getItem(SCORES_KEY), AsyncStorage.getItem(BAREM_KEY), loadWeeks(-TOTAL_WEEKS, 0),
        ]);
        const scores: FitScores = rawS ? { ...EMPTY_SCORES, ...JSON.parse(rawS) } : EMPTY_SCORES;
        const barem: Barem | null = rawB ? JSON.parse(rawB) : null;

        const mon = mondayOf();
        const prev = new Date(mon); prev.setDate(prev.getDate() - 7);
        const monIso = isoDate(mon);
        const hasPrior = EXERCISE_KEYS.some(k => scores[k].some(e => e.date < monIso))
          || Object.entries(weeks).some(([o, p]) => Number(o) < 0
            && Object.values(p).some(l => l?.some(e => e.done && isFitSession(e))));
        let totalSessions = 0;
        for (let w = -TOTAL_WEEKS; w <= 0; w++) {
          const m = new Date(mon); m.setDate(m.getDate() + 7 * w);
          totalSessions += weekSessions(weeks[w] ?? {}, scores, m);
        }
        setSum({
          totalSessions,
          mark: barem ? computeGlobalMark(scores, barem) : null,
          weekSessions: weekSessions(weeks[0] ?? {}, scores, mon),
          lastWeekSessions: weekSessions(weeks[-1] ?? {}, scores, prev),
          hasPrior,
          marks: Object.fromEntries(EXERCISE_KEYS.map(k => {
            const e = barem ? currentOfficial(k, scores[k]) : undefined;
            return [k, e && barem ? entryMark(k, barem, e) : null];
          })) as Record<ExerciseKey, number | null>,
          planned: plannedSessions(weeks[0] ?? {}),
        });
      } catch {
        setSum(EMPTY);
      }
    })();
  }, []);
  useFocusEffect(load);
  // `reload`: després de marcar una sessió com a feta des de l'Inici
  return { ...sum, reload: load };
}
