import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, alpha } from '@/core/theme/colors';

// Renderizador de markdown MÍNIMO, hecho a medida del vault.
//
// 🔴 Por qué propio y no una librería: lo que más hay en el temario son TABLAS
// (305 líneas de tabla solo en el T9), y las librerías de markdown para React
// Native las pintan mal o no las pintan. El formato del vault, además, es fijo
// y conocido, así que soportar su subconjunto exacto es menos código que pelear
// con una dependencia genérica.
//
// Subconjunto soportado, que es TODO lo que usan los 34 temas:
//   · párrafos con **negrita**, *cursiva* y `codi`
//   · listas `-` y `1.` (un nivel, con sangría)
//   · tablas `| a | b |` con su fila de separación
//   · citas `> texto`
//   · reglas `---`
//   · bloques de código ``` (fórmulas)
//
// Lo que NO soporta a propósito: imágenes y enlaces `[[wiki]]` del vault, que
// dentro de la app no llevan a ningún sitio. Los `[[…]]` se limpian a texto.

type Block =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'quote'; text: string }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'code'; text: string }
  | { kind: 'hr' };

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
      out.push({ kind: 'quote', text: cleanInline(body.join(' ').trim()) });
      continue;
    }

    if (/^[-*+]\s+/.test(t)) {
      flushPara(para); para = [];
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(cleanInline(lines[i].trim().replace(/^[-*+]\s+/, '')));
        i++;
      }
      out.push({ kind: 'ul', items });
      continue;
    }

    if (/^\d+[.)]\s+/.test(t)) {
      flushPara(para); para = [];
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        items.push(cleanInline(lines[i].trim().replace(/^\d+[.)]\s+/, '')));
        i++;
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

// ── Texto con formato ──────────────────────────────────────────────────────
// Se parte por los marcadores y se reconstruye con <Text> anidados. Anidar es
// lo que permite que la negrita respete el tamaño y el color de quien la
// contiene, sin repetir la fuente en cada trozo.
const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;

function Inline({ text, style }: { text: string; style?: object }) {
  const parts = useMemo(() => text.split(INLINE).filter(Boolean), [text]);
  return (
    <>
      {parts.map((p, k) => {
        if (p.startsWith('**') && p.endsWith('**')) {
          return <Text key={k} style={[style, s.bold]}>{p.slice(2, -2)}</Text>;
        }
        if (p.startsWith('`') && p.endsWith('`')) {
          return <Text key={k} style={[style, s.code]}>{p.slice(1, -1)}</Text>;
        }
        if (p.startsWith('*') && p.endsWith('*') && p.length > 2) {
          return <Text key={k} style={[style, s.italic]}>{p.slice(1, -1)}</Text>;
        }
        return <Text key={k} style={style}>{p}</Text>;
      })}
    </>
  );
}

export function Markdown({ source }: { source: string }) {
  const blocks = useMemo(() => parseBlocks(source), [source]);

  return (
    <View style={s.wrap}>
      {blocks.map((b, k) => {
        switch (b.kind) {
          case 'p':
            return <Text key={k} style={s.p}><Inline text={b.text} style={s.p} /></Text>;

          case 'ul':
          case 'ol':
            return (
              <View key={k} style={s.list}>
                {b.items.map((it, j) => (
                  <View key={j} style={s.li}>
                    <Text style={s.bullet}>{b.kind === 'ol' ? `${j + 1}.` : '·'}</Text>
                    <Text style={s.liText}><Inline text={it} style={s.liText} /></Text>
                  </View>
                ))}
              </View>
            );

          case 'quote':
            return (
              <View key={k} style={s.quote}>
                <Text style={s.quoteText}><Inline text={b.text} style={s.quoteText} /></Text>
              </View>
            );

          case 'code':
            return (
              <View key={k} style={s.codeBlock}>
                <Text style={s.codeText}>{b.text}</Text>
              </View>
            );

          case 'hr':
            return <View key={k} style={s.hr} />;

          case 'table':
            // ⚠️ La tabla scrollea EN HORIZONTAL dentro de su caja. Sin esto,
            // una tabla de 5 columnas desborda la pantalla y empuja el ancho
            // de todo el tema. Las columnas van a ancho fijo porque en RN no
            // hay `table-layout`: repartir a ojo deja textos partidos en
            // vertical, letra por letra.
            return (
              <ScrollView key={k} horizontal showsHorizontalScrollIndicator={false} style={s.tableScroll}>
                <View style={s.table}>
                  <View style={[s.tr, s.trHead]}>
                    {b.head.map((c, j) => (
                      <Text key={j} style={[s.td, s.th]} numberOfLines={3}><Inline text={c} style={s.th} /></Text>
                    ))}
                  </View>
                  {b.rows.map((row, j) => (
                    <View key={j} style={[s.tr, j % 2 ? s.trAlt : null]}>
                      {row.map((c, m) => (
                        <Text key={m} style={s.td}><Inline text={c} style={s.td} /></Text>
                      ))}
                    </View>
                  ))}
                </View>
              </ScrollView>
            );
        }
      })}
    </View>
  );
}

const COL_W = 148;   // ancho de columna; 2 columnas caben justas en un móvil

const s = StyleSheet.create({
  wrap: { gap: 9 },

  p:      { fontFamily: 'Barlow-Regular', fontSize: 14.5, lineHeight: 21, color: Colors.textSecondary },
  bold:   { fontFamily: 'Barlow-SemiBold', color: Colors.textPrimary },
  italic: { fontStyle: 'italic' },
  code:   { fontFamily: 'Barlow-Medium', color: Colors.teal },

  list:    { gap: 4 },
  li:      { flexDirection: 'row', gap: 8, paddingLeft: 2 },
  bullet:  { fontFamily: 'Barlow-SemiBold', fontSize: 14, lineHeight: 21, color: Colors.textDim, minWidth: 14 },
  liText:  { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 14.5, lineHeight: 21, color: Colors.textSecondary },

  quote:     { borderLeftWidth: 2, borderLeftColor: Colors.teal, paddingLeft: 11, paddingVertical: 2 },
  quoteText: { fontFamily: 'Barlow-Regular', fontSize: 14, lineHeight: 20, color: Colors.textDim },

  codeBlock: { backgroundColor: Colors.surfaceSunken, borderRadius: 9, padding: 11 },
  codeText:  { fontFamily: 'Barlow-Medium', fontSize: 13.5, lineHeight: 20, color: Colors.textSecondary },

  hr: { height: 1, backgroundColor: Colors.divider, marginVertical: 3 },

  tableScroll: { borderRadius: 9, backgroundColor: Colors.surfaceSunken },
  table:       { padding: 2 },
  tr:          { flexDirection: 'row' },
  trHead:      { borderBottomWidth: 1, borderBottomColor: Colors.divider },
  trAlt:       { backgroundColor: alpha(Colors.teal, 0.04) },
  td:          { width: COL_W, paddingHorizontal: 9, paddingVertical: 7, fontFamily: 'Barlow-Regular', fontSize: 13, lineHeight: 18, color: Colors.textSecondary },
  th:          { fontFamily: 'Barlow-SemiBold', fontSize: 12.5, color: Colors.textDim },
});
