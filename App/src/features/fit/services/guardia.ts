import { supabase } from '@/core/supabase';
import type { GuardiaMemberRow, GuardiaRow, Json, RankingRow } from '@/core/supabase';
import { appendEntries, readScores } from '../scores';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  EXERCISE_KEYS, BAREM_KEY, bestOfficial, RANKING_WINDOW_DAYS, entryMark, totalSec, monthlyBest, markFor, type Monthly,
  type Barem, type ExerciseKey, type ScoreEntry,
} from '../types';

// Guàrdies (27/11/2026, Pau): grups d'opositors que entrenen junts. Amb un sol mòbil
// es poden cronometrar les marques dels companys. Ningú escriu a les dades d'un
// altre: la marca va a la seva SAFATA i ell l'accepta (`supabase/13_guardies.sql`).

// parc: el GIMNÀS del Torn (null = Lliure, sense gimnàs) — Pau, 27/11/2026
export type Parc = { id: string; name: string; town: string | null };
export type Guardia = Pick<GuardiaRow, 'id' | 'name' | 'code'> & { parc?: Parc | null };
// `barem`: Dones o Resta segons el perfil del company (null = no se sap)
export type Member = { guardiaId: string; userId: string; alias: string; role: 'admin' | 'member'; barem: Barem | null };
export type PendingMark = {
  id: string; fromAlias: string; guardiaName: string | null;
  k: ExerciseKey; entry: ScoreEntry; createdAt: string;
};

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

/** Missatge entenedor d'un error de Supabase (els de les funcions ja venen en català) */
function errMsg(e: unknown): string {
  const m = (e as { message?: string })?.message ?? '';
  // A la UI la Guàrdia es diu TORN (Pau, 27/11/2026); els missatges del servidor encara diuen Guàrdia
  const torn = (t: string) => t.replace('aquesta Guàrdia', 'aquest Torn').replace('de la Guàrdia', 'del Torn').replace('5 Guàrdies', '5 Torns');
  if (/Codi no trobat|Com a molt|ja és plena|Massa marques|No compartiu|Parc no trobat|no pot canviar de Parc|Torn no trobat|sol·licitud|Sol·licitud|Cal iniciar|Només un admin|almenys un admin|surt de la Guàrdia/.test(m)) return torn(m);
  if (/fetch|network|Failed/i.test(m)) return 'Sense connexió. Torna-ho a provar';
  return 'No s\'ha pogut fer. Torna-ho a provar';
}

export async function myUid(): Promise<string | null> {
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getSession();
    return data.session?.user.id ?? null;
  } catch { return null; }
}

/** Les meves Guàrdies i els seus membres (jo inclòs) */
export async function loadGuardies(): Promise<Result<{ guardies: Guardia[]; members: Member[] }>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    const [g0, m] = await Promise.all([
      supabase.from('guardies').select('id, name, code, gym_id').order('created_at'),
      supabase.rpc('guardia_membres'),
    ]);
    // Sense el SQL 19 no existeix gym_id (42703): es llegeix sense Parc
    const g = g0.error?.code === '42703'
      ? await supabase.from('guardies').select('id, name, code').order('created_at').then(r => ({ ...r, data: (r.data ?? []).map(x => ({ ...x, gym_id: null as string | null })) }))
      : g0;
    if (g.error) throw g.error;
    if (m.error) throw m.error;
    // El Parc de cada Torn (la taula de gimnasos la pot llegir tothom). Abans del
    // SQL 19 no hi ha gym_id: tots surten sense Parc
    const ids = [...new Set((g.data ?? []).map(r => r.gym_id).filter((x): x is string => !!x))];
    const parcs = new Map<string, Parc>();
    if (ids.length) {
      const p = await supabase.from('gyms').select('id, name, town').in('id', ids);
      for (const r of p.data ?? []) parcs.set(r.id, { id: r.id, name: r.name, town: r.town });
    }
    return {
      ok: true,
      data: {
        guardies: (g.data ?? []).map(r => ({ id: r.id, name: r.name, code: r.code, parc: r.gym_id ? parcs.get(r.gym_id) ?? null : null })),
        members: ((m.data ?? []) as GuardiaMemberRow[]).map(r => ({
          guardiaId: r.guardia_id, userId: r.user_id, alias: r.alias ?? 'Sense nom', role: r.role,
          barem: r.barem === 'dones' || r.barem === 'resta' ? r.barem : null,
        })),
      },
    };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

export async function createGuardia(name: string, gymId: string | null): Promise<Result<Guardia>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    const { data, error } = await supabase.rpc('guardia_crear', { p_name: name.trim(), p_gym: gymId });
    if (error) throw error;
    return { ok: true, data: data as GuardiaRow };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

export async function joinGuardia(code: string): Promise<Result<Guardia>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    const { data, error } = await supabase.rpc('guardia_unir', { p_code: code.trim().toUpperCase() });
    if (error) throw error;
    return { ok: true, data: data as GuardiaRow };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

export async function leaveGuardia(id: string): Promise<Result<null>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    const { error } = await supabase.rpc('guardia_sortir', { p_guardia: id });
    if (error) throw error;
    return { ok: true, data: null };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

/** Envia una marca a la safata d'un company */
export async function sendMark(to: Member, k: ExerciseKey, entry: ScoreEntry): Promise<Result<null>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    const { error } = await supabase.rpc('marca_enviar', {
      p_to: to.userId, p_guardia: to.guardiaId, p_exercise: k, p_entry: entry as unknown as Json,
    });
    if (error) throw error;
    return { ok: true, data: null };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

export async function pendingMarks(): Promise<PendingMark[]> {
  if (!supabase || !(await myUid())) return [];
  try {
    const { data, error } = await supabase.rpc('marques_pendents');
    if (error || !data) return [];
    return data
      .filter(r => (EXERCISE_KEYS as string[]).includes(r.exercise))
      .map(r => ({
        id: r.id, fromAlias: r.from_alias ?? 'Un company', guardiaName: r.guardia_name,
        k: r.exercise as ExerciseKey, entry: r.entry as unknown as ScoreEntry, createdAt: r.created_at,
      }));
  } catch { return []; }
}

/**
 * Acceptar: la marca entra a les meves (amb l'id de la safata: si s'accepta dos
 * cops, o des de dos mòbils, no es duplica) i compta al Planning com qualsevol altra.
 */
export async function resolveMark(p: PendingMark, accept: boolean): Promise<Result<null>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    if (accept) {
      const scores = await readScores();
      const id = `inbox:${p.id}`;
      if (!scores[p.k].some(e => e.id === id)) {
        // Només els camps de la marca: res que vingui de fora pot ser una altra cosa
        const e = p.entry;
        const entry: ScoreEntry = {
          id, timeSec: Number(e.timeSec) || 0, penalties: Number(e.penalties) || 0,
          date: String(e.date).slice(0, 10), place: String(e.place ?? ''), type: e.type === 'simulacro' ? 'simulacro' : 'training',
          ...(Array.isArray(e.splits) ? { splits: e.splits } : {}),
          ...(typeof e.vest === 'boolean' ? { vest: e.vest } : {}),
          ...(e.partial ? { partial: true } : {}),
          ...(e.partial && e.rested ? { rested: true } : {}),
          by: p.fromAlias,
        };
        await appendEntries([{ k: p.k, entry }]);
      }
    }
    const { error } = await supabase.rpc('marca_resoldre', { p_id: p.id, p_accept: accept });
    if (error) throw error;
    return { ok: true, data: null };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

// ─── Rànquing (15_ranking_guardia.sql + 17_ranking_comunitat.sql) ─────────────

export type RankRow = {
  userId: string; alias: string; barem: Barem | null; nota: number | null;
  marks: Record<ExerciseKey, number | null>;
  secs: Record<ExerciseKey, number | null>;   // temps de la marca que compta (amb penalitzacions)
  /** RÈCORD: el mateix però amb la millor marca de sempre (23_ranking_record.sql) */
  rec: Slice;
  /** Millor temps de cada mes (0 = l'últim) per prova; null si encara no es publica (SQL 23) */
  monthly: Monthly | null;
};
export type Slice = { nota: number | null; marks: Record<ExerciseKey, number | null>; secs: Record<ExerciseKey, number | null> };

/** Nota i temps d'una persona amb la finestra dels últims `months` mesos (slider del rànquing) */
export function windowSlice(r: RankRow, months: number): Slice {
  if (!r.monthly || !r.barem) return r;   // sense dades per mesos: la dels 2 mesos
  const barem = r.barem;
  const secs = Object.fromEntries(EXERCISE_KEYS.map(k => {
    const v = (r.monthly![k] ?? []).slice(0, months).filter((x): x is number => x !== null);
    return [k, v.length ? Math.min(...v) : null];
  })) as Record<ExerciseKey, number | null>;
  const marks = Object.fromEntries(EXERCISE_KEYS.map(k => [k, secs[k] === null ? null : markFor(k, barem, secs[k]!)])) as Record<ExerciseKey, number | null>;
  const m = EXERCISE_KEYS.map(k => marks[k]);
  return { nota: m.some(v => v === null) ? null : Math.round(((m as number[]).reduce((a, b) => a + b, 0) / 3) * 100) / 100, marks, secs };
}

let lastPublished = '';
/**
 * Publica el MEU resum (nota global, nota i temps de cada prova, com a Fit, i el barem)
 * perquè surti al rànquing. Només si ha canviat. Les marques una per una no surten mai.
 */
export async function publishSummary(): Promise<void> {
  if (!supabase) return;
  const uid = await myUid();
  if (!uid) return;
  try {
    const [scores, rawBarem] = await Promise.all([readScores(), AsyncStorage.getItem(BAREM_KEY)]);
    const barem: Barem | null = rawBarem ? JSON.parse(rawBarem) : null;
    if (!barem) return;
    // Dues finestres (Pau, 27/11/2026): els últims 2 mesos (estricte: sense marca, sense nota)
    // i el rècord (la millor de sempre)
    const pick = (days?: number) => {
      const e = (k: ExerciseKey) => bestOfficial(k, scores[k], days);
      const mark = (k: ExerciseKey) => { const x = e(k); return x ? entryMark(k, barem, x) : null; };
      const sec = (k: ExerciseKey) => { const x = e(k); return x ? Math.round(totalSec(k, x)) : null; };
      const m = EXERCISE_KEYS.map(mark);
      return {
        nota: m.some(v => v === null) ? null : Math.round(((m as number[]).reduce((a, b) => a + b, 0) / 3) * 100) / 100,
        vegetacio: mark('vegetacio'), estructural: mark('estructural'), aquatic: mark('aquatic'),
        vegetacio_sec: sec('vegetacio'), estructural_sec: sec('estructural'), aquatic_sec: sec('aquatic'),
      };
    };
    const now = pick(RANKING_WINDOW_DAYS), rec = pick();
    const row = {
      user_id: uid, barem, ...now,
      rec_nota: rec.nota, rec_vegetacio: rec.vegetacio, rec_estructural: rec.estructural, rec_aquatic: rec.aquatic,
      rec_vegetacio_sec: rec.vegetacio_sec, rec_estructural_sec: rec.estructural_sec, rec_aquatic_sec: rec.aquatic_sec,
      monthly: Object.fromEntries(EXERCISE_KEYS.map(k => [k, monthlyBest(k, scores[k])])) as Monthly,
    };
    const sig = JSON.stringify(row);
    if (sig === lastPublished) return;
    let { error } = await supabase.from('fit_summary').upsert({ ...row, updated_at: new Date().toISOString() });
    // Sense el SQL 23 encara: publicar sense el rècord
    if (error && /rec_|monthly/.test(error.message)) {
      ({ error } = await supabase.from('fit_summary').upsert({ user_id: uid, barem, ...now, updated_at: new Date().toISOString() }));
    }
    if (!error) lastPublished = sig;
  } catch { /* sense xarxa: ja es publicarà */ }
}

function toRank(r: RankingRow): RankRow {
  const n = (v: unknown) => (v === null || v === undefined ? null : Number(v));
  return {
    userId: r.user_id, alias: r.alias ?? 'Sense nom', barem: r.barem ?? null, nota: n(r.nota),
    marks: { vegetacio: n(r.vegetacio), estructural: n(r.estructural), aquatic: n(r.aquatic) },
    secs: { vegetacio: n(r.vegetacio_sec), estructural: n(r.estructural_sec), aquatic: n(r.aquatic_sec) },
    // El rècord mai és pitjor que la marca dels 2 mesos: si no n'hi ha (SQL 23 sense executar o
    // resum encara no publicat), es fa servir la dels 2 mesos
    rec: (r.rec_vegetacio ?? r.rec_estructural ?? r.rec_aquatic) == null ? {
      nota: n(r.nota),
      marks: { vegetacio: n(r.vegetacio), estructural: n(r.estructural), aquatic: n(r.aquatic) },
      secs: { vegetacio: n(r.vegetacio_sec), estructural: n(r.estructural_sec), aquatic: n(r.aquatic_sec) },
    } : {
      nota: n(r.rec_nota),
      marks: { vegetacio: n(r.rec_vegetacio), estructural: n(r.rec_estructural), aquatic: n(r.rec_aquatic) },
      secs: { vegetacio: n(r.rec_vegetacio_sec), estructural: n(r.rec_estructural_sec), aquatic: n(r.rec_aquatic_sec) },
    },
    monthly: (r.monthly as Monthly | null | undefined) ?? null,
  };
}

export async function guardiaRanking(guardiaId: string): Promise<Result<RankRow[]>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    const { data, error } = await supabase.rpc('guardia_ranking', { p_guardia: guardiaId });
    if (error) throw error;
    return { ok: true, data: (data ?? []).map(toRank) };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

/** Tothom que és en algun Torn d'un Parc (21_ranking_parc.sql) */
export async function parcRanking(gymId: string): Promise<Result<RankRow[]>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    const { data, error } = await supabase.rpc('parc_ranking', { p_gym: gymId });
    if (error) throw error;
    return { ok: true, data: (data ?? []).map(toRank) };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

/** Tota la comunitat d'un barem (els 200 millors i tu) */
export async function communityRanking(barem: Barem): Promise<Result<RankRow[]>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    const { data, error } = await supabase.rpc('comunitat_ranking', { p_barem: barem });
    if (error) throw error;
    return { ok: true, data: (data ?? []).map(toRank) };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

// ─── La meva posició (Inici, 29/11/2026) ─────────────────────────────────────
// Mateix criteri que la pantalla de Rànquing per defecte: nota dels últims 2 mesos.
// Torn: el primer Torn on ets, amb tothom (barem «Tots»); Comunitat: el teu barem.
export type RankSpot = { pos: number; of: number; name: string; id?: string };
export const RANK_HOME_MONTHS = 2;

function spotOf(rows: RankRow[], uid: string, name: string, id?: string): RankSpot | null {
  const ranked = rows
    .map(r => ({ id: r.userId, nota: windowSlice(r, RANK_HOME_MONTHS).nota }))
    .filter((x): x is { id: string; nota: number } => x.nota !== null)
    .sort((a, b) => b.nota - a.nota);
  const i = ranked.findIndex(x => x.id === uid);
  return i < 0 ? null : { pos: i + 1, of: ranked.length, name, id };
}

// TOTS els teus Torns, no només el primer (Pau, 01/12/2026: «Matins» sí, «Tardes» no sortia)
export async function myRankSpots(barem: Barem | null): Promise<{ torns: RankSpot[]; comunitat: RankSpot | null; inTorn: boolean }> {
  const none = { torns: [], comunitat: null, inTorn: false };
  const uid = await myUid();
  if (!uid) return none;
  const g = await loadGuardies();
  const mine = g.ok ? g.data.guardies : [];
  const [trs, cr] = await Promise.all([
    Promise.all(mine.map(x => guardiaRanking(x.id))),
    barem ? communityRanking(barem) : Promise.resolve(null),
  ]);
  return {
    inTorn: mine.length > 0,
    torns: mine
      .map((x, i) => (trs[i]?.ok ? spotOf(trs[i].data, uid, x.name, x.id) : null))
      .filter((x): x is RankSpot => x !== null),
    comunitat: cr?.ok ? spotOf(cr.data, uid, 'Comunitat') : null,
  };
}

// ─── Admins (16_guardia_admin.sql) ───────────────────────────────────────────

async function call(fn: () => PromiseLike<{ error: unknown }>): Promise<Result<null>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    const { error } = await fn();
    if (error) throw error;
    return { ok: true, data: null };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

export const setAdmin = (g: string, user: string, admin: boolean) =>
  call(() => supabase!.rpc('guardia_admin', { p_guardia: g, p_user: user, p_admin: admin }));
export const expelMember = (g: string, user: string) =>
  call(() => supabase!.rpc('guardia_expulsar', { p_guardia: g, p_user: user }));
export const renameGuardia = (g: string, name: string) =>
  call(() => supabase!.rpc('guardia_reanomenar', { p_guardia: g, p_name: name.trim() }));
export const newCode = (g: string) =>
  call(() => supabase!.rpc('guardia_nou_codi', { p_guardia: g }));
export const setParc = (g: string, gymId: string | null) =>
  call(() => supabase!.rpc('guardia_parc', { p_guardia: g, p_gym: gymId }));

// ─── Buscar Parcs/Torns i sol·licituds (20_torns_cercar.sql) ─────────────────
// Del que no és teu només es veu el nom i el NOMBRE de membres, mai qui hi ha.

export type TornHit = {
  id: string; name: string; parc: Parc | null; members: number; isMember: boolean; pending: boolean;
};
export type TornRequest = { id: string; userId: string; alias: string };

export async function searchTorns(q: string): Promise<Result<TornHit[]>> {
  if (!supabase) return { ok: false, error: 'Sense servidor' };
  try {
    const { data, error } = await supabase.rpc('torns_cercar', { p_q: q.trim() });
    if (error) throw error;
    return { ok: true, data: (data ?? []).map(r => ({
      id: r.guardia_id, name: r.guardia_name, members: r.members, isMember: r.is_member, pending: r.pending,
      parc: r.gym_id ? { id: r.gym_id, name: r.gym_name ?? '', town: r.gym_town } : null,
    })) };
  } catch (e) { return { ok: false, error: errMsg(e) }; }
}

export const requestJoin = (g: string) => call(() => supabase!.rpc('torn_sollicitar', { p_guardia: g }));
export const cancelRequest = (g: string) => call(() => supabase!.rpc('torn_retirar', { p_guardia: g }));
export const resolveRequest = (id: string, accept: boolean) =>
  call(() => supabase!.rpc('torn_resoldre', { p_req: id, p_accept: accept }));

export async function tornRequests(g: string): Promise<TornRequest[]> {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase.rpc('torn_sollicituds', { p_guardia: g });
    if (error) throw error;
    return (data ?? []).map(r => ({ id: r.id, userId: r.user_id, alias: r.alias ?? 'Sense nom' }));
  } catch { return []; }
}

// ─── Avisos per a l'Inici (Pau, 27/11/2026) ───────────────────────────────────
export type Notices = {
  marks: number;                                                    // marques que t'han cronometrat
  requests: { guardiaId: string; guardiaName: string; alias: string }[];   // sol·licituds (si ets admin)
};

/** Tot el que t'espera: marques per acceptar i sol·licituds per entrar als Torns on ets admin */
export async function loadNotices(): Promise<Notices> {
  const uid = await myUid();
  if (!uid) return { marks: 0, requests: [] };
  const [marks, g] = await Promise.all([pendingMarks(), loadGuardies()]);
  const requests: Notices['requests'] = [];
  if (g.ok) {
    const admin = g.data.guardies.filter(x => g.data.members.some(m => m.guardiaId === x.id && m.userId === uid && m.role === 'admin'));
    const lists = await Promise.all(admin.map(x => tornRequests(x.id)));
    admin.forEach((x, i) => lists[i].forEach(r => requests.push({ guardiaId: x.id, guardiaName: x.name, alias: r.alias })));
  }
  return { marks: marks.length, requests };
}
