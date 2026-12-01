import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CUTS_KEY, DEFAULT_CUTS, sanitizeCuts, type Cuts, type ExerciseKey } from '../types';

// Com agrupa els trams cada usuari (24/11/2026, Pau). Es tria al cronòmetre
// (tocar entre dos trams) i el registre a mà fa servir la mateixa agrupació.
// Compartit entre pantalles (validació 25/11/2026): la pantalla Fit es queda muntada
// darrere el cronòmetre, i abans no veia el canvi de talls fins a recarregar l'app.
const listeners = new Set<(c: Cuts) => void>();

export function useSplitCuts(): { cuts: Cuts; ready: boolean; toggle: (k: ExerciseKey, i: number) => void } {
  const [cuts, setCuts] = useState<Cuts>(DEFAULT_CUTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    listeners.add(setCuts);
    AsyncStorage.getItem(CUTS_KEY)
      .then(raw => { if (raw) setCuts(sanitizeCuts(JSON.parse(raw))); })
      .catch(() => { /* agrupació per defecte */ })
      .finally(() => setReady(true));
    return () => { listeners.delete(setCuts); };
  }, []);

  const toggle = useCallback((k: ExerciseKey, i: number) => {
    setCuts(cur => {
      const next = { ...cur, [k]: cur[k].map((c, j) => (j === i ? !c : c)) };
      AsyncStorage.setItem(CUTS_KEY, JSON.stringify(next)).catch(() => {});
      // les altres pantalles, al següent tick (no es pot fer setState d'altres dins d'aquest)
      setTimeout(() => listeners.forEach(l => l(next)), 0);
      return next;
    });
  }, []);

  return { cuts, ready, toggle };
}
