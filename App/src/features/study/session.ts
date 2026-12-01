import AsyncStorage from '@react-native-async-storage/async-storage';

// Sesión de estudio activa. Vive FUERA de la pantalla de foco: el usuario puede
// minimizarla y seguir navegando por la app (o salirse a consultar apuntes o a
// preguntarle algo a la IA) — eso también es tiempo de estudio. Por eso el estado
// está aquí y la pantalla solo lo pinta.
export const SESSION_KEY = 'study:activeSession';

// Ausencia por encima de la cual, al volver, preguntamos si contaba como estudio.
// Por debajo no molestamos: consultar algo rápido es parte de estudiar.
export const AWAY_ASK_MS = 15 * 60 * 1000;

// ⚠️ DEV — ACELERADOR DE TIEMPO. RESETEAR A 1 ANTES DE SHIP/BUILD.
//
//   1   → tiempo real (producción)
//   60  → 1 segundo real = 1 minuto de sesión (un pomodoro de 25' dura 25 segundos)
//   600 → 1 segundo real = 10 minutos (para probar ausencias largas y sesiones de horas)
//
// Solo escala lo que se MIDE (lo transcurrido), no los relojes del sistema: los
// timestamps guardados siguen siendo reales, así que nada se corrompe al volver a 1.
// Como todo el tiempo se deriva de aquí, esta constante es el único punto que hay
// que tocar — y afecta igual al crono, al pomodoro, a las horas registradas y al
// umbral de ausencia.
export const TIME_SCALE = 1;

// ms reales → ms de sesión (lo que el usuario "vive")
export const scaleMs = (realMs: number) => realMs * TIME_SCALE;
// ms de sesión → ms reales (para volver a la línea temporal de verdad)
export const unscaleMs = (sessionMs: number) => sessionMs / TIME_SCALE;

export type SessionMode   = 'crono' | 'timer' | 'pomodoro';
export type SessionPhase  = 'work' | 'break';
export type SessionStatus = 'running' | 'paused' | 'done';

export type SessionConfig = { durMin: number; workMin: number; breakMin: number; cycles: number };

export type StudySession = {
  id:             string;
  mode:           SessionMode;
  config:         SessionConfig;
  status:         SessionStatus;
  phase:          SessionPhase;
  cycle:          number;         // ciclo en curso (1-based)
  doneCycles:     number;
  workedMs:       number;         // trabajo consolidado — SIN el tramo en curso
  phaseElapsedMs: number;         // consumido de la fase actual — SIN el tramo en curso
  segStart:       number | null;  // epoch del tramo en curso; null = en pausa
  awaySince:      number | null;  // epoch en que la app pasó a background
  tema?:          number;         // tema que se está estudiando — OPCIONAL
  planId?:        string;         // tasca d'AVUI que l'ha llançada: en acabar es marca feta
  savedHours?:    number;         // solo cuando status = 'done'
};

export function createSession(mode: SessionMode, config: SessionConfig, tema?: number, planId?: string): StudySession {
  return {
    id: `${Date.now()}`,
    mode, config,
    ...(tema ? { tema } : {}),
    ...(planId ? { planId } : {}),
    status: 'running',            // se entra ya estudiando
    phase: 'work',
    cycle: 1,
    doneCycles: 0,
    workedMs: 0,
    phaseElapsedMs: 0,
    segStart: Date.now(),
    awaySince: null,
  };
}

// Duración de la fase actual. El crono no tiene: cuenta hacia arriba sin límite.
export function phaseTotalMs(s: StudySession): number {
  if (s.mode === 'crono') return Infinity;
  if (s.mode === 'timer')  return s.config.durMin * 60_000;
  return (s.phase === 'work' ? s.config.workMin : s.config.breakMin) * 60_000;
}

// ── Derivadas ────────────────────────────────────────────────────────────────
// Todo se calcula a partir de timestamps, NUNCA acumulando ticks: los timers de
// JS se congelan cuando la app pasa a background y perderíamos justo el rato que
// el usuario pasa fuera consultando cosas. Con `Date.now()` el tiempo corre igual
// aunque la app esté suspendida o la maten y vuelva a abrirse.

// lo corrido del tramo actual — único sitio donde el tiempo real se convierte en
// tiempo de sesión (ver TIME_SCALE)
const liveMs = (s: StudySession, now: number) =>
  s.status === 'running' && s.segStart ? scaleMs(Math.max(0, now - s.segStart)) : 0;

export const workedMsNow = (s: StudySession, now = Date.now()) =>
  s.workedMs + (s.phase === 'work' ? liveMs(s, now) : 0);

export const phaseElapsedNow = (s: StudySession, now = Date.now()) =>
  s.phaseElapsedMs + liveMs(s, now);

// Lo que enseña el reloj: el crono sube, el resto baja.
export const displayMs = (s: StudySession, now = Date.now()) =>
  s.mode === 'crono'
    ? workedMsNow(s, now)
    : Math.max(0, phaseTotalMs(s) - phaseElapsedNow(s, now));

// Horas EXACTAS, sin redondear. Redondear aquí tiraba las sesiones cortas: 2 min
// se convertían en 0,0h y se descartaban en silencio ("le doy a guardar y no pasa
// nada"). El redondeo es cosa de la pantalla, no del registro.
export const hoursOf = (s: StudySession, now = Date.now()) =>
  workedMsNow(s, now) / 3_600_000;

// mm:ss, y h:mm:ss al pasar de la hora (el crono no tiene tope)
export function fmtClock(ms: number): string {
  const t = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const sec = t % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

// ── Transiciones ─────────────────────────────────────────────────────────────

// Lleva la sesión al instante `now`. Es un bucle porque la app puede haber estado
// suspendida media hora: en ese rato pueden haber caducado varias fases de golpe
// (trabajo → descanso → trabajo…) y hay que consumirlas todas, no solo una.
export function advance(s: StudySession, now = Date.now()): StudySession {
  if (s.status !== 'running' || s.mode === 'crono') return s;

  let cur = s;
  for (let guard = 0; guard < 500; guard++) {
    const total = phaseTotalMs(cur);
    if (phaseElapsedNow(cur, now) < total) return cur;

    // parte del tramo vivo que todavía pertenece a esta fase (el resto ya es de la siguiente)
    const usedFromRun = total - cur.phaseElapsedMs;
    // el corte se guarda en tiempo REAL: usedFromRun está en tiempo de sesión
    const boundary    = (cur.segStart ?? now) + unscaleMs(usedFromRun);
    const workedMs    = cur.workedMs + (cur.phase === 'work' ? usedFromRun : 0);

    if (cur.mode === 'timer') {
      return { ...cur, workedMs, phaseElapsedMs: total, segStart: null, status: 'done' };
    }

    if (cur.phase === 'work') {
      const doneCycles = cur.doneCycles + 1;
      if (doneCycles >= cur.config.cycles) {
        return { ...cur, workedMs, doneCycles, phaseElapsedMs: total, segStart: null, status: 'done' };
      }
      cur = { ...cur, workedMs, doneCycles, phase: 'break', phaseElapsedMs: 0, segStart: boundary };
    } else {
      // fin del descanso → siguiente ciclo
      cur = { ...cur, workedMs, phase: 'work', cycle: cur.cycle + 1, phaseElapsedMs: 0, segStart: boundary };
    }
  }
  return cur;
}

export function pauseSession(s: StudySession, now = Date.now()): StudySession {
  if (s.status !== 'running') return s;
  const run = liveMs(s, now);
  return {
    ...s,
    status: 'paused',
    segStart: null,
    phaseElapsedMs: s.phaseElapsedMs + run,
    workedMs: s.workedMs + (s.phase === 'work' ? run : 0),
  };
}

export function resumeSession(s: StudySession, now = Date.now()): StudySession {
  return s.status === 'paused' ? { ...s, status: 'running', segStart: now } : s;
}

export function stopSession(s: StudySession, now = Date.now()): StudySession {
  const p = pauseSession(advance(s, now), now);
  return { ...p, status: 'done' };
}

// El usuario dice que el rato que estuvo fuera NO era estudio: se le descuenta.
// Solo toca las horas acreditadas — el reloj de fase no se rebobina (el pomodoro
// ya avanzó de verdad y fingir lo contrario confundiría más que ayudar).
export function discardAway(s: StudySession, awayMs: number): StudySession {
  return { ...s, workedMs: Math.max(0, s.workedMs - awayMs) };
}

// ── Persistencia ─────────────────────────────────────────────────────────────

export async function readSession(): Promise<StudySession | null> {
  try {
    const raw = await AsyncStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as StudySession) : null;
  } catch {
    return null;   // storage corrupto → se arranca sin sesión, no se rompe la app
  }
}

export async function writeSession(s: StudySession): Promise<void> {
  try { await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(s)); } catch { /* noop */ }
}

export async function clearStoredSession(): Promise<void> {
  try { await AsyncStorage.removeItem(SESSION_KEY); } catch { /* noop */ }
}
