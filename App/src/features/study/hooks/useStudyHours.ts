import { useCallback, useMemo, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import {
  appendHours, buildHoursStats, readGoalHours, readHoursLog, removeHourEntry, writeGoalHours,
  DEFAULT_GOAL_HOURS,
  type HourEntry, type HourSource, type HoursStats,
} from '../hoursLog';

type UseStudyHours = {
  log:       HourEntry[];
  stats:     HoursStats;
  goalHours: number;
  add:       (hours: number, source?: HourSource, tema?: number) => Promise<void>;
  remove:    (id: string) => Promise<void>;
  setGoal:   (hours: number) => Promise<void>;
  reload:    () => void;
};

// Horas de estudio reales, derivadas de `study:hoursLog` (cronómetro + alta manual
// + tests) + el objetivo semanal (`study:goalHours`). Único sitio donde se leen:
// si el dashboard, la home de Study y /study/hours calculan cada uno lo suyo,
// acaban contradiciéndose.
//
// useFocusEffect (no useEffect): al volver de /focus las horas de la sesión acaban
// de escribirse, y con useEffect la pantalla enseñaría datos viejos.
export function useStudyHours(): UseStudyHours {
  const [log,  setLog]  = useState<HourEntry[]>([]);
  const [goal, setGoalState] = useState(DEFAULT_GOAL_HOURS);

  useFocusEffect(
    useCallback(() => {
      readHoursLog().then(setLog);
      readGoalHours().then(setGoalState);
    }, [])
  );

  const add = useCallback(async (hours: number, source: HourSource = 'manual', tema?: number) => {
    setLog(await appendHours(hours, source, tema));
  }, []);

  const remove = useCallback(async (id: string) => {
    setLog(await removeHourEntry(id));
  }, []);

  const setGoal = useCallback(async (hours: number) => {
    setGoalState(await writeGoalHours(hours));
  }, []);

  // Rellegir el registre quan un altre component hi ha escrit (p. ex. el tick del Planning a l'Inici)
  const reload = useCallback(() => { void readHoursLog().then(setLog); }, []);

  const stats = useMemo(() => buildHoursStats(log), [log]);
  return { log, stats, goalHours: goal, add, remove, setGoal, reload };
}
