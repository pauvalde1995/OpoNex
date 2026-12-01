import AsyncStorage from '@react-native-async-storage/async-storage';
import { uuid } from '@/core/utils/uuid';
import type { BlocScore, PersonalStats, StudyBloc, TemaScore, UserTestStats } from './types';
import { TEMES_TOTAL, WRONG_PENALTY } from './types';

// Registro local de RESULTADOS de test — el gemelo de `hoursLog` para las notas.
//
// Mismo principio: se guarda solo lo que pasó (qué test, cuántas acertó y de qué
// temas) y **todo lo demás se DERIVA**. Medias, KPIs, notas por bloc y progreso
// del temario salen de aquí, así que no pueden contradecirse entre pantallas.
// Antes eran cuatro constantes mock independientes y cada una decía una cosa.
//
// ⚠️ Es LOCAL a propósito. Las respuestas también viajan a Supabase, pero eso es
// telemetría para Pau: leerlas de vuelta exigiría dar SELECT a `anon`, y sin
// login eso deja a cualquiera leer los datos de los demás. El usuario ve sus
// notas desde su dispositivo, al instante y sin red.

const KEY = 'study:resultsLog';

// Cuántos tests entran en la media que se enseña. Tres es lo que dice la UI
// ("sobre els últims 3") y lo que tiene sentido: una media de por vida tarda
// meses en moverse y deja de ser un incentivo.
export const AVG_WINDOW = 3;

export type TestResult = {
  id: string;
  date: string;                  // ISO
  isSucre: boolean;              // true = no cuenta para medias ni KPIs
  total: number;                 // preguntas del test
  encerts: number;
  msTotal: number;
  // Desglose por tema: sin él no se pueden dar notas por tema ni por bloc, que
  // es justo lo que pide la pantalla de estadísticas.
  // `blanks` (simulacre, des del 01/12/2026): les en blanc del tema. Sense això la nota
  // per tema les comptava com a errors i restaven ¼ cadascuna.
  perTema: Record<number, { total: number; encerts: number; blanks?: number }>;
  // Códigos de las preguntas ACERTADAS y FALLADAS en este test. Con los dos se
  // puede saber cuáles siguen pendientes: basta con mirar la ÚLTIMA vez que
  // contestaste cada una.
  encertades?: string[];
  fallades?: string[];
  // 🔴 Las que dejó EN BLANCO. Solo existen en el simulacre, que es el único
  // modo donde se puede pasar de pregunta sin contestar. Van aparte de las
  // falladas porque para la NOTA no son lo mismo (un blanco no penaliza), pero
  // para el REPÀS sí: una en blanco está igual de pendiente que una fallada.
  blanques?: string[];
  // Simulacre (des del 23/11/2026). Té mitjana pròpia: barrejar-la amb la dels
  // tests faria pujar o baixar «Mitjana tests» per una prova d'un altre format.
  // Les notes PER TEMA, NO (Pau, 01/12/2026): són només de tests; el simulacre va a part.
  simulacre?: boolean;
  // Test DEIXAT A MITGES (Pau, 29/11/2026): les preguntes contestades sumen al comptador
  // i al repàs (pendents), però NO a cap nota ni mitjana (`scoring` el deixa fora)
  partial?: boolean;
  // Tema de cada pregunta contestada (codi → tema), des del 01/12/2026. Fa falta
  // per filtrar el Repàs per tema: les oficials («81/19.2#23») no el porten al codi.
  temaOf?: Record<string, number>;
};

// ── Persistencia ────────────────────────────────────────────────────────────

export async function readResults(): Promise<TestResult[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as TestResult[]) : [];
  } catch {
    return [];
  }
}

export async function appendResult(r: Omit<TestResult, 'id' | 'date'>): Promise<TestResult[]> {
  const log = await readResults();
  const next = [...log, { ...r, id: uuid(), date: new Date().toISOString() }];
  try { await AsyncStorage.setItem(KEY, JSON.stringify(next)); } catch { /* noop */ }
  return next;
}

/** Borra un resultado. Misma razón que en el registro de horas: si el usuario
 *  no puede corregir un test fantasma, deja de fiarse de sus propios números. */
export async function removeResult(id: string): Promise<TestResult[]> {
  const next = (await readResults()).filter(r => r.id !== id);
  try { await AsyncStorage.setItem(KEY, JSON.stringify(next)); } catch { /* noop */ }
  return next;
}

// ── Derivados ───────────────────────────────────────────────────────────────

const round1 = (n: number) => Math.round(n * 10) / 10;
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Los que cuentan: sin los "de sucre" y sin los vacíos. */
const scoring = (log: TestResult[]) => log.filter(r => !r.isSucre && !r.partial && r.total > 0);
/** Els que fan NOTA DE TEMA: només tests (Pau, 01/12/2026: el simulacre va a part). */
const temaScoring = (log: TestResult[]) => scoring(log).filter(r => !r.simulacre);

/**
 * Nota de un test sobre 10, **con la penalización oficial**.
 *
 * Las EN BLANCO no puntúan ni penalizan (bases 81/26), así que salen de la
 * cuenta de errores: `errors = total - encerts - blanques`.
 *
 * Bases 81/26: `Q = (A - E/4) x P / N`. Aquí P = 10 en vez de los 8 del
 * tribunal porque la app muestra la nota sobre 10 (decisión de Pau); el corte
 * es el mismo, porque 5/10 y 4/8 son los dos la mitad de los puntos.
 *
 * 
 * Se recorta a 0: la fórmula da negativo por debajo del 20 % de aciertos, y
 * una nota de -1,2 no significa nada para quien la lee.
 */
// Preguntes RESPOSTES d'un test (Pau, 23/11/2026: KPI que motiva). Les en blanc
// no compten. Resultats vells sense llistes → el `total`.
export function answeredOf(r: TestResult): number {
  const n = (r.encertades?.length ?? 0) + (r.fallades?.length ?? 0);
  return n > 0 ? n : Math.max(0, r.total - (r.blanques?.length ?? 0));
}

// Totes compten, també les de test amb sucre: és volum de feina, no nota.
export function questionsStats(log: TestResult[], today: Date = new Date()): { week: number; total: number } {
  const mon = new Date(today); mon.setHours(0, 0, 0, 0);
  mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
  let week = 0, total = 0;
  for (const r of log) {
    const n = answeredOf(r);
    total += n;
    if (new Date(r.date) >= mon) week += n;
  }
  return { week, total };
}

export const notaOf = (r: { encerts: number; total: number; blanks?: number; blanques?: string[] }) => {
  if (!r.total) return 0;
  const blanks = r.blanques?.length ?? r.blanks ?? 0;
  const errors = Math.max(0, r.total - r.encerts - blanks);
  return Math.max(0, ((r.encerts - errors * WRONG_PENALTY) * 10) / r.total);
};

export type AvgMode = 'mean' | 'latest';   // mitjana dels últims 3 · l'última sola

const tail = (xs: number[], mode: AvgMode) => xs.slice(mode === 'latest' ? -1 : -AVG_WINDOW);

/**
 * NOTA GLOBAL DE TESTS (Pau, 01/12/2026) = mitjana, entre els temes amb test, de la
 * nota de cada tema; i la d'un tema = mitjana dels seus últims 3 tests (o l'últim,
 * amb `latest`). Un tema que fa setmanes que no toques segueix comptant amb els seus
 * últims 3: la nota és «com vas al temari», no «com et van anar els 3 últims tests».
 * Amb menys de 3 tests d'un tema, els que hi hagi; sense cap, el tema no entra.
 * Els simulacres no hi entren (tenen la seva). null = encara cap test.
 */
export function testAverage(log: TestResult[], mode: AvgMode = 'mean'): number | null {
  const hist = historyByTema(log);
  const perTema = Object.values(hist).map(h => mean(tail(h, mode)));
  return perTema.length ? round1(mean(perTema)) : null;
}

/** Mitjana dels últims 3 simulacres (o l'últim). Un simulacre ja és tot el temari. */
export function simulacreAverage(log: TestResult[], mode: AvgMode = 'mean'): number | null {
  const s = tail(scoring(log).filter(r => r.simulacre).map(notaOf), mode);
  return s.length ? round1(mean(s)) : null;
}

/**
 * Temps per pregunta (Estadístiques, Pau 01/12/2026): temps actiu ÷ preguntes
 * contestades, de tots els tests i simulacres que compten. I l'extrapolació a
 * l'examen: 77 preguntes (70 + 7 de reserva) en 80 minuts (bases 81/26).
 */
export const EXAM_QUESTIONS = 77;
export const EXAM_MINUTES = 80;
export function timePerQuestion(log: TestResult[]): { sec: number; examMin: number } | null {
  const s = scoring(log).filter(r => r.msTotal > 0).slice(-RENDIMENT_WINDOW);
  const q = s.reduce((n, r) => n + answeredOf(r), 0);
  if (!q) return null;
  const sec = s.reduce((n, r) => n + r.msTotal, 0) / 1000 / q;
  return { sec: Math.round(sec), examMin: Math.round((sec * EXAM_QUESTIONS) / 60) };
}

/**
 * Historial de notas por tema (només TESTS, sense simulacres), en orden cronológico. Un test de varios temas
 * aporta una nota A CADA UNO, calculada solo con sus preguntas: si no, un tema
 * en el que fuiste mal quedaría tapado por otro en el que fuiste bien.
 */
export function historyByTema(log: TestResult[]): Record<number, number[]> {
  const out: Record<number, number[]> = {};
  for (const r of temaScoring(log)) {
    for (const [tema, t] of Object.entries(r.perTema)) {
      if (!t.total) continue;
      (out[Number(tema)] ??= []).push(notaOf(t));
    }
  }
  return out;
}

// ── Finestra «recent» per tema (abans, «temes dominats»: tret el 01/12/2026, Pau:
// massa subjectiu). La fa servir `weakestTema` (tema més fluix de l'Inici).
// Substitueix el «% temari» (un tema comptava com a vist amb UNA pregunta). Un
// tema està dominat si, sobre les seves preguntes MÉS RECENTS, la nota amb
// penalització és ≥ 6 — amb el ¼ de penalització, aprovar vol un 60 % d'encerts.
//   · Finestra: les últimes ~20 preguntes del tema (tests sencers, del més nou
//     enrere): reflecteix com estàs ARA, no fa tres mesos
//   · Mínim 10 preguntes: amb 2 encerts de 2 no se sap si el domines
//   · Sucre fora (com a totes les notes)
export const DOMINI_NOTA  = 6;
export const DOMINI_MIN_Q = 10;
const DOMINI_WINDOW = 20;

/** Notes dels últims `n` tests (sense sucre ni simulacres), del més vell al més nou. Minigràfica de l'Inici */
export function recentNotes(log: TestResult[], n = 10): number[] {
  return scoring(log).filter(r => !r.simulacre).slice(-n).map(notaOf);
}

/**
 * El tema MÉS FLUIX ara (Inici, 29/11/2026): la nota sobre les preguntes més recents de
 * cada tema (mateixa finestra que «dominats»), entre els que en tenen prou per saber-ho.
 * null = encara cap tema amb prou preguntes.
 */
export function weakestTema(log: TestResult[]): { tema: number; nota: number } | null {
  const acc: Record<number, { total: number; encerts: number; blanks: number }> = {};
  const recent = [...temaScoring(log)].sort((a, b) => (a.date < b.date ? 1 : -1));
  for (const r of recent) {
    for (const [k, t] of Object.entries(r.perTema)) {
      const a = (acc[Number(k)] ??= { total: 0, encerts: 0, blanks: 0 });
      if (a.total >= DOMINI_WINDOW || !t.total) continue;
      a.total += t.total; a.encerts += t.encerts; a.blanks += t.blanks ?? 0;
    }
  }
  let best: { tema: number; nota: number } | null = null;
  for (const [k, a] of Object.entries(acc)) {
    if (a.total < DOMINI_MIN_Q) continue;
    const nota = round1(notaOf(a));
    if (!best || nota < best.nota) best = { tema: Number(k), nota };
  }
  return best;
}

/**
 * Preguntas que tienes pendientes: aquellas cuya ÚLTIMA respuesta fue un fallo.
 *
 * ⚠️ La clave es "última", no "alguna vez". Si guardara todos los fallos
 * históricos, la lista solo crecería y acabarías repitiendo cosas que ya te
 * sabes — que es justo lo contrario de para qué sirve. Acertarla la saca del
 * saco; volver a fallarla la devuelve.
 *
 * Los tests "de sucre" TAMBIÉN cuentan aquí: no dan nota, pero fallar es fallar
 * y lo que quieres repasar es lo que no sabes.
 */
// Reinici del repàs (Pau, 01/12/2026): l'usuari pot buidar la llista i començar
// de nou. NO s'esborra res del registre (notes i estadístiques intactes): només
// es guarda QUAN es va buidar, i `pendingCodis` ignora els tests d'abans.
const REPAS_RESET_KEY = 'study:repasResetAt';

export async function readRepasReset(): Promise<string | null> {
  try { return await AsyncStorage.getItem(REPAS_RESET_KEY); } catch { return null; }
}

export async function resetRepas(): Promise<void> {
  await AsyncStorage.setItem(REPAS_RESET_KEY, new Date().toISOString());
}

export function pendingCodis(log: TestResult[], resetAt?: string | null): string[] {
  // Cronológico: la última mención de cada código manda.
  //
  // 🔴 Una pregunta EN BLANCO cuenta como pendiente igual que una fallada
  // (decisión de Pau): no haberla contestado no es haberla resuelto. Y como se
  // recorre en orden, acertarla después la saca del saco igual de bien.
  const last = new Map<string, boolean>();   // codi → pendent
  const since = resetAt ? Date.parse(resetAt) : -Infinity;
  for (const r of log) {
    if (Date.parse(r.date) <= since) continue;
    for (const c of r.encertades ?? []) last.set(c, false);
    for (const c of r.fallades ?? []) last.set(c, true);
    for (const c of r.blanques ?? []) last.set(c, true);
  }
  return [...last.entries()].filter(([, pending]) => pending).map(([c]) => c);
}

/**
 * Pendents agrupades per tema — el filtre del Repàs. El tema surt de `temaOf`
 * (tests des del 01/12/2026) o, en els antics, del codi de les generades
 * («P08-…»). Les que no se sap de quin tema són van a la clau 0.
 */
export function pendingByTema(log: TestResult[], resetAt?: string | null): Map<number, number> {
  const temaOf = new Map<string, number>();
  for (const r of log) for (const [c, t] of Object.entries(r.temaOf ?? {})) temaOf.set(c, t);
  const out = new Map<number, number>();
  for (const c of pendingCodis(log, resetAt)) {
    const t = temaOf.get(c) ?? (Number(/^PV?(\d{2})-/.exec(c)?.[1]) || 0);
    out.set(t, (out.get(t) ?? 0) + 1);
  }
  return out;
}

/**
 * Volum per tema (fitxa del bloc, 01/12/2026): quants tests en tenen preguntes i
 * quantes n'has respost i encertat. Mateix criteri que les notes (sense sucre ni
 * tests a mitges), perquè el % d'encerts quadri amb la nota del costat.
 */
export function temaTotals(log: TestResult[]): Record<number, { tests: number; total: number; encerts: number }> {
  const out: Record<number, { tests: number; total: number; encerts: number }> = {};
  for (const r of temaScoring(log)) {
    for (const [k, t] of Object.entries(r.perTema)) {
      if (!t.total) continue;
      const a = (out[Number(k)] ??= { tests: 0, total: 0, encerts: 0 });
      a.tests += 1; a.total += t.total; a.encerts += t.encerts;
    }
  }
  return out;
}

/** Quants tests i simulacres compten per a la nota (Estadístiques). */
export function scoringCounts(log: TestResult[]): { tests: number; simulacres: number } {
  const sc = scoring(log);
  return { tests: sc.filter(r => !r.simulacre).length, simulacres: sc.filter(r => r.simulacre).length };
}

/** Notes dels últims `n` simulacres, del més vell al més nou (gràfica d'Estadístiques). */
export function recentSimulacreNotes(log: TestResult[], n = 10): number[] {
  return scoring(log).filter(r => r.simulacre).slice(-n).map(notaOf);
}

/**
 * NOTA D'UN TEMA (Pau, 01/12/2026) = mitjana dels seus últims 3 tests (`AVG_WINDOW`,
 * la mateixa finestra que la mitjana de tests). Una sola nota fa saltar massa el
 * número; tota la vida arrossega com anaves fa mesos. La fan servir les rajoles del
 * Temari, la fitxa del bloc i Estadístiques («Últims 3»).
 */
export function temaNote(h: number[] | undefined): number | null {
  const raw = temaNoteRaw(h);
  return raw === null ? null : round1(raw);
}

/** Sense arrodonir: les mitjanes de bloc es fan amb aquesta, si no s'arrodoneix dues
 *  vegades i el bloc pot sortir 0,1 per sobre (7,08 i 10 → 8,6 en lloc de 8,5). */
export function temaNoteRaw(h: number[] | undefined): number | null {
  return h?.length ? mean(h.slice(-AVG_WINDOW)) : null;
}

/**
 * EL TEU RENDIMENT es calcula amb les últimes 10 proves (Pau, 01/12/2026): amb 3 el
 * número saltava massa; amb totes, arrossegava com anaves fa mesos.
 */
export const RENDIMENT_WINDOW = 10;

/** % d'encerts de les últimes 10 proves i de les 10 d'abans (puja o baixa?). */
export function accuracyTrend(log: TestResult[]): { recent: number | null; prev: number | null } {
  const s = scoring(log);
  const acc = (rs: TestResult[]) => {
    const t = rs.reduce((n, r) => n + r.total, 0);
    return t ? Math.round((rs.reduce((n, r) => n + r.encerts, 0) / t) * 100) : null;
  };
  const W = RENDIMENT_WINDOW;
  return { recent: acc(s.slice(-W)), prev: s.length > W ? acc(s.slice(-2 * W, -W)) : null };
}

/** Notas por bloc y por tema — lo que pinta `/study/stats`. */
export function buildPersonalStats(
  blocs: StudyBloc[],
  log: TestResult[],
  nameOf: (bloc: StudyBloc, tema: number) => string,
): PersonalStats {
  const hist = historyByTema(log);
  const totals = temaTotals(log);

  const blocStats: BlocScore[] = blocs.map(bloc => {
    const temes: TemaScore[] = bloc.temes.map(numero => {
      const h = hist[numero] ?? [];
      return {
        numero,
        name: nameOf(bloc, numero),
        blocId: bloc.id,
        last: temaNote(h),   // = mitjana dels últims 3 (no l'última sola)
        avg: h.length ? round1(mean(h)) : null,
        latest: h.length ? round1(h[h.length - 1]) : null,
        raw: { last: temaNoteRaw(h), avg: h.length ? mean(h) : null, latest: h.length ? h[h.length - 1] : null },
        tests: h.length,
        questions: totals[numero]?.total ?? 0,
      };
    });

    // La nota del bloc es la media de los temes que SÍ tienen nota: un tema sin
    // test no es un cero, es una ausencia.
    const blocMean = (k: 'last' | 'avg' | 'latest') => {
      const xs = temes.map(t => t.raw![k]).filter((x): x is number => x !== null);
      return xs.length ? round1(mean(xs)) : null;
    };
    return {
      blocId: bloc.id,
      last: blocMean('last'),
      avg: blocMean('avg'),
      latest: blocMean('latest'),
      tests: temes.reduce((sum, t) => sum + t.tests, 0),
      temes,
    };
  });

  return { blocs: blocStats, temes: blocStats.flatMap(b => b.temes) };
}

/** KPIs de la caja superior de estadísticas. */
export function buildUserTestStats(log: TestResult[]): UserTestStats {
  const s = scoring(log);
  const questions = s.reduce((n, r) => n + r.total, 0);
  const encerts = s.reduce((n, r) => n + r.encerts, 0);
  return {
    testsDone: s.length,
    questionsAnswered: questions,
    accuracy: questions ? Math.round((encerts / questions) * 100) : 0,
    simulacroAvg: simulacreAverage(log),
    temesSeen: Object.keys(historyByTema(log)).length,
    temesTotal: TEMES_TOTAL,
  };
}

/**
 * Los blocs con su nota y sus temes vistos, para los tiles del Temari.
 * Devuelve una copia: `MOCK_BLOCS` describe la ESTRUCTURA del temari (oficial),
 * y el progreso es del usuario — mezclarlos haría que la estructura pareciera
 * variable.
 */
export function blocsWithProgress(blocs: StudyBloc[], log: TestResult[]): StudyBloc[] {
  const hist = historyByTema(log);
  return blocs.map(b => {
    // Nota del bloc = mitjana de les notes dels temes fets (cada tema, els seus últims 3).
    // La mateixa a la rajola, a la fitxa i a Estadístiques.
    const notes = b.temes.map(t => temaNoteRaw(hist[t])).filter((n): n is number => n !== null);
    return {
      ...b,
      seenTemes: b.temes.filter(t => hist[t]?.length).length,
      mark: notes.length ? round1(mean(notes)) : null,
    };
  });
}
