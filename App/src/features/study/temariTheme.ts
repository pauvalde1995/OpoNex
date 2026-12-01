import { Colors, alpha } from '@/core/theme/colors';

// Paleta local de la pantalla de Temari / selector de temas.
//
// ⚠️ Nació como PRUEBA con su propio azul. Desde el cambio a la escala petroli
// (06/09/2026) ya NO inventa colores: deriva de `@/core/theme/colors` para que
// esta pantalla no vuelva a separarse del resto. Lo único propio es la jerarquía
// de tres capas, que aquí tiene un nivel más que en el theme global.
//
// Jerarquía de 3 capas:  fondo (bg) → card → box de color de familia.
// Acentos (verde #1D9E75 / texto #04342C, ámbar #F5A623) NO viven aquí: se
// mantienen como están.
export const TEMARI = {
  bg:        Colors.bgDark,         // fondo de pantalla
  card:      Colors.surface,        // tarjeta / card (card inferior "El teu progrés")
  surface:   Colors.surface,        // card superior "Crea el teu test"
  elevated:  Colors.surfaceRaised,  // superficies elevadas sobre `card`
  elevated2: Colors.surfaceSunken,  // chips/inputs HUNDIDOS dentro de la card
  border:    Colors.border,         // borde sutil de cards y track de barras
  fill:      Colors.green,  // relleno de barras de progreso (acento, sin cambio)
  segment:   alpha(Colors.green, 0.12),  // pill seleccionada del segmented (tinte verde del acento Study, sin borde)
} as const;

// Forma del override de superficie para los componentes genéricos
// (SegmentedControl, Dropdown) que por defecto usan el theme global.
export type SurfaceOverride = {
  recessed: string;   // fondo recesado (track del segmented / nada)
  field: string;      // fondo de campo/botón elevado
  raised: string;     // superficie de menú flotante / pill activa
  border: string;     // borde sutil
};

// Override concreto de temari listo para pasar por props (sobre `TEMARI.card`).
export const TEMARI_SURFACE: SurfaceOverride = {
  recessed: TEMARI.bg,
  field:    TEMARI.elevated,
  raised:   TEMARI.card,
  border:   TEMARI.border,
};

// Variante con los campos HUNDIDOS en vez de elevados: conserva la jerarquía
// cuando el contenedor ya es una card.
export const TEMARI_SURFACE_DEEP: SurfaceOverride = {
  recessed: TEMARI.bg,
  field:    TEMARI.elevated2,
  raised:   TEMARI.card,
  border:   TEMARI.border,
};
