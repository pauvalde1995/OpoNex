import { supabase, isSupabaseConfigured } from '@/core/supabase';
import { readCache, writeCache, cacheAge } from './cache';

// Las secciones del temario, de Supabase. Gemelo de `questionsService`: la app
// no lleva el temario dentro — se sirve, y así corregir una errata o subir la
// V2 de un tema no obliga a volver a desplegar la web.

export type TemariSeccio = {
  ordre: number;
  nivell: number;          // 2 = secció · 3 = subsecció · 4 = sub-subsecció
  numero: string | null;   // '2.5' — null en Fórmules / Vocabulari / Annex
  titol: string;
  cos: string;             // markdown crudo del vault
};

// Una clave por tema: es la unidad que se lee y la que se cachea.
const CK = (tema: number) => `temari:t${tema}`;
const FRESH_MS = 24 * 3600 * 1000;

// ⚠️ Un tema son ~40 KB de texto en ~54 filas. Se piden TODAS de una vez (una
// petición por tema) y no por páginas: el usuario va a hacer scroll por el tema
// entero, así que paginar solo añadiría esperas a mitad de lectura.
export async function fetchTema(tema: number): Promise<TemariSeccio[]> {
  if (!isSupabaseConfigured || !supabase) return [];

  // Egress (02/12/2026): un tema llegit fa menys de 24 h es serveix del
  // dispositiu sense tornar-lo a baixar (des de la llista de correcció s'obre
  // el mateix tema molts cops seguits). Una errata corregida arriba l'endemà.
  const at = await cacheAge(CK(tema));
  if (at && Date.now() - at < FRESH_MS) {
    const cached = await readCache<TemariSeccio[]>(CK(tema));
    if (cached?.length) return cached;
  }

  try {
    const { data, error } = await supabase
      .from('temari_seccions')
      .select('ordre, nivell, numero, titol, cos')
      .eq('tema', tema)
      .order('ordre', { ascending: true });

    if (error) throw new Error(error.message);
    const seccions = (data ?? []) as TemariSeccio[];
    // Guardar no debe poder tumbar una lectura que ya salió bien.
    if (seccions.length) writeCache(CK(tema), seccions).catch(() => {});
    return seccions;
  } catch (e) {
    // 🔴 Un tema leído una vez se queda en el dispositivo. El plan Free de
    // Supabase se pausa a los 7 días sin actividad, y sin esto el botón
    // "Veure més al temari" de cada pregunta moría con el host. Ver `cache.ts`.
    const cached = await readCache<TemariSeccio[]>(CK(tema));
    if (cached?.length) return cached;
    throw e;
  }
}

/**
 * A qué sección lleva una cita.
 *
 * 🔴 Con CAÍDA AL PADRE, y no es un detalle de lujo: 29 de las 2.105 citas del
 * banco (1,4 %) apuntan más fino de lo que subdivide la nota — el T8 cita
 * `§13.2.1` y el temario solo baja a `§13.2`. Buscando solo la coincidencia
 * exacta, esas preguntas tendrían un botón que no lleva a ningún sitio.
 *
 * Probado sobre las 2.105 citas reales: 98,6 % exactas, 1,4 % al padre, **0 sin
 * destino**.
 */
export function resolveCita(seccions: TemariSeccio[], numero: string): number | null {
  const parts = numero.split('.');
  for (let k = parts.length; k > 0; k--) {
    const target = parts.slice(0, k).join('.');
    const hit = seccions.findIndex(s => s.numero === target);
    if (hit >= 0) return hit;
  }
  return null;
}

/**
 * Los números de sección que cita una pregunta.
 *
 * La cita es texto libre del vault y puede llevar varias (`§2.1 · §2.4`) o
 * ninguna (5 preguntas citan "Annex 1"). Se devuelven en orden; la primera es
 * la que abre el botón.
 */
export function citaNumbers(cita: string | undefined): string[] {
  if (!cita) return [];
  return [...cita.matchAll(/§\s*(\d+(?:\.\d+){0,2})/g)].map(m => m[1]);
}
