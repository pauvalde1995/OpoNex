import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { readUserInfo, type OnboardingData } from '../services/authService';

// El perfil de l'usuari tal com el va deixar l'onboarding (o el login en un
// mòbil nou). `useFocusEffect`: si es canvia des d'una altra pantalla, en tornar
// s'ha de veure el valor nou. `null` = sense perfil (p. ex. amb DEV_START).
export function useUserInfo(): OnboardingData | null {
  const [info, setInfo] = useState<OnboardingData | null>(null);
  useFocusEffect(useCallback(() => { void readUserInfo().then(setInfo); }, []));
  return info;
}
