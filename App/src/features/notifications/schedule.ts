import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { loadWeeks, weekDayOfIso, isTickable, canPostpone, type PlanEntry } from '@/features/fit/planner';
import { readTheoryExamDate, readPhysicalExamDate } from '@/shared/utils/examDates';
import { readNotifSettings, parseTime } from './settings';
import { supabase } from '@/core/supabase';

// NOTIFICACIONS PROGRAMADES (Pau, 10/12/2026) — totes locals, sense servidor:
//   · matí   → «Avui tens: …» (la feina planificada del dia)
//   · vespre → «Et queda: …» + botó «Passar a demà» (cada tasca, com a molt 1 cop)
//   · examen → falten 30 / 7 / 1 dies (teòric i, si n'hi ha, prova física)
// El contingut és fix en programar-les: per això es reprogramen en obrir l'app, en
// sortir-ne (el Planning ja és el definitiu) i en canviar les preferències.
export const CHANNEL_ID = 'recordatoris';
export const CAT_EVENING = 'vespre';            // amb «Passar a demà»
export const CAT_EVENING_OPEN = 'vespre-obrir'; // sense (ja no hi ha res ajornable)
export const ACTION_POSTPONE = 'passar-a-dema';
export const ACTION_OPEN = 'obrir';

const DAYS_AHEAD = 7;
const EXAM_MILESTONES = [30, 7, 1];

const native = Platform.OS !== 'web';
let setupDone: Promise<void> | null = null;

/** Canal d'Android i categories (botons). Un cop per arrencada. */
export function setupNotifications(): Promise<void> {
  if (!native) return Promise.resolve();
  setupDone ??= (async () => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false,
      }),
    });
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
        name: 'Recordatoris', importance: Notifications.AndroidImportance.DEFAULT,
        description: 'La feina del dia, el que queda i les dates de l\'examen',
      });
    }
    await Notifications.setNotificationCategoryAsync(CAT_EVENING, [
      { identifier: ACTION_POSTPONE, buttonTitle: 'Passar a demà', options: { opensAppToForeground: true } },
      { identifier: ACTION_OPEN, buttonTitle: 'Obrir', options: { opensAppToForeground: true } },
    ]);
    await Notifications.setNotificationCategoryAsync(CAT_EVENING_OPEN, [
      { identifier: ACTION_OPEN, buttonTitle: 'Obrir', options: { opensAppToForeground: true } },
    ]);
  })().catch(() => { setupDone = null; });
  return setupDone ?? Promise.resolve();
}

/** Permís de notificacions. `ask`: si encara no s'ha preguntat, ho pregunta (diàleg del sistema). */
export async function ensurePermission(ask: boolean): Promise<boolean> {
  if (!native) return false;
  try {
    const cur = await Notifications.getPermissionsAsync();
    if (cur.granted) return true;
    if (!ask || !cur.canAskAgain) return false;
    return (await Notifications.requestPermissionsAsync()).granted;
  } catch { return false; }
}

// Demanar el permís UN cop, quan té sentit (has planificat alguna cosa o arrenques una
// sessió): les notificacions vénen encenses, però a Android 13+ i iOS cal el permís.
const ASKED_KEY = 'notif:asked';
export async function askPermissionOnce(): Promise<void> {
  if (!native) return;
  try {
    if (await AsyncStorage.getItem(ASKED_KEY)) return;
    await AsyncStorage.setItem(ASKED_KEY, '1');
    if (await ensurePermission(true)) await rescheduleAll();
  } catch { /* noop */ }
}

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const at = (d: Date, time: string) => { const [h, m] = parseTime(time); const x = new Date(d); x.setHours(h, m, 0, 0); return x; };
const fmtH = (h: number) => `${String(h).replace('.', ',')}h`;
const labelOf = (e: PlanEntry) => (e.type === 'study' && e.hours ? `${e.label} ${fmtH(e.hours)}` : e.label);
const listOf = (es: PlanEntry[]) => es.map(labelOf).join(' · ');

// 🔴 15/12/2026: cada recordatori té un IDENTIFICADOR FIX (`morning:2026-12-15`…) i
// programar-lo de nou el SUBSTITUEIX. Abans s'esborrava tot i es tornava a programar:
// si Android congelava l'app entre les dues coses (passa en anar a segon pla), et
// quedaves sense cap recordatori. Ara només s'esborren els que ja no toquen.

async function schedule(id: string, content: Notifications.NotificationContentInput, date: Date, keep: Set<string>) {
  if (date.getTime() <= Date.now() + 30_000) return;
  keep.add(id);
  await Notifications.scheduleNotificationAsync({
    identifier: id,
    content: { sound: false, ...content },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: CHANNEL_ID },
  });
}

let chain: Promise<void> = Promise.resolve();

// 🔴 19/12/2026: una passada penjada (una crida nativa o de Supabase que no torna mai)
// bloquejava la cua per sempre: cap reprogramació posterior s'executava. Ara cada
// passada té un límit i, si s'hi arriba, l'error diu en quin pas s'havia quedat.
const RUN_TIMEOUT_MS = 20_000;
let step = '';

/** Torna a programar-ho tot segons el Planning i les preferències d'ara. */
export function rescheduleAll(): Promise<void> {
  if (!native) return Promise.resolve();
  chain = chain.then(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const limit = new Promise<void>((_, reject) => {
      timer = setTimeout(() => reject(new Error(`Temps esgotat (${step || 'inici'})`)), RUN_TIMEOUT_MS);
    });
    return Promise.race([runReschedule(), limit]).finally(() => clearTimeout(timer));
  }).catch((e: unknown) => { lastError = e instanceof Error ? e.message : String(e); /* l'app va igual */ });
  return chain;
}

async function runReschedule(): Promise<void> {
    step = 'preparar el canal';
    await setupNotifications();
    step = 'llegir el permís';
    if (!(await ensurePermission(false))) return;
    // Sense sessió (has sortit o has esborrat el compte) no queda cap recordatori: ni de
    // tasques que ja no són teves ni de la data d'examen per defecte (15/12/2026)
    step = 'llegir la sessió';
    const signedOut = supabase ? !(await supabase.auth.getSession()).data.session : false;
    if (signedOut) {
      await Notifications.cancelAllScheduledNotificationsAsync();
      return;
    }
    step = 'llegir el Planning';
    const st = await readNotifSettings();
    const keep = new Set<string>();

    const today = new Date(); today.setHours(0, 0, 0, 0);
    const weeks = await loadWeeks(0, 2);
    step = 'programar';
    for (let i = 0; i < DAYS_AHEAD; i++) {
      const day = new Date(today); day.setDate(today.getDate() + i);
      const dIso = iso(day);
      const { week, day: wd } = weekDayOfIso(dIso);
      const tasks = ((weeks[week]?.[wd] ?? []) as PlanEntry[]).filter(isTickable);
      if (st.morning.on && tasks.length) {
        await schedule(`morning:${dIso}`, {
          title: tasks.length === 1 ? 'Avui tens 1 tasca' : `Avui tens ${tasks.length} tasques`,
          body: listOf(tasks), data: { kind: 'morning', iso: dIso },
        }, at(day, st.morning.time), keep);
      }
      const pending = tasks.filter(e => !e.done);
      if (st.evening.on && pending.length) {
        const postponable = pending.some(canPostpone);
        await schedule(`evening:${dIso}`, {
          title: 'Et queda per fer',
          body: listOf(pending) + (postponable ? '' : ' · ja ajornada'),
          categoryIdentifier: postponable ? CAT_EVENING : CAT_EVENING_OPEN,
          data: { kind: 'evening', iso: dIso },
        }, at(day, st.evening.time), keep);
      }
    }

    if (st.exam.on) {
      const exams: [string | null, string][] = [
        [await readTheoryExamDate(), "l'examen teòric"],
        [await readPhysicalExamDate(), 'la prova física'],
      ];
      for (const [eIso, name] of exams) {
        if (!eIso) continue;
        const [y, m, d] = eIso.split('-').map(Number);
        for (const n of EXAM_MILESTONES) {
          const day = new Date(y, m - 1, d - n);
          await schedule(`exam:${name === 'la prova física' ? 'fisica' : 'teoric'}:${n}`, {
            title: n === 1 ? `Demà és ${name}` : `Falten ${n} dies per a ${name}`,
            body: n === 1 ? 'Descansa bé. Tot el que has fet compta.' : 'Mira el Planning d\'aquesta setmana.',
            data: { kind: 'exam', iso: eIso },
          }, at(day, st.exam.time), keep);
        }
      }
    }

    // Els que ja no toquen (tasca feta, apagats…). Tots els programats són d'aquí (el
    // crono és un mòdul a part): també cau qualsevol de les versions d'abans (id aleatori)
    step = 'netejar les velles';
    for (const n of await Notifications.getAllScheduledNotificationsAsync()) {
      if (!keep.has(n.identifier)) {
        await Notifications.cancelScheduledNotificationAsync(n.identifier);
      }
    }
    lastError = null;
    step = '';
}

// ─── DIAGNÒSTIC (Pau, 18/12/2026: «no m'arriben les del matí ni les del vespre») ─────────
// A Perfil → Notificacions: estat del permís, quantes n'hi ha de programades i la pròxima,
// i un botó «Provar» que n'envia una al cap de 10 s. Així se sap si falla el permís,
// la programació o el mòbil (estalvi de bateria).
let lastError: string | null = null;

export type NotifDiag = { granted: boolean; count: number; next: Date | null; error: string | null };

export async function notifDiagnostics(): Promise<NotifDiag | null> {
  if (!native) return null;
  await rescheduleAll();
  try {
    const granted = (await Notifications.getPermissionsAsync()).granted;
    const list = await Notifications.getAllScheduledNotificationsAsync();
    const times = list.map(n => {
      const t = n.trigger as { value?: number; date?: number | string } | null;
      const v = t?.value ?? t?.date;
      return v === undefined ? NaN : new Date(v).getTime();
    }).filter(Number.isFinite).sort((a, b) => a - b);
    return { granted, count: list.length, next: times.length ? new Date(times[0]) : null, error: lastError };
  } catch (e) {
    return { granted: false, count: 0, next: null, error: e instanceof Error ? e.message : String(e) };
  }
}

/** Una notificació de prova al cap de 10 s (pel mateix canal que els recordatoris) */
export async function sendTestNotification(): Promise<boolean> {
  if (!native) return false;
  await setupNotifications();
  if (!(await ensurePermission(true))) return false;
  await Notifications.scheduleNotificationAsync({
    content: { title: 'Prova d\'Opovers', body: 'Si veus això, les notificacions funcionen.', sound: false, data: { kind: 'test' } },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 10, channelId: CHANNEL_ID },
  });
  return true;
}
