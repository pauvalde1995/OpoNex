import 'react-native-url-polyfill/auto';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types';

// Cliente Supabase. Las claves vienen de `.env` (ver supabase/README.md).
//
// ⚠️ Solo la clave `anon`, nunca la `service_role`: en web el bundle es público,
// así que cualquiera puede leerla. Lo que protege los datos son las políticas
// RLS de `supabase/03_rls.sql`, no el secreto de la clave.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// La app tiene que arrancar sin backend: hasta que el proyecto exista y el
// `.env` esté puesto, Study sigue funcionando con los datos mock. Por eso el
// cliente puede ser null en vez de reventar al importar.
export const isSupabaseConfigured = Boolean(url && anonKey);

const canPersist = Platform.OS !== 'web' || typeof window !== 'undefined';

export const supabase: SupabaseClient<Database> | null = isSupabaseConfigured
  ? createClient<Database>(url!, anonKey!, {
      // Supabase Auth (20/11/2026): la sesión vive en AsyncStorage — en web es
      // localStorage — y se refresca sola. Sin usuario, las peticiones van como
      // `anon`, así que el build de alias de Netlify sigue funcionando igual.
      //
      // ⚠️ La web se exporta en modo `static`: el HTML se pre-renderiza en Node,
      // donde no hay `window` ni localStorage. Ahí el cliente va sin persistir.
      auth: {
        storage: canPersist ? AsyncStorage : undefined,
        persistSession: canPersist,
        autoRefreshToken: canPersist,
        detectSessionInUrl: false,
      },
    })
  : null;

// Usar esto en vez de `supabase!` cuando una llamada NO puede seguir sin backend.
// Falla con un mensaje que dice qué hacer, en vez de un "cannot read of null".
export function requireSupabase(): SupabaseClient<Database> {
  if (!supabase) {
    throw new Error(
      'Supabase no está configurat. Copia App/.env.example a App/.env i omple ' +
        'EXPO_PUBLIC_SUPABASE_URL i EXPO_PUBLIC_SUPABASE_ANON_KEY (veure supabase/README.md).',
    );
  }
  return supabase;
}
