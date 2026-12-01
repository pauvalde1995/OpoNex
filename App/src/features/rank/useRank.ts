import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { readResults } from '@/features/study/resultsLog';
import { readHoursLog } from '@/features/study/hoursLog';
import { readScores } from '@/features/fit/scores';
import { BAREM_KEY, type Barem } from '@/features/fit/types';
import { loadWeeks } from '@/features/fit/planner';
import { evaluate, RANK_KEY, WINDOW_DAYS, type RankState, type RankView, type Level } from './rank';

// Únic punt de lectura del casc (Inici i Perfil). Recalcula en guanyar el focus i
// desa l'estat només si canvia (el primer cop, fixa `start` = avui: tothom comença Bomber)
export function useRank(): { rank: RankView | null; markSeen: () => void; reload: () => void } {
  const [rank, setRank] = useState<RankView | null>(null);

  const load = useCallback(() => {
    let alive = true;
    void (async () => {
      try {
        const weeksBack = Math.ceil(WINDOW_DAYS / 7) + 1;
        const [results, hours, scores, rawB, weeks, rawS] = await Promise.all([
          readResults(), readHoursLog(), readScores(), AsyncStorage.getItem(BAREM_KEY),
          loadWeeks(-weeksBack, 0), AsyncStorage.getItem(RANK_KEY),
        ]);
        const barem: Barem | null = rawB ? JSON.parse(rawB) : null;
        const prev: RankState | null = rawS ? JSON.parse(rawS) : null;
        const view = evaluate({ results, hours, scores, barem, weeks }, prev);
        if (!prev || JSON.stringify(prev) !== JSON.stringify(view.state)) {
          await AsyncStorage.setItem(RANK_KEY, JSON.stringify(view.state));
        }
        if (alive) setRank(view);
      } catch { /* sense casc: no es mostra res */ }
    })();
    return () => { alive = false; };
  }, []);

  useFocusEffect(load);

  // Després de celebrar l'ascens: no es torna a celebrar el mateix casc
  const markSeen = useCallback(() => {
    setRank(r => {
      if (!r) return r;
      const state = { ...r.state, seen: r.state.level as Level };
      void AsyncStorage.setItem(RANK_KEY, JSON.stringify(state));
      return { ...r, state };
    });
  }, []);

  return { rank, markSeen, reload: load };
}
