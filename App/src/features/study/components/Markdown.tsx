import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, type StyleProp, type TextStyle } from 'react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { splitSentences, type KeySpot } from '../keyPhrase';
import { parseBlocks } from '../markdownBlocks';
export { parseBlocks };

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

// El parser és a `../markdownBlocks.ts` (pur, sense React: el fa servir també `keyPhrase`).

// ── Texto con formato ──────────────────────────────────────────────────────
// Se parte por los marcadores y se reconstruye con <Text> anidados. Anidar es
// lo que permite que la negrita respete el tamaño y el color de quien la
// contiene, sin repetir la fuente en cada trozo.
const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;

function Inline({ text, style }: { text: string; style?: StyleProp<TextStyle> }) {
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

// Text amb UNA frase marcada (la frase clau d'una pregunta). Les altres frases
// es pinten igual que sempre; la marcada porta fons de retolador.
function Marked({ text, style, sentence }: { text: string; style: StyleProp<TextStyle>; sentence?: number }) {
  if (sentence === undefined) return <Inline text={text} style={style} />;
  return (
    <>
      {splitSentences(text).map((t, j) => (
        j === sentence
          ? <Text key={j} style={[style, s.hl]}><Inline text={t} style={[style, s.hlText]} /></Text>
          : <Inline key={j} text={t} style={style} />
      ))}
    </>
  );
}

type Props = {
  source: string;
  // Frase clau a marcar (`findKeySpot`) i on queda, per fer-hi scroll
  spot?: KeySpot | null;
  onSpotLayout?: (y: number) => void;
};

export function Markdown({ source, spot, onSpotLayout }: Props) {
  const blocks = useMemo(() => parseBlocks(source), [source]);
  const at = (k: number) => spot?.block === k;
  const report = (k: number) => at(k) && onSpotLayout
    ? { onLayout: (e: { nativeEvent: { layout: { y: number } } }) => onSpotLayout(e.nativeEvent.layout.y) }
    : {};

  return (
    <View style={s.wrap}>
      {blocks.map((b, k) => {
        switch (b.kind) {
          case 'p':
            return (
              <Text key={k} style={s.p} {...report(k)}>
                <Marked text={b.text} style={s.p} sentence={at(k) ? spot?.sentence : undefined} />
              </Text>
            );

          case 'ul':
          case 'ol':
            return (
              <View key={k} style={s.list} {...report(k)}>
                {b.items.map((it, j) => (
                  <View key={j} style={s.li}>
                    <Text style={s.bullet}>{b.kind === 'ol' ? `${j + 1}.` : '·'}</Text>
                    <Text style={s.liText}>
                      <Marked text={it} style={s.liText}
                        sentence={at(k) && spot?.item === j ? spot?.sentence : undefined} />
                    </Text>
                  </View>
                ))}
              </View>
            );

          case 'quote':
            return (
              <View key={k} style={[s.quote, b.tone === 'warn' && s.quoteWarn, b.tone === 'plus' && s.quotePlus]} {...report(k)}>
                <Text style={[s.quoteText, b.tone && s.quoteTextTone]}>
                  <Marked text={b.text} style={[s.quoteText, b.tone && s.quoteTextTone]} sentence={at(k) ? spot?.sentence : undefined} />
                </Text>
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
              <ScrollView key={k} horizontal showsHorizontalScrollIndicator={false} style={s.tableScroll} {...report(k)}>
                <View style={s.table}>
                  <View style={[s.tr, s.trHead]}>
                    {b.head.map((c, j) => (
                      <Text key={j} style={[s.td, s.th]} numberOfLines={3}><Inline text={c} style={s.th} /></Text>
                    ))}
                  </View>
                  {b.rows.map((row, j) => (
                    <View key={j} style={[s.tr, j % 2 ? s.trAlt : null, at(k) && spot?.item === j && s.hl]}>
                      {row.map((c, m) => (
                        <Text key={m} style={[s.td, at(k) && spot?.item === j && s.hlText]}>
                          <Inline text={c} style={[s.td, at(k) && spot?.item === j && s.hlText]} />
                        </Text>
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
  // ⚠️ discrepància/errada del temari oficial: ambre (el «notable», no el vermell
  // d'error — no alarmar) amb un tint de fons perquè es vegi en passar.
  quoteWarn: { borderLeftColor: Colors.amber, backgroundColor: alpha(Colors.amber, 0.08), borderRadius: 6, paddingVertical: 7, paddingRight: 10 },
  // ➕ complement fora del manual
  quotePlus: { borderLeftColor: Colors.blueLight, backgroundColor: alpha(Colors.blueLight, 0.07), borderRadius: 6, paddingVertical: 7, paddingRight: 10 },
  quoteTextTone: { color: Colors.textSecondary },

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

  // Frase clau: fons de retolador ÀMBAR, no teal — la secció ja va tenyida de
  // teal i un segon teal no es distingiria. Text en blanc perquè salti a la vista.
  hl:     { backgroundColor: alpha(Colors.amber, 0.3), borderRadius: 3 },
  hlText: { color: Colors.textPrimary },
});
