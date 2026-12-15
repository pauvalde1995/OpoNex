import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Preferències de NOTIFICACIONS (Pau, 10/12/2026): totes es configuren al Perfil.
// Són del DISPOSITIU (el permís també ho és), per això no viatgen amb el compte.
export const NOTIF_KEY = 'notif:settings';

export type NotifSettings = {
  morning: { on: boolean; time: string };   // la feina del dia
  evening: { on: boolean; time: string };   // el que queda + «Passar a demà»
  exam:    { on: boolean; time: string };   // falten 30 / 7 / 1 dies
  timer:   { on: boolean };                 // crono d'estudi a la barra (Android)
};

export const NOTIF_DEFAULTS: NotifSettings = {
  morning: { on: true, time: '08:00' },
  evening: { on: true, time: '21:00' },
  exam:    { on: true, time: '10:00' },
  timer:   { on: true },
};

export async function readNotifSettings(): Promise<NotifSettings> {
  try {
    const raw = await AsyncStorage.getItem(NOTIF_KEY);
    if (!raw) return NOTIF_DEFAULTS;
    const p = JSON.parse(raw) as Partial<NotifSettings>;
    return {
      morning: { ...NOTIF_DEFAULTS.morning, ...p.morning },
      evening: { ...NOTIF_DEFAULTS.evening, ...p.evening },
      exam:    { ...NOTIF_DEFAULTS.exam, ...p.exam },
      timer:   { ...NOTIF_DEFAULTS.timer, ...p.timer },
    };
  } catch { return NOTIF_DEFAULTS; }
}

export async function writeNotifSettings(s: NotifSettings): Promise<void> {
  try { await AsyncStorage.setItem(NOTIF_KEY, JSON.stringify(s)); } catch { /* noop */ }
}

export function useNotifSettings(): { settings: NotifSettings; save: (s: NotifSettings) => Promise<void> } {
  const [settings, setSettings] = useState<NotifSettings>(NOTIF_DEFAULTS);
  useFocusEffect(useCallback(() => { void readNotifSettings().then(setSettings); }, []));
  // Es pot esperar: qui reprograma ha de llegir l'hora NOVA, no l'anterior
  const save = useCallback((s: NotifSettings) => { setSettings(s); return writeNotifSettings(s); }, []);
  return { settings, save };
}

/** 'HH:MM' → [h, m] */
export const parseTime = (t: string): [number, number] => {
  const [h, m] = t.split(':').map(Number);
  return [Number.isFinite(h) ? h : 8, Number.isFinite(m) ? m : 0];
};
