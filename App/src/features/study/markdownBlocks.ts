// Parser del markdown del temari → blocs. Pur (sense React) perquè el puguin
// fer servir el renderitzador (`components/Markdown.tsx`) i `keyPhrase.ts`.

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'quote'; text: string; tone?: QuoteTone }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'code'; text: string }
  | { kind: 'hr' };

// To d'una cita, segons el seu primer caràcter (convenció del vault, 09/12/2026):
//   ⚠️ → avís (discrepància o errada del temari oficial) · ➕ → complement fora del manual
export type QuoteTone = 'warn' | 'plus';

function quoteTone(text: string): QuoteTone | undefined {
  if (text.startsWith('⚠')) return 'warn';
  if (text.startsWith('➕')) return 'plus';
  return undefined;
}

const WIKI = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g;

function cleanInline(s: string): string {
  // Los enlaces del vault se quedan en su texto: `[[T09_Fisica|Física]]` → Física
  return s.replace(WIKI, (_, t) => String(t).split('/').pop() || t);
}

function splitRow(line: string): string[] {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
}

const SEP_ROW = /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/;

export function parseBlocks(src: string): Block[] {
  const lines = src.split('\n');
  const out: Block[] = [];
  let i = 0;

  const flushPara = (buf: string[]) => {
    if (buf.length) out.push({ kind: 'p', text: cleanInline(buf.join(' ').trim()) });
  };

  let para: string[] = [];

  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();

    // bloque de código (fórmulas del temario)
    if (t.startsWith('```')) {
      flushPara(para); para = [];
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) { body.push(lines[i]); i++; }
      i++;
      out.push({ kind: 'code', text: body.join('\n') });
      continue;
    }

    // tabla: una fila `| … |` seguida de la de separación
    if (t.startsWith('|') && i + 1 < lines.length && SEP_ROW.test(lines[i + 1].trim())) {
      flushPara(para); para = [];
      const head = splitRow(t).map(cleanInline);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitRow(lines[i]).map(cleanInline));
        i++;
      }
      out.push({ kind: 'table', head, rows });
      continue;
    }

    if (!t) { flushPara(para); para = []; i++; continue; }

    if (/^(-{3,}|\*{3,})$/.test(t)) {
      flushPara(para); para = [];
      out.push({ kind: 'hr' });
      i++; continue;
    }

    if (t.startsWith('>')) {
      flushPara(para); para = [];
      const body: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        // `> [!warning] Títol` → se queda el título; el tipo de callout no se pinta
        body.push(lines[i].trim().replace(/^>\s?/, '').replace(/^\[!\w+\]\s*/, ''));
        i++;
      }
      const text = cleanInline(body.join(' ').trim());
      out.push({ kind: 'quote', text, tone: quoteTone(text) });
      continue;
    }

    if (/^[-*+]\s+/.test(t)) {
      flushPara(para); para = [];
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        let item = lines[i].trim().replace(/^[-*+]\s+/, '');
        i++;
        // Línia de continuació (sagnada) del mateix punt: el vault parteix els
        // punts llargs en dues línies, i sense això la 2a sortia com un paràgraf.
        while (i < lines.length && /^\s+\S/.test(lines[i]) && !/^\s*[-*+]\s+/.test(lines[i])) {
          item += ' ' + lines[i].trim();
          i++;
        }
        items.push(cleanInline(item));
      }
      out.push({ kind: 'ul', items });
      continue;
    }

    if (/^\d+[.)]\s+/.test(t)) {
      flushPara(para); para = [];
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        let item = lines[i].trim().replace(/^\d+[.)]\s+/, '');
        i++;
        // Línia de continuació (sagnada) del mateix punt: el vault parteix els
        // punts llargs en dues línies, i sense això la 2a sortia com un paràgraf.
        while (i < lines.length && /^\s+\S/.test(lines[i]) && !/^\s*\d+[.)]\s+/.test(lines[i])) {
          item += ' ' + lines[i].trim();
          i++;
        }
        items.push(cleanInline(item));
      }
      out.push({ kind: 'ol', items });
      continue;
    }

    para.push(t);
    i++;
  }
  flushPara(para);
  return out;
}
