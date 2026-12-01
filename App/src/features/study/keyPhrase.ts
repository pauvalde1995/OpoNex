import { parseBlocks } from './markdownBlocks';

// Frase clau d'una secció del temari (Pau, 01/12/2026): en obrir el temari des
// d'una pregunta, la secció sortia marcada però costava trobar-hi la dada.
//
// Sense IA i sense preprocés: es busca la frase (o fila de taula) que comparteix
// més paraules «amb pes» amb la resposta correcta (pes 3) i l'explicació (pes 1).
// Els números pesen sempre: sovint SÓN la dada («1.000 °C», «30 dies»).
// Si cap frase arriba al mínim, no es marca res: millor res que una frase equivocada.

export type KeySpot = {
  block: number;                 // índex del bloc de `parseBlocks`
  item?: number;                 // ítem de llista o fila de taula
  sentence?: number;             // frase dins del text (p, li, quote)
};

const STOP = new Set([
  'aquest', 'aquesta', 'aquests', 'aquestes', 'amb', 'per', 'perque', 'pero', 'com', 'que', 'quan',
  'entre', 'sobre', 'sense', 'tambe', 'nomes', 'molt', 'tota', 'totes', 'tots', 'cada', 'altre',
  'altra', 'altres', 'seva', 'seus', 'seves', 'aixo', 'segons', 'sempre', 'pot', 'poden', 'son',
  'esta', 'estan', 'hi', 'ha', 'han', 'una', 'uns', 'unes', 'dels', 'les', 'els', 'des', 'fins',
  'correcta', 'incorrecta', 'resposta', 'opcio', 'tema', 'temari',
]);

const norm = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/\*\*|`|\*/g, '').replace(/(\d)[.\s](\d{3})/g, '$1$2');

function tokens(s: string): string[] {
  return norm(s).split(/[^a-z0-9·,]+/)
    .map(t => t.replace(/^[,·]+|[,·]+$/g, ''))
    .filter(t => /\d/.test(t) || (t.length >= 4 && !STOP.has(t)));
}

/**
 * Parteix un text en frases sense trencar mai un `**…**` per la meitat
 * (el renderitzador mostraria els asteriscos).
 */
export function splitSentences(text: string): string[] {
  const out: string[] = [];
  let cur = '';
  let bold = false;
  let paren = 0;   // dins d'un parèntesi no es talla: «(perfil I, H o U; edificis…)»
  for (let i = 0; i < text.length; i++) {
    if (text.startsWith('**', i)) { bold = !bold; cur += '**'; i++; continue; }
    if (text[i] === '(') paren++;
    if (text[i] === ')') paren = Math.max(0, paren - 1);
    cur += text[i];
    const end = /[.;:!?]/.test(text[i]) && text[i + 1] === ' ' && !bold && paren === 0
      && !/\d/.test(text[i - 1] ?? '');   // «art. 3», «1.000» no tallen
    if (end) { out.push(cur); cur = ''; }
  }
  if (cur.trim()) out.push(cur);
  return out;
}

export function findKeySpot(cos: string, answer: string, explanation = ''): KeySpot | null {
  const weights = new Map<string, number>();
  for (const t of tokens(explanation)) weights.set(t, 1);
  for (const t of tokens(answer)) weights.set(t, 3);
  if (!weights.size) return null;

  let best: { spot: KeySpot; score: number } | null = null;
  const consider = (text: string, spot: KeySpot) => {
    const seen = new Set(tokens(text));
    let score = 0;
    for (const [t, w] of weights) if (seen.has(t)) score += w;
    // Una frase llarguíssima ho conté tot: es penalitza una mica la llargada.
    const adj = score / Math.sqrt(Math.max(8, seen.size) / 8);
    if (!best || adj > best.score) best = { spot, score: adj };
  };

  parseBlocks(cos).forEach((b, block) => {
    switch (b.kind) {
      case 'p':
      case 'quote':
        splitSentences(b.text).forEach((t, sentence) => consider(t, { block, sentence }));
        break;
      case 'ul':
      case 'ol':
        b.items.forEach((it, item) =>
          splitSentences(it).forEach((t, sentence) => consider(t, { block, item, sentence })));
        break;
      case 'table':
        b.rows.forEach((row, item) => consider(row.join(' '), { block, item }));
        break;
    }
  });

  // Mínim 4 = un terme de la resposta + un de l'explicació (o 4 de l'explicació).
  // Calibrat amb les 2.247 preguntes amb cita (01/12/2026): en marca el 92 %.
  const found = best as { spot: KeySpot; score: number } | null;
  return found && found.score >= 4 ? found.spot : null;
}
