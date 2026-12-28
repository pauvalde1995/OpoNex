import { Platform } from 'react-native';
import { requireOptionalNativeModule } from 'expo';

// Crono d'estudi a la barra de notificacions — només Android (mòdul local, Kotlin).
// A iOS i al web no fa res: el mòdul no hi existeix i `requireOptionalNativeModule` torna null.
type Native = {
  show(title: string, body: string, baseMs: number, countDown: boolean, running: boolean, labels: string[]): void;
  hide(): void;
  canExactAlarms(): boolean;
  openExactAlarmSettings(): void;
  commitAutofill(): void;
};

const native = Platform.OS === 'android' ? requireOptionalNativeModule<Native>('TimerNotification') : null;

export const timerNotificationAvailable = !!native;

export function showTimerNotification(o: {
  title: string; body: string; baseMs: number; countDown: boolean; running: boolean;
  pauseLabel: string; stopLabel: string; scheme: string;
}): void {
  try { native?.show(o.title, o.body, o.baseMs, o.countDown, o.running, [o.pauseLabel, o.stopLabel, o.scheme]); } catch { /* sense notificació */ }
}

export function hideTimerNotification(): void {
  try { native?.hide(); } catch { /* res a amagar */ }
}

/** Android 12+: si l'app pot programar alarmes EXACTES (sense, els recordatoris poden arribar hores tard) */
export function canExactAlarms(): boolean {
  try { return native ? native.canExactAlarms() : true; } catch { return true; }
}

/** Obre «Alarmes i recordatoris» de l'app al sistema */
export function openExactAlarmSettings(): void {
  try { native?.openExactAlarmSettings(); } catch { /* noop */ }
}

/** Android: avisa que el formulari d'entrada s'ha enviat → surt «Vols desar la contrasenya?» (28/12/2026) */
export function commitAutofill(): void {
  try { native?.commitAutofill(); } catch { /* sense gestor de contrasenyes */ }
}
