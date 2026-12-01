import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase, isSupabaseConfigured } from '@/core/supabase';
import { uuid } from '@/core/utils/uuid';

// Identidad del usuario durante la fase de validación: un ALIAS, sin contraseña.
//
// El `id` lo genera el cliente y se guarda en el dispositivo. Es a propósito:
// la política RLS de `profiles` solo permite INSERT, no SELECT, así que Postgres
// no puede devolvernos la fila recién creada. Generándolo aquí no hace falta.
//
// ⚠️ Esto NO es autenticación: no demuestra nada y cualquiera puede escribir el
// alias de otro. Sirve para saber a quién preguntar en persona, no para
// proteger nada. Antes de abrir al público, Supabase Auth.

const KEY = 'user:profile';

export type LocalProfile = { id: string; alias: string };


export async function getProfile(): Promise<LocalProfile | null> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as LocalProfile) : null;
  } catch {
    return null;
  }
}

/**
 * Amb compte (Supabase Auth) el perfil d'Estudi és el del compte: `id = auth.uid()`
 * i l'àlies del registre. Si el dispositiu encara no el té (p. ex. el perfil no
 * s'ha pogut baixar en iniciar sessió), es pren de la sessió en comptes de
 * tornar a preguntar el nom amb la benvinguda del build sense login.
 */
export async function profileFromSession(): Promise<LocalProfile | null> {
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    const alias = (user?.user_metadata as { alias?: string } | undefined)?.alias?.trim();
    if (!user) return null;
    const profile: LocalProfile = { id: user.id, alias: alias || user.email?.split('@')[0] || 'Opositor' };
    await AsyncStorage.setItem(KEY, JSON.stringify(profile));
    return profile;
  } catch {
    return null;
  }
}

/**
 * Crea el perfil y lo guarda en el dispositivo. Si Supabase falla, se guarda
 * igual en local: quedarse sin poder hacer un test porque no hay red sería
 * peor que perder la atribución de quién lo hizo.
 */
export async function createProfile(alias: string): Promise<LocalProfile> {
  const profile: LocalProfile = { id: uuid(), alias: alias.trim() };
  await ensureProfile(profile);
  await AsyncStorage.setItem(KEY, JSON.stringify(profile));
  return profile;
}

/**
 * Se asegura de que el perfil existe en Supabase. Se llama en cada guardado, no
 * solo al crearlo.
 *
 * 🔴 Por qué en cada guardado: si el alta falló la primera vez (sin cobertura,
 * o porque alguien vació la tabla), el perfil viviría solo en el dispositivo y
 * **todas** las sesiones siguientes serían rechazadas por la clave foránea —
 * en silencio, con el usuario creyendo que su feedback se está guardando.
 *
 * ⚠️ Es un INSERT normal, no un upsert: `ON CONFLICT` —incluso `DO NOTHING`—
 * exige permiso de SELECT sobre la tabla, y dárselo a `anon` le dejaría listar
 * los alias de todo el mundo. Así que se inserta y se trata la violación de
 * clave única (23505) como lo que es: el perfil ya estaba, que es el objetivo.
 */
const ALREADY_EXISTS = '23505';

export async function ensureProfile(profile: LocalProfile): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  // Con cuenta (20/11/2026) el perfil lo crea y lo mantiene `authService`
  // (id = auth.uid()). Este INSERT de alias es solo para el build sin login:
  // como `authenticated` lo rechazaría la RLS (falta user_id).
  const { data } = await supabase.auth.getSession();
  if (data.session) return;
  const { error } = await supabase.from('profiles').insert(profile);
  if (error && error.code !== ALREADY_EXISTS) {
    console.warn('[profile] no se ha podido registrar:', error.message);
  }
}
