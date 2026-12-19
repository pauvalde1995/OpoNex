
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '@/core/theme/colors';
import { EXERCISE_KEYS, EXERCISE_META } from './types';
import { TEMA_INDEX } from '@/features/study/blocs';
export type EntryType = 'fit' | 'study' | 'rest' | 'simulacro';

export type PlanEntry = {
  id: string;
  type: EntryType;
  label: string;
  hours?: number; // solo study
  subs?: FitSubKey[]; // solo fit: què es fa a la sessió (pot ser més d'una cosa)
  // Feta (23/11/2026, Pau): el Planning passa de dir què vols fer a dir què has fet.
  done?: boolean;
  doneHours?: number;      // estudi: les hores confirmades en marcar-la (0 = ja eren al registre)
  hoursEntryId?: string;   // l'entrada de `study:hoursLog` que va crear, per treure-la si es desmarca
  auto?: boolean;          // creada sola en desar una marca no planificada (24/11/2026)
  postponed?: boolean;     // passada a demà (Pau, 10/12/2026): com a molt UN cop per tasca
};

// 0 = Lunes … 6 = Domingo
export type WeekPlan = Partial<Record<number, PlanEntry[]>>;

export const PLAN_KEY = 'fit:weeklyPlan';

export const ENTRY_COLORS: Record<EntryType, string> = {
  fit:       Colors.orange,
  study:     Colors.teal,
  rest:      '#6B8FA8',
  simulacro: '#A855F7',
};

export const ENTRY_LABELS: Record<EntryType, string> = {
  fit:       'Entrenament',
  study:     'Estudi',
  rest:      'Relax',
  simulacro: 'Simulacre',
};

export const DAY_NAMES = ['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'];
export const DAY_FULL  = ['Dilluns', 'Dimarts', 'Dimecres', 'Dijous', 'Divendres', 'Dissabte', 'Diumenge'];

// Estructura d'Entrenament (20/11/2026, Pau): les 3 PROVES de les bases 81/26
// es poden planificar una a una; Cardio i Força, directes.
// Fora "Circuit" (ja no existeix) i fora "Simulacre": el simulacre físic és
// la categoria Simulacre de primer nivell, no una mena d'entrenament.
// Una sessió pot tenir VARIES coses (23/11/2026, Pau): p. ex. Vegetació + Força.
// Es desa la llista a `subs` i l'etiqueta és la unió dels noms.
export type FitSubKey = 'vegetacio' | 'estructural' | 'aquatic' | 'cardio' | 'forca';
export type FitSub = { key: FitSubKey; label: string };
export const FIT_SUBS: FitSub[] = [
  // Noms de les 3 proves: els mateixos de tota l'app (I. = incendi, R. = rescat)
  ...EXERCISE_KEYS.map(k => ({ key: k as FitSubKey, label: EXERCISE_META[k].label })),
  { key: 'cardio', label: 'Cardio' },   // general, sense sub-opcions (Pau, 20/11)
  { key: 'forca',  label: 'Força' },
];

export const fitLabelOf = (keys: FitSubKey[]) =>
  FIT_SUBS.filter(f => keys.includes(f.key)).map(f => f.label).join(' + ');

// Paraules que identifiquen cada tipus a les etiquetes velles (sense `subs`):
// "Prova · Vegetació", "Cardio", "Força"…
const LEGACY_WORD: Record<FitSubKey, string> = {
  vegetacio: 'vegetaci', estructural: 'estructural', aquatic: 'aqu', cardio: 'cardio', forca: 'for',
};
/** Què es fa en una sessió d'entrenament (també per a entrades d'abans de `subs`) */
export function fitSubsOf(e: PlanEntry): FitSubKey[] {
  if (e.type !== 'fit') return [];
  if (e.subs?.length) return e.subs;
  const l = e.label.toLowerCase();
  return FIT_SUBS.map(f => f.key).filter(k => l.includes(LEGACY_WORD[k]));
}

// Rodeta d'hores al Planning: de 0,5 a 8 h de mitja en mitja (23/11/2026)
export const STUDY_HOURS = Array.from({ length: 16 }, (_, i) => (i + 1) / 2);

// Els 34 temes oficials (Resolució ISP/2428/2026), del mateix índex que la
// resta de l'app. Abans hi havia una llista a mà amb els 32 temes antics.
export const STUDY_SUBJECTS: { num: number; title: string }[] =
  TEMA_INDEX.map(t => ({ num: t.numero, title: t.name }));

export const GOLDEN_COLOR = Colors.gold;

// ── Fet / no fet ────────────────────────────────────────────────────────────
// Relax no es marca: no és una tasca, és un permís.
export const isTickable = (e: PlanEntry) => e.type !== 'rest';
/** Compta com a ENTRENAMENT: les sessions de Fit i el simulacre físic */
export const isFitSession = (e: PlanEntry) =>
  e.type === 'fit' || (e.type === 'simulacro' && /f[íi]sic/i.test(e.label));
/** Dia complet = tot el que es podia marcar, fet (i hi havia alguna cosa) */
export function dayComplete(entries: PlanEntry[]): boolean {
  const t = entries.filter(isTickable);
  return t.length > 0 && t.every(e => e.done);
}

// JS getDay() 0=Dom…6=Sáb → 0=Lun…6=Dom
export function todayIndex(): number {
  const d = new Date().getDay();
  return d === 0 ? 6 : d - 1;
}

// Dilluns de la setmana actual (+offset setmanes)
export function mondayOf(offset = 0): Date {
  const now  = new Date();
  const diff = now.getDay() === 0 ? -6 : 1 - now.getDay();
  const mon  = new Date(now);
  mon.setDate(now.getDate() + diff + offset * 7);
  return mon;
}

// Clau d'AsyncStorage d'una setmana: SEMPRE amb el dilluns (`fit:weeklyPlan:2026-11-23`).
// 🔴 Abans la setmana actual anava a `PLAN_KEY` a seques: en canviar de setmana,
// el pla vell es quedava com si fos el de la nova i la setmana passada no tenia
// clau. `migrateLegacyPlan` el passa a la setmana en què s'obre (23/11/2026).
export function weekKey(offset = 0): string {
  const mon = mondayOf(offset);
  const y = mon.getFullYear();
  const m = String(mon.getMonth() + 1).padStart(2, '0');
  const d = String(mon.getDate()).padStart(2, '0');
  return `${PLAN_KEY}:${y}-${m}-${d}`;
}

function parsePlan(raw: string | null): WeekPlan {
  if (!raw) return {};
  try {
    const p = JSON.parse(raw);
    return p && typeof p === 'object' && !Array.isArray(p) ? p as WeekPlan : {};
  } catch {
    return {};
  }
}

let migrated = false;
async function migrateLegacyPlan(): Promise<void> {
  if (migrated) return;
  migrated = true;
  try {
    const legacy = await AsyncStorage.getItem(PLAN_KEY);
    if (legacy === null) return;
    const cur = weekKey(0);
    if ((await AsyncStorage.getItem(cur)) === null) await AsyncStorage.setItem(cur, legacy);
    await AsyncStorage.removeItem(PLAN_KEY);
  } catch { /* sense migració: el pla vell queda on era */ }
}

/** Plans de les setmanes `from`..`to` (offsets respecte a l'actual). */
export async function loadWeeks(from: number, to: number): Promise<Record<number, WeekPlan>> {
  await migrateLegacyPlan();
  const offs = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const rows = await AsyncStorage.multiGet(offs.map(o => weekKey(o)));
  return Object.fromEntries(offs.map((o, i) => [o, parsePlan(rows[i][1])]));
}

// Qui vulgui saber que el Planning ha canviat (les notificacions es reprogramen)
const planListeners = new Set<() => void>();
export function onPlanSaved(fn: () => void): () => void {
  planListeners.add(fn);
  return () => { planListeners.delete(fn); };
}

export async function saveWeek(offset: number, plan: WeekPlan): Promise<void> {
  const empty = Object.values(plan).every(e => !e || e.length === 0);
  if (empty) await AsyncStorage.removeItem(weekKey(offset));
  else await AsyncStorage.setItem(weekKey(offset), JSON.stringify(plan));
  planListeners.forEach(fn => fn());
}

/** Data (mitjanit local) del dia `day` (0 = dl) de la setmana `offset`. */
export function dateAt(offset: number, day: number): Date {
  const d = mondayOf(offset);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + day);
  return d;
}

/** Dia relatiu a avui (0 = avui, -1 = ahir…) → { week, day } */
export function weekDayOf(relDay: number): { week: number; day: number } {
  const abs = todayIndex() + relDay;
  return { week: Math.floor(abs / 7), day: ((abs % 7) + 7) % 7 };
}

// ── Marcar sola la tasca d'AVUI (24/11/2026, Pau) ───────────────────────────
// Quan una tasca llançada des d'AVUI s'acaba (crono d'estudi, test, cronòmetre
// de prova), es marca feta sense que l'usuari hagi de tornar a fer el tick.
// `doneHours: 0` = les hores ja són al registre (les ha posat la sessió o el
// test): desmarcar-la no les treu, perquè l'estudi sí que es va fer.
export async function markTodayDone(entryId: string): Promise<void> {
  try {
    const plan = (await loadWeeks(0, 0))[0] ?? {};
    const d = todayIndex();
    const list = (plan[d] ?? []) as PlanEntry[];
    if (!list.some(e => e.id === entryId && !e.done)) return;
    plan[d] = list.map(e => (e.id === entryId ? { ...e, done: true, doneHours: 0 } : e));
    await saveWeek(0, plan);
  } catch { /* si falla, es pot marcar a mà com sempre */ }
}

/** Les PROVES (de les 3 de les bases) que inclou una sessió: és el que es pot cronometrar.
 *  El simulacre físic planificat les inclou totes tres (el que es crea sol, només les fetes).
 *  Cardio/Força no compten: no tenen marca. */
export function provesOf(e: PlanEntry): FitSubKey[] {
  const isProva = (k: FitSubKey) => (EXERCISE_KEYS as string[]).includes(k);
  if (e.type === 'simulacro') {
    if (!isFitSession(e)) return [];
    return e.subs?.length ? e.subs.filter(isProva) : [...EXERCISE_KEYS] as FitSubKey[];
  }
  return fitSubsOf(e).filter(isProva);
}

/** Setmana (offset respecte a l'actual) i dia (0 = dl) d'una data YYYY-MM-DD */
export function weekDayOfIso(iso: string): { week: number; day: number } {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const day = (date.getDay() + 6) % 7;
  const mon = new Date(date); mon.setDate(date.getDate() - day);
  const cur = mondayOf(0); cur.setHours(0, 0, 0, 0);
  return { week: Math.round((mon.getTime() - cur.getTime()) / (7 * 86_400_000)), day };
}

// ── Passar a demà (Pau, 10/12/2026) ─────────────────────────────────────────
// Des de la notificació del vespre o des d'AVUI. Contra la procrastinació, cada tasca
// es pot ajornar com a molt UN cop: una d'ajornada que tampoc es fa queda com a no feta
// (l'usuari la pot esborrar o tornar a planificar a mà).
export const canPostpone = (e: PlanEntry) => isTickable(e) && !e.done && !e.auto && !e.postponed;

const isoLocal = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Mou les tasques pendents (ajornables) del dia `iso` a l'endemà. Torna quantes ha mogut. */
export async function postponeToTomorrow(iso: string): Promise<number> {
  const from = weekDayOfIso(iso);
  const [y, m, d] = iso.split('-').map(Number);
  const to = weekDayOfIso(isoLocal(new Date(y, m - 1, d + 1)));
  const weeks = await loadWeeks(Math.min(from.week, to.week), Math.max(from.week, to.week));
  const src: WeekPlan = { ...(weeks[from.week] ?? {}) };
  const list = (src[from.day] ?? []) as PlanEntry[];
  const moving = list.filter(canPostpone);
  if (moving.length === 0) return 0;
  src[from.day] = list.filter(e => !canPostpone(e));
  const dst: WeekPlan = to.week === from.week ? src : { ...(weeks[to.week] ?? {}) };
  dst[to.day] = [...((dst[to.day] ?? []) as PlanEntry[]), ...moving.map(e => ({ ...e, postponed: true }))];
  await saveWeek(from.week, src);
  if (to.week !== from.week) await saveWeek(to.week, dst);
  return moving.length;
}

export type MarkSaved = { date: string; prova: FitSubKey; simulacre: boolean };

// Les marques deixen constància al Planning (24/11/2026, Pau). Es crida després
// de desar qualsevol marca (cronòmetre o registre a mà), per a cada dia tocat:
//  1. Sessió planificada que ja té marca de CADA prova que inclou → feta
//     ("si a la sessió s'han posat varies proves, haurà de fer crono de cada una").
//  2. Prova desada que NO cobreix cap sessió planificada d'aquell dia → s'afegeix
//     sola, ja feta (`auto`). Si el dia ja té una entrada automàtica del mateix
//     tipus, la prova s'hi SUMA: un dia = una sessió. Simulacre → «Simulacre · Físic».
// Esborrar la marca no treu l'entrada: es treu a mà, com qualsevol tasca.
export async function recordMarksInPlan(saved: MarkSaved[], markedOn: (iso: string) => Set<string>): Promise<void> {
  try {
    const dates = [...new Set(saved.map(x => x.date))];
    for (const iso of dates) {
      const { week, day } = weekDayOfIso(iso);
      const plan = (await loadWeeks(week, week))[week] ?? {};
      let list = [...((plan[day] ?? []) as PlanEntry[])];
      const marked = markedOn(iso);

      list = list.map(e => {
        const proves = provesOf(e);
        return !e.done && proves.length > 0 && proves.every(k => marked.has(k)) ? { ...e, done: true } : e;
      });

      for (const { prova, simulacre } of saved.filter(x => x.date === iso)) {
        if (list.some(e => !e.auto && provesOf(e).includes(prova))) continue;
        const type: EntryType = simulacre ? 'simulacro' : 'fit';
        const i = list.findIndex(e => e.auto && e.type === type);
        if (i >= 0) {
          const subs = list[i].subs ?? [];
          if (subs.includes(prova)) continue;
          const next = FIT_SUBS.map(f => f.key).filter(k => k === prova || subs.includes(k));
          list[i] = { ...list[i], subs: next, label: simulacre ? 'Simulacre · Físic' : fitLabelOf(next) };
        } else {
          list.push({
            id: `auto-${Date.now()}-${prova}`, type, subs: [prova], done: true, auto: true,
            label: simulacre ? 'Simulacre · Físic' : fitLabelOf([prova]),
          });
        }
      }
      plan[day] = list;
      await saveWeek(week, plan);
    }
  } catch { /* el Planning es pot tocar a mà */ }
}
