import { supabase, isSupabaseConfigured, type OptionLetter } from '@/core/supabase';
import { uuid } from '@/core/utils/uuid';
import { ensureProfile, type LocalProfile } from './profileService';
import type { QuizAnswer, QuizQuestion } from './types';

// Guarda lo que el usuario ha hecho en un test: la SESIÓN y sus RESPUESTAS, de
// una sola vez, al terminar o al abandonar.
//
// 🔴 NADA se actualiza nunca — todo se inserta ya completo. No es purismo: un
// `UPDATE … WHERE id = X` necesita permiso de SELECT para encontrar la fila, y
// dárselo a `anon` le dejaría leer las sesiones y respuestas de los demás. Sin
// login no hay forma de decir "solo las tuyas". Insertando al final, `anon` no
// necesita ni UPDATE ni SELECT: solo puede escribir, y nunca leer.
//
// Precio asumido: cerrar el navegador a media prueba pierde esa sesión entera.
//
// Nada de esto puede romper el test: si falla la red se avisa por consola y el
// usuario sigue. Perder telemetría es molesto; bloquear la prueba de un amigo
// por un fallo de conexión sería mucho peor.

const LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D'];

export type SessionScope = { temes: number[]; demanades: number | 'all' };

export type SessionResult = {
  scope: SessionScope;
  isSucre: boolean;
  questions: QuizQuestion[];
  answers: Record<string, QuizAnswer>;
  secondsSpent: number;
  completed: boolean;      // false = la dejó a medias
};

export async function saveSession(
  profile: LocalProfile | null,
  r: SessionResult,
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;

  // El perfil PRIMERO: si no existe en la BD, la clave foránea tumbaría la
  // sesión entera. Es idempotente, así que llamarlo siempre no cuesta nada.
  if (profile) await ensureProfile(profile);

  // Solo las preguntas de Supabase tienen uuid; las mock no, y sin él la clave
  // foránea no cuadraría — por eso se descartan más abajo.
  const sessionId = uuid();

  // ⚠️ TODAS las filas del lote deben tener EXACTAMENTE las mismas claves:
  // PostgREST rechaza el array entero con `PGRST102 · All object keys must
  // match` si una lleva `comentari` y otra no. De ahí los `?? null` explícitos
  // en vez de omitir el campo.
  const rows = r.questions
    .map(q => {
      const a = r.answers[q.codi];
      if (!a || !q.id) return null;
      return {
        session_id: sessionId,
        question_id: q.id,
        // Es desa la lletra ORIGINAL del banc, no la de pantalla (opcions barrejades)
        chosen: a.chosen === null ? null : LETTERS[q.ordre?.[a.chosen] ?? a.chosen],
        is_correct: a.correct,
        ms_spent: Math.round(a.msSpent),
        valoracio: a.valoracio ?? null,
        comentari: a.comentari?.trim() || null,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (!rows.length) return;   // nada que registrar (p. ej. con preguntas mock)

  // La sesión va PRIMERO: las respuestas la referencian por clave foránea.
  const { error: sErr } = await supabase.from('test_sessions').insert({
    id: sessionId,
    profile_id: profile?.id ?? null,
    purpose: 'test',
    scope: r.scope,
    is_sucre: r.isSucre,
    finished_at: new Date().toISOString(),
    seconds_spent: Math.round(r.secondsSpent),
    completed: r.completed,
  });
  if (sErr) {
    console.warn('[session] no se ha podido guardar:', sErr.message);
    return;   // sin sesión, las respuestas no tienen dónde colgar
  }

  const { error: aErr } = await supabase.from('answers').insert(rows);
  if (aErr) console.warn('[session] respuestas no guardadas:', aErr.message);
}
