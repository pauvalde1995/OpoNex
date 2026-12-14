import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '@/core/theme/colors';
import { Barlow_600SemiBold, Barlow_700Bold } from '@expo-google-fonts/barlow';
import { StudySessionProvider } from '@/features/study/SessionProvider';
import { NotificationsRoot } from '@/features/notifications/NotificationsRoot';
import { AwayModal } from '@/features/study/components/AwayModal';
import { EndSessionModal } from '@/features/study/components/EndSessionModal';
import { AliasConflictModal } from '@/features/auth/components/ProfileModals';
import { SessionCelebration } from '@/features/study/components/SessionCelebration';
import { installUserDataSync } from '@/core/sync/userData';

SplashScreen.preventAutoHideAsync();
// Les dades de l'usuari també van al compte (26/11/2026): abans de qualsevol escriptura
installUserDataSync();

export default function RootLayout() {
  const [loaded, fontError] = useFonts({
    'BarlowCondensed-Bold': require('../assets/fonts/BarlowCondensed-Bold.ttf'),
    'Barlow-Regular':       require('../assets/fonts/Barlow-Regular.ttf'),
    'Barlow-Medium':        require('../assets/fonts/Barlow-Medium.ttf'),
    'Barlow-SemiBold':      require('../assets/fonts/Barlow-SemiBold.ttf'),
    // Xifres del compte enrere de l'Inici (Pau, 10/12/2026 — proposta 3)
    'SpaceGrotesk-Bold':    require('@expo-google-fonts/space-grotesk/700Bold/SpaceGrotesk_700Bold.ttf'),
    Barlow_600SemiBold,
    Barlow_700Bold,
  });

  // 🔴 20/11/2026 — el 1r APK es quedava en NEGRE: a Android les fonts no
  // carregaven (faltava `expo-file-system`, que `expo-asset` necessita en natiu)
  // i `loaded` no arribava mai. Ara, si les fonts fallen, l'app arrenca igual
  // amb la font del sistema: millor lletra lletja que pantalla negra.
  const ready = loaded || fontError !== null;
  if (fontError) console.warn('[fonts]', fontError.message);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    // La sesión de estudio es estado GLOBAL, no de la pantalla de foco: se puede
    // minimizar y seguir navegando (o salir de la app) sin perder el cronómetro.
    <StudySessionProvider>
      {/* Responsive (20/11/2026): l'app està dissenyada per a mòbil. En una
          pantalla ampla (tauleta, web a l'ordinador) es queda en una columna
          centrada de MAX_APP_WIDTH en comptes d'estirar targetes i botons fins
          a 1.400 px. En un mòbil no canvia res: cap és tan ample. */}
      <View style={s.frame}>
      <View style={s.column}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.bgDark } }}>
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="planner" />
        {/* foco: pantalla completa, sin tab bar — mientras estudias no hay nada más */}
        <Stack.Screen name="focus" />
        {/* hacer un test: misma razón que el foco — sin tab bar que invite a irse */}
        <Stack.Screen name="test-run" />
        {/* Textos legals (Perfil i registre) */}
        <Stack.Screen name="legal" />
        {/* Cronòmetre de prova física — sense tab bar, com /focus */}
        <Stack.Screen name="stopwatch" />
        {/* Xuleta de fórmules (30/11/2026) — consulta, sense tab bar */}
        <Stack.Screen name="xuleta" />
      </Stack>
      </View>
      </View>
      {/* ausencia larga: se pregunta al volver, desde donde sea que esté el usuario */}
      <AwayModal />
      {/* aturar sesión: se pregunta guardar o descartar — se dispara igual desde
          /focus que desde la SessionPill, así que vive aquí y no en una pantalla */}
      <EndSessionModal />
      <AliasConflictModal />
      {/* Notificacions (10/12/2026): programar-les i respondre als botons */}
      <NotificationsRoot />
      {/* la recompensa (core loop): la sesión puede acabar con el foco minimizado,
          así que la celebración no puede vivir dentro de una pantalla */}
      <SessionCelebration />
      <StatusBar style="light" />
    </StudySessionProvider>
  );
}

const MAX_APP_WIDTH = 520;   // no s'exporta: és un fitxer de ruta

const s = StyleSheet.create({
  frame:  { flex: 1, backgroundColor: Colors.bgDark, alignItems: 'center' },
  column: { flex: 1, width: '100%', maxWidth: MAX_APP_WIDTH },
});
