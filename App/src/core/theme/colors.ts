// Paleta OpoNex — Ocean Midnight, escala PETROLI VIU (19/09/2026)
//
// 🔴 El fondo NO se toca: sigue siendo #020B18. Lo que cambió son las
// superficies que van encima. Motivo medido: la caja estaba a **1,07** de
// contraste con el fondo, y por debajo de 1,2 el ojo no separa dos superficies
// — con el móvil a poco brillo, las cajas literalmente no se veían.
//
// Las superficies son PETROLI (tono 198°, tirando a cian) en vez del azul del
// fondo (215°). Elegido sobre seis candidatos: es el que queda a solo 30° del
// teal del acento, así que la familia se lee unida en vez de como dos azules
// distintos.
//
// 19/09: dentro de ese tono, Pau eligió la variante **VIU** (misma escalera de
// luminancia, +16 de saturación) sobre otras cinco. No es cosmético: separa más
// del fondo que la anterior — surface 1,52 → **1,58** y raised 1,89 → **1,99** —
// y con más saturación la caja se lee como un material en vez de como un gris
// azulado lavado.
//
// Y los tres grises apagados suben un punto: al saturar la caja, el texto
// perdía ~0,25 de contraste y `textMuted` caía a 4,49, por debajo del mínimo
// legible de 4,5. Ahora van a 5,1 / 4,8 / 3,5 sobre `surfaceRaised`, que es
// justo donde estaban antes.
//
// ⚠️ Regla que costó una tarde: **ningún azul se escribe a mano en un
// componente.** Todo sale de aquí o de `temariTheme.ts` (que a su vez deriva de
// aquí). Cada hex suelto se queda descolgado en el siguiente cambio de paleta.

// 🔄 10/12/2026 — PROVA B (Pau, Inici · 3 proves, `App/.design/inici_proves.html`): tot
// un esglaó més fosc i menys cian, entre el VIU i l'opció «Net». Mesurat: surface/fons
// 1,58 → 1,35 (encara > 1,2), raised/fons 1,99 → 1,63; els textos hi GUANYEN contrast
// (textMuted sobre raised 4,76 → 5,63; textVeryMuted 3,49 → 4,12).
export const Colors = {
  bgDark:       '#03101C',   // fondo principal (10/12/2026: era #020B18 — prova B de Pau)
  bgBreak:      '#081A25',   // fondo del DESCANSO en /focus — mismo tono, un
                             // peldaño por encima del fondo. ⚠️ Queda a 1,06:
                             // se nota porque el cambio es en el tiempo, no
                             // porque las dos superficies convivan.
  surface:      '#0B2E3F',   // tarjetas / inputs (10/12/2026: era #0C384B)
  surfaceRaised:'#0F3C52',   // caja elevada SIN borde (opciones de test) — el
                             // relieve lo da el tono, no una línea
  surfaceSunken:'#061B27',   // hueco DENTRO de una caja elevada (chip de lletra,
                             // camp de comentari): más oscuro que el fondo
  divider:      '#13445C',   // separadores — visibles sobre la caja
  border:       '#164A61',   // bordes — definen el canto de la caja
  borderActive: '#0090C8',   // bordes activos / focus

  blue:         '#0090C8',   // cyan — Fit, CTAs, active states
  blueLight:    '#5CC8F2',   // azul CLARO para texto/iconos sobre un tinte azul:
                             // `blue` sobre su propio 10 % se queda en 4,06
  teal:         '#00D4A8',   // turquoise — Study, progress, done states
  navy:         '#0A3A6B',   // deep blue — fondos de cards

  orange:       '#E8651A',   // acento Fit

  // ── Acción Study ────────────────────────────────────────────────────────
  // El verde de ARRANCAR (botón "Comença", barras de progreso, píldora de
  // sesión). NO es el teal: el teal informa (progreso, acierto), el verde
  // acciona. Vivía escrito a mano en 23 ficheros como `const PRIMARY`.
  green:        '#1D9E75',   // CTA y rellenos de progreso
  greenLight:   '#22B083',   // "de sucre" — la tirada que no cuenta
  onGreen:      '#04342C',   // texto e iconos SOBRE el verde (era PRIMARY_TEXT)

  // ── Semánticos ──────────────────────────────────────────────────────────
  // Compartidos por Fit y Study: una respuesta correcta y una serie cumplida
  // son el mismo verde, y un error es el mismo rojo en toda la app.
  success:      '#22C55E',
  error:        '#EF4444',
  parcSurface:  '#F2C4CB',   // fons SÒLID, rosa CLAR (Pau, 27/11/2026)   // fons SÒLID de la caixa del Parc (rosa-vermell fosc, sense transparència)
  parcBorder:   '#E29AA6',
  parcInk:      '#7A1626',   // vermell fosc: nom del Parc i icones sobre el rosa clar
  parcInkSoft:  '#9E2B3B',   // vermell fosc més suau: «PARC» i el poble
  parc:         '#F2A1A8',   // vermell de bombers tirant a ROSA clar, subtil (caixa del Parc — Pau, 27/11/2026). Mai per errors
  onSuccess:    '#04240F',   // texto/icono sobre `success` (chip de la correcta)
  onError:      '#2A0606',   // texto/icono sobre `error` (chip de la fallada)
  gold:         '#F0B429',   // excel·lent · racha del dashboard
  amber:        '#F5B833',   // notable — a propósito CERCA del oro: el salto
                             // lo marcan el icono y la duración, no el color

  textPrimary:   '#CAF0F8',  // ice — titulares y texto principal
  textSecondary: '#9CE4F2',  // cian claro
  textDim:       '#96C0D9',  // denominadores y etiquetas secundarias
  textMuted:     '#93B9CE',  // azul medio
  textVeryMuted: '#7B9EB2',  // placeholders — jerarquía baja a propósito
} as const;

/**
 * Tinte de un token: `alpha(Colors.green, 0.12)` → `rgba(29,158,117,0.12)`.
 *
 * Existe porque los tintes estaban escritos a mano en rgba() por toda la app:
 * al cambiar un acento se quedaban con el color viejo, y nadie lo veía hasta
 * que dos superficies del mismo "color" ya no coincidían. Acepta #RRGGBB.
 */
export function alpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/** Barreja OPACA de dos colors #RRGGBB (t = pes de `b`). Per tintar una caixa sense
 *  que el fons de sota hi traspassi (alpha() deixaria veure el bgDark) — 10/12/2026 */
export function mix(a: string, b: string, t: number): string {
  const p = (h: string) => parseInt(h.slice(1), 16);
  const [x, y] = [p(a), p(b)];
  const c = (sh: number) => Math.round(((x >> sh) & 255) * (1 - t) + ((y >> sh) & 255) * t);
  return `#${((c(16) << 16) | (c(8) << 8) | c(0)).toString(16).padStart(6, '0')}`;
}

/**
 * Tinta legible SOBRE un color sólido: devuelve el extremo (fondo o texto
 * claro) que más contrasta con él.
 *
 * Existe para los colores que NO son de la paleta: los de cada bloc del temari
 * van del violeta claro al morado oscuro, así que ninguna tinta fija sirve para
 * los nueve. Medido: con esto todos quedan entre 5,0 y 5,8 de contraste.
 */
export function inkOn(hex: string): string {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16) / 255)
    .map(v => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // El umbral sale de igualar los dos contrastes contra bgDark y textPrimary.
  return l > 0.18 ? Colors.bgDark : Colors.textPrimary;
}

export const FitColors = {
  background:    Colors.bgDark,
  surface:       Colors.surface,
  accent:        Colors.orange,
  accentMuted:   'rgba(232,101,26,0.12)',
  text:          Colors.textPrimary,
  textSecondary: Colors.textMuted,
  border:        Colors.border,
  success:       Colors.success,
  error:         Colors.error,
  // Tinte SUTIL por exercici de la prova física (bases 81/26). Se usan al 10 %
  // de fondo y en el icono; nunca como color de la nota (no alarmar).
  vegetacio:     '#7CC47F',   // verd fulla
  estructural:   '#E9A55A',   // brasa — más apagado que el naranja de Fit
  aquatic:       '#5CC8F2',   // = blueLight: aigua
} as const;

export const SharedColors = {
  white:       '#FFFFFF',
  black:       '#000000',
  transparent: 'transparent',
} as const;

// Cascos de les categories (Pau, 30/11/2026): groc Bomber · vermell Caporal · blau Sergent ·
// gris Oficial · blanc Inspector. Són els colors REALS del cos, no una escala de la paleta
export const HelmetColors = {
  groc:    '#F2C230',
  vermell: '#E03A3E',
  blau:    '#3D7BE0',
  gris:    '#9AA8B5',
  blanc:   '#F4F7FA',
} as const;
