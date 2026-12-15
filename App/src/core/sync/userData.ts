import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from 'react-native';
import { supabase } from '@/core/supabase';
import { MERGERS } from './merge';

// Dades de l'usuari al COMPTE (26/11/2026, Pau: «les marques han d'estar vinculades
// al compte més que al dispositiu»). Abans vivien només al dispositiu.
//
// Com funciona: l'app continua llegint i escrivint a AsyncStorage com sempre (va
// ràpid i funciona sense xarxa). Aquest mòdul vigila les escriptures de les claus
// de l'usuari i les puja a Supabase (`supabase/12_user_data.sql`); en obrir l'app
// amb sessió, baixa les del compte.
//
// Si DOS llocs han canviat la mateixa clau:
//  · marques, hores, resultats, gimnasos propis → s'AJUNTEN (`merge.ts`): no es perd
//    cap marca i les esborrades no tornen
//  · la resta (barem, Planning d'una setmana…) → guanya la més nova
//
// Qui és l'amo de les dades del dispositiu (`owner`):
//  · null  → dades d'abans de la sincronització (o sense compte): les adopta el
//            primer compte que entra i s'AJUNTEN amb les del núvol.
//  · altre → en entrar un compte diferent, les seves dades NO es veuen ni es pugen
//            al nou: es retiren del dispositiu. Si n'hi havia de pendents de pujar,
//            es guarden apart (`stash`) i tornen quan aquell compte torna a entrar.

/** Claus que són de l'usuari (es sincronitzen i s'esborren en tancar sessió) */
const KEYS = new Set([
  'fit:physical', 'fit:barem', 'fit:splitCuts', 'fit:medalSeen', 'fit:splitsTogether',
  'fit:physicalExamDate', 'fit:lastGym', 'fit:gyms',
  'study:hoursLog', 'study:goalHours', 'study:resultsLog', 'study:examDate', 'study:repasResetAt',
  'rank:state',   // casc de la categoria (30/11/2026)
]);
const PREFIXES = ['fit:weeklyPlan'];   // una clau per setmana
// Del dispositiu, no del compte, però d'aquesta persona: s'esborren en sortir
const LOCAL_ONLY = ['study:activeSession'];

export const isUserKey = (k: string) => KEYS.has(k) || PREFIXES.some(p => k.startsWith(p));

const META_KEY = 'sync:meta';
const STASH_PREFIX = 'sync:stash:';
const BASE_PREFIX = 'sync:base:';   // última versió comuna amb el núvol (per fusionar)

// ts:    quan es va escriure el valor local (ms)
// rts:   updated_at del núvol amb què el local està d'acord (ms) — si el núvol en
//        té un altre, algú altre l'ha canviat
// dirty: claus pendents de pujar
type Meta = { owner: string | null; ts: Record<string, number>; rts: Record<string, number>; dirty: string[] };
type Row = { key: string; value: string | null; updated_at: string };

// Els mètodes originals: les escriptures del mòdul no es poden vigilar a si mateixes
const raw = {
  getItem:     AsyncStorage.getItem.bind(AsyncStorage),
  setItem:     AsyncStorage.setItem.bind(AsyncStorage),
  removeItem:  AsyncStorage.removeItem.bind(AsyncStorage),
  multiSet:    AsyncStorage.multiSet.bind(AsyncStorage),
  multiRemove: AsyncStorage.multiRemove.bind(AsyncStorage),
  getAllKeys:  AsyncStorage.getAllKeys.bind(AsyncStorage),
  multiGet:    AsyncStorage.multiGet.bind(AsyncStorage),
};

const emptyMeta = (): Meta => ({ owner: null, ts: {}, rts: {}, dirty: [] });
let meta: Meta | null = null;
let chain: Promise<unknown> = Promise.resolve();
/** Tot el que toca `meta` va en fila: res de dues operacions alhora */
function serial<T>(fn: () => Promise<T>): Promise<T> {
  const p = chain.then(fn, fn);
  chain = p.catch(() => {});
  return p;
}

async function loadMeta(): Promise<Meta> {
  if (meta) return meta;
  try {
    const m = await raw.getItem(META_KEY);
    meta = m ? { ...emptyMeta(), ...JSON.parse(m) as Meta } : emptyMeta();
  } catch { meta = emptyMeta(); }
  return meta;
}
const saveMeta = () => raw.setItem(META_KEY, JSON.stringify(meta)).catch(() => {});

const setLocal = (k: string, v: string | null) => (v === null ? raw.removeItem(k) : raw.setItem(k, v));

// ─── Avís de dades noves del núvol (15/12/2026) ──────────────────────────────
// Entrar espera la sincronització com a molt uns segons; si la xarxa va lenta,
// les pantalles s'obren abans i les dades arriben després. Sense aquest avís es
// veien buides fins a tornar a obrir l'app (semblava que s'havien esborrat).
let applied = 0;                                   // valors del núvol escrits al dispositiu
const cloudListeners = new Set<() => void>();
/** Avisa quan una sincronització ha portat dades noves al dispositiu */
export function notifyCloudData() { cloudListeners.forEach(cb => cb()); }
export function onCloudData(cb: () => void): () => void {
  cloudListeners.add(cb);
  return () => { cloudListeners.delete(cb); };
}
async function setBase(k: string, v: string | null) {
  if (!MERGERS[k]) return;
  await setLocal(BASE_PREFIX + k, v);
}
const markDirty = (m: Meta, k: string) => { if (!m.dirty.includes(k)) m.dirty.push(k); };

// ─── Vigilar escriptures ─────────────────────────────────────────────────────

let pushTimer: ReturnType<typeof setTimeout> | null = null;
function schedulePush(ms = 2000) {
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => { pushTimer = null; void flush(); }, ms);
}

function touched(keys: string[]) {
  const mine = keys.filter(isUserKey);
  if (!mine.length) return;
  void serial(async () => {
    const m = await loadMeta();
    const now = Date.now();
    for (const k of mine) {
      m.ts[k] = Math.max(now, (m.ts[k] ?? 0) + 1);
      markDirty(m, k);
    }
    await saveMeta();
  });
  schedulePush();
}

let installed = false;
/** Un cop, a l'arrencada (`app/_layout.tsx`) */
export function installUserDataSync() {
  if (installed) return;
  installed = true;
  const S = AsyncStorage as unknown as Record<string, unknown>;
  S.setItem = async (k: string, v: string) => { await raw.setItem(k, v); touched([k]); };
  S.removeItem = async (k: string) => { await raw.removeItem(k); touched([k]); };
  S.multiSet = async (pairs: [string, string][]) => { await raw.multiSet(pairs); touched(pairs.map(p => p[0])); };
  S.multiRemove = async (keys: string[]) => { await raw.multiRemove(keys); touched(keys); };
  // En anar a segon pla, es puja el que quedi
  AppState.addEventListener('change', st => { if (st !== 'active') void flush(); });
  // Amb sessió, sincronitza sempre en arrencar, entri per la pantalla que entri (en web
  // es pot recarregar directament a /fit, sense passar per `app/index.tsx`).
  // setTimeout: Supabase demana no cridar-lo des de dins d'aquest callback
  supabase?.auth.onAuthStateChange((event, session) => {
    if ((event === 'INITIAL_SESSION' || event === 'SIGNED_IN') && session) {
      const uid = session.user.id;
      setTimeout(() => { void syncAccount(uid); }, 0);
    }
  });
}

// ─── Posar d'acord el local amb una fila del núvol ───────────────────────────

/**
 * El núvol té `r`. Si ningú més l'ha tocat des de l'última vegada, no hi ha res a fer.
 * Si sí: sense canvis locals → es baixa; amb canvis locals → s'ajunten (o guanya la
 * més nova si la clau no es pot fusionar).
 */
async function reconcile(m: Meta, r: Row) {
  const k = r.key;
  const rts = Date.parse(r.updated_at);
  if (m.rts[k] === rts) return;                       // el núvol no ha canviat
  const dirty = m.dirty.includes(k);

  if (!dirty) {
    await setLocal(k, r.value);
    applied++;
    m.ts[k] = rts; m.rts[k] = rts;
    await setBase(k, r.value);
    return;
  }

  // Tots dos han canviat
  const merge = MERGERS[k];
  const local = await raw.getItem(k);
  if (merge && local !== null && r.value !== null) {
    const merged = merge(await raw.getItem(BASE_PREFIX + k), local, r.value);
    if (merged !== null) {
      await raw.setItem(k, merged);
      m.ts[k] = Math.max(Date.now(), rts + 1);        // la fusió és la més nova
      m.rts[k] = rts;
      await setBase(k, r.value);                      // el que ja hem incorporat
      return;                                         // segueix pendent: cal pujar-la
    }
  }
  // No fusionable: guanya la més nova
  if ((m.ts[k] ?? 0) < rts) {
    await setLocal(k, r.value);
    applied++;
    m.ts[k] = rts; m.rts[k] = rts;
    m.dirty = m.dirty.filter(x => x !== k);
    await setBase(k, r.value);
  } else {
    m.rts[k] = rts;                                   // la local guanya: es pujarà
  }
}

// ─── Pujar ───────────────────────────────────────────────────────────────────

async function currentUid(): Promise<string | null> {
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getSession();
    return data.session?.user.id ?? null;
  } catch { return null; }
}

/** Puja el pendent. `true` si no en queda cap */
export function flush(): Promise<boolean> {
  return serial(async () => {
    const m = await loadMeta();
    if (!m.dirty.length) return true;
    const uid = await currentUid();
    if (!uid || !supabase || m.owner !== uid) return false;
    // Abans de pujar, mirar si un altre lloc ha canviat aquestes claus: si és així,
    // primer s'ajunta (si no, la nostra, en ser més nova, trepitjaria la seva)
    try {
      const { data: cur, error } = await supabase.from('user_data').select('key, value, updated_at').in('key', m.dirty);
      if (error || !cur) return false;
      for (const r of cur) if (Date.parse(r.updated_at) !== m.rts[r.key]) await reconcile(m, r);
    } catch { return false; }
    if (!m.dirty.length) { await saveMeta(); return true; }
    const keys = [...m.dirty];
    const sent: Record<string, number> = {};
    for (const k of keys) sent[k] = m.ts[k] ??= Date.now();
    const vals = new Map(await raw.multiGet(keys));
    const rows: Row[] = keys.map(k => ({ key: k, value: vals.get(k) ?? null, updated_at: new Date(sent[k]).toISOString() }));
    let after: Row[];
    try {
      const { error } = await supabase.rpc('user_data_put', { rows });
      if (error) return false;
      // El servidor només accepta si és més nou que el que té: es comprova què ha quedat
      const { data, error: e2 } = await supabase.from('user_data').select('key, value, updated_at').in('key', keys);
      if (e2 || !data) return false;
      after = data;
    } catch { return false; }

    let again = false;
    for (const r of after) {
      const k = r.key;
      if (Date.parse(r.updated_at) === sent[k]) {
        // Acceptada: ara el núvol i el local coincideixen
        m.rts[k] = sent[k];
        await setBase(k, r.value);
        if (m.ts[k] === sent[k]) m.dirty = m.dirty.filter(x => x !== k);
      } else {
        // Un altre lloc n'ha pujat una de més nova mentrestant: s'ajunten i es torna a pujar
        await reconcile(m, r);
        if (m.dirty.includes(k)) again = true;
      }
    }
    await saveMeta();
    if (again) schedulePush(500);
    return m.dirty.length === 0;
  });
}

// ─── Entrar amb un compte ────────────────────────────────────────────────────

async function localUserKeys(): Promise<string[]> {
  try { return (await raw.getAllKeys()).filter(isUserKey); } catch { return []; }
}

/** Retira les dades de l'usuari del dispositiu; les pendents de pujar, apart */
async function retire(m: Meta) {
  const all = await raw.getAllKeys().catch(() => [] as readonly string[]);
  const keys = all.filter(isUserKey);
  const bases = all.filter(k => k.startsWith(BASE_PREFIX));
  if (m.owner && m.dirty.length) {
    const vals = await raw.multiGet(m.dirty);
    const stash = vals.map(([k, v]) => ({ key: k, value: v, ts: m.ts[k] ?? Date.now() }));
    await raw.setItem(STASH_PREFIX + m.owner, JSON.stringify(stash));
  }
  await raw.multiRemove([...keys, ...bases, ...LOCAL_ONLY]);
  m.ts = {};
  m.rts = {};
  m.dirty = [];
}

/**
 * En obrir l'app amb sessió (o iniciar-la): deixa el dispositiu amb les dades
 * d'aquest compte. Baixa les del núvol, ajunta les que han canviat a tots dos
 * llocs i puja les que falten. Sense xarxa no falla: es queda amb el local.
 */
export function syncAccount(uid: string): Promise<void> {
  const before = applied;
  return serial(async () => {
    const m = await loadMeta();

    if (m.owner !== uid) {
      if (m.owner === null) {
        // Dades d'abans de la sincronització: passen a ser d'aquest compte.
        // Les llistes s'ajuntaran amb les del núvol; la resta, si el núvol ja en
        // té, guanya el núvol (data molt antiga)
        for (const k of await localUserKeys()) {
          if (m.ts[k] === undefined) m.ts[k] = 1;
          markDirty(m, k);
        }
      } else {
        await retire(m);
      }
      m.owner = uid;
      // Pendents d'una sessió anterior d'aquest compte en aquest dispositiu
      const st = await raw.getItem(STASH_PREFIX + uid);
      if (st) {
        for (const e of JSON.parse(st) as { key: string; value: string | null; ts: number }[]) {
          await setLocal(e.key, e.value);
          applied++;
          m.ts[e.key] = e.ts;
          markDirty(m, e.key);
        }
        await raw.removeItem(STASH_PREFIX + uid);
      }
      await saveMeta();
    }

    if (!supabase) return;
    let remote: Row[] = [];
    try {
      const { data, error } = await supabase.from('user_data').select('key, value, updated_at');
      if (error || !data) return;
      remote = data;
    } catch { return; }

    const seen = new Set<string>();
    for (const r of remote) {
      if (!isUserKey(r.key)) continue;
      seen.add(r.key);
      await reconcile(m, r);
    }
    // El que hi ha aquí i el núvol no té
    for (const k of await localUserKeys()) {
      if (!seen.has(k)) {
        if (m.ts[k] === undefined) m.ts[k] = Date.now();
        markDirty(m, k);
      }
    }
    await saveMeta();
  }).then(() => {
    if (applied !== before) notifyCloudData();
    void flush();
  });
}

/**
 * En CREAR un compte (Pau, 10/12/2026): les dades del dispositiu sense propietari
 * (fetes sense sessió) NO passen al compte nou, que ha de començar net. Abans les
 * adoptava i un compte acabat de fer sortia amb el Planning ple. Entrar amb un compte
 * que ja existeix les continua adoptant (`syncAccount`).
 */
export async function discardOrphanData(): Promise<void> {
  await serial(async () => {
    const m = await loadMeta();
    if (m.owner !== null) return;
    await retire(m);
    await saveMeta();
  });
}

/**
 * En tancar sessió: es puja el pendent (si es pot) i les dades surten del
 * dispositiu — el següent que entri no les ha de veure. Si no s'han pogut pujar,
 * queden apart i tornen quan aquest compte torni a entrar aquí.
 */
export async function signOutUserData(): Promise<void> {
  await Promise.race([flush(), new Promise(r => setTimeout(r, 5000))]);
  await serial(async () => {
    const m = await loadMeta();
    await retire(m);
    m.owner = null;   // ja no queda cap dada: el pròxim compte no n'adoptarà cap
    await saveMeta();
  });
}

/** Per esperar la sincronització sense penjar l'app si la xarxa va lenta */
export function withTimeout<T>(p: Promise<T>, ms: number): Promise<T | void> {
  return Promise.race([p, new Promise<void>(r => setTimeout(r, ms))]);
}
