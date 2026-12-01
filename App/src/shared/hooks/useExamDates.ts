import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { readTheoryExamDate, readPhysicalExamDate, THEORY_EXAM_DEFAULT } from '@/shared/utils/examDates';

export type ExamKind = 'theory' | 'physical';
export const EXAM_KIND_LABEL: Record<ExamKind, string> = {
  theory:   'EXAMEN TEÒRIC',
  physical: 'PROVA FÍSICA',
};

/** 'YYYY-MM-DD' d'una data local */
export const isoOf = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/**
 * Les dates d'examen de Perfil, per marcar-les al Planning (en groc, 23/11/2026).
 * Es rellegeixen en tornar a la pantalla: si es canvien a Perfil, es veu.
 */
export function useExamDates(): { theory: string; physical: string | null; kindOf: (iso: string) => ExamKind | null } {
  const [theory, setTheory]     = useState(THEORY_EXAM_DEFAULT);
  const [physical, setPhysical] = useState<string | null>(null);
  useFocusEffect(useCallback(() => {
    void readTheoryExamDate().then(setTheory);
    void readPhysicalExamDate().then(setPhysical);
  }, []));
  const kindOf = (iso: string): ExamKind | null =>
    iso === theory ? 'theory' : iso === physical ? 'physical' : null;
  return { theory, physical, kindOf };
}
