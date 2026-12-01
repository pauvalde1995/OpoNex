// Frases que acompanyen el rellotge de la pantalla de foc. Substitueixen el text
// tècnic ("comptant amunt", "treball · cicle 2 de 4"): el cicle ja es llegeix a
// les barres de progrés, així que aquesta línia s'aprofita per empènyer.
//
// ⚠️ PROVISIONAL — llista curta per veure com queda. Ampliar-la aquí.
// Roten cada ROTATE_SECS perquè no cansin durant una sessió llarga.

export const ROTATE_SECS = 45;

export const WORK_PHRASES = [
  'La plaça no s\'espera. Tu tampoc.',
  'Cada minut aquí és un minut menys de dubte.',
  "Això que costa ara, l'examen t'ho tornarà.",
  'Ningú s\'ha penedit d\'una hora ben estudiada.',
  'El temari no s\'aprèn: es desgasta.',
  'Avui competeixes amb el teu jo d\'ahir.',
  'Segueix. Just aquí és on la gent ho deixa.',
  'La constància guanya al talent quan el talent no estudia.',
];

export const BREAK_PHRASES = [
  'Descansa de veritat. El cervell continua treballant.',
  'Aixeca\'t, beu aigua, mira lluny.',
  'El descans no és premi: és part del mètode.',
  'Deixa reposar el que acabes d\'aprendre.',
  'Torna sencer, no torna a mitges.',
];

// Tria determinista: mateixa frase mentre no passi ROTATE_SECS.
export function phraseFor(list: string[], elapsedSecs: number): string {
  if (list.length === 0) return '';
  return list[Math.floor(elapsedSecs / ROTATE_SECS) % list.length];
}
