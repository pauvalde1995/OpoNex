import type { ComponentType } from 'react';

// Modelo de datos de la sección Study

// Componente de icono (Tabler) — acepta size/color como el resto de iconos.
export type TablerIcon = ComponentType<{ size?: number; color?: string }>;

// Un bloc del temario: agrupa varios temes por afinidad temática.
// `color` es el color base/identitario de la familia. `bgColor`/`textColor`
// son los tonos oscuro/claro del tile (solo en blocs con test; los blocs
// sin nota usan el estado neutro).
//
// Los 9 blocs son los OFICIALES de la Resolució ISP/2428/2026 (A–I), no una
// agrupación nuestra: así "qué cae por bloc" mide lo que mide el tribunal.
export type StudyBloc = {
  id: string;             // slug estable
  letter: BlocLetter;     // letra oficial A–I — clave de unión con el vault
  name: string;           // nombre completo, ej. "Legislació general"
  short: string;          // nombre abreviado para el tile pequeño
  icon: TablerIcon;       // icono del bloc
  color: string;          // hex base/identitario, ej. "#7F77DD"
  bgColor?: string;       // tono oscuro de fondo (solo con test)
  textColor?: string;     // tono claro de texto (solo con test)
  temes: number[];        // números de tema que contiene
  seenTemes: number;      // temes vistos (0..temes.length)
  mark: number | null;    // nota media del bloc (0-10), null = sin test aún
};

// Bloc oficial del temari 2026. Los rangos de tema son contiguos, así que el
// bloc se DERIVA del número de tema — no hay tabla que pueda desincronizarse.
export type BlocLetter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I';

// Nº total de temes del temari oficial 2026 (antes eran 32).
export const TEMES_TOTAL = 34;

// Métricas agregadas que alimentan Progreso / Simulacros / Tiempo de estudio
export type StudyStats = {
  weekHours: number;            // horas estudiadas esta semana
  goalHours: number;            // objetivo semanal
  streakDays: number;           // racha en días
  todayHours: number;           // horas de hoy
  testAvg: number | null;       // media de los últimos 3 tests
  simulacroAvg: number | null;  // media de los últimos 3 simulacros
  weekTestHours?: number;       // part de weekHours feta en tests
  weekStudyOnly?: number;       // part de weekHours d'estudi (sol, acadèmia…)
  weekQuestions?: number;       // preguntes respostes aquesta setmana
  totalQuestions?: number;      // preguntes respostes en total
};

// Criterios de orden de la matriz de blocs del Temario
export type StudySort = 'bestMark' | 'worstMark' | 'leastDone';   // «Menys fets» = menys preguntes

// Un tema individual dentro de un bloc
export type StudyTema = {
  numero: number;            // nº de tema (1..34)
  name: string;              // nombre del tema
  score: number | null;     // nota del tema (0-10), null = sin test
  defaultPreguntes: number;  // nº de preguntas por defecto del tema
};

// Configuración de lanzamiento de test (vista Temari)
export type TestType = 'entreno' | 'simulacre';
export type SimulacreSize = 'complet' | 'mig';

// ── Propósitos de test (pantalla /study/test) ──
// Las 5 formas de examinarse. Cada una despliega su propia config in-situ.
// Solo `test` da nota para la media → solo él lleva el toggle "Ets de sucre".
export type TestPurpose = 'test' | 'repas' | 'simulacre' | 'oficial' | 'vocabulari' | 'formules';

// Opciones del badge de nº de preguntas
// 5 → 70 de 5 en 5 (23/11/2026): 70 = la mida de l'examen
export const QUESTION_COUNTS = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70] as const;
export const DEFAULT_TEMA_PREGUNTES = 10;
export const DEFAULT_BLOC_PREGUNTES = 15;

// Lo que ve el desplegable de "Preguntes". "Totes" se quitó el 23/11/2026 (Pau):
// nació para que los amigos barrieran el banco entero, y como opción para
// estudiar era un test de 2.000+ preguntas.
export const QUESTION_COUNT_OPTIONS: string[] = QUESTION_COUNTS.map(String);

// Cuántas preguntas pide una config. `'all'` ya no se elige en el desplegable,
// pero lo usa el Repàs (todas las pendientes). No es un número a propósito: un
// centinela como 0 o Infinity acaba colándose en una resta o en un `.slice()`.
export type QuestionCount = number | 'all';

// Opciones de tiempo — compartidas por los 5 propósitos (bloque "Format")
// Fins a 80 min = la durada de l'examen (23/11/2026)
// "Examen" (2a opció, idea de Pau): el temps surt de les preguntes al ritme del
// examen oficial (80 min / 77 = 1,04 min per pregunta, reserva inclosa). Es resol a /test-run amb
// les preguntes que hi ha DE VERITAT: si en demanes 20 i n'hi ha 12, temps de 12.
export const TEMPS_EXAMEN = 'Examen';
export const TEMPS_OPTIONS = ['Lliure', TEMPS_EXAMEN, '10 min', '15 min', '20 min', '30 min', '40 min', '45 min', '60 min', '70 min', '80 min'];

// ✅ Formato OFICIAL del examen — bases de la convocatòria **81/26**
// (DOGC núm. 9751, 15/09/2026, base 6.1.1). Sustituye al formato anterior de
// 105 preguntes en 105 minuts, que era el de las convocatorias viejas.
//
// 🔴 CAMBIÓ TODO: **70 preguntes puntuables + 7 de reserva** en **80 minuts**
// (1 h 20). El ritmo ya no es de 1 min por pregunta exacto, sino de 1,14 — y
// eso lo calcula `EXAM_PACE_MIN`, no se escribe a mano.
//
// `mig` es invención nuestra (medio simulacre) y va a la MITAD justa del real,
// para que entrenar en corto no enseñe un tempo distinto del examen.
export const SIMULACRE_SPECS: Record<SimulacreSize, { preguntes: number; minuts: number }> = {
  complet: { preguntes: 70, minuts: 80 },
  mig:     { preguntes: 35, minuts: 40 },
};

// Preguntas de RESERVA (las 71-77). No puntúan salvo que el tribunal anule
// alguna: entonces entra la primera de reserva, y así sucesivamente.
export const EXAM_RESERVA = 7;

// 🔴 Sistema de puntuación oficial (base 6.1.1):
//
//        (A - E/4) x P
//   Q = ---------------      A = encerts · E = errors · N = nº preguntes
//              N              P = puntuació màxima
//
// En el examen P = 8 y se aprueba con 4. **En la app se muestra sobre 10**
// (decisión de Pau: es la escala que cualquiera lee sin traducir), y como el
// corte oficial es la mitad de los puntos, el 5 de la app ES el 4 oficial.
//
// Lo que NO se toca es la penalización: cada error resta un cuarto de acierto.
// Con ella, aprobar exige acertar el **60 %** de las preguntas, no el 50 %:
//   (A - (1-A)/4) = 0,5  →  A = 0,6
export const EXAM_PUNTS_OFICIALS = 8;     // escala real del tribunal
export const EXAM_PUNTS_MIN      = 4;     // mínimo para superar la prueba
export const WRONG_PENALTY       = 0.25;  // un error resta 1/4 de acierto

// Ritme per pregunta: 80 min / **77** (70 + 7 de reserva) = 1,04 min ≈ 1:02.
// Les de reserva també es contesten dins dels 80 min (no saps quines puntuaran),
// així que és el ritme real — i més conservador. Decisió de Pau, 23/11/2026;
// abans era 80/70 = 1,14.
export const EXAM_TOTAL_PREGUNTES = SIMULACRE_SPECS.complet.preguntes + EXAM_RESERVA;
export const EXAM_PACE_MIN = SIMULACRE_SPECS.complet.minuts / EXAM_TOTAL_PREGUNTES;

// ── Fer un test (pantalla /test-run) ──────────────────────────────────────

export type Dificultat = 'basic' | 'mitja' | 'avancat' | 'molt_dificil';

// Una pregunta lista para servir. Espejo de lo que devolverá `questions_servibles`
// de Supabase, para que cambiar el mock por el backend no toque la UI.
export type QuizQuestion = {
  id?: string;               // uuid de Supabase — hace falta para guardar la
                             // respuesta. Ausente en las mock.
  codi: string;              // ID del vault: "P09-CONV-01" | "81/19.1#89"
  tema: number;              // 1..34
  bloc: BlocLetter;
  enunciat: string;
  opcions: string[];         // 4, en orden A–D
  correcta: number;          // ÍNDICE 0-3. La letra es la posición: guardar las
                             // dos cosas sería invitarlas a contradecirse
  explicacio?: string;
  citaFont?: string;         // apartado del temari, ej. "§2.5"
  dificultat?: Dificultat;
};

// Valoración de la pregunta por parte del usuario. Escala de valencia, no lista
// de problemas: así también se captura qué preguntas están BIEN, que es señal
// que se pierde si solo se puede reportar lo roto.
export type QuestionValoracio = 'bona' | 'neutral' | 'dolenta';

// Lo que el usuario hizo con una pregunta. `msSpent` es señal de calidad por sí
// sola: un pico de tiempo delata un enunciado confuso aunque acabe acertando.
export type QuizAnswer = {
  codi: string;
  chosen: number | null;     // índice elegido; null = la dejó en blanco
  correct: boolean;
  msSpent: number;
  valoracio?: QuestionValoracio;
  comentari?: string;
};

// ── Estadísticas (pantalla /study/stats) ──────────────────────────────────

// Convocatorias oficiales procesadas. 19.1/19.2 = las dos de 2019.
export const CONVOCATORIES = ['19.1', '19.2', '21', '23', '24', '25'] as const;
export type ConvocatoriaId = (typeof CONVOCATORIES)[number];

// Ejes de la pantalla de stats
export type StatsView  = 'personal' | 'oficial';   // qué mira el usuario
export type StatGroupBy = 'bloc' | 'tema';         // granularidad (ambas vistas)
export type ScoreMode  = 'mean' | 'latest';        // mitjana dels últims 3 · última nota (vista personal)
export type ScoreSort  = 'desc' | 'asc';           // orden por nota

// Frecuencia con la que un tema/bloc ha caído en las convocatorias seleccionadas.
// `pct` = % sobre el total de preguntas de la muestra (derivado, nunca a mano).
export type ExamTemaFreq = {
  numero: number;    // nº de tema (1..34)
  name: string;
  blocId: string;    // para heredar color/icono del bloc en la vista plana
  count: number;     // preguntas en la muestra
  pct: number;       // % sobre ExamStats.totalQuestions
  hasHistory: boolean; // ⚠️ ver nota abajo
};

export type ExamBlocFreq = {
  blocId: string;          // slug de StudyBloc
  count: number;           // suma de sus temes
  pct: number;
  hasHistory: boolean;     // true si ALGUNO de sus temes tiene histórico
  temes: ExamTemaFreq[];   // ordenados de más a menos preguntado
};

// ⚠️ `hasHistory` ≠ `count > 0`, y la diferencia importa:
//   count 0 + hasHistory true  → se ha examinado, pero no en las convocatorias
//                                elegidas. El 0 es una respuesta real.
//   count 0 + hasHistory false → NUNCA se ha examinado (tema operativo nuevo de
//                                2026). No hay dato; enseñar un 0 sería mentir.
// Por eso se calcula sobre TODAS las convocatorias, no sobre la muestra elegida.

export type ExamStats = {
  totalQuestions: number;          // tamaño de la muestra (solo convocatorias elegidas)
  convocatories: ConvocatoriaId[]; // las que componen la muestra
  blocs: ExamBlocFreq[];           // ordenados de más a menos preguntado
  temes: ExamTemaFreq[];           // mismo dato en plano, ya ordenado
};

// ── Vista personal ──
// Nota del usuario por tema/bloc. `last` = último test; `avg` = media histórica.
// La flecha de tendencia se deriva de (last - avg): no se guarda.
export type TemaScore = {
  numero: number;
  name: string;
  blocId: string;
  last: number | null;   // mitjana dels ÚLTIMS 3 tests del tema (`temaNote`); null = sense test
  avg: number | null;    // mitjana de TOTS (per a la fletxa de tendència)
  latest: number | null; // l'últim test sol (filtre «Últim»)
  tests: number;         // nº de tests hechos (para saber si la media es fiable)
  questions: number;     // preguntes contestades del tema (ordre «Menys fets» del Temari)
  raw?: { last: number | null; avg: number | null; latest: number | null };   // sense arrodonir (mitjanes de bloc)
};

export type BlocScore = {
  blocId: string;
  last: number | null;
  avg: number | null;
  latest: number | null;
  tests: number;
  temes: TemaScore[];
};

export type PersonalStats = {
  blocs: BlocScore[];
  temes: TemaScore[];
};

// KPI generales de la caja superior de la vista personal
export type UserTestStats = {
  testsDone: number;
  questionsAnswered: number;
  accuracy: number;         // % de acierto (0-100)
  simulacroAvg: number | null;
  temesSeen: number;
  temesTotal: number;
};

/** Minuts que dona el ritme de l'examen a `n` preguntes (arrodonit al segon). */
export function examMinutesFor(n: number): number {
  return Math.round(n * EXAM_PACE_MIN * 60) / 60;
}
