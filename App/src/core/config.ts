// Configuración de BUILD — qué partes de la app se publican.
//
// ⚠️ Esto NO es una preferencia del usuario: decide qué existe en el binario.
// Se toca a mano antes de cada despliegue.

/**
 * 🔴 PLANIFICAR EN EL PASSAT — només per fer debug (Pau, 23/11/2026).
 *
 * Amb `true` es poden afegir i moure tasques a dies que ja han passat (útil per
 * provar els ticks, la vista mes, etc.). Per a l'usuari no té sentit: abans de
 * compilar per als amics, posar-ho a `false`.
 */
export const ALLOW_PAST_PLANNING = false;

/**
 * 🔴 EXAMEN OFICIAL VISIBLE (Pau, 01/12/2026).
 *
 * Amagat fins que s'acabi la revisió de les 536 claus contra el temari 2026
 * (`OPOVAULT/Bombers_GENE/02_Examenes/Banc_2026/REVISIO_CLAUS.md`): una clau
 * antiga donada per bona fa perdre la confiança en tot el banc.
 */
export const SHOW_OFICIAL = false;

/**
 * VALORACIÓ DE PREGUNTES 👎 😐 👍 + comentari (Pau, 01/12/2026: «de moment la
 * traiem»). Era l'eina de la validació amb amics; el component i les dades
 * segueixen existint. `true` la torna a mostrar a la correcció de cada pregunta.
 */
export const SHOW_QUESTION_FEEDBACK = false;

/**
 * MARCA: **Opovers** (Pau, 03/12/2026; V = la X d'OpoNex partida en dos).
 * 🧹 19/12/2026: fora l'interruptor BRAND i les marques OpoNex/OpoDelta
 * (recuperables del git, commit 551db30). ⚠️ «Opoverso» és marca registrada a
 * l'OEPM (cl. 41 i 9): risc d'oposició en registrar-la.
 */
/** Nom visible de la marca, per als textos («Entra al meu Torn… a Opovers»). */
export const BRAND_NAME = 'Opovers';

// 24/12/2026: Google Play exigeix enllaçar la font oficial de la informació de l'oposició
// (política d'afirmacions enganyoses). Es mostren a Perfil → Legal i a l'Avís legal.
export const FONTS_OFICIALS = [
  { label: 'Convocatòria 81/26 (tràmits gencat.cat)', url: 'https://tramits.gencat.cat/ca/tramits/tramits-temes/24688_-_Acces-a-la-categoria-de-bomber-a-de-primera-de-lescala-tecnica-del-Cos-de-Bombers-de-la-Generalitat-convocatoria-81-26' },
  { label: 'Diari Oficial de la Generalitat (DOGC)', url: 'https://dogc.gencat.cat/ca' },
] as const;
