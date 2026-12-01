import AsyncStorage from '@react-native-async-storage/async-storage';

// Registro de horas de estudio. Lo escriben DOS sitios (el alta manual desde la
// home y la pantalla de foco al acabar una sesión), así que vive aquí y no
// dentro de una pantalla.
export const HOURS_LOG_KEY = 'study:hoursLog';
export const GOAL_KEY      = 'study:goalHours';

// Objetivo semanal por defecto. El onboarding lo pregunta pero aún no lo persiste;
// mientras tanto se edita desde /study/hours y vive en `study:goalHours`.
export const DEFAULT_GOAL_HOURS = 20;
export const GOAL_MIN = 1;
export const GOAL_MAX = 60;

// De dónde salen las horas. Se distingue el TIPO de sesión (no basta con "focus"):
// una hora de pomodoro y una hora añadida a mano no son lo mismo, y el usuario
// tiene que reconocer sus propias entradas para poder corregirlas.
//   'focus' es LEGACY (entradas anteriores a esta distinción) → se muestra "Sessió".
//   `undefined` es aún más viejo → 'manual', que era lo único que existía.
// 'plan' = confirmades en marcar FETA una tasca d'estudi del Planning (23/11/2026)
export type HourSource = 'crono' | 'timer' | 'pomodoro' | 'manual' | 'test' | 'focus' | 'plan';

// `id` para poder borrar una entrada concreta desde /study/hours. Las entradas
// viejas no lo llevan: `readHoursLog` se lo pone al vuelo (y reescribe el log).
// `tema` es OPCIONAL a propósito: es información extra que el usuario da si quiere,
// nunca un campo obligatorio que le frene antes de empezar a estudiar.
export type HourEntry = {
  id?: string; date: string; hours: number;
  source?: HourSource;
  tema?: number;            // número de tema (1–32); ausente = no lo dijo
};

let seq = 0;
const newId = () => `${Date.now()}-${seq++}`;

// fecha local YYYY-MM-DD (orden lexicográfico = orden cronológico)
export function isoDate(d: Date = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

// lunes de la semana de `d` (la semana empieza en lunes, como el planner)
export function mondayOf(d: Date = new Date()): Date {
  const x = new Date(d);
  const dow = (x.getDay() + 6) % 7;   // 0 = lunes
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - dow);
  return x;
}

export const round1 = (n: number) => Math.round(n * 10) / 10;

// Mínimo para que una sesión se registre: un minuto. Las horas se guardan EXACTAS
// (sin redondear): antes se redondeaban a 0,1h al guardarlas y las sesiones de
// menos de ~3 min se convertían en 0 y desaparecían sin avisar.
export const MIN_LOGGABLE_HOURS = 1 / 60;

// Una duración suelta: en minutos si no llega a la hora ("25 min" dice más que
// "0,4h"), en horas a partir de ahí. Los agregados (semana, medias, objetivo) van
// siempre en horas — ahí la unidad natural es la hora.
export function fmtDuration(hours: number): string {
  if (hours < 1) return `${Math.max(1, Math.round(hours * 60))} min`;
  return `${String(round1(hours)).replace('.', ',')}h`;
}

export async function readHoursLog(): Promise<HourEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(HOURS_LOG_KEY);
    const log: HourEntry[] = raw ? JSON.parse(raw) : [];

    // migración: entradas sin id (anteriores a /study/hours) → se les pone uno y
    // se persiste, para que borrar una no dependa de su posición en el array
    // i dates amb hora (ISO sencer, d'abans o d'un altre dispositiu) → dia LOCAL. Les
    // pantalles parteixen per `YYYY-MM-DD` i amb hora sortia «NaNh» (validació 30/11/2026)
    const badDate = (e: HourEntry) => typeof e.date === 'string' && e.date.length > 10;
    if (log.some(e => !e.id || badDate(e))) {
      const fixed = log.map(e => ({
        ...e,
        id: e.id ?? newId(),
        ...(badDate(e) ? { date: isoDate(new Date(e.date)) } : {}),
      }));
      await writeHoursLog(fixed);
      return fixed;
    }
    return log;
  } catch {
    return [];   // storage corrupto → se ignora, no se pierde la sesión
  }
}

async function writeHoursLog(log: HourEntry[]): Promise<void> {
  try { await AsyncStorage.setItem(HOURS_LOG_KEY, JSON.stringify(log)); } catch { /* noop */ }
}

// Añade horas al día de hoy y devuelve el log actualizado.
export async function appendHours(
  hours: number,
  source: HourSource = 'manual',
  tema?: number,
): Promise<HourEntry[]> {
  const log = await readHoursLog();
  const next = [...log, { id: newId(), date: isoDate(), hours, source, ...(tema ? { tema } : {}) }];
  await writeHoursLog(next);
  return next;
}

// Igual que appendHours, però per a un DIA concret (el Planning deixa marcar com a
// feta una tasca d'ahir) i tornant l'id, per poder-la treure si es desmarca.
export async function appendHoursOn(
  date: string, hours: number, source: HourSource, tema?: number,
): Promise<{ log: HourEntry[]; id: string }> {
  const log = await readHoursLog();
  const id = newId();
  const next = [...log, { id, date, hours, source, ...(tema ? { tema } : {}) }];
  await writeHoursLog(next);
  return { log: next, id };
}

// Borra una entrada (una sesión mal registrada, un despiste). Es la razón de ser
// de los ids: el usuario tiene que poder corregir su propio historial.
export async function removeHourEntry(id: string): Promise<HourEntry[]> {
  const log = await readHoursLog();
  const next = log.filter(e => e.id !== id);
  await writeHoursLog(next);
  return next;
}

// ── Objetivo semanal ─────────────────────────────────────────────────────────

export async function readGoalHours(): Promise<number> {
  try {
    const raw = await AsyncStorage.getItem(GOAL_KEY);
    const n = raw ? Number(raw) : NaN;
    return Number.isFinite(n) && n > 0 ? n : DEFAULT_GOAL_HOURS;
  } catch {
    return DEFAULT_GOAL_HOURS;
  }
}

export async function writeGoalHours(hours: number): Promise<number> {
  const clamped = Math.min(GOAL_MAX, Math.max(GOAL_MIN, Math.round(hours)));
  try { await AsyncStorage.setItem(GOAL_KEY, String(clamped)); } catch { /* noop */ }
  return clamped;
}

// ── Volumen por periodo (el "calendario" de /study/hours) ────────────────────

export type Granularity = 'day' | 'week' | 'month';
// `testHours`: la part de `hours` que és fent tests (source 'test') — la barra es parteix
export type Bucket = { key: string; label: string; hours: number; testHours: number; isCurrent: boolean };

const DAY_LETTERS  = ['DL', 'DT', 'DC', 'DJ', 'DV', 'DS', 'DG'];   // la semana empieza en lunes
const MONTH_LABELS = ['Gen', 'Feb', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Oct', 'Nov', 'Des'];

// Ventana de cada vista. El gráfico hace scroll lateral, así que caben más
// periodos de los que se ven de una vez (arranca a la derecha, en el actual).
export const BUCKET_COUNT: Record<Granularity, number> = { day: 30, week: 16, month: 12 };

// Agrupa el log en barras. Los periodos SIN horas también salen (con 0): los
// huecos son justo lo que el usuario tiene que ver.
export function bucketHours(
  log: HourEntry[],
  granularity: Granularity,
  today: Date = new Date(),
): Bucket[] {
  const n = BUCKET_COUNT[granularity];
  const buckets: Bucket[] = [];

  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    let from: Date, to: Date, label: string;

    if (granularity === 'day') {
      d.setDate(d.getDate() - i);
      from = new Date(d); to = new Date(d);
      label = DAY_LETTERS[(d.getDay() + 6) % 7];
    } else if (granularity === 'week') {
      const monday = mondayOf(d);
      monday.setDate(monday.getDate() - i * 7);
      from = monday;
      to   = new Date(monday); to.setDate(to.getDate() + 6);
      label = `${from.getDate()}/${from.getMonth() + 1}`;
    } else {
      from = new Date(d.getFullYear(), d.getMonth() - i, 1);
      to   = new Date(d.getFullYear(), d.getMonth() - i + 1, 0);   // día 0 = último del mes anterior
      label = MONTH_LABELS[from.getMonth()];
    }

    const a = isoDate(from), b = isoDate(to);
    let hours = 0, testHours = 0;
    for (const e of log) if (e.date >= a && e.date <= b) {
      hours += e.hours;
      if (e.source === 'test') testHours += e.hours;
    }

    buckets.push({ key: a, label, hours: round1(hours), testHours: round1(testHours), isCurrent: i === 0 });
  }
  return buckets;
}

// ── Derivadas ────────────────────────────────────────────────────────────────
// El log es la ÚNICA fuente de las horas: hoy, semana y racha se calculan aquí y
// no pueden contradecirse entre sí. Sin datos son 0 / 0 días — un usuario nuevo
// no ha estudiado 14h.

export type HoursStats = {
  todayHours: number;
  weekHours:  number;
  prevWeekHours: number;   // semana pasada — para el delta "vs semana anterior"
  weekDelta:  number;      // weekHours − prevWeekHours
  // Les hores tenen 2 blocs (Pau, 23/11/2026): ESTUDI (sol, acadèmia, crono…) i
  // TESTS (`source: 'test'`). El global és la suma i és el que compta per a l'objectiu.
  weekTestHours:  number;
  weekStudyOnly:  number;
  streakDays: number;
};

// Días seguidos con alguna hora registrada. Si hoy aún no hay nada la racha NO se
// rompe: cuenta desde ayer (el día no ha terminado, todavía estás a tiempo).
export function computeStreak(log: HourEntry[], today: Date = new Date()): number {
  const days = new Set(log.filter(e => e.hours > 0).map(e => e.date));
  if (days.size === 0) return 0;

  const cursor = new Date(today);
  if (!days.has(isoDate(cursor))) cursor.setDate(cursor.getDate() - 1);

  let streak = 0;
  while (days.has(isoDate(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

// Medias de ritmo. Se calculan sobre los días TRANSCURRIDOS desde el primer
// registro (no sobre los días con horas): si solo contáramos los días que
// estudiaste, saltarte una semana te SUBIRÍA la media diaria. Las tres salen del
// mismo ritmo, así que no pueden contradecirse entre ellas.
export type HourAverages = { daily: number; weekly: number; monthly: number; spanDays: number };

const DAYS_PER_MONTH = 30.44;   // media real del año — 30 daría meses de más

export function computeAverages(log: HourEntry[], today: Date = new Date()): HourAverages {
  if (log.length === 0) return { daily: 0, weekly: 0, monthly: 0, spanDays: 0 };

  const first = log.reduce((min, e) => (e.date < min ? e.date : min), log[0].date);
  const [y, m, d] = first.split('-').map(Number);
  const start = new Date(y, m - 1, d);

  const end = new Date(today); end.setHours(0, 0, 0, 0);
  const spanDays = Math.max(1, Math.round((end.getTime() - start.getTime()) / 86_400_000) + 1);

  const total = log.reduce((sum, e) => sum + e.hours, 0);
  const daily = total / spanDays;

  return {
    daily:   round1(daily),
    weekly:  round1(daily * 7),
    monthly: round1(daily * DAYS_PER_MONTH),
    spanDays,
  };
}

export function buildHoursStats(log: HourEntry[], today: Date = new Date()): HoursStats {
  const day  = isoDate(today);
  const week = isoDate(mondayOf(today));

  const prevMonday = mondayOf(today);
  prevMonday.setDate(prevMonday.getDate() - 7);
  const prevWeek = isoDate(prevMonday);

  let todayHours = 0, weekHours = 0, prevWeekHours = 0, weekTest = 0;
  for (const e of log) {
    if (e.date === day) todayHours += e.hours;
    if (e.date >= week) { weekHours += e.hours; if (e.source === 'test') weekTest += e.hours; }
    else if (e.date >= prevWeek) prevWeekHours += e.hours;   // else: la semana pasada excluye ésta
  }

  const w = round1(weekHours), p = round1(prevWeekHours);
  // Només es compara a partir de la 2a setmana amb registres (Pau, 23/11/2026):
  // si el primer registre és d'aquesta setmana, "+2h" no té sentit
  const hasPrior = log.some(e => e.date < week);
  return {
    todayHours: round1(todayHours),
    weekHours: w,
    prevWeekHours: p,
    weekDelta: hasPrior ? round1(w - p) : 0,
    weekTestHours: round1(weekTest),
    weekStudyOnly: round1(Math.max(0, w - round1(weekTest))),
    streakDays: computeStreak(log, today),
  };
}
