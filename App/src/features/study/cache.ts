import AsyncStorage from '@react-native-async-storage/async-storage';

// Caché de lo que vive en Supabase (preguntas y temari).
//
// 🔴 POR QUÉ EXISTE: el plan Free de Supabase se pausa a los 7 días sin
// actividad, y cuando eso pasa el host deja de resolver. Sin caché la app no
// servía NI UNA pregunta: `fetchQuestions` solo caía a las mock si Supabase no
// estaba configurado, así que con `.env` puesto y el host muerto lanzaba.
// Con la caché, Supabase pasa a ser de dónde se ACTUALIZA el banco, no de qué
// depende poder estudiar. De paso funciona en el metro, sin cobertura.
//
// Siempre se intenta la RED PRIMERO: el vault es la fuente de verdad y una
// explicación corregida tiene que llegar. La caché es el plan B, no el plan A.

const PREFIX = 'cache:';

// Subir esta versión invalida todo lo guardado. Hay que hacerlo cuando cambia
// la FORMA de lo que se guarda (un campo nuevo en QuizQuestion), porque lo ya
// cacheado se escribió con la forma vieja y nadie lo va a migrar.
const VERSION = 2;

type Envelope<T> = { v: number; at: number; data: T };

/** Lo guardado, o null si no hay nada, está en otra versión o el JSON se rompió. */
export async function readCache<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(PREFIX + key);
    if (!raw) return null;
    const env = JSON.parse(raw) as Envelope<T>;
    if (env?.v !== VERSION) return null;
    return env.data ?? null;
  } catch {
    // Un AsyncStorage que no lee no es motivo para no abrir la app.
    return null;
  }
}

/**
 * Guarda, y NO lanza si no puede.
 *
 * ⚠️ En web AsyncStorage es `localStorage`: ~5 MB por origen y un
 * `QuotaExceededError` al pasarse. En Android el límite por defecto son 6 MB.
 * El banco entero son ~2 MB y el temario ~1,3 MB, así que se puede llegar.
 * Si la cuota salta se vacía la caché de ese prefijo y se sigue sin caché:
 * perder el plan B es molesto, pero no poder guardar una sesión de estudio
 * porque la caché llenó el disco sería mucho peor.
 */
export async function writeCache<T>(key: string, data: T): Promise<void> {
  const env: Envelope<T> = { v: VERSION, at: Date.now(), data };
  try {
    await AsyncStorage.setItem(PREFIX + key, JSON.stringify(env));
  } catch {
    try { await clearCache(key.split(':')[0]); } catch { /* ni eso: se abandona */ }
  }
}

/** Cuándo se guardó (ms epoch), o null. Para poder decir "dades del 12/11". */
export async function cacheAge(key: string): Promise<number | null> {
  try {
    const raw = await AsyncStorage.getItem(PREFIX + key);
    if (!raw) return null;
    const env = JSON.parse(raw) as Envelope<unknown>;
    return env?.v === VERSION ? (env.at ?? null) : null;
  } catch {
    return null;
  }
}

/** Las claves (sin prefijo) guardadas bajo un grupo: `cacheKeys('questions')`. */
export async function cacheKeys(group: string): Promise<string[]> {
  try {
    const all = await AsyncStorage.getAllKeys();
    const p = PREFIX + group;
    return all.filter(k => k.startsWith(p)).map(k => k.slice(PREFIX.length));
  } catch {
    return [];
  }
}

/** Varias de golpe, en una sola pasada a disco. */
export async function readCacheMany<T>(keys: string[]): Promise<Map<string, T>> {
  const out = new Map<string, T>();
  if (!keys.length) return out;
  try {
    const pairs = await AsyncStorage.multiGet(keys.map(k => PREFIX + k));
    for (const [k, raw] of pairs) {
      if (!raw) continue;
      try {
        const env = JSON.parse(raw) as Envelope<T>;
        if (env?.v === VERSION && env.data != null) out.set(k.slice(PREFIX.length), env.data);
      } catch { /* una entrada corrupta no invalida las demás */ }
    }
  } catch { /* devuelve lo que llevara */ }
  return out;
}

/** Escribe varias de golpe. Mismo contrato que `writeCache`: no lanza. */
export async function writeCacheMany<T>(entries: [string, T][]): Promise<void> {
  if (!entries.length) return;
  const at = Date.now();
  try {
    await AsyncStorage.multiSet(
      entries.map(([k, data]) => [PREFIX + k, JSON.stringify({ v: VERSION, at, data })]),
    );
  } catch {
    try { await clearCache(entries[0][0].split(':')[0]); } catch { /* se abandona */ }
  }
}

/** Vacía un grupo (`'questions'`, `'temari'`) o, sin argumento, toda la caché. */
export async function clearCache(group?: string): Promise<void> {
  const keys = await cacheKeys(group ?? '');
  if (!keys.length) return;
  try {
    await AsyncStorage.multiRemove(keys.map(k => PREFIX + k));
  } catch { /* nada que hacer */ }
}
