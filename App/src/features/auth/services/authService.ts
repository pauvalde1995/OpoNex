import AsyncStorage from '@react-native-async-storage/async-storage';
import { syncAccount, signOutUserData, discardOrphanData, withTimeout, notifyCloudData } from '@/core/sync/userData';
import type { AuthError, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '@/core/supabase';
import { BAREM_KEY } from '@/features/fit/types';
import { GOAL_KEY, GOAL_MIN, GOAL_MAX } from '@/features/study/hoursLog';
import { rescheduleAll } from '@/features/notifications/schedule';

// Cuentas reales (Supabase Auth) — 20/11/2026.
//
// Una sola BD para todos: cada fila lleva de quién es y la RLS
// (`supabase/06_auth_perfil.sql`) hace que cada uno solo vea lo suyo.
// Convención: con cuenta, `profiles.id = auth.uid()`, así las sesiones de test
// que ya apuntan a `profiles.id` quedan atadas a la cuenta sin tocar nada más.
//
// 🔴 Lo que pregunta el onboarding se guarda PRIMERO en el dispositivo
// (`user:onboarding`) y se sube después. Dos motivos:
//   · si Supabase tiene activada la confirmación por correo, `signUp` no da
//     sesión y no se puede escribir el perfil hasta el primer login;
//   · sin red, el onboarding no puede quedarse colgado: la app arranca igual.
// En cuanto hay sesión (`syncProfile`) se sube y se borra lo pendiente.

const PENDING_KEY = 'user:onboarding';
const LOCAL_PROFILE_KEY = 'user:profile';   // el que lee Estudi (profileService)
export const USER_INFO_KEY = 'user:info';   // el perfil sencer, per a Perfil i Inici
// Qui va entrar l'últim cop en aquest dispositiu: SOBREVIU al tancar sessió,
// perquè el login pugui dir "Hola de nou, futur Bomber" abans de saber qui ets.
const GREETING_KEY = 'user:greeting';

export type Genere = 'H' | 'M';
export type OposicionsFetes = 0 | 1 | 2;
export type Oposicio = 'bombers_gene' | 'mossos';

/** "futur Bomber" / "futura Bombera" / "futur Mosso d'Esquadra" / "futura Mossa d'Esquadra" */
export function futurLabel(genere: Genere, oposicio: Oposicio): string {
  const dona = genere === 'M';
  const cos = oposicio === 'mossos'
    ? (dona ? "Mossa d'Esquadra" : "Mosso d'Esquadra")
    : (dona ? 'Bombera' : 'Bomber');
  return `${dona ? 'futura' : 'futur'} ${cos}`;
}

export const OPOSICIO_LABEL: Record<Oposicio, string> = {
  bombers_gene: 'Bombers de la Generalitat',
  mossos: "Mossos d'Esquadra",
};
export const FETES_LABEL: Record<OposicionsFetes, string> = {
  0: 'Primera oposició',
  1: "1-2 oposicions fetes",
  2: 'Més de 2 oposicions fetes',
};

export type OnboardingData = {
  alias: string;                // NICKNAME: l'únic que veuen els altres
  nom?: string;                 // nom i cognoms reals, PRIVATS (Pau, 27/11/2026)
  cognoms?: string;
  genere: Genere;
  edat: number | null;
  oposicio: Oposicio;
  objectiuEstudi: number;
  objectiuFit: number;          // ENTRENAMENTS per setmana (1–14), no hores — des del 20/11/2026
  oposicionsFetes: OposicionsFetes;
};

export type AuthResult =
  | { status: 'ok' }
  | { status: 'confirm' }              // compte creat, falta confirmar el correu
  | { status: 'error'; message: string };

export const ALIAS_MIN = 2;
export const ALIAS_MAX = 24;
export const NOM_MAX = 40;
export const COGNOMS_MAX = 60;
export const EDAT_MIN = 16;
export const EDAT_MAX = 70;
export const PASSWORD_MIN = 6;         // mínimo por defecto de Supabase Auth
export const FIT_GOAL_MIN = 1;
export const FIT_GOAL_MAX = 14;        // 03/12/2026: es pot entrenar més d'un cop al dia (migració 25)
export const FIT_GOAL_DEFAULT = 4;

/** Objectiu d'entrenaments setmanals, dins de 1–14 (els perfils d'abans guardaven hores). */
export function fitGoalOf(info: { objectiuFit: number } | null): number {
  if (!info) return FIT_GOAL_DEFAULT;
  return Math.min(FIT_GOAL_MAX, Math.max(FIT_GOAL_MIN, Math.round(info.objectiuFit)));
}

// 29/12/2026: fora espais i caràcters invisibles que hi posen alguns teclats o
// l'emplenament automàtic (cas Guillermo: el botó no s'activava amb el correu escrit)
export function cleanEmail(email: string): string {
  return email.replace(/[\s\u200B-\u200D\u2060\uFEFF]/g, '').toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail(email));
}

// ── Efectos locales ─────────────────────────────────────────────────────────
// Lo que el resto de la app ya lee del dispositivo: el barem de Fit y el
// objetivo semanal de Estudi. Se escribe al acabar el onboarding y al iniciar
// sesión en un móvil nuevo, para que no se vuelva a preguntar.
async function applyLocally(d: OnboardingData, userId?: string): Promise<void> {
  const goal = Math.min(GOAL_MAX, Math.max(GOAL_MIN, d.objectiuEstudi));
  const writes: [string, string][] = [
    [BAREM_KEY, JSON.stringify(d.genere === 'M' ? 'dones' : 'resta')],
    [GOAL_KEY, JSON.stringify(goal)],
    [USER_INFO_KEY, JSON.stringify(d)],
    [GREETING_KEY, JSON.stringify({ genere: d.genere, oposicio: d.oposicio })],
  ];
  // Con id, Estudi ya no enseña la bienvenida de alias: el perfil es la cuenta.
  if (userId) writes.push([LOCAL_PROFILE_KEY, JSON.stringify({ id: userId, alias: d.alias })]);
  await AsyncStorage.multiSet(writes);
}

export async function saveOnboardingLocal(d: OnboardingData): Promise<void> {
  await AsyncStorage.setItem(PENDING_KEY, JSON.stringify(d));
  await applyLocally(d);
}

async function readPending(): Promise<OnboardingData | null> {
  try {
    const raw = await AsyncStorage.getItem(PENDING_KEY);
    return raw ? (JSON.parse(raw) as OnboardingData) : null;
  } catch {
    return null;
  }
}

// ── Perfil remoto ───────────────────────────────────────────────────────────

/**
 * Deja perfil remoto y dispositivo de acuerdo. Si hay datos del onboarding
 * pendientes, mandan ellos (son lo último que ha dicho el usuario); si no, se
 * baja el perfil de la BD — es el caso de iniciar sesión en un móvil nuevo.
 */
export async function syncProfile(userId: string): Promise<void> {
  if (!supabase) return;
  const pending = await readPending();
  if (pending) { await uploadProfile(userId, pending); return; }

  const { data, error } = await supabase
    .from('profiles').select('*').eq('id', userId).maybeSingle();
  if (error) return;
  if (!data) {
    // 🔴 Compte SENSE perfil (02/12/2026): es va registrar en un dispositiu i
    // entra per primer cop des d'un altre (p. ex. després de confirmar el
    // correu), on no hi ha `user:onboarding`. Les respostes viatgen dins el
    // compte (`user_metadata.onboarding`, ho desa `signUp`): es puja d'aquí.
    const fromAccount = await onboardingFromAccount();
    if (fromAccount) await uploadProfile(userId, fromAccount);
    return;
  }
  if (!data.genere) return;
  const hadInfo = (await AsyncStorage.getItem(USER_INFO_KEY)) !== null;
  await applyLocally({
    alias: data.alias,
    nom: data.nom ?? undefined,
    cognoms: data.cognoms ?? undefined,
    genere: data.genere,
    edat: data.edat,
    oposicio: data.oposicio === 'mossos' ? 'mossos' : 'bombers_gene',
    objectiuEstudi: data.objectiu_estudi ?? GOAL_MIN,
    objectiuFit: data.objectiu_fit ?? FIT_GOAL_DEFAULT,
    oposicionsFetes: data.oposicions_fetes ?? 0,
  }, userId);
  // Si el perfil arriba amb les pantalles ja obertes, que es tornin a llegir
  if (!hadInfo) notifyCloudData();
}

/** Puja el perfil. Si falla, queda pendent al dispositiu i el pròxim arrencada ho reintenta. */
async function uploadProfile(userId: string, d: OnboardingData): Promise<void> {
  const { error } = await supabase!.from('profiles').upsert({
    id: userId,
    user_id: userId,
    alias: d.alias.trim(),
    nom: d.nom?.trim() || null,
    cognoms: d.cognoms?.trim() || null,
    oposicio: d.oposicio,
    genere: d.genere,
    edat: d.edat,
    objectiu_estudi: d.objectiuEstudi,
    objectiu_fit: d.objectiuFit,
    oposicions_fetes: d.oposicionsFetes,
    updated_at: new Date().toISOString(),
  });
  if (error) {
    // Queda pendent i el pròxim arrencada ho reintenta. Si és 23505 (l'índex
    // únic: el nickname l'ha agafat algú altre entretant), reintentar no
    // servirà: `AliasConflictModal` demana un altre nickname.
    console.warn('[auth] no s\'ha pogut desar el perfil:', error.message);
    await AsyncStorage.setItem(PENDING_KEY, JSON.stringify(d));
    if (error.code === ALIAS_TAKEN_CODE) await setAliasConflict(true);
  } else {
    await AsyncStorage.removeItem(PENDING_KEY);
    await setAliasConflict(false);
  }
  await applyLocally(d, userId);
}

// ── Nickname agafat entre el registre i el 1r perfil (02/12/2026, Pau) ──────
// Amb la confirmació per correu, el perfil (i, per tant, el nickname) no es
// desa fins que la persona entra per primer cop: hores o dies en què un altre
// el pot agafar. Cas molt rar, però deixaria el compte sense perfil.
const ALIAS_TAKEN_CODE = '23505';
const ALIAS_CONFLICT_KEY = 'user:aliasConflict';
const conflictListeners = new Set<(on: boolean) => void>();

async function setAliasConflict(on: boolean): Promise<void> {
  if (on) await AsyncStorage.setItem(ALIAS_CONFLICT_KEY, '1');
  else await AsyncStorage.removeItem(ALIAS_CONFLICT_KEY);
  conflictListeners.forEach(cb => cb(on));
}

export async function hasAliasConflict(): Promise<boolean> {
  try { return (await AsyncStorage.getItem(ALIAS_CONFLICT_KEY)) === '1'; } catch { return false; }
}

export function onAliasConflict(cb: (on: boolean) => void): () => void {
  conflictListeners.add(cb);
  return () => { conflictListeners.delete(cb); };
}

/** Desa el perfil pendent amb un nickname nou. Retorna un error per mostrar, o null si ha anat bé. */
export async function resolveAliasConflict(alias: string): Promise<string | null> {
  const clean = alias.trim();
  if (clean.length < ALIAS_MIN) return `Mínim ${ALIAS_MIN} caràcters.`;
  if (isAliasOffensive(clean)) return ALIAS_OFFENSIVE_MSG;
  if ((await isAliasAvailable(clean)) === false) return "Aquest nickname també està agafat.";
  const session = await getSession();
  const base = (await readPending()) ?? (await readUserInfo()) ?? (await onboardingFromAccount());
  if (!session || !base) return 'No s\'ha pogut desar. Torna-ho a provar.';
  await uploadProfile(session.user.id, { ...base, alias: clean });
  return (await hasAliasConflict()) ? "Aquest nickname també està agafat."
    : (await readPending()) ? 'No s\'ha pogut desar. Comprova la connexió.' : null;
}

/** Les respostes de l'onboarding guardades dins el compte en registrar-se, si n'hi ha. */
async function onboardingFromAccount(): Promise<OnboardingData | null> {
  const { data } = await supabase!.auth.getSession();
  const d = (data.session?.user.user_metadata as { onboarding?: OnboardingData } | undefined)?.onboarding;
  return d?.alias && (d.genere === 'H' || d.genere === 'M') ? d : null;
}

// ── Editar el perfil des de Perfil (23/11/2026) ─────────────────────────────

export type ProfileUpdateResult = { ok: true } | { ok: false; error: string };

/**
 * Canvia camps del perfil (nom, gènere, edat, objectius). Fa servir el MATEIX
 * camí que l'onboarding: es desa com a pendent + al dispositiu (`applyLocally`
 * reescriu també el barem i l'objectiu d'Estudi) i després `syncProfile` el
 * puja. Sense xarxa queda pendent i es reintenta a la propera arrencada.
 *
 * El nom es comprova abans (si ha canviat): l'índex únic té l'última paraula,
 * però dir-ho aquí evita que l'usuari es pensi que ja l'ha canviat.
 */
export async function updateProfile(
  patch: Partial<OnboardingData>,
  fallback: OnboardingData,
): Promise<ProfileUpdateResult> {
  const current = (await readUserInfo()) ?? fallback;
  const next: OnboardingData = { ...current, ...patch };

  if (patch.alias !== undefined) {
    const alias = patch.alias.trim();
    if (alias.length < ALIAS_MIN) return { ok: false, error: `Mínim ${ALIAS_MIN} caràcters.` };
    if (isAliasOffensive(alias)) return { ok: false, error: ALIAS_OFFENSIVE_MSG };
    next.alias = alias;
    if (alias.toLowerCase() !== current.alias.trim().toLowerCase()) {
      const free = await isAliasAvailable(alias);
      if (free === false) return { ok: false, error: "Aquest nom d'usuari ja està agafat." };
    }
  }

  await saveOnboardingLocal(next);
  const session = await getSession();
  if (session) await syncProfile(session.user.id);
  return { ok: true };
}

// ── Nom d'usuari únic (08_alias_unic.sql) ───────────────────────────────────

/**
 * `true` lliure · `false` agafat · `null` no se sap (sense xarxa, o la funció
 * encara no existeix a la BD). Amb `null` NO es bloqueja l'usuari: l'índex únic
 * de la BD és qui té l'última paraula en desar el perfil.
 */
export async function isAliasAvailable(alias: string): Promise<boolean | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase.rpc('alias_disponible', { p_alias: alias.trim() });
    if (error || typeof data !== 'boolean') return null;
    return data;
  } catch {
    return null;
  }
}

// Filtre de noms ofensius (04/12/2026, App Store 1.2). Llista curta i deliberada
// (català i castellà): el que se n'escapi es resol amb les denúncies del rànquing.
// Sense accents i amb els números «leet» desfets (p0rn0 → porno).
//  · LLARGUES: es busquen DINS del nom (pauGilipollas).
//  · CURTES: només com a paraula sencera, perquè surten dins de noms normals
//    (diPUTAdo, PENElope, mariCARmen, VERGAra, POLLAstre).
const BAD_INSIDE = [
  'hijodeputa', 'filldeputa', 'putamadre', 'gilipolla', 'imbecil', 'subnormal', 'retrasado', 'maricon',
  'bollera', 'travelo', 'mierda', 'cabron', 'collons', 'follar', 'porno', 'hitler', 'negrata', 'sudaca',
  'violador', 'pedofil', 'pederasta', 'mamada', 'chupamela', 'xupamela', 'pollon',
];
const BAD_WORD = ['puta', 'puto', 'putes', 'merda', 'polla', 'verga', 'zorra', 'guarra', 'coño', 'cony', 'culo', 'pene', 'nazi', 'kkk', 'marica'];
const fold = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/7/g, 't');
const INSIDE = BAD_INSIDE.map(fold);
const WORD = new Set(BAD_WORD.map(w => fold(w).replace(/[^a-z]/g, '')));

/** El nom d'usuari conté una paraula ofensiva? */
export function isAliasOffensive(alias: string): boolean {
  // Paraules: es parteix per separadors i per majúscules (PauPuta → pau · puta)
  const words = alias.replace(/([a-zà-ÿ])([A-ZÀ-Ý])/g, '$1 $2').split(/[^A-Za-zÀ-ÿ0-9]+/).map(w => fold(w).replace(/[^a-z]/g, ''));
  if (words.some(w => WORD.has(w))) return true;
  const all = fold(alias).replace(/[^a-z]/g, '');
  return INSIDE.some(w => all.includes(w));
}
export const ALIAS_OFFENSIVE_MSG = 'Aquest nom no està permès. Tria\'n un altre.';

export const ALIAS_TAKEN_MSG = "Aquest nom d'usuari ja està agafat. Torna enrere i tria'n un altre.";

// ── Auth ────────────────────────────────────────────────────────────────────

function message(err: AuthError | Error): string {
  const code = (err as AuthError).code;
  switch (code) {
    case 'user_already_exists':
    case 'email_exists':
      return 'Ja hi ha un compte amb aquest correu. Inicia sessió.';
    case 'invalid_credentials':
      return 'Correu o contrasenya incorrectes.';
    case 'email_not_confirmed':
      return 'Encara no has confirmat el correu. Mira la safata d\'entrada (i el correu brossa).';
    case 'same_password':
      return 'La contrasenya nova ha de ser diferent de la que tenies.';
    case 'weak_password':
      return `La contrasenya ha de tenir com a mínim ${PASSWORD_MIN} caràcters.`;
    case 'email_address_invalid':
      return 'Aquest correu no és vàlid.';
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit':
      return 'Massa intents seguits. Torna-ho a provar d\'aquí a uns minuts.';
  }
  if (/fetch|network/i.test(err.message)) {
    return 'No s\'ha pogut connectar. Comprova la connexió i torna-ho a provar.';
  }
  return 'Alguna cosa ha fallat. Torna-ho a provar.';
}

const NO_BACKEND: AuthResult = {
  status: 'error',
  message: 'El servidor no està configurat en aquesta versió de l\'app.',
};

export async function signUp(email: string, password: string, d: OnboardingData): Promise<AuthResult> {
  if (!isSupabaseConfigured || !supabase) return NO_BACKEND;
  // Es torna a mirar just abans de crear el compte: entre el pas de Perfil i
  // aquí algú altre l'hauria pogut agafar, i un compte sense perfil vàlid
  // quedaria penjat.
  if (isAliasOffensive(d.alias)) return { status: 'error', message: ALIAS_OFFENSIVE_MSG };
  if ((await isAliasAvailable(d.alias)) === false) return { status: 'error', message: ALIAS_TAKEN_MSG };
  await saveOnboardingLocal(d);
  try {
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail(email),
      password,
      // Les respostes viatgen DINS el compte: si confirma el correu i entra des
      // d'un altre dispositiu, `syncProfile` crea el perfil amb això.
      options: { data: { alias: d.alias.trim(), onboarding: d } },
    });
    if (error) return { status: 'error', message: message(error) };
    // Con la confirmación por correo activa, Supabase NO dice "ya existe" (para
    // no revelar qué correos están dados de alta): devuelve un usuario sin
    // identidades. Es la única forma de saberlo.
    if (data.user && data.user.identities?.length === 0) {
      return { status: 'error', message: 'Ja hi ha un compte amb aquest correu. Inicia sessió.' };
    }
    // Compte NOU: comença net (fora les dades del dispositiu sense propietari); el
    // barem i l'objectiu de l'onboarding es tornen a escriure (Pau, 10/12/2026)
    await discardOrphanData();
    await applyLocally(d);
    if (!data.session || !data.user) return { status: 'confirm' };
    // Si la xarxa falla ara, el compte ja existeix: el perfil queda pendent a
    // `user:onboarding` i `app/index.tsx` el torna a pujar a la propera arrencada
    await syncProfile(data.user.id).catch(() => undefined);
    await withTimeout(syncAccount(data.user.id), 6000).catch(() => undefined);
    return { status: 'ok' };
  } catch (e) {
    return { status: 'error', message: message(e as Error) };
  }
}

export async function signIn(email: string, password: string): Promise<AuthResult> {
  if (!isSupabaseConfigured || !supabase) return NO_BACKEND;
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail(email), password });
    if (error) return { status: 'error', message: message(error) };
    // Perfil + marques, Planning i estudi del compte, ABANS d'entrar (màxim 15 s;
    // si arriben més tard, `onCloudData` fa que les pantalles es tornin a llegir)
    // 🔴 Un error de xarxa aquí NO pot fer fallar l'entrada: la sessió ja està oberta i
    // les dades es tornen a demanar soles (onAuthStateChange / en obrir l'app)
    await withTimeout(Promise.all([
      syncProfile(data.user.id).catch(() => undefined),
      syncAccount(data.user.id).catch(() => undefined),
    ]), 15000);
    void rescheduleAll();   // els recordatoris del Planning que acaba d'arribar
    return { status: 'ok' };
  } catch (e) {
    return { status: 'error', message: message(e as Error) };
  }
}

/**
 * Cierra la sesión. Se borra la identidad del dispositivo (el siguiente que
 * entre no firmará con tu nombre) y, desde el 26/11/2026, también las marcas,
 * el Planning y el estudio: ya están en la cuenta (`core/sync/userData.ts`).
 * Lo que no se haya podido subir se guarda aparte y vuelve al volver a entrar.
 */
export async function signOut(): Promise<void> {
  await signOutUserData();   // ANTES de cerrar la sesión: aún puede subir lo pendiente
  if (supabase) await supabase.auth.signOut().catch(() => undefined);
  await AsyncStorage.multiRemove([LOCAL_PROFILE_KEY, PENDING_KEY, USER_INFO_KEY]);
  await setAliasConflict(false);
  void rescheduleAll();   // sense sessió: treu els recordatoris d'aquest compte
}

/**
 * Esborra el compte i TOTES les dades del dispositiu (04/12/2026, requisit de
 * Google Play i l'App Store). Al servidor ho fa `esborrar_compte()` (26_botigues.sql).
 * Res no es puja abans: el compte deixa d'existir, no té sentit sincronitzar.
 */
export async function deleteAccount(): Promise<AuthResult> {
  if (!supabase) return { status: 'error', message: 'No hi ha connexió amb el servidor.' };
  const { error } = await supabase.rpc('esborrar_compte');
  if (error) return { status: 'error', message: message(error) };
  await supabase.auth.signOut({ scope: 'local' }).catch(() => undefined);
  await AsyncStorage.clear().catch(() => undefined);
  await setAliasConflict(false);
  void rescheduleAll();   // sense sessió: treu els recordatoris d'aquest compte
  return { status: 'ok' };
}

// ── Recuperar la contrasenya (04/12/2026) ──────────────────────────────────
// Amb CODI i no amb enllaç: un enllaç hauria d'obrir l'app (deep link) i al web o
// des d'un altre dispositiu no funcionaria. 🔴 Cal que la plantilla «Reset Password»
// de Supabase (Authentication → Emails) porti {{ .Token }}.

/** Envia el codi de recuperació al correu. */
export async function requestPasswordReset(email: string): Promise<AuthResult> {
  if (!supabase) return { status: 'error', message: 'No hi ha connexió amb el servidor.' };
  const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail(email));
  return error ? { status: 'error', message: message(error) } : { status: 'ok' };
}

/** Comprova el codi i posa la contrasenya nova. Si va bé, la sessió queda iniciada. */
export async function resetPasswordWithCode(email: string, code: string, password: string): Promise<AuthResult> {
  if (!supabase) return { status: 'error', message: 'No hi ha connexió amb el servidor.' };
  const mail = cleanEmail(email);
  // 21/12/2026: si un intent anterior ja va validar el codi (i va fallar la contrasenya,
  // p. ex. per ser la mateixa), la sessió ja hi és i el codi ja no serveix: no es torna a validar.
  const { data: cur } = await supabase.auth.getSession();
  const verified = cur.session?.user.email?.toLowerCase() === mail;
  const { data, error } = verified
    ? { data: { user: cur.session!.user, session: cur.session }, error: null }
    : await supabase.auth.verifyOtp({ email: mail, token: code.trim(), type: 'recovery' });
  if (error) {
    const c = (error as AuthError).code;
    return { status: 'error', message: c === 'otp_expired' || /token|otp/i.test(error.message)
      ? 'El codi no és correcte o ha caducat. Demana\'n un de nou.' : message(error) };
  }
  const { error: e2 } = await supabase.auth.updateUser({ password });
  if (e2) return { status: 'error', message: message(e2) };
  // 🔴 15/12/2026: es un INICIO DE SESIÓN como `signIn` y tiene que bajar lo mismo
  // (perfil + datos de la cuenta) ANTES de ir a las pestañas. Sin esto el dispositivo
  // (vacío tras cerrar sesión) entraba sin perfil ni datos: parecía que se habían borrado.
  const uid = data.user?.id ?? data.session?.user.id;
  if (uid) {
    await withTimeout(Promise.all([syncProfile(uid).catch(() => undefined), syncAccount(uid)]), 15000).catch(() => undefined);
  }
  return { status: 'ok' };
}

export async function readUserInfo(): Promise<OnboardingData | null> {
  try {
    const raw = await AsyncStorage.getItem(USER_INFO_KEY);
    return raw ? (JSON.parse(raw) as OnboardingData) : null;
  } catch {
    return null;
  }
}

export async function readGreeting(): Promise<{ genere: Genere; oposicio: Oposicio } | null> {
  try {
    const raw = await AsyncStorage.getItem(GREETING_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<Session | null> {
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getSession();
    return data.session;
  } catch {
    return null;
  }
}
