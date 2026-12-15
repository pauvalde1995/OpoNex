import { supabase, isSupabaseConfigured, type QuestionRow } from '@/core/supabase';
import { readCacheMany, writeCacheMany, cacheKeys, cacheAge } from './cache';
import type { QuizQuestion } from './types';
import { TEMA_INDEX } from './mock';

// Fuente de las preguntas del test. Habla con Supabase; si no está configurado
// (sin `.env`), cae a las 12 mock para que la app siga arrancando.
//
// ⚠️ Se lee de `questions_servibles`, NUNCA de `questions`: es la vista que
// filtra las anuladas y las de norma derogada. Consultar la tabla directamente
// serviría preguntas que no deben salir.
//
// 🔴 Y SI SUPABASE ESTÁ CAÍDO se sirve lo cacheado del dispositivo. El plan
// Free se pausa a los 7 días sin actividad; antes de la caché eso dejaba la app
// con cero preguntas, porque el fallback a las mock solo entraba si Supabase no
// estaba CONFIGURADO. Ver `cache.ts`.

// PostgREST devuelve como mucho 1.000 filas por petición y **no avisa**: pedir
// 1.756 y recibir 1.000 parece un banco incompleto. Hay que paginar siempre.
const PAGE = 1000;

// Una clave por tema, no una por combinación de temas pedidos. El usuario elige
// temas distintos cada vez; cacheando la COMBINACIÓN, "T9+T14" no aprovecharía
// nada de lo que ya bajó "T9". Por tema son ~60 KB y se reutiliza siempre.
// Vocabulari té la seva clau: si compartís la del test, un tema baixat com a test
// semblaria «ja cachejat» quan es demana el vocabulari.
export type QuestionTipus = 'test' | 'vocabulari';
const CK = (tema: number, tipus: QuestionTipus = 'test') =>
  tipus === 'test' ? `questions:t${tema}` : `questions:${tipus}:t${tema}`;

function toQuiz(row: QuestionRow): QuizQuestion {
  // El ORDEN de `opcions` es la letra (A,B,C,D) y no se baraja: el reparto de
  // la respuesta correcta ya se equilibró al escribir el banco, así que
  // remezclarlo aquí destruiría ese trabajo.
  const correcta = row.opcions.findIndex(o => o.correcta);
  return {
    id: row.id,
    codi: row.codi,
    tema: row.tema_numero,
    bloc: row.bloc,
    enunciat: row.enunciat,
    opcions: row.opcions.map(o => o.text),
    correcta: correcta < 0 ? 0 : correcta,
    explicacio: row.explicacio ?? undefined,
    citaFont: row.cita_font ?? undefined,
    dificultat: row.dificultat ?? undefined,
  };
}

/** De dónde salieron las preguntas. `at` solo viene con 'cache'. */
export type QuestionsSource = 'xarxa' | 'cache' | 'mock';
export type QuestionsResult = {
  questions: QuizQuestion[];
  source: QuestionsSource;
  at?: number;          // cuándo se cacheó (ms epoch)
};

async function fromNetwork(temes: number[], tipus: QuestionTipus): Promise<QuizQuestion[]> {
  const out: QuizQuestion[] = [];
  for (let from = 0; ; from += PAGE) {
    let q = supabase!
      .from('questions_servibles')
      .select('id, codi, tema_numero, bloc, enunciat, opcions, explicacio, cita_font, dificultat')
      // 🔴 Sempre per TIPUS: sense això el vocabulari (1.144 termes) es barrejaria
      // amb els tests normals i els simulacres
      .eq('tipus', tipus)
      // Les preguntes d'examen real (Banc 2026) només surten a «Examen oficial»
      .neq('origen', 'oficial')
      .range(from, from + PAGE - 1);

    if (temes.length) q = q.in('tema_numero', temes);

    const { data, error } = await q;
    if (error) throw new Error(error.message);
    if (!data?.length) break;

    out.push(...(data as unknown as QuestionRow[]).map(toQuiz));
    if (data.length < PAGE) break;
  }
  return out;
}

// Se guarda lo que ha llegado agrupado por tema. Un tema pedido que vuelve VACÍO
// también se guarda (como lista vacía): es un hecho útil —ese tema no tiene
// preguntas servibles— y si no, cada arranque volvería a pedirlo.
async function cacheWrite(temes: number[], qs: QuizQuestion[], tipus: QuestionTipus): Promise<void> {
  const byTema = new Map<number, QuizQuestion[]>();
  for (const t of temes) byTema.set(t, []);
  for (const q of qs) {
    const arr = byTema.get(q.tema);
    if (arr) arr.push(q);
    else byTema.set(q.tema, [q]);
  }
  await writeCacheMany([...byTema].map(([t, arr]) => [CK(t, tipus), arr] as [string, QuizQuestion[]]));
}

async function fromCache(temes: number[], tipus: QuestionTipus): Promise<{ questions: QuizQuestion[]; at?: number } | null> {
  // Sin temas pedidos ("Totes") vale cualquier tema que haya bajado alguna vez.
  const keys = temes.length
    ? temes.map(t => CK(t, tipus))
    : (await cacheKeys(tipus === 'test' ? 'questions:t' : `questions:${tipus}:`));
  if (!keys.length) return null;

  const hit = await readCacheMany<QuizQuestion[]>(keys);
  if (!hit.size) return null;

  const questions = [...hit.values()].flat();
  if (!questions.length) return null;

  // La fecha sale de una clave que EXISTA, no de la primera pedida: pidiendo
  // los 34 temas con solo T9 cacheado, `keys[0]` es `t1` y no hay nada que datar.
  return { questions, at: (await cacheAge([...hit.keys()][0])) ?? undefined };
}

/**
 * Preguntas de los temes pedidos (vacío = todas), diciendo DE DÓNDE salen.
 * Devuelve el pool COMPLETO; barajar y recortar es cosa de quien lo pide, que
 * es el único que sabe si el usuario dijo "10" o "Totes".
 */
export async function fetchQuestionsWithSource(temes: number[] = [], tipus: QuestionTipus = 'test'): Promise<QuestionsResult> {
  if (!isSupabaseConfigured || !supabase) {
    // Sin Supabase configurado (falta .env) no hay banco que servir.
    return { questions: [], source: 'mock' };
  }

  try {
    // 🔴 Egress (02/12/2026): abans es baixava el pool sencer a CADA test (un
    // simulacre ≈ 3,5 MB). Ara una consulta de ~50 bytes diu la versió del banc
    // i només es baixen els temes que no són al dispositiu o que han canviat.
    const wanted = temes.length ? temes : TEMA_INDEX.map(t => t.numero);
    const keys = wanted.map(t => CK(t, tipus));
    const stamps = await readStamps();

    // ⏱️ 14/12/2026 (Pau: «a vegades tarda a carregar»): si el servidor no diu la
    // versió en STAMP_WAIT_MS i tots els temes ja són al mòbil, el test arrenca amb
    // aquests i l'actualització acaba per darrere (la propera vegada ja hi serà).
    const stampP = bankStamp();
    const stamp = await Promise.race([stampP, wait(STAMP_WAIT_MS).then(() => null)]);
    if (stamp === null) {
      const all = await readCacheMany<QuizQuestion[]>(keys.filter(k => stamps[k]));
      if (all.size === keys.length) {
        void stampP.then(st => refreshStale(wanted, tipus, st)).catch(() => {});
        return { questions: [...all.values()].flat(), source: 'xarxa' };
      }
    }
    return await loadWith(stamp ?? await stampP, wanted, keys, stamps, temes, tipus);
  } catch (e) {
    const cached = await fromCache(temes, tipus);
    if (cached) return { ...cached, source: 'cache' };
    throw e;   // sin red y sin caché no hay nada que servir: que lo diga la UI
  }
}

const STAMP_WAIT_MS = 2500;
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

// Per darrere: torna a baixar els temes desats que el banc ha canviat
async function refreshStale(wanted: number[], tipus: QuestionTipus, stamp: string): Promise<void> {
  const stamps = await readStamps();
  const stale = wanted.filter(t => stamps[CK(t, tipus)] !== stamp);
  if (!stale.length) return;
  const fresh = await fromNetwork(stale, tipus);
  await cacheWrite(stale, fresh, tipus);
  for (const t of stale) stamps[CK(t, tipus)] = stamp;
  await writeCacheMany([[STAMPS_KEY, stamps]]);
}

async function loadWith(
  stamp: string, wanted: number[], keys: string[], stamps: Record<string, string>,
  temes: number[], tipus: QuestionTipus,
): Promise<QuestionsResult> {
  const hit = await readCacheMany<QuizQuestion[]>(keys.filter(k => stamps[k] === stamp));
  const missing = wanted.filter(t => !hit.has(CK(t, tipus)));

  let fresh: QuizQuestion[] = [];
  if (missing.length) {
    // Tots els temes = sense filtre (una consulta menys llarga que un IN de 34)
    fresh = await fromNetwork(missing.length === wanted.length && !temes.length ? [] : missing, tipus);
    await cacheWrite(missing, fresh, tipus).catch(() => {});
    for (const t of missing) stamps[CK(t, tipus)] = stamp;
    writeCacheMany([[STAMPS_KEY, stamps]]).catch(() => {});
  }
  return { questions: [...[...hit.values()].flat(), ...fresh], source: 'xarxa' };
}

// Versió del banc: nº de preguntes servibles + l'última modificació. Qualsevol
// pujada de l'ETL (update → trigger `touch_updated_at`), alta o baixa la canvia.
const STAMPS_KEY = 'questions:stamps';
async function bankStamp(): Promise<string> {
  const { data, count, error } = await supabase!
    .from('questions_servibles')
    .select('updated_at', { count: 'exact' })
    .order('updated_at', { ascending: false })
    .limit(1);
  if (error) throw new Error(error.message);
  return `${count ?? 0}|${(data?.[0] as { updated_at?: string } | undefined)?.updated_at ?? ''}`;
}
async function readStamps(): Promise<Record<string, string>> {
  return (await readCacheMany<Record<string, string>>([STAMPS_KEY])).get(STAMPS_KEY) ?? {};
}

/** Igual, para quien no necesita saber de dónde vienen. */
export async function fetchQuestions(temes: number[] = []): Promise<QuizQuestion[]> {
  return (await fetchQuestionsWithSource(temes)).questions;
}

// ── EXAMEN OFICIAL (Pau, 30/11/2026) ─────────────────────────────────────────
// Les preguntes REALS d'una convocatòria, adaptades al temari 2026: fora les que ja no
// hi entren, les anul·lades pel tribunal i les de normes derogades (ho decideix l'ETL).
// En l'ordre de l'examen (el número va al `codi`: «81/23#85»). Caché pròpia per examen.

/** Convocatòries, de la més nova a la més vella. `total` = preguntes de l'examen original
 *  (100 + 5 de reserva) i `kept` = les que entren al temari 2026 (Banc 2026). */
export const OFFICIAL_EXAMS = [
  { id: '81/25',   label: '2025',          kept: 89 },
  { id: '81/24',   label: '2024',          kept: 92 },
  { id: '81/23',   label: '2023',          kept: 87 },
  { id: '81/21',   label: '2021',          kept: 91 },
  { id: '81/19.2', label: '2019 (2a convocatòria)', kept: 90 },
  { id: '81/19.1', label: '2019 (1a convocatòria)', kept: 87 },
] as const;
export const OFFICIAL_EXAM_TOTAL = 105;

const numOf = (codi: string) => Number(codi.split('#')[1]) || 0;

export async function fetchExamQuestions(examen: string): Promise<QuestionsResult> {
  const key = `questions:oficial:${examen}`;
  if (!isSupabaseConfigured || !supabase) return { questions: [], source: 'mock' };
  try {
    const { data, error } = await supabase
      .from('questions_servibles')
      .select('id, codi, tema_numero, bloc, enunciat, opcions, explicacio, cita_font, dificultat')
      .eq('origen', 'oficial')
      .eq('examen_origen', examen);
    if (error) throw new Error(error.message);
    const questions = (data as unknown as QuestionRow[]).map(toQuiz).sort((a, b) => numOf(a.codi) - numOf(b.codi));
    writeCacheMany([[key, questions]]).catch(() => {});
    return { questions, source: 'xarxa' };
  } catch (e) {
    const hit = await readCacheMany<QuizQuestion[]>([key]);
    const questions = hit.get(key);
    if (questions?.length) return { questions, source: 'cache', at: (await cacheAge(key)) ?? undefined };
    throw e;
  }
}
