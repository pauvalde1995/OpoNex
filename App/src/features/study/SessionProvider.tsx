import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AppState, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { appendHours, MIN_LOGGABLE_HOURS } from './hoursLog';
import { markTodayDone, STUDY_SUBJECTS } from '@/features/fit/planner';
import { readNotifSettings } from '@/features/notifications/settings';
import { askPermissionOnce } from '@/features/notifications/schedule';
import { showTimerNotification, hideTimerNotification } from '../../../modules/timer-notification';
import {
  AWAY_ASK_MS, advance, clearStoredSession, createSession, discardAway, displayMs, fmtClock, hoursOf, unscaleMs,
  pauseSession, readSession, resumeSession, scaleMs, stopSession, writeSession,
  type SessionConfig, type SessionMode, type StudySession,
} from './session';

type Ctx = {
  session:    StudySession | null;
  ready:      boolean;            // ya se leyó AsyncStorage: hasta entonces `session: null` no significa "no hay sesión"
  now:        number;             // reloj de repintado (la MEDIDA sale de timestamps, no de esto)
  awayMs:     number | null;      // ausencia larga pendiente de confirmar
  endPrompt:  boolean;            // el usuario pulsó "aturar": falta decidir guardar o descartar
  start:      (mode: SessionMode, config: SessionConfig, tema?: number, planId?: string) => void;
  toggle:     () => void;         // play / pausa
  setTema:    (tema: number | null) => void;   // el tema se puede decir (o corregir) hasta el final
  requestEnd: () => void;         // aturar → abre el diálogo (no decide nada todavía)
  stop:       () => void;         // guardar el temps
  cancel:     () => void;         // descartar SIN registrar nada
  dismissEnd: () => void;         // cerrar el diálogo y seguir estudiando
  dismiss:    () => void;         // cerrar la sesión acabada (tras la celebración)
  keepAway:   () => void;         // "sí, estava consultant" → el rato cuenta
  dropAway:   () => void;         // "no" → se descuenta
};

const SessionCtx = createContext<Ctx | null>(null);

// Crono a la barra de notificacions (Android; Pau, 10/12/2026). Surt en SORTIR de l'app
// amb una sessió viva i marxa en tornar-hi. El temps el compta Android sol; els botons
// (Pausa / Atura) obren l'app a /focus?act=… Si l'usuari la tanca, la sessió continua.
async function showSessionNotification(s: StudySession) {
  if (s.status === 'done' || !(await readNotifSettings()).timer.on) return;
  const tema = s.tema ? STUDY_SUBJECTS.find(t => t.num === s.tema) : undefined;
  const what = tema ? `T${tema.num} · ${tema.title}` : 'Sessió d\'estudi';
  const title = s.mode === 'pomodoro' ? (s.phase === 'work' ? `Pomodoro · ${s.cycle}/${s.config.cycles}` : 'Descans')
    : s.mode === 'timer' ? 'Temporitzador' : 'Estudiant';
  const ms = displayMs(s);
  const running = s.status === 'running';
  const countDown = s.mode !== 'crono';
  showTimerNotification({
    title, body: running ? what : `En pausa · ${fmtClock(ms)} · ${what}`,
    baseMs: countDown ? Date.now() + unscaleMs(ms) : Date.now() - unscaleMs(ms),
    countDown, running, pauseLabel: running ? 'Pausa' : 'Continua', stopLabel: 'Atura', scheme: 'opovers',
  });
}

export function useStudySession(): Ctx {
  const ctx = useContext(SessionCtx);
  if (!ctx) throw new Error('useStudySession fuera de StudySessionProvider');
  return ctx;
}

// Dueño único de la sesión de estudio. Vive en el layout raíz para que el
// cronómetro sobreviva a la navegación: el usuario minimiza el foco, se pasea por
// la app y el tiempo sigue corriendo (lo enseña la SessionPill sobre el tab bar).
export function StudySessionProvider({ children }: { children: ReactNode }) {
  const [session,   setSession]   = useState<StudySession | null>(null);
  const [ready,     setReady]     = useState(false);
  const [awayMs,    setAwayMs]    = useState<number | null>(null);
  const [endPrompt, setEndPrompt] = useState(false);
  const [now,       setNow]       = useState(Date.now());

  const sessionRef   = useRef<StudySession | null>(null);
  const finalizedRef = useRef<string | null>(null);   // horas registradas una sola vez por sesión
  sessionRef.current = session;

  // Al arrancar, rescatamos la sesión que hubiera: si mataron la app estudiando,
  // el tiempo transcurrido desde entonces sigue contando (sale de los timestamps).
  useEffect(() => {
    (async () => {
      const s = await readSession();
      setSession(s ? advance(s) : null);
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (session) writeSession(session);
    else clearStoredSession();
    // Sessió acabada o descartada → fora la notificació del crono
    if (!session || session.status === 'done') hideTimerNotification();
  }, [session, ready]);

  // Este intervalo NO mide: solo repinta el reloj. Si se congela (background) no
  // se pierde ni un segundo, porque el tiempo se deriva de Date.now().
  useEffect(() => {
    if (session?.status !== 'running') return;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [session?.status]);

  // avanzar de fase (trabajo ↔ descanso, fin de ciclos, fin del temporizador)
  useEffect(() => {
    if (session?.status !== 'running') return;
    const next = advance(session, now);
    if (next !== session) setSession(next);
  }, [now, session]);

  // Acabada la sesión → registrar horas. La celebración la pinta SessionCelebration
  // en cuanto aparece `savedHours` (core loop, regla nº2: nunca en silencio).
  useEffect(() => {
    if (!session || session.status !== 'done' || session.savedHours !== undefined) return;
    if (finalizedRef.current === session.id) return;
    finalizedRef.current = session.id;

    const hours = hoursOf(session);

    // menos de un minuto: no hay nada que registrar ni nada que celebrar
    if (hours < MIN_LOGGABLE_HOURS) { setSession(null); return; }

    (async () => {
      // el `source` es el TIPO de sesión (crono/timer/pomodoro): el registro debe
      // distinguirlos, no meterlos todos en un "focus" genérico
      await appendHours(hours, session.mode, session.tema);
      // Llançada des d'AVUI → la tasca queda feta sola (Pau, 24/11/2026)
      if (session.planId) await markTodayDone(session.planId);
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSession(cur => (cur && cur.id === session.id ? { ...cur, savedHours: hours } : cur));
    })();
  }, [session]);

  // Salir de la app NO rompe la sesión: buscar algo o preguntarle a la IA también
  // es estudiar. Pero si la ausencia fue larga preguntamos al volver, para que un
  // cronómetro olvidado no se cuele como 6h en las estadísticas.
  useEffect(() => {
    const sub = AppState.addEventListener('change', state => {
      const cur = sessionRef.current;
      if (!cur) return;

      if (state === 'active') {
        hideTimerNotification();
        if (cur.awaySince === null) return;
        // en tiempo de sesión: con TIME_SCALE alto, el umbral de ausencia se
        // alcanza en segundos y el AwayModal se puede probar sin esperar 15 min
        const away = scaleMs(Date.now() - cur.awaySince);
        const back = advance({ ...cur, awaySince: null });
        setSession(back);
        setNow(Date.now());
        if (back.status !== 'done' && away >= AWAY_ASK_MS) setAwayMs(away);
      } else {
        if (state === 'background') void showSessionNotification(advance(cur));
        if (cur.status === 'running' && cur.awaySince === null) setSession({ ...cur, awaySince: Date.now() });
      }
    });
    return () => sub.remove();
  }, []);

  const value: Ctx = {
    session, ready, now, awayMs, endPrompt,
    start: (mode, config, tema, planId) => {
      if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setSession(createSession(mode, config, tema, planId));
      setNow(Date.now());
      void askPermissionOnce();   // per al crono a la barra
    },
    toggle: () => setSession(cur => {
      if (!cur || cur.status === 'done') return cur;
      if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      const s = advance(cur);
      return s.status === 'running' ? pauseSession(s) : resumeSession(s);
    }),

    // El tema se puede añadir o cambiar mientras la sesión vive — también al
    // aturarla, que es cuando el usuario sabe de verdad qué ha estado estudiando.
    setTema: (tema) => setSession(cur => {
      if (!cur) return cur;
      const next = { ...cur };
      if (tema === null) delete next.tema; else next.tema = tema;
      return next;
    }),

    // Aturar no decide: PREGUNTA. Guardar y descartar son las dos salidas, y las
    // dos viven en el mismo diálogo — así el usuario no tiene que acertar el botón
    // a la primera. Se pausa mientras decide: el reloj no puede seguir corriendo
    // detrás de una pregunta.
    requestEnd: () => {
      setSession(cur => (cur && cur.status === 'running' ? pauseSession(advance(cur)) : cur));
      setEndPrompt(true);
    },
    dismissEnd: () => setEndPrompt(false),

    stop: () => {
      setEndPrompt(false);
      setSession(cur => (cur && cur.status !== 'done' ? stopSession(cur) : cur));
    },
    // Descartar TIRA el tiempo hecho (no pasa por 'done', así que nunca llega a
    // appendHours). Es la salida para la sesión que arrancaste por error o la que
    // se quedó corriendo sola — sin ella el usuario solo podría mentirse.
    cancel: () => {
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      setEndPrompt(false);
      setSession(null);
    },
    dismiss: () => setSession(null),
    keepAway: () => setAwayMs(null),
    dropAway: () => {
      setSession(cur => (cur && awayMs ? discardAway(cur, awayMs) : cur));
      setAwayMs(null);
    },
  };

  return <SessionCtx.Provider value={value}>{children}</SessionCtx.Provider>;
}
