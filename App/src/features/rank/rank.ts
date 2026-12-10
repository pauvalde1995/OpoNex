import { HelmetColors } from '@/core/theme/colors';
import type { TestResult } from '@/features/study/resultsLog';
import { notaOf, simulacreAverage, testAverage } from '@/features/study/resultsLog';
import { isoDate, type HourEntry } from '@/features/study/hoursLog';
import {
  EXERCISE_KEYS, countsForMark, entryMark, computeGlobalMark, currentOfficial,
  type Barem, type FitScores, type ExerciseKey,
} from '@/features/fit/types';
import { dateAt, isTickable, isFitSession, provesOf, todayIndex, type PlanEntry, type WeekPlan } from '@/features/fit/planner';

// ─── SISTEMA DE PUNTS I CASCOS (Pau, 30/11/2026) ─────────────────────────────
// El casc és GLOBAL (Estudi + Fit). Per tenir-lo calen DUES coses:
//   1. NOTA: (nota d'estudi + nota física) / 2 per SOBRE del mínim de la categoria.
//      Sense la nota no es puja mai, per molt ritme que tinguis.
//   2. RITME: punts per setmana (mitjana de les últimes 4). El ritme que cal BAIXA amb
//      la nota (−12 % per punt per sobre del 6): qui treu molt bones notes no necessita
//      tant volum; amb notes justes, el ritme pesa més.
// Tothom comença de Bomber i se'l guanya: només compten els punts des del dia que
// el sistema arrenca per a aquest compte (`RankState.start`), no l'historial d'abans.
// BAIXAR (Pau, 30/11): nota per sota del mínim → baixes directament, sense marge (fins
// al casc que la teva nota permet). Ritme: marge del 60 % i com a molt un casc per SETMANA
// (Pau, 30/11: una baixada lenta fa tornar; una de cop fa abandonar).
// 🔜 Llindars de ritme DINÀMICS (percentils de la comunitat) a partir de 100 opositors.

export type Level = 0 | 1 | 2 | 3 | 4;

export const RANKS: { name: string; color: string; ritme: number; nota: number }[] = [
  { name: 'Bomber',    color: HelmetColors.groc,    ritme: 0,   nota: 0 },
  { name: 'Caporal',   color: HelmetColors.vermell, ritme: 100, nota: 6 },
  { name: 'Sergent',   color: HelmetColors.blau,    ritme: 200, nota: 7 },
  { name: 'Oficial',   color: HelmetColors.gris,    ritme: 300, nota: 8 },
  { name: 'Inspector', color: HelmetColors.blanc,   ritme: 400, nota: 9 },
];

// Barem de punts — un sol lloc, el llegeix també l'explicació del modal
export const POINTS = {
  studyHour: 4,        // hora d'estudi (sense el temps dels tests: ja puntuen per nota)
  task: 5,             // tasca del Planning feta (no les automàtiques: la marca ja puntua)
  activeDay: 5,        // ≥ 30 min d'estudi, o entrenament, o marca
  testPerNota: 1,      // test acabat (≥ 10 preguntes): +nota
  simulacrePerNota: 6, // simulacre: +nota × 6 (80 min, com ~7 tests)
  markPerNota: 2,      // marca física oficial: +nota × 2 (la millor de cada prova i dia)
};
// Màxims per SETMANA (dl–dg): a partir d'aquí, fer-ne més no suma (Pau, 30/11)
export const WEEK_CAP = { studyHours: 30, tasks: 14, tests: 30, simulacres: 3, marks: 15 };
export const TEST_MIN_Q = 10;
export const ACTIVE_MIN_HOURS = 0.5;
export const WINDOW_DAYS = 28;       // 4 setmanes
export const DOWN_RITME = 0.6;       // baixes per ritme per sota del 60 % del que et cal
export const DOWN_EVERY_DAYS = 7;    // com a molt un casc per ritme cada 7 dies
export const NOTA_DISCOUNT = 0.12;   // −12 % de ritme per punt de nota per sobre del 6
export const NOTA_DISCOUNT_FROM = 6;

export type RankState = {
  start: string;        // YYYY-MM-DD: el dia que el compte entra al sistema
  level: Level;
  seen: Level;          // l'últim casc celebrat (per no repetir la celebració)
  lastChange?: string;  // YYYY-MM-DD: últim ascens o baixada per ritme (la següent, 7 dies després)
};
export const RANK_KEY = 'rank:state';

export type PointKind = 'study' | 'task' | 'activeDay' | 'test' | 'simulacre' | 'mark';
export type PointEvent = { date: string; kind: PointKind; points: number };

export type RankInput = {
  results: TestResult[];
  hours: HourEntry[];
  scores: FitScores;
  barem: Barem | null;
  weeks: Record<number, WeekPlan>;   // offsets respecte a la setmana actual
};

const daysAgoIso = (n: number, now: Date) =>
  isoDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() - n));

/** Dilluns (YYYY-MM-DD) de la setmana d'una data YYYY-MM-DD */
const weekOf = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(d - ((dt.getDay() + 6) % 7));
  return isoDate(dt);
};

const daysBetween = (a: string, b: string) =>
  Math.round((new Date(`${b}T12:00:00`).getTime() - new Date(`${a}T12:00:00`).getTime()) / 86_400_000);

/** Ritme mínim per MANTENIR el casc actual (per sota, baixes per ritme) */
export const ritmeToKeep = (level: number, nota: number | null) =>
  level === 0 ? 0 : Math.ceil(ritmeNeeded(level, nota) * DOWN_RITME);

/** Ritme que et cal per a un casc amb la teva nota (sense nota → el sencer) */
export function ritmeNeeded(level: number, nota: number | null): number {
  const base = RANKS[level].ritme;
  if (nota === null || nota <= NOTA_DISCOUNT_FROM) return base;
  return Math.round(base * (1 - NOTA_DISCOUNT * (nota - NOTA_DISCOUNT_FROM)));
}

/** Tots els punts guanyats des de `from` (inclòs) fins avui, amb els màxims setmanals */
export function pointEvents(inp: RankInput, from: string, now = new Date()): PointEvent[] {
  const today = isoDate(now);
  const inRange = (d: string) => d >= from && d <= today;
  const ev: PointEvent[] = [];
  const active = new Set<string>();
  // Comptadors per setmana: `take(kind, setmana, n)` diu quant en queda per sumar
  const used: Record<string, number> = {};
  const take = (cap: keyof typeof WEEK_CAP, date: string, n: number) => {
    const k = `${cap}:${weekOf(date)}`;
    const left = Math.max(0, WEEK_CAP[cap] - (used[k] ?? 0));
    const got = Math.min(left, n);
    used[k] = (used[k] ?? 0) + got;
    return got;
  };

  // Planning: tasques fetes
  for (const [off, plan] of Object.entries(inp.weeks)) {
    for (let d = 0; d < 7; d++) {
      const iso = isoDate(dateAt(Number(off), d));
      if (!inRange(iso)) continue;
      for (const e of plan[d] ?? []) {
        if (!e.done || !isTickable(e)) continue;
        active.add(iso);
        if (!e.auto && take('tasks', iso, 1)) ev.push({ date: iso, kind: 'task', points: POINTS.task });
      }
    }
  }

  // Estudi: hores del dia (dia actiu) i punts per hora — sense les dels tests
  const hoursByDay: Record<string, number> = {};
  const studyByDay: Record<string, number> = {};
  for (const h of inp.hours) {
    const d = h.date.slice(0, 10);
    if (!inRange(d)) continue;
    hoursByDay[d] = (hoursByDay[d] ?? 0) + h.hours;
    if (h.source !== 'test') studyByDay[d] = (studyByDay[d] ?? 0) + h.hours;
  }
  for (const [d, h] of Object.entries(hoursByDay)) if (h >= ACTIVE_MIN_HOURS) active.add(d);
  for (const d of Object.keys(studyByDay).sort()) {
    const h = take('studyHours', d, studyByDay[d]);
    if (h > 0) ev.push({ date: d, kind: 'study', points: Math.round(h * POINTS.studyHour) });
  }

  // Tests i simulacres (sense sucre ni deixats a mitges), en ordre cronològic
  const tests = [...inp.results].sort((a, b) => a.date.localeCompare(b.date));
  for (const r of tests) {
    if (r.isSucre || r.partial || r.total < TEST_MIN_Q) continue;
    const d = isoDate(new Date(r.date));
    if (!inRange(d)) continue;
    const nota = notaOf(r);
    if (r.simulacre) {
      if (take('simulacres', d, 1)) ev.push({ date: d, kind: 'simulacre', points: Math.round(nota * POINTS.simulacrePerNota) });
    } else if (take('tests', d, 1)) {
      ev.push({ date: d, kind: 'test', points: Math.round(nota * POINTS.testPerNota) });
    }
  }

  // Marques físiques oficials: la millor de cada prova i dia
  const marks: { d: string; m: number }[] = [];
  for (const k of EXERCISE_KEYS) {
    const best: Record<string, number> = {};
    for (const e of inp.scores[k] ?? []) {
      if (!inRange(e.date)) continue;
      active.add(e.date);
      if (!countsForMark(e) || !inp.barem) continue;
      best[e.date] = Math.max(best[e.date] ?? 0, entryMark(k, inp.barem, e));
    }
    for (const [d, m] of Object.entries(best)) marks.push({ d, m });
  }
  for (const { d, m } of marks.sort((a, b) => a.d.localeCompare(b.d))) {
    if (take('marks', d, 1)) ev.push({ date: d, kind: 'mark', points: Math.round(m * POINTS.markPerNota) });
  }

  for (const d of active) ev.push({ date: d, kind: 'activeDay', points: POINTS.activeDay });
  return ev.sort((a, b) => a.date.localeCompare(b.date));
}

export type RankNotes = { study: number | null; fit: number | null; global: number | null };

/** Nota per al casc: estudi = mitjana dels últims 3 simulacres (o dels 3 últims tests si no
 *  n'hi ha cap); físic = nota global de la prova. Global = la mitjana de les dues: sense
 *  alguna de les dues, no n'hi ha (el casc és global) */
export function rankNotes(inp: RankInput): RankNotes {
  const study = simulacreAverage(inp.results) ?? testAverage(inp.results);
  const fit = inp.barem ? computeGlobalMark(inp.scores, inp.barem) : null;
  const global = study !== null && fit !== null ? Math.round(((study + fit) / 2) * 10) / 10 : null;
  return { study, fit: fit === null ? null : Math.round(fit * 10) / 10, global };
}

// Nota que s'espera treure en una prova: la que compta ara; sense marca, un 5 (Pau, 10/12/2026)
const EXPECTED_NOTA = 5;

/** PUNTS POSSIBLES AVUI (Pau, 10/12/2026): el que donaria el Planning d'avui fet sencer.
 *  Estudi = hores × 4 + tasca · Entreno = tasca + nota habitual de cada prova × 2 ·
 *  Simulacre teòric = nota dels teus simulacres × 6 + tasca · + dia actiu si hi ha res.
 *  Els tests de dins d'una tasca d'estudi no s'hi compten (no se sap quina nota trauràs) */
export function planPotential(inp: RankInput, entries: PlanEntry[]): number {
  const tasks = entries.filter(e => isTickable(e) && !e.auto);
  if (tasks.length === 0) return 0;
  const markOf = (k: ExerciseKey) => {
    const e = inp.barem ? currentOfficial(k, inp.scores[k] ?? []) : undefined;
    return e && inp.barem ? entryMark(k, inp.barem, e) : EXPECTED_NOTA;
  };
  const simNota = simulacreAverage(inp.results) ?? testAverage(inp.results) ?? EXPECTED_NOTA;
  let p = POINTS.activeDay;
  for (const e of tasks) {
    p += POINTS.task;
    if (e.type === 'study') p += (e.hours ?? 0) * POINTS.studyHour;
    else if (isFitSession(e)) {
      for (const k of provesOf(e)) p += markOf(k as ExerciseKey) * POINTS.markPerNota;
    } else if (e.type === 'simulacro') p += simNota * POINTS.simulacrePerNota;
  }
  return Math.round(p);
}

export type RankView = {
  state: RankState;
  ritme: number;               // punts/setmana (mitjana de 4)
  weekPoints: number;          // aquesta setmana (des de dilluns)
  breakdown: Record<PointKind, number>;   // últimes 4 setmanes
  todayPoints: number;         // punts reals guanyats avui
  todayPotential: number;      // punts que dona el Planning d'avui si es fa tot (0 = res planificat)
  notes: RankNotes;
  changed: 'up' | 'down' | null;
};

// Per PUJAR: nota per sobre del mínim (estricte) i el ritme que et cal amb aquesta nota
const canReach = (l: number, ritme: number, nota: number | null) =>
  l === 0 || (nota !== null && nota > RANKS[l].nota && ritme >= ritmeNeeded(l, nota));
// Per MANTENIR-SE per nota: no treure MENYS del mínim (sense marge)
const notaKeeps = (l: number, nota: number | null) =>
  l === 0 || (nota !== null && nota >= RANKS[l].nota);

/** Calcula el casc d'avui a partir de l'estat desat (pura: no desa res) */
export function evaluate(inp: RankInput, prev: RankState | null, now = new Date()): RankView {
  const today = isoDate(now);
  const state: RankState = prev ?? { start: today, level: 0, seen: 0 };
  const from = [state.start, daysAgoIso(WINDOW_DAYS - 1, now)].sort()[1];
  const ev = pointEvents(inp, from, now);
  const total = ev.reduce((s, e) => s + e.points, 0);
  const ritme = Math.round(total / (WINDOW_DAYS / 7));

  const monIso = weekOf(today);
  const weekPoints = ev.filter(e => e.date >= monIso).reduce((s, e) => s + e.points, 0);
  const todayPoints = ev.filter(e => e.date === today).reduce((s, e) => s + e.points, 0);
  const todayPotential = planPotential(inp, (inp.weeks[0]?.[todayIndex()] ?? []) as PlanEntry[]);
  const breakdown = { study: 0, task: 0, activeDay: 0, test: 0, simulacre: 0, mark: 0 } as Record<PointKind, number>;
  for (const e of ev) breakdown[e.kind] += e.points;

  const notes = rankNotes(inp);
  const nota = notes.global;
  let level = state.level;
  let changed: RankView['changed'] = null;
  let ritmeDrop = false;

  // Pujar: el casc més alt que compleix nota I ritme (es pot pujar més d'un de cop)
  let up = level;
  for (let l = level + 1; l < RANKS.length; l++) if (canReach(l, ritme, nota)) up = l as Level;
  if (up > level) { level = up; changed = 'up'; }
  else if (level > 0) {
    // Baixar per NOTA: directe, fins al casc que la nota permet
    let keep = level;
    while (keep > 0 && !notaKeeps(keep, nota)) keep = (keep - 1) as Level;
    if (keep < level) { level = keep; changed = 'down'; }
    // Baixar per RITME: marge del 60 % i com a molt un per setmana
    else if ((!state.lastChange || daysBetween(state.lastChange, today) >= DOWN_EVERY_DAYS)
      && ritme < ritmeToKeep(level, nota)) {
      level = (level - 1) as Level; changed = 'down'; ritmeDrop = true;
    }
  }

  return {
    state: {
      ...state, level, seen: Math.min(state.seen, level) as Level,
      ...(ritmeDrop || changed === 'up' ? { lastChange: today } : {}),
    },
    ritme, weekPoints, breakdown, todayPoints, todayPotential, notes, changed,
  };
}
