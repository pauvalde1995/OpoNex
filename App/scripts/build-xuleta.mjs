// Genera `src/features/study/xuletaData.ts` a partir de `OPOVAULT/.../01_Temario/_Xuleta.md`.
//
//   npm run xuleta
//
// · Les fórmules ($…$) es converteixen a MathML amb KaTeX AQUÍ, en generar: l'app no porta
//   KaTeX ni fonts, i el navegador (web, WebView d'Android i iOS) pinta MathML de sèrie.
// · Un LaTeX mal escrit ATURA el build amb la línia: és la validació de sintaxi.
// · Les dades van dins l'app (no a Supabase): la xuleta canvia poc i així funciona sense xarxa.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';

const here = dirname(fileURLToPath(import.meta.url));
const SRC = resolve(here, '../../OPOVAULT/Bombers_GENE/01_Temario/_Xuleta.md');
const OUT = resolve(here, '../src/features/study/xuletaData.ts');

const CATS = new Set(['formules', 'propietats', 'unitats']);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

let lineNo = 0;
function tex(src, display) {
  // «·» (unitats com L·atm): dins de \text{} KaTeX no l'accepta → es parteix el text
  src = src
    .replace(/\\text\{([^}]*)\}/g, (_, t) => `\\text{${t.replace(/·/g, '}{\\cdot}\\text{')}}`)
    .replace(/·/g, '{\\cdot}');
  try {
    return katex.renderToString(src, { output: 'mathml', displayMode: display, throwOnError: true, strict: 'ignore' });
  } catch (e) {
    throw new Error(`_Xuleta.md:${lineNo}: LaTeX invàlid «${src}» → ${e.message}`);
  }
}

// Text en línia: $…$ → MathML · **x** → <b> · ⚑ → marca «fora del manual»
function inline(s) {
  const math = [];
  let t = s.replace(/\$([^$]+)\$/g, (_, m) => { math.push(tex(m, false)); return `\u0000${math.length - 1}\u0000`; });
  t = esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/⚑\s*/g, '<span class="fm" title="No surt al manual 2026">⚑</span>')
    .replace(/\s*❗/g, '<span class="dubte" title="Aquesta dada pot no ser correcta">!</span>');
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => math[Number(i)]);
}
const plain = s => s.replace(/\$([^$]+)\$/g, '$1').replace(/\\[a-z]+/gi, ' ').replace(/[{}\\^_*⚑❗]/g, ' ').replace(/\s+/g, ' ');

function tableHtml(rows) {
  const cells = rows.map(r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim()));
  const [head, , ...body] = cells;
  const flagged = r => r.some(c => c.startsWith('⚑'));
  const th = head.map(c => `<th>${inline(c)}</th>`).join('');
  // ⚑ a l'inici d'una cel·la → la marca va DARRERE del text (davant, en una cel·la estreta,
  // quedava sola en una línia)
  const cell = c => (c.startsWith('⚑') ? `${inline(c.slice(1).trim())}<span class="fm" title="No surt al manual 2026">⚑</span>` : inline(c));
  const tb = body.map(r => `<tr${flagged(r) ? ' class="annex"' : ''}>${r.map((c, i) => (i === 0 ? `<th scope="row">${cell(c)}</th>` : `<td>${cell(c)}</td>`)).join('')}</tr>`).join('');
  return `<div class="tw"><table><thead><tr>${th}</tr></thead><tbody>${tb}</tbody></table></div>`;
}

const lines = readFileSync(SRC, 'utf8').split('\n');
const items = [];
let materia = null, tema = null, cur = null, buf = [], table = [];
const flushTable = () => { if (table.length) { buf.push(tableHtml(table)); table = []; } };
const flushItem = () => {
  flushTable();
  if (cur) { cur.html = buf.join(''); items.push(cur); }
  cur = null; buf = [];
};

let inFront = false;
for (let i = 0; i < lines.length; i++) {
  lineNo = i + 1;
  const l = lines[i];
  if (i === 0 && l === '---') { inFront = true; continue; }
  if (inFront) { if (l === '---') inFront = false; continue; }

  let m;
  if ((m = l.match(/^## (.+?)\s*\{T(\d+)\}\s*$/))) { flushItem(); materia = m[1]; tema = Number(m[2]); continue; }
  if ((m = l.match(/^### (.+?)\s*\{(\w+)(?:\s+(.*?))?\}\s*$/))) {
    flushItem();
    const [, rawTitle, cat, ref = ''] = m;
    if (!CATS.has(cat)) throw new Error(`_Xuleta.md:${lineNo}: categoria desconeguda «${cat}»`);
    const t = ref.match(/T(\d+)/);
    const cita = ref.match(/§\s*([\d.]+)/);
    const annex = rawTitle.includes('⚑') || /annex/i.test(ref);
    const titol = rawTitle.replace('⚑', '').trim();
    cur = {
      key: `${tema}-${items.length}`, tema: t ? Number(t[1]) : tema, materia, titol, cat,
      cita: cita ? cita[1].replace(/\.$/, '') : null, annex, html: '', search: '',
    };
    cur.search = plain(`${materia} ${titol}`);
    continue;
  }
  if (!cur) continue;
  if (l.startsWith('|')) { table.push(l); cur.search += ' ' + plain(l.replace(/\|/g, ' ')); continue; }
  flushTable();
  if (l.startsWith('> ')) {
    // notes de més d'una línia: s'ajunten
    let note = l.slice(2);
    while (lines[i + 1]?.startsWith('> ')) { i++; note += ' ' + lines[i].slice(2); }
    buf.push(`<p class="note">${inline(note)}</p>`);
    cur.search += ' ' + plain(note);
  } else if (l.trim()) {
    buf.push(`<p>${inline(l)}</p>`);
    cur.search += ' ' + plain(l);
  }
}
flushItem();

for (const it of items) {
  it.search = it.search.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  if (!it.html) throw new Error(`Bloc buit: ${it.titol}`);
}

const out = `// ⚠️ GENERAT per \`scripts/build-xuleta.mjs\` des de \`OPOVAULT/Bombers_GENE/01_Temario/_Xuleta.md\`.
// No editar a mà: editar el .md i \`npm run xuleta\`.
import type { XuletaItem } from './xuletaService';

export const XULETA: XuletaItem[] = ${JSON.stringify(items, null, 1)};
`;
writeFileSync(OUT, out);
const by = c => items.filter(i => i.cat === c).length;
console.log(`✅ ${items.length} blocs (fórmules ${by('formules')} · propietats ${by('propietats')} · unitats ${by('unitats')}) → ${OUT}`);
