// Cerca i detecció de gimnasos repetits (26/11/2026, Pau). Lògica pura, sense xarxa.
//
// El risc d'una llista feta pels usuaris és tenir el mateix gimnàs amb noms diferents
// («CrossFit La Guarida», «La guarida», «Box Guarida»). Per això el nom es compara
// NORMALITZAT: sense majúscules, accents, signes ni paraules de farciment del sector.

export type GymPoint = {
  id: string;
  name: string;
  town: string | null;
  lat: number | null;
  lng: number | null;
};

export type LatLng = { lat: number; lng: number };

// Paraules que no distingeixen un gimnàs d'un altre
const FILLER = new Set([
  'gym', 'gimnas', 'gimnasio', 'gimnasi', 'crossfit', 'cross', 'fit', 'fitness', 'box',
  'club', 'centre', 'centro', 'center', 'esportiu', 'esportiva', 'deportivo', 'sport',
  'sports', 'training', 'entrenament', 'studio', 'estudi',
  'la', 'el', 'els', 'les', 'lo', 'los', 'las', 'l', 'de', 'del', 'dels', 'd', 'i', 'y', 'the',
]);

/** Minúscules, sense accents ni signes (la «l·l» queda «ll») */
export function plain(s: string): string {
  return s.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[·.]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Paraules que identifiquen el gimnàs. Si totes són de farciment («CrossFit Box»), es queden */
export function keyWords(name: string): string[] {
  const all = plain(name).split(' ').filter(Boolean);
  const core = all.filter(w => !FILLER.has(w));
  return core.length ? core : all;
}

export const normName = (name: string) => keyWords(name).join(' ');

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

/** Dos noms semblen el mateix gimnàs: iguals normalitzats, un conté l'altre, o 1–2 lletres de diferència */
export function similarNames(a: string, b: string): boolean {
  const na = normName(a), nb = normName(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  const [short, long] = na.length <= nb.length ? [na, nb] : [nb, na];
  if (short.length >= 4 && long.includes(short)) return true;
  const tol = short.length >= 8 ? 2 : short.length >= 5 ? 1 : 0;
  if (tol && levenshtein(na, nb) <= tol) return true;
  // Totes les paraules del curt són al llarg («guarida» ⊂ «guarida terrassa»)
  const wa = keyWords(a), wb = keyWords(b);
  const [ws, wl] = wa.length <= wb.length ? [wa, wb] : [wb, wa];
  return ws.every(w => w.length >= 4 && wl.some(x => x === w || (w.length >= 6 && levenshtein(w, x) <= 1)));
}

/** Distància en metres (haversine) */
export function distanceM(a: LatLng, b: LatLng): number {
  const R = 6371000, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const coords = (g: GymPoint): LatLng | null =>
  g.lat !== null && g.lng !== null ? { lat: g.lat, lng: g.lng } : null;

export function gymDistance(g: GymPoint, here: LatLng | null): number | null {
  const c = coords(g);
  return c && here ? distanceM(here, c) : null;
}

/** «850 m» · «2,4 km» · «35 km» */
export function fmtDistance(m: number): string {
  if (m < 1000) return `${Math.max(10, Math.round(m / 10) * 10)} m`;
  if (m < 10000) return `${(m / 1000).toFixed(1).replace('.', ',')} km`;
  return `${Math.round(m / 1000)} km`;
}

/**
 * Cerca: el text pot ser part del nom o del poble, sense accents ni majúscules.
 * Ordre: amb ubicació, el més proper primer (els que no tenen coordenades, al final);
 * sense ubicació, alfabètic.
 */
export function searchGyms<T extends GymPoint>(gyms: T[], query: string, here: LatLng | null): T[] {
  const q = plain(query);
  const words = q.split(' ').filter(Boolean);
  const hit = (g: T) => {
    if (!words.length) return true;
    const hay = `${plain(g.name)} ${plain(g.town ?? '')}`;
    return words.every(w => hay.includes(w)) || (q.length >= 4 && similarNames(g.name, query));
  };
  return gyms.filter(hit).sort((a, b) => {
    const da = gymDistance(a, here), db = gymDistance(b, here);
    if (da !== null || db !== null) {
      if (da === null) return 1;
      if (db === null) return -1;
      if (da !== db) return da - db;
    }
    return a.name.localeCompare(b.name, 'ca');
  });
}

export type Duplicate<T> = { gym: T; distance: number | null };

/**
 * Possibles repetits d'un gimnàs nou, del més probable al menys:
 *  · a < 100 m i nom semblant
 *  · a < 40 m, encara que el nom no s'assembli (mateix local, nom diferent)
 *  · nom semblant i mateix poble (per si l'agulla s'ha posat lluny)
 */
export function findDuplicates<T extends GymPoint>(
  gyms: T[], name: string, town: string, at: LatLng | null,
): Duplicate<T>[] {
  const t = plain(town);
  const out: Duplicate<T>[] = [];
  for (const g of gyms) {
    const d = gymDistance(g, at);
    const similar = name.trim().length >= 2 && similarNames(g.name, name);
    const sameTown = !!t && !!g.town && plain(g.town) === t;
    if ((d !== null && d < 100 && similar) || (d !== null && d < 40) || (similar && sameTown)) {
      out.push({ gym: g, distance: d });
    }
  }
  return out.sort((a, b) => (a.distance ?? 1e9) - (b.distance ?? 1e9));
}
