import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '@/core/supabase';

// Perfil d'Estudi al dispositiu: { id = auth.uid(), alias }. El perfil de la BD
// el crea i el manté `authService`; el build d'àlies sense compte ja no existeix
// (i des de la migració 24 `anon` no pot escriure).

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
