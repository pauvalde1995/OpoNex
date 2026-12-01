import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { readRepasReset, readResults, type TestResult } from '../resultsLog';

// Único punto de lectura del registro de resultados — como `useStudyHours` con
// las horas. Que todas las pantallas lean por aquí es lo que impide que la home
// y las estadísticas muestren números distintos.
//
// ⚠️ `useFocusEffect` y NO `useEffect`: al volver de `/test-run` el resultado
// acaba de escribirse, y con `useEffect` la pantalla enseñaría los datos de
// antes del test — justo el momento en que el usuario mira si ha subido.
export function useTestResults() {
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [repasResetAt, setRepasResetAt] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      void Promise.all([readResults(), readRepasReset()]).then(([r, reset]) => {
        if (alive) { setRepasResetAt(reset); setResults(r); }
      });
      return () => { alive = false; };
    }, []),
  );

  // `null` mientras carga: distinguirlo de "no hay ninguno" evita el parpadeo
  // de enseñar un 0 y corregirlo medio segundo después.
  return { results: results ?? [], repasResetAt, setRepasResetAt, loading: results === null };
}
