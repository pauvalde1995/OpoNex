import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { STUDY_ONLY } from '@/core/config';
import { getSession, syncProfile } from '@/features/auth/services/authService';
import { syncAccount, withTimeout } from '@/core/sync/userData';

// DEV ROUTING TOGGLE — adónde apunta la app al arrancar
//   'dashboard' → salta directo a /(tabs) para trabajar en pantallas internas
//   'onboarding' → flujo real: con sesión iniciada → app; sin sesión → onboarding
// Cambiar este valor según lo que se esté desarrollando.
const DEV_START: 'dashboard' | 'onboarding' = 'onboarding';

export default function Index() {
  // undefined = aún leyendo la sesión del dispositivo
  const [loggedIn, setLoggedIn] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    if (STUDY_ONLY || DEV_START === 'dashboard') return;
    void getSession().then(async session => {
      if (session) {
        // Reintenta subir el perfil si el onboarding se quedó pendiente (sin red,
        // o porque la cuenta esperaba la confirmación del correo). No bloquea.
        void syncProfile(session.user.id);
        // Les dades del compte, abans d'entrar (màxim 4 s: sense xarxa, el local)
        await withTimeout(syncAccount(session.user.id), 4000);
      }
      setLoggedIn(Boolean(session));
    });
  }, []);

  // En el build de solo-Estudio se entra directo a Estudi: es lo único que hay.
  if (STUDY_ONLY) return <Redirect href="/study" />;
  if (DEV_START === 'dashboard') return <Redirect href="/(tabs)" />;
  if (loggedIn === undefined) return null;
  return <Redirect href={loggedIn ? '/(tabs)' : '/welcome'} />;
}
