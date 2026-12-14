import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { onPlanSaved, postponeToTomorrow } from '@/features/fit/planner';
import { ACTION_POSTPONE, askPermissionOnce, rescheduleAll, setupNotifications } from './schedule';

// Viu al layout arrel (Pau, 10/12/2026): programa les notificacions en arrencar i en
// entrar/sortir de l'app, i fa el que demana l'usuari en tocar-ne una:
//   · «Passar a demà» → mou les tasques pendents (1 cop cada una) i obre el Planning
//   · tocar el recordatori → l'Inici (la caixa AVUI)
// La resposta es recorda per id: en tornar a obrir l'app, `getLastNotificationResponse`
// la tornaria a donar i no es pot ajornar dues vegades.
const HANDLED_KEY = 'notif:handled';

export function NotificationsRoot() {
  const router = useRouter();

  useEffect(() => {
    if (Platform.OS === 'web') return;
    void setupNotifications().then(() => rescheduleAll());

    const handle = async (r: Notifications.NotificationResponse) => {
      const key = `${r.notification.request.identifier}:${r.actionIdentifier}`;
      if ((await AsyncStorage.getItem(HANDLED_KEY)) === key) return;
      await AsyncStorage.setItem(HANDLED_KEY, key);
      const data = (r.notification.request.content.data ?? {}) as { kind?: string; iso?: string };
      if (r.actionIdentifier === ACTION_POSTPONE && data.iso) {
        await postponeToTomorrow(data.iso);
        await rescheduleAll();
        router.push('/planner');
        return;
      }
      if (data.kind === 'morning' || data.kind === 'evening') router.push('/');
    };

    const sub = Notifications.addNotificationResponseReceivedListener(r => { void handle(r); });
    void Notifications.getLastNotificationResponseAsync().then(r => { if (r) void handle(r); });
    // En sortir de l'app el Planning ja és el definitiu; en tornar, pot haver canviat el dia
    const app = AppState.addEventListener('change', s => {
      if (s === 'background' || s === 'active') void rescheduleAll();
    });
    // Planning desat amb l'app oberta (tasca feta, afegida…) → reprogramar, agrupant-ho
    let t: ReturnType<typeof setTimeout> | undefined;
    const off = onPlanSaved(() => { clearTimeout(t); t = setTimeout(() => { void askPermissionOnce(); void rescheduleAll(); }, 1500); });
    return () => { sub.remove(); app.remove(); off(); clearTimeout(t); };
  }, [router]);

  return null;
}
