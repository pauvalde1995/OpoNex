import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import * as Location from 'expo-location';
import { supabase } from '@/core/supabase';
import type { GymPoint, LatLng } from './gymSearch';

// Gimnasos compartits (26/11/2026, Pau). Viuen a Supabase (`supabase/11_gyms.sql`):
// tothom els llegeix i qui té compte en pot crear (com a «pendent» fins que Pau els
// revisa). Una còpia es guarda al dispositiu: sense xarxa la llista no queda buida.
//
// Si el gimnàs nou no es pot pujar (sense compte, sense xarxa o la taula encara no
// existeix), es desa NOMÉS al dispositiu com abans, amb poble i coordenades.

export type Gym = GymPoint & { status: 'approved' | 'pending' | 'local' };

const CACHE_KEY = 'fit:gymsCache';
const LOCAL_KEY = 'fit:gyms';         // abans: string[]; ara també Gym[] (local)

// Sense xarxa ni còpia: llista buida. Els gimnasos són a Supabase (es creen des de l'app)
const BASE: Gym[] = [];

async function readJson<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : null;
  } catch { return null; }
}

/** Els creats al dispositiu. Accepta el format antic (només noms) */
async function loadLocal(): Promise<Gym[]> {
  const raw = await readJson<(string | Gym)[]>(LOCAL_KEY);
  return (raw ?? []).map((g, i) => typeof g === 'string'
    ? { id: `local:${i}:${g}`, name: g, town: null, lat: null, lng: null, status: 'local' as const }
    : { ...g, status: 'local' as const });
}

/** Sense repetir noms: el de Supabase guanya al local i al de la llista base */
function merge(lists: Gym[][]): Gym[] {
  const seen = new Set<string>();
  const out: Gym[] = [];
  for (const g of lists.flat()) {
    const k = `${g.name.trim().toLowerCase()}|${(g.town ?? '').trim().toLowerCase()}`;
    const kNoTown = `${g.name.trim().toLowerCase()}|`;
    if (seen.has(k) || (!g.town && [...seen].some(s => s.startsWith(kNoTown)))) continue;
    seen.add(k);
    out.push(g);
  }
  return out;
}

/** Ràpid: el que hi ha guardat al dispositiu (per pintar la llista a l'instant) */
export async function cachedGyms(): Promise<Gym[]> {
  const [cache, local] = await Promise.all([readJson<Gym[]>(CACHE_KEY), loadLocal()]);
  return merge([cache ?? BASE, local]);
}

/** De Supabase; si falla, la còpia del dispositiu */
export async function fetchGyms(): Promise<Gym[]> {
  const local = await loadLocal();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('gyms').select('id, name, town, lat, lng, status').neq('status', 'merged');
      if (!error && data) {
        const remote = data.map(g => ({ ...g, status: g.status as Gym['status'] }));
        AsyncStorage.setItem(CACHE_KEY, JSON.stringify(remote)).catch(() => {});
        return merge([remote, local]);
      }
    } catch { /* sense xarxa: la còpia */ }
  }
  return cachedGyms();
}

export type NewGym = { name: string; town: string; lat: number; lng: number };

/** Crea el gimnàs. `shared: false` vol dir que només s'ha pogut desar al dispositiu */
export async function createGym(g: NewGym): Promise<{ gym: Gym; shared: boolean; error?: string }> {
  const clean = { name: g.name.trim().replace(/\s+/g, ' '), town: g.town.trim().replace(/\s+/g, ' '), lat: g.lat, lng: g.lng };
  if (supabase) {
    try {
      const { data: s } = await supabase.auth.getSession();
      if (s.session) {
        const { data, error } = await supabase.from('gyms').insert(clean)
          .select('id, name, town, lat, lng, status').single();
        if (!error && data) {
          const gym: Gym = { ...data, status: data.status as Gym['status'] };
          const cache = (await readJson<Gym[]>(CACHE_KEY)) ?? [];
          AsyncStorage.setItem(CACHE_KEY, JSON.stringify([...cache, gym])).catch(() => {});
          return { gym, shared: true };
        }
        if (error?.message?.includes('Massa gimnasos')) {
          return { gym: await saveLocal(clean), shared: false, error: 'Avui ja has afegit molts gimnasos: aquest es queda només al mòbil' };
        }
      }
    } catch { /* cau al local */ }
  }
  return { gym: await saveLocal(clean), shared: false };
}

async function saveLocal(g: NewGym): Promise<Gym> {
  const raw = (await readJson<(string | Gym)[]>(LOCAL_KEY)) ?? [];
  const gym: Gym = { id: `local:${Date.now()}`, ...g, status: 'local' };
  await AsyncStorage.setItem(LOCAL_KEY, JSON.stringify([...raw, gym]));
  return gym;
}

// ─── Ubicació ────────────────────────────────────────────────────────────────
// Només es demana permís quan l'usuari ho tria (botó). Si ja el va donar, s'usa sol.

export async function hereIfAllowed(): Promise<LatLng | null> {
  try {
    const p = await Location.getForegroundPermissionsAsync();
    if (!p.granted) return null;
    return await currentPosition();
  } catch { return null; }
}

export async function askHere(): Promise<LatLng | null> {
  try {
    const p = await Location.requestForegroundPermissionsAsync();
    if (!p.granted) return null;
    return await currentPosition();
  } catch { return null; }
}

async function currentPosition(): Promise<LatLng | null> {
  const last = Platform.OS !== 'web' ? await Location.getLastKnownPositionAsync({ maxAge: 10 * 60_000 }) : null;
  const pos = last ?? await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  return { lat: pos.coords.latitude, lng: pos.coords.longitude };
}

// ─── Adreces (OpenStreetMap · Nominatim) ─────────────────────────────────────
// Sense clau. Regles d'ús: com a molt 1 petició per segon i identificar-se.
// Només s'hi envia el que l'usuari escriu al cercador o el punt de l'agulla.

const NOMINATIM = 'https://nominatim.openstreetmap.org';
const HEADERS: Record<string, string> = Platform.OS === 'web'
  ? { 'Accept-Language': 'ca' }
  : { 'Accept-Language': 'ca', 'User-Agent': 'Opovers/1.0 (hola@opovers.com)' };

export type Place = LatLng & { label: string };

export async function searchPlaces(q: string): Promise<Place[]> {
  if (q.trim().length < 3) return [];
  try {
    const url = `${NOMINATIM}/search?format=jsonv2&limit=5&countrycodes=es,ad,fr&q=${encodeURIComponent(q.trim())}`;
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return [];
    const rows: { lat: string; lon: string; display_name: string }[] = await res.json();
    return rows.map(r => ({
      lat: Number(r.lat), lng: Number(r.lon),
      label: r.display_name.split(', ').slice(0, 3).join(', '),
    }));
  } catch { return []; }
}

/** Poble del punt de l'agulla (per omplir el camp; l'usuari el pot canviar) */
export async function townAt(p: LatLng): Promise<string | null> {
  try {
    const url = `${NOMINATIM}/reverse?format=jsonv2&zoom=14&lat=${p.lat}&lon=${p.lng}`;
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    const j: { address?: Record<string, string> } = await res.json();
    const a = j.address ?? {};
    return a.city ?? a.town ?? a.village ?? a.municipality ?? a.suburb ?? null;
  } catch { return null; }
}
