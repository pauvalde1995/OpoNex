// Configuración de BUILD — qué partes de la app se publican.
//
// ⚠️ Esto NO es una preferencia del usuario: decide qué existe en el binario.
// Se toca a mano antes de cada despliegue.

/**
 * 🔴 SOLO ESTUDIO — build de la validación con amigos (06/09/2026).
 *
 * Con `true` la app arranca en Estudi y **oculta las otras cuatro pestañas**.
 * No es por gusto: Inici y Fit siguen enseñando datos inventados (las horas de
 * entreno del dashboard están escritas a mano) y Rànquing y Perfil son
 * pantallas vacías. Repartir eso pediría a los amigos que ignoren tres cuartas
 * partes de lo que ven, y el feedback vendría contaminado por lo que no
 * funciona.
 *
 * Al volver a `false` reaparecen las cinco, sin tocar nada más.
 */
export const STUDY_ONLY = false;   // 19/11/2026: app sencera en local (gir al físic). El Netlify segueix amb el build de només Estudi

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
 * 🔴 MARCA (Pau, 02/12/2026).
 *
 * OpoNex xoca amb oponex.es (plataforma d'oposicions encara no llançada), així
 * que provem **OpoDelta** (Δ = progrés). 03/12: **Opovers** (V = la X partida en dos;
 * ⚠️ «Opoverso» és marca registrada a l'OEPM, cl. 41 i 9: risc d'oposició en
 * registrar-la). Les marques anteriors es queden senceres:
 * tornar a `'oponex'` recupera el nom i la X sense tocar res més.
 * Decisió final quan es compili: candidats i comprovacions a la memòria `canvi_nom`.
 * ⚠️ `app.json` (nom de l'app, permís d'ubicació) i les icones PNG no segueixen
 * aquest interruptor: es canvien a mà el dia que es decideixi.
 */
export const BRAND: 'oponex' | 'opodelta' | 'opovers' = 'opovers';   // 03/12: Pau tria Opovers

/** Nom visible de la marca, per als textos («Entra al meu Torn… a Opovers»). */
export const BRAND_NAME = BRAND === 'opovers' ? 'Opovers' : BRAND === 'opodelta' ? 'OpoDelta' : 'OpoNex';
