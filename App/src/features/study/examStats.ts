import { MOCK_TEMES } from './mock';
import { CONVOCATORIES } from './types';
import type { ConvocatoriaId, ExamStats, ExamBlocFreq, ExamTemaFreq } from './types';

// ✅ DATOS REALES — recuento exacto del banco oficial remapeado al temari 2026
// (`OPOVAULT/.../02_Examenes/Banc_2026/banc_2026.json`, 556 preguntas de las 6
// convocatorias). Regenerar desde ahí si el banco cambia; no editar a mano.
//
// Nada de porcentajes escritos a mano: solo se declara cuántas preguntas de cada
// tema cayeron en cada convocatoria. Totales, %, medias y orden se derivan.
//
// ⚠️ Se cuentan TODAS las preguntas, incluidas las anuladas y las de reserva
// (decisión de Pau): el tribunal las escribió sobre el mismo temario, así que
// dicen igual de bien por dónde va el examen. El estado del contenido decide qué
// se puede PREGUNTAR al usuario, no qué se CUENTA aquí.

// preguntas por tema, por convocatoria. { convocatoria: { nº tema: nº preguntas } }
const QUESTIONS: Record<ConvocatoriaId, Record<number, number>> = {
  '19.1': { 1:3, 2:3, 3:3, 6:3, 8:11, 9:10, 10:5, 12:6, 13:8, 14:6, 15:11, 23:5, 27:6, 28:6, 34:1 },
  '19.2': { 1:2, 2:3, 3:3, 6:3, 7:5, 8:12, 9:12, 10:5, 11:3, 12:3, 13:6, 14:7, 15:11, 23:5, 27:6, 28:6, 32:2 },
  '21':   { 1:2, 2:1, 3:2, 4:1, 6:2, 7:3, 8:11, 9:11, 10:5, 11:8, 12:13, 13:6, 14:3, 15:11, 19:1, 23:6, 27:5, 28:6 },
  '23':   { 1:1, 3:1, 4:3, 6:2, 7:2, 8:12, 9:11, 10:5, 11:5, 12:12, 13:5, 14:1, 15:8, 19:3, 23:6, 27:5, 28:9 },
  '24':   { 1:1, 2:1, 3:2, 4:2, 6:2, 7:2, 8:11, 9:10, 10:6, 11:5, 12:11, 13:8, 14:1, 15:8, 19:3, 23:5, 24:1, 27:5, 28:9, 32:2 },
  '25':   { 1:1, 2:2, 3:1, 4:2, 6:2, 7:2, 8:10, 9:8, 10:6, 11:6, 12:11, 13:8, 14:1, 15:9, 19:3, 23:6, 27:6, 28:8 },
};

// Temes con histórico de examen, sobre TODAS las convocatorias (no sobre la
// muestra elegida). 13 de los 34 no tienen ninguna: son los temes operativos
// nuevos del temari 2026, que nunca se han examinado con esta numeración.
// Ver la nota de `hasHistory` en types.ts — un 0 y un "sin dato" no son lo mismo.
const TEMES_AMB_HISTORIC: ReadonlySet<number> = new Set(
  CONVOCATORIES.flatMap(cid => Object.keys(QUESTIONS[cid]).map(Number)),
);

// nº de preguntas de cada convocatoria (para el pie "N preguntes")
export function convocatoriaSize(id: ConvocatoriaId): number {
  return Object.values(QUESTIONS[id]).reduce((a, b) => a + b, 0);
}

// Agrega las convocatorias seleccionadas. Con varias, los counts se suman y el %
// se calcula sobre el total agregado — eso ES la media ponderada entre ellas.
// Con `selected` vacío se devuelve una muestra vacía (la UI lo trata como estado vacío).
export function buildExamStats(
  blocs: { id: string; temes: number[] }[],
  selected: readonly ConvocatoriaId[] = CONVOCATORIES,
): ExamStats {
  const countOf = (numero: number) =>
    selected.reduce((sum, cid) => sum + (QUESTIONS[cid][numero] ?? 0), 0);

  const total = selected.reduce((sum, cid) => sum + convocatoriaSize(cid), 0);
  const pct = (n: number) => (total === 0 ? 0 : (n * 100) / total);

  const blocStats: ExamBlocFreq[] = blocs.map(bloc => {
    const temes: ExamTemaFreq[] = bloc.temes
      .map(numero => {
        const count = countOf(numero);
        const name = MOCK_TEMES[bloc.id]?.find(t => t.numero === numero)?.name ?? `Tema ${numero}`;
        return {
          numero, name, blocId: bloc.id, count, pct: pct(count),
          hasHistory: TEMES_AMB_HISTORIC.has(numero),
        };
      })
      .sort((a, b) => b.count - a.count);

    const count = temes.reduce((sum, t) => sum + t.count, 0);
    return {
      blocId: bloc.id, count, pct: pct(count),
      hasHistory: temes.some(t => t.hasHistory),
      temes,
    };
  });

  // más preguntado primero — el orden ES el mensaje de la pantalla
  blocStats.sort((a, b) => b.count - a.count);

  const temes = blocStats
    .flatMap(b => b.temes)
    .sort((a, b) => b.count - a.count);

  return { totalQuestions: total, convocatories: [...selected], blocs: blocStats, temes };
}

