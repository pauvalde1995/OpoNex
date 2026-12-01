// Prova física de Bombers — bases 81/26 (DOGC 9751, 15/09/2026), annex 3.
// Tres simulacions, sempre en aquest ordre; nota = suma dels tres punts / 3, mínim 5.
// Es registra TEMPS TOTAL + PENALITZACIONS (decisió de Pau), no parcials per fase.

export type ExerciseKey = 'vegetacio' | 'estructural' | 'aquatic';

// Barems separats per sexe a les bases: "Dones" / "Resta de persones"
export type Barem = 'dones' | 'resta';

export type ScoreType = 'training' | 'simulacro';

export type ScoreEntry = {
  id: string;
  timeSec: number;     // temps de cronòmetre, en segons enters (el tribunal registra min i s)
  penalties: number;   // nombre de penalitzacions; cadascuna suma penaltySec
  date: string;        // YYYY-MM-DD
  place: string;
  type: ScoreType;
  // Parcials OPCIONALS (`SplitPart`: fins a quin tram + segons). Absent sense parcials.
  // ⚠️ Les marques d'abans del 24/11/2026 hi tenen un array per posició: llegir-los
  // SEMPRE amb `partsOf`, mai directament.
  splits?: SplitPart[] | (number | null)[];
  // Incendi estructural: amb l'armilla de 10 kg que exigeixen les bases. Absent = sí
  // (i a les altres proves no s'hi posa). Pau, 24/11/2026
  vest?: boolean;
  // NOMÉS PARCIALS (Pau, 25/11/2026): s'han entrenat uns trams sense fer la prova
  // sencera. `timeSec` = suma dels parcials anotats; no té nota i no compta enlloc
  // com a marca de la prova (sí a l'historial i com a sessió feta).
  partial?: boolean;
  // Parcials fets PER SEPARAT, amb descans entre trams (25/11/2026, Pau). Només amb
  // `partial`. No es comparen amb els d'una prova seguida (amb descans van més ràpid).
  rested?: boolean;
  // Cronometrada per un company de la Guàrdia (27/11/2026, Pau): el seu àlies.
  // Absent = la vas registrar tu
  by?: string;
};
// La nota NO es guarda: depèn del barem i es recalcula si l'usuari el canvia.

export type FitScores = Record<ExerciseKey, ScoreEntry[]>;

export const EMPTY_SCORES: FitScores = { vegetacio: [], estructural: [], aquatic: [] };

// Clau nova: el model vell (navette/press/dummy…) no és compatible i mai va sortir del build
export const SCORES_KEY = 'fit:physical';
export const BAREM_KEY  = 'fit:barem';

export type ExerciseMeta = {
  label: string;       // curt, per a xips i files — «I. Vegetació»: I. = incendi, R. = rescat (Pau, 25/11/2026)
  title: string;       // nom oficial
  penaltySec: number;
  summary: string;     // què és, en una línia
};

export const EXERCISE_META: Record<ExerciseKey, ExerciseMeta> = {
  vegetacio: {
    label: 'I. Vegetació', title: 'Incendi de vegetació', penaltySec: 10,
    summary: '3 fases · rectes de 20 m + llançaments de pilota de 6 kg',
  },
  estructural: {
    label: 'I. Estructural', title: 'Incendi estructural', penaltySec: 5,
    summary: '7 fases (6 trams) amb armilla de 10 kg · discos, pesos russos, trineu, maniquí',
  },
  aquatic: {
    label: 'R. Aquàtic', title: 'Rescat aquàtic', penaltySec: 10,
    summary: '6 fases · apnea, flotació, lliure, crol de salvament i remolc',
  },
};

export const EXERCISE_KEYS = Object.keys(EXERCISE_META) as ExerciseKey[];

// ─── Parcials: TRAMS oficials + TALLS de cada usuari (24/11/2026, Pau) ─────────
// Els TRAMS són les fases de les bases 81/26 (annex 3) i són la unitat mínima:
// cap parcial en parteix un. Cada usuari només tria ON TALLA (o ajunta) entre dos
// trams. Cada parcial desat diu fins a quin tram arriba (`to`), així que:
//   · els parcials sempre sumen el temps total;
//   · marques amb agrupacions diferents es comparen a les fronteres comunes.
// Estructural: el trineu (estirar + empènyer) és UN tram — les bases en diuen
// «tercera i quarta fase» i és un sol moviment.
// `short`: el nom curt a llegendes i blocs. A Vegetació «Tram N», no «Fase N»: els parcials
// són TRAMS a tota l'app (Pau, 25/11/2026); el nom oficial de les bases queda a `name`
export type Tram = { name: string; short: string };

export const EXERCISE_TRAMS: Record<ExerciseKey, Tram[]> = {
  vegetacio: [
    { name: 'Fase 1 · 8 rectes + 16 llançaments',  short: 'Tram 1' },
    { name: 'Fase 2 · 10 rectes + 20 llançaments', short: 'Tram 2' },
    { name: 'Fase 3 · 12 rectes + 24 llançaments', short: 'Tram 3' },
  ],
  estructural: [
    { name: 'Discos + barra + calaix',       short: 'Discos' },
    { name: 'Pesos russos + barra + calaix', short: 'Pesos russos' },
    { name: 'Trineu · estirar i empènyer 10 m (anada i tornada)', short: 'Trineu' },
    { name: 'Tanques en C',                  short: 'Tanques' },
    { name: 'Maniquí 18 m',                  short: 'Maniquí' },
    { name: 'Sprint 9 m',                    short: 'Sprint' },
  ],
  aquatic: [
    { name: 'Entrada segura',            short: 'Entrada' },
    { name: 'Apnea 15 m',                short: 'Apnea' },
    { name: 'Flotació 30 s',             short: 'Flotació' },
    { name: 'Estil lliure · 2 trams',    short: 'Estil lliure' },
    { name: 'Crol de salvament 25 m',    short: 'Crol' },
    { name: 'Remolc del maniquí 25 m',   short: 'Remolc' },
  ],
};

/** Talls: `cuts[i]` = hi ha parcial nou DESPRÉS del tram i (llargada = trams − 1) */
export type Cuts = Record<ExerciseKey, boolean[]>;
export const CUTS_KEY = 'fit:splitCuts';

// Agrupació inicial: el que veu qui no toca res
//   Estructural → Discos · Pesos russos · Trineu · Tanques · Maniquí + sprint (9 m és massa curt sol)
//   Aquàtic     → Entrada + apnea (l'entrada són pocs segons) · Flotació · Lliure · Crol · Remolc
export const DEFAULT_CUTS: Cuts = {
  vegetacio:   [true, true],
  estructural: [true, true, true, true, false],
  aquatic:     [false, true, true, true, true],
};

export type SplitGroup = { from: number; to: number; label: string };

/** Els parcials que resulten dels talls: trams consecutius ajuntats */
export function groupsOf(k: ExerciseKey, cuts: boolean[] = DEFAULT_CUTS[k]): SplitGroup[] {
  const trams = EXERCISE_TRAMS[k];
  const out: SplitGroup[] = [];
  let from = 0;
  trams.forEach((_, i) => {
    if (i === trams.length - 1 || cuts[i]) {
      const label = from === i ? trams[i].name : trams.slice(from, i + 1).map(t => t.short).join(' + ');
      out.push({ from, to: i, label });
      from = i + 1;
    }
  });
  return out;
}

/** Talls desats → vàlids (llargada correcta); si no, els de defecte */
export function sanitizeCuts(raw: unknown): Cuts {
  const out = { ...DEFAULT_CUTS };
  if (raw && typeof raw === 'object') {
    for (const k of Object.keys(DEFAULT_CUTS) as ExerciseKey[]) {
      const v = (raw as Record<string, unknown>)[k];
      if (Array.isArray(v) && v.length === DEFAULT_CUTS[k].length && v.every(x => typeof x === 'boolean')) out[k] = v;
    }
  }
  return out;
}

/** Temps de l'última vegada que es va registrar el tram (o bloc de trams) `from`–`to`.
 *  Val qualsevol agrupació d'aquella marca mentre les fronteres hi coincideixin (p. ex.
 *  1–2 es pot treure d'una marca amb els parcials 1 i 2 per separat). null = mai. */
export function lastSplitFor(k: ExerciseKey, entries: ScoreEntry[], from: number, to: number): number | null {
  for (const e of entries) {                       // de la més nova a la més vella
    const sec = splitSum(k, e, from, to);
    if (sec !== null) return sec;
  }
  return null;
}

/** Temps d'una marca al bloc de trams `from`–`to`; null si les fronteres no hi coincideixen
 *  o algun parcial del bloc no està anotat */
export function splitSum(k: ExerciseKey, e: ScoreEntry, from: number, to: number): number | null {
  let start = 0, sum = 0, inside = false;
  for (const p of partsOf(k, e)) {
    const pFrom = start;
    start = p.to + 1;
    if (pFrom === from) inside = true;
    if (!inside) continue;
    if (p.sec === null || p.to > to) return null;
    sum += p.sec;
    if (p.to === to) return sum;
  }
  return null;
}

/** Un tros de barra: el temps d'un bloc, o de diversos blocs SEGUITS que aquella marca té
 *  ajuntats (`span` = posicions dins la llista de blocs). Pau, 29/11/2026 */
export type SegSpan = { sec: number; span: number[] };

/** Els parcials d'una marca expressats en els blocs `gs` (els talls d'ara, o els triats al
 *  filtre). Si la marca té ajuntats dos o més blocs seguits, surten com UN tros que els
 *  cobreix (no se sap com es reparteix). null = la marca no hi encaixa (li falta algun
 *  tram, o els seus talls passen per dins d'un bloc i en surten) */
export function spansOf(k: ExerciseKey, e: ScoreEntry, gs: SplitGroup[]): SegSpan[] | null {
  const out: SegSpan[] = [];
  let i = 0;
  while (i < gs.length) {
    let j = i, found: number | null = null;
    for (; j < gs.length; j++) {
      if (j > i && gs[j].from !== gs[j - 1].to + 1) break;   // només blocs seguits
      found = splitSum(k, e, gs[i].from, gs[j].to);
      if (found !== null) break;
    }
    if (found === null) return null;
    out.push({ sec: found, span: Array.from({ length: j - i + 1 }, (_, x) => i + x) });
    i = j + 1;
  }
  return out;
}

/** Un parcial desat: segons (no acumulats) fins al final del tram `to`. null = no anotat */
export type SplitPart = { to: number; sec: number | null };

// Abans del 24/11/2026 els parcials eren un array per POSICIÓ de fase (i l'Estructural
// tenia 7: el trineu partit en 2). Es llegeixen convertits: el trineu se suma.
const LEGACY_TRAM: Partial<Record<ExerciseKey, number[]>> = { estructural: [0, 1, 2, 2, 3, 4, 5] };
export function partsOf(k: ExerciseKey, e: ScoreEntry): SplitPart[] {
  const raw = e.splits;
  if (!raw?.length) return [];
  if (typeof raw[0] === 'object' && raw[0] !== null) return raw as SplitPart[];
  const map = LEGACY_TRAM[k];
  const out: SplitPart[] = [];
  (raw as (number | null)[]).forEach((sec, i) => {
    const to = map ? map[i] : i;
    const last = out[out.length - 1];
    if (last && last.to === to) last.sec = last.sec !== null && sec !== null ? last.sec + sec : null;
    else out.push({ to, sec });
  });
  return out;
}

export const BAREM_LABEL: Record<Barem, string> = { dones: 'Dones', resta: 'Resta' };

// ─── Barems oficials ──────────────────────────────────────────────────────────
// Copiats de les taules de l'annex 3 (PDF pàg. 26–27, 36 i 41–42).
// Cada valor és el temps MÀXIM (inclòs) que dona aquella puntuació:
// índex 0 → 10 punts, índex 1 → 9,5 … índex 19 → 0,5. Per sobre de l'últim, 0 punts.
// Patró comú: 9,5 té un tram de 16 s, 9 de 11 s, i de 8,5 a 0,5 trams de 6 s.

const BAREM_TABLES: Record<ExerciseKey, Record<Barem, string[]>> = {
  vegetacio: {
    dones: ["3'56", "4'12", "4'23", "4'29", "4'35", "4'41", "4'47", "4'53", "4'59", "5'05",
            "5'11", "5'17", "5'23", "5'29", "5'35", "5'41", "5'47", "5'53", "5'59", "6'05"],
    resta: ["3'20", "3'36", "3'47", "3'53", "3'59", "4'05", "4'11", "4'17", "4'23", "4'29",
            "4'35", "4'41", "4'47", "4'53", "4'59", "5'05", "5'11", "5'17", "5'23", "5'29"],
  },
  estructural: {
    dones: ["2'08", "2'24", "2'35", "2'41", "2'47", "2'53", "2'59", "3'05", "3'11", "3'17",
            "3'23", "3'29", "3'35", "3'41", "3'47", "3'53", "3'59", "4'05", "4'11", "4'17"],
    resta: ["1'26", "1'42", "1'53", "1'59", "2'05", "2'11", "2'17", "2'23", "2'29", "2'35",
            "2'41", "2'47", "2'53", "2'59", "3'05", "3'11", "3'17", "3'23", "3'29", "3'35"],
  },
  aquatic: {
    dones: ["2'32", "2'48", "2'59", "3'05", "3'11", "3'17", "3'23", "3'29", "3'35", "3'41",
            "3'47", "3'53", "3'59", "4'05", "4'11", "4'17", "4'23", "4'29", "4'35", "4'41"],
    resta: ["2'08", "2'24", "2'35", "2'41", "2'47", "2'53", "2'59", "3'05", "3'11", "3'17",
            "3'23", "3'29", "3'35", "3'41", "3'47", "3'53", "3'59", "4'05", "4'11", "4'17"],
  },
};

const toSec = (s: string) => { const [m, ss] = s.split("'").map(Number); return m * 60 + ss; };

export const BAREMS: Record<ExerciseKey, Record<Barem, number[]>> = Object.fromEntries(
  EXERCISE_KEYS.map(k => [k, {
    dones: BAREM_TABLES[k].dones.map(toSec),
    resta: BAREM_TABLES[k].resta.map(toSec),
  }]),
) as Record<ExerciseKey, Record<Barem, number[]>>;

// Màxim que ensenyen les rodetes (Pau, 24/11/2026): el temps límit de la prova
// (el més llarg dels dos barems, el de 0,5) + un minut de marge. Res per sobre té sentit.
export const maxWheelSec = (k: ExerciseKey) =>
  Math.max(BAREMS[k].dones[BAREMS[k].dones.length - 1], BAREMS[k].resta[BAREMS[k].resta.length - 1]) + 60;

// Mínim per aprovar la prova física (mitjana dels tres)
export const PASS_MARK = 5;

// ─── Càlculs ──────────────────────────────────────────────────────────────────

export function totalSec(key: ExerciseKey, e: Pick<ScoreEntry, 'timeSec' | 'penalties'>): number {
  return e.timeSec + e.penalties * EXERCISE_META[key].penaltySec;
}

export function markFor(key: ExerciseKey, barem: Barem, total: number): number {
  const limits = BAREMS[key][barem];
  const i = limits.findIndex(max => total <= max);
  return i === -1 ? 0 : 10 - i * 0.5;
}

// Una marca SENSE l'armilla de 10 kg no compta per a la nota oficial (Pau,
// 24/11/2026): les bases l'exigeixen i el barem no és comparable. Es veu a
// l'historial, però queda fora de la nota de la prova, del gràfic i de la millor.
export const countsForMark = (e: ScoreEntry) => e.vest !== false && !e.partial;
/** Prova feta sencera (amb temps total), encara que sigui sense armilla */
export const isComplete = (e: ScoreEntry) => !e.partial;
/** Amb descans i TOTS els trams: té temps i nota «de mentida» (es mostren entre cometes) */
export const isRestedFull = (k: ExerciseKey, e: ScoreEntry) => {
  if (!e.rested) return false;
  const parts = partsOf(k, e);
  return parts.length > 0 && parts.every(p => p.sec !== null) && parts[parts.length - 1].to === EXERCISE_TRAMS[k].length - 1;
};
/** La marca més recent que compta per a la nota (la llista va de més nova a més vella) */
export const latestOfficial = (list: ScoreEntry[]) => list.find(countsForMark);

// Finestra de la nota actual: la MILLOR marca oficial dels últims 30 dies (Pau: 30 → 15 el
// 25/11/2026 → 30 el 27/11/2026, quan el rànquing va passar a 2 mesos).
// Un mal dia no et baixa la nota i una marca de fa mesos ja no hi compta. Sense cap marca
// a la finestra, la més recent (no desapareix la nota per uns dies sense entrenar)
export const CURRENT_WINDOW_DAYS = 30;
// Rànquing (Pau, 27/11/2026): la millor dels últims 2 MESOS, i a part el RÈCORD (de sempre)
export const RANKING_WINDOW_DAYS = 60;

const isoDaysAgo = (days: number, now = new Date()) => {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** La millor marca oficial (dels últims `days` dies, o de sempre). Sense cap: undefined */
// Slider del rànquing (Pau, 27/11/2026): 1–6 mesos. Cada usuari publica la millor marca de
// cada tram de 30 dies (0 = l'últim mes, 1 = el d'abans…); la finestra de N mesos = la millor
// dels N primers trams
export const RANKING_MONTHS = 6;
export type Monthly = Record<ExerciseKey, (number | null)[]>;

/** Millor temps (segons, amb penalitzacions) de cada tram de 30 dies, del més recent enrere */
export function monthlyBest(k: ExerciseKey, list: ScoreEntry[], now = new Date()): (number | null)[] {
  return Array.from({ length: RANKING_MONTHS }, (_, i) => {
    const from = isoDaysAgo(30 * (i + 1), now), to = isoDaysAgo(30 * i, now);
    const ok = list.filter(e => countsForMark(e) && e.date > from && e.date <= to);
    return ok.length ? Math.round(Math.min(...ok.map(e => totalSec(k, e)))) : null;
  });
}

export function bestOfficial(k: ExerciseKey, list: ScoreEntry[], days?: number, now = new Date()): ScoreEntry | undefined {
  const fromIso = days === undefined ? '' : isoDaysAgo(days, now);
  const ok = list.filter(e => countsForMark(e) && e.date > fromIso);
  return ok.length ? ok.reduce((b, e) => (totalSec(k, e) < totalSec(k, b) ? e : b)) : undefined;
}

/** La marca que compta per a la nota global, les barres de progrés i el «tu» del barem */
export function currentOfficial(k: ExerciseKey, list: ScoreEntry[], now = new Date()): ScoreEntry | undefined {
  return bestOfficial(k, list, CURRENT_WINDOW_DAYS, now) ?? latestOfficial(list);
}

export function entryMark(key: ExerciseKey, barem: Barem, e: ScoreEntry): number {
  return markFor(key, barem, totalSec(key, e));
}

// Segons que cal treure per arribar a una puntuació (0 si ja hi ets)
export function secsToMark(key: ExerciseKey, barem: Barem, total: number, target: number): number {
  const idx = Math.round((10 - target) / 0.5);
  const max = BAREMS[key][barem][idx];
  return max === undefined ? 0 : Math.max(0, total - max);
}

// Nota de la prova: suma / 3, com les bases. Només amb els tres exercicis registrats:
// una mitjana de dos seria una nota que el tribunal no dona mai.
export function computeGlobalMark(scores: FitScores, barem: Barem): number | null {
  const marks = EXERCISE_KEYS.map(k => { const e = currentOfficial(k, scores[k]); return e ? entryMark(k, barem, e) : null; });
  if (marks.some(m => m === null)) return null;
  return (marks as number[]).reduce((a, b) => a + b, 0) / 3;
}

// ─── Format ───────────────────────────────────────────────────────────────────

export function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

// Nota amb coma decimal (interfície en català): 6,5 · 7
export function fmtMark(m: number, decimals = 1): string {
  return m.toFixed(decimals).replace('.', ',');
}

// Accepta "3:45", "3'45", "3.45", "3 45" o "345" → 225. null si no és un temps vàlid.
export function parseTime(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const parts = t.split(/[:'.,\s"]+/).filter(Boolean);
  let m: number, s: number;
  if (parts.length === 2) {
    m = Number(parts[0]); s = Number(parts[1]);
  } else if (parts.length === 1 && /^\d{3,4}$/.test(parts[0])) {
    m = Number(parts[0].slice(0, -2)); s = Number(parts[0].slice(-2));
  } else {
    return null;
  }
  if (!Number.isInteger(m) || !Number.isInteger(s) || s >= 60 || m < 0) return null;
  const total = m * 60 + s;
  return total > 0 && total < 20 * 60 ? total : null;
}

// ─── Evolució per període (dies · setmanes · mesos) ──────────────────────────

export type Period = 'day' | 'week' | 'month';
// `sim`: la millor marca del període és un simulacre (es pinta més clar al gràfic).
// `segs`: els parcials d'aquella marca, si els té tots — la barra es parteix (`spansOf`)
export type PeriodPoint = { start: string; mark: number | null; total: number | null; sim: boolean; segs: SegSpan[] | null };
// Vista d'un PARCIAL: el millor temps del bloc de trams a cada període (no té nota)
export type SplitPoint = { start: string; sec: number | null; sim: boolean; segs: SegSpan[] | null };

// Quants períodes es dibuixen de cada tipus: prou per veure tendència sense amuntegar
// Mínim de períodes al gràfic, encara que no hi hagi marques tan antigues: el gràfic fa
// scroll, així que es pot anar enrere un mes, quatre mesos o un any (Pau, 25/11/2026)
export const PERIOD_COUNT: Record<Period, number> = { day: 30, week: 16, month: 12 };

const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Inici del període que conté una data — en hora local, sense passar per UTC
function periodStart(d: Date, period: Period): Date {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  if (period === 'week') x.setDate(x.getDate() - ((x.getDay() + 6) % 7));   // dilluns
  if (period === 'month') x.setDate(1);
  return x;
}

function shift(d: Date, period: Period, n: number): Date {
  const x = new Date(d);
  if (period === 'day') x.setDate(x.getDate() + n);
  if (period === 'week') x.setDate(x.getDate() + n * 7);
  if (period === 'month') x.setMonth(x.getMonth() + n);
  return x;
}

// Què es pinta de cada període: la MILLOR marca o la MITJANA (25/11/2026, Pau)
export type PeriodAgg = 'best' | 'avg';

// Graella de períodes (el més antic primer) + on cau cada data
// Quants períodes es dibuixen: des de la marca més antiga fins avui (el gràfic fa scroll
// cap al passat, 25/11/2026), i com a mínim PERIOD_COUNT perquè no quedi buit
export function periodsSince(entries: ScoreEntry[], period: Period, now = new Date()): number {
  const oldest = entries.reduce<string | null>((m, e) => (m === null || e.date < m ? e.date : m), null);
  if (!oldest) return PERIOD_COUNT[period];
  const [y, m, d] = oldest.split('-').map(Number);
  const a = periodStart(new Date(y, m - 1, d), period), b = periodStart(now, period);
  const n = period === 'month'
    ? (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth()
    : Math.round((b.getTime() - a.getTime()) / 86400000 / (period === 'week' ? 7 : 1));
  return Math.max(PERIOD_COUNT[period], n + 1);
}

/** L'inici del període (YYYY-MM-DD) on cau una data: per saber quines marques té una barra */
export function periodKey(date: string, period: Period): string {
  const [y, m, dd] = date.split('-').map(Number);
  return ymd(periodStart(new Date(y, m - 1, dd), period));
}

function periodGrid<T extends { start: string }>(period: Period, now: Date, make: (start: string) => T, count = PERIOD_COUNT[period]) {
  const current = periodStart(now, period);
  const points: T[] = [];
  const index = new Map<string, T>();
  for (let i = count - 1; i >= 0; i--) {
    const p = make(ymd(shift(current, period, -i)));
    points.push(p);
    index.set(p.start, p);
  }
  const at = (date: string) => {
    const [y, m, dd] = date.split('-').map(Number);
    return index.get(ymd(periodStart(new Date(y, m - 1, dd), period)));
  };
  return { points, at };
}
const mean = (v: number[]) => v.reduce((a, x) => a + x, 0) / v.length;

// La MILLOR marca (menor temps total) de cada període — o la MITJANA de nota i de temps.
// Els períodes sense marca surten amb null: el buit també és informació.
// La barra partida pels parcials (`segs`) només té sentit amb una marca concreta: «millor».
// `groups`: els parcials s'expressen en AQUESTS blocs (els talls de l'usuari), perquè els
// colors de la barra quadrin amb la llegenda; si la marca no hi encaixa, barra sencera.
export function bestByPeriod(
  key: ExerciseKey, barem: Barem, entries: ScoreEntry[], period: Period,
  { agg = 'best', count, groups, now = new Date() }: { agg?: PeriodAgg; count?: number; groups?: SplitGroup[]; now?: Date } = {},
): PeriodPoint[] {
  const { points, at } = periodGrid<PeriodPoint>(period, now,
    start => ({ start, mark: null, total: null, sim: false, segs: null }), count);
  const byP = new Map<PeriodPoint, ScoreEntry[]>();
  for (const e of entries) {
    if (!countsForMark(e)) continue;
    const p = at(e.date);
    if (p) byP.set(p, [...(byP.get(p) ?? []), e]);
  }
  for (const [p, list] of byP) {
    if (agg === 'avg') {
      const t = list.map(e => totalSec(key, e));
      p.total = Math.round(mean(t));
      p.mark = mean(t.map(x => markFor(key, barem, x)));
      p.sim = list.every(e => e.type === 'simulacro');
      continue;
    }
    const e = list.reduce((b, x) => (totalSec(key, x) < totalSec(key, b) ? x : b));
    p.total = totalSec(key, e);
    p.mark = markFor(key, barem, p.total);
    p.sim = e.type === 'simulacro';
    if (groups && groups.length > 1) {
      // Pau, 29/11/2026: si la marca tenia blocs ajuntats, la barra es parteix pels SEUS
      // talls (un tros cobreix els blocs ajuntats), no queda d'un sol color
      const sp = spansOf(key, e, groups);
      p.segs = sp && sp.length > 1 ? sp : null;   // un sol tros = res a partir
    } else {
      const parts = partsOf(key, e);
      p.segs = parts.length > 1 && parts.every(x => x.sec !== null) ? parts.map((x, i) => ({ sec: x.sec as number, span: [i] })) : null;
    }
  }
  return points;
}

// El temps del bloc de trams `from`–`to` a cada període — el millor o la mitjana (filtre
// de parcials del gràfic, 25/11/2026). Compten totes les marques on el bloc hi és — també
// les de només parcials i les fetes amb descans (és entrenar aquell tram) —, menys les
// sense armilla.
export function bestSplitByPeriod(
  key: ExerciseKey, entries: ScoreEntry[], period: Period, sel: SplitGroup[],
  { agg = 'best', count, now = new Date() }: { agg?: PeriodAgg; count?: number; now?: Date } = {},
): SplitPoint[] {
  // Selecció MÚLTIPLE de trams (Pau, 25/11/2026): el valor és la suma dels triats i
  // `segs`, el temps de cadascun (per pintar la barra amb els colors de la llegenda)
  const { points, at } = periodGrid<SplitPoint>(period, now, start => ({ start, sec: null, sim: false, segs: null }), count);
  // Una marca amb blocs triats AJUNTATS (p. ex. 3+4 en un sol parcial) també compta si
  // els tries tots dos: se'n sap la suma (Pau, 29/11/2026; abans quedava fora)
  const byP = new Map<SplitPoint, { v: number; segs: SegSpan[]; sim: boolean }[]>();
  for (const e of entries) {
    if (e.vest === false) continue;
    const segs = spansOf(key, e, sel);
    if (!segs) continue;
    const p = at(e.date);
    if (p) byP.set(p, [...(byP.get(p) ?? []), { v: segs.reduce((a, x) => a + x.sec, 0), segs, sim: e.type === 'simulacro' }]);
  }
  for (const [p, list] of byP) {
    if (agg === 'avg') {
      p.sec = Math.round(mean(list.map(x => x.v)));
      // la mitjana per bloc només si totes les marques els tenen separats
      p.segs = list.every(x => x.segs.length === sel.length)
        ? sel.map((_, i) => ({ sec: mean(list.map(x => x.segs[i].sec)), span: [i] })) : null;
      p.sim = list.every(x => x.sim);
    } else {
      const b = list.reduce((m, x) => (x.v < m.v ? x : m));
      p.sec = b.v; p.segs = b.segs; p.sim = b.sim;
    }
  }
  return points;
}

// ─── Validació: temps impossibles ─────────────────────────────────────────────
// Per sota d'aquests temps no es deixa desar: és un crono aturat per error o un
// temps mal escrit. Fixats a mà per Pau (23/11/2026), un pèl per sota del que fa
// el millor opositor real; abans era la meitat del 10 Resta (1:40 · 0:43 · 1:04)
// i deixava passar marques impossibles com 2:05 a Vegetació.
// Mateix mínim per als dos barems. Es mira el temps de cronòmetre, sense
// penalitzacions (sumar-ne no fa vàlid un crono aturat als 10 s).
const MIN_PLAUSIBLE_SEC: Record<ExerciseKey, number> = {
  vegetacio:   150,   // 2:30
  estructural:  60,   // 1:00
  aquatic:     105,   // 1:45
};

export function minPlausibleSec(key: ExerciseKey): number {
  return MIN_PLAUSIBLE_SEC[key];
}

export function isPlausible(key: ExerciseKey, timeSec: number): boolean {
  return timeSec >= minPlausibleSec(key);
}
