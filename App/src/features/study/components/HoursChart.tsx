import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, alpha } from '@/core/theme/colors';
import type { Bucket, Granularity } from '../hoursLog';

const TEAL    = Colors.teal;
const CHART_H = 132;   // alto útil de las barras
const COL_W   = 30;    // ancho de columna — fijo, para que el scroll tenga sentido
const COL_GAP = 5;
const AXIS_W  = 26;    // eix Y fix, fora del scroll

// Sostre «rodó» de l'eix (1 · 2 · 5 × 10ⁿ), perquè les marques siguin números nets
function niceTop(v: number): number {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}
const fmtH = (h: number) => String(Math.round(h * 10) / 10).replace('.', ',');

// Text del període tocat: «dl. 14/12» · «Setmana del 7/12» · «desembre 2026»
function periodText(key: string, g: Granularity): string {
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  if (g === 'day')  return date.toLocaleDateString('ca-ES', { weekday: 'short', day: 'numeric', month: 'numeric' });
  if (g === 'week') return `Setmana del ${d}/${m}`;
  return date.toLocaleDateString('ca-ES', { month: 'long', year: 'numeric' });
}

// Volumen de estudio por periodo. Las barras se escalan contra el periodo MÁS alto
// de la ventana (no contra el objetivo): si no, una semana floja saldría plana y
// no se vería la forma. Los números que se enseñan son siempre los reales.
//
// Scroll lateral: caben más periodos de los que entran en pantalla. Arranca
// SIEMPRE a la derecha (el periodo actual), que es lo que el usuario quiere ver
// primero; el pasado se va a buscar hacia atrás.
//
// En vista semanal se dibuja además la línea del objetivo — ahí sí significa algo:
// la semana es la unidad en la que el objetivo está definido.
type Props = {
  buckets:     Bucket[];
  granularity: Granularity;
  goalHours:   number;
};

export function HoursChart({ buckets, granularity, goalHours }: Props) {
  const scrollRef = useRef<ScrollView | null>(null);
  // Tocar una barra → el detall a sota (Pau, 14/12/2026). Canviar de vista ho tanca
  const [sel, setSel] = useState<string | null>(null);
  useEffect(() => { setSel(null); }, [granularity]);
  const picked = buckets.find(b => b.key === sel) ?? null;

  // al cambiar de granularidad el contenido cambia de ancho: hay que volver al final
  useEffect(() => {
    const id = setTimeout(() => scrollRef.current?.scrollToEnd({ animated: false }), 0);
    return () => clearTimeout(id);
  }, [granularity, buckets.length]);

  const peak     = Math.max(...buckets.map(b => b.hours), 0);
  const showGoal = granularity === 'week' && goalHours > 0;
  const empty    = peak === 0;

  // sostre de l'eix: el pic (sense que l'objectiu surti del quadre), arrodonit
  const top   = niceTop(Math.max(peak, showGoal ? goalHours : 0, 1));
  const ticks = [top, top / 2, 0];
  const goalY = showGoal ? (goalHours / top) * CHART_H : 0;

  const contentW = buckets.length * COL_W + (buckets.length - 1) * COL_GAP;

  return (
    <View>
      <View style={s.row}>
      {/* Eix Y (Pau, 14/12/2026): sense ell les barres no deien quant era cada una */}
      <View style={[s.axis, { height: CHART_H }]}>
        {ticks.map(t => (
          <Text key={t} style={[s.tick, { bottom: (t / top) * CHART_H - 6 }]}>{fmtH(t)}h</Text>
        ))}
      </View>
      <ScrollView style={{ flex: 1 }}
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.scrollContent}
      >
        <View style={{ width: contentW }}>
          <View style={[s.plot, { height: CHART_H }]}>
            {ticks.map(t => <View key={t} style={[s.grid, { bottom: (t / top) * CHART_H }]} />)}
            {showGoal && (
              <View style={[s.goalLine, { bottom: goalY }]}>
                <Text style={s.goalTag}>{goalHours}h</Text>
              </View>
            )}

            {buckets.map(b => {
              const h = (b.hours / top) * CHART_H;
              // Barra partida (Pau, 24/11/2026): estudi (ple, a baix) + tests (clar, a dalt)
              const testH = b.hours > 0 ? (Math.min(b.testHours, b.hours) / b.hours) * Math.max(h, 3) : 0;
              return (
                <TouchableOpacity key={b.key} style={[s.col, sel !== null && sel !== b.key && { opacity: 0.35 }]}
                  activeOpacity={0.7} onPress={() => setSel(cur => (cur === b.key ? null : b.key))}
                  accessibilityLabel={`${b.label}: ${fmtH(b.hours)} hores`}>
                  <View
                    style={[
                      s.bar,
                      { height: Math.max(h, b.hours > 0 ? 3 : 2) },
                      b.hours === 0 && s.barEmpty,
                    ]}
                  >
                    {testH > 0 && <View style={[s.barTest, { height: testH }]} />}
                    {b.hours > 0 && <View style={s.barStudy} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={s.labels}>
            {buckets.map(b => (
              <View key={b.key} style={s.col}>
                <Text style={[s.label, b.isCurrent && s.labelNow]} numberOfLines={1}>{b.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      </View>

      {picked && (
        <View style={s.pick}>
          <Text style={s.pickWhen}>{periodText(picked.key, granularity)}</Text>
          <Text style={s.pickVal}>{fmtH(picked.hours)} h</Text>
          {picked.hours > 0 && (
            <Text style={s.pickSplit}>Estudi {fmtH(picked.hours - picked.testHours)} h · Test {fmtH(picked.testHours)} h</Text>
          )}
        </View>
      )}

      {empty
        ? <Text style={s.emptyText}>Encara no has registrat cap hora</Text>
        : (
          <View style={s.legend}>
            <View style={s.legendItem}><View style={[s.legendDot, { backgroundColor: TEAL }]} /><Text style={s.legendTxt}>Estudi</Text></View>
            <View style={s.legendItem}><View style={[s.legendDot, { backgroundColor: alpha(Colors.teal, 0.45) }]} /><Text style={s.legendTxt}>Test</Text></View>
          </View>
        )}
    </View>
  );
}

const s = StyleSheet.create({
  scrollContent: { paddingRight: 2 },
  row:   { flexDirection: 'row' },
  axis:  { width: AXIS_W, position: 'relative' },
  tick:  { position: 'absolute', right: 4, fontFamily: 'Barlow-Regular', fontSize: 9, lineHeight: 12, color: Colors.textMuted },
  grid:  { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: alpha(Colors.textMuted, 0.15) },

  pick:      { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', gap: 8, marginTop: 10, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 10, backgroundColor: Colors.surfaceSunken },
  pickWhen:  { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textSecondary },
  pickVal:   { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: TEAL },
  pickSplit: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },

  plot: { flexDirection: 'row', alignItems: 'flex-end', gap: COL_GAP },
  col:  { width: COL_W, alignItems: 'center', gap: 3 },

  // 24/11/2026: el color ja no marca el periode actual (ho fan el valor i l'etiqueta):
  // ara diu QUÈ és — estudi ple, tests clar, com la barra de PROGRÉS
  // Dos trossos (el de tests és translúcid: damunt del teal sòlid no es veuria)
  bar:      { width: '100%', borderRadius: 4, overflow: 'hidden' },
  barTest:  { width: '100%', backgroundColor: alpha(Colors.teal, 0.45) },
  barStudy: { width: '100%', flex: 1, backgroundColor: TEAL },
  barEmpty: { backgroundColor: Colors.border },


  // línea del objetivo — discontinua
  goalLine: {
    position: 'absolute', left: 0, right: 0, height: 1,
    borderTopWidth: 1, borderTopColor: Colors.textVeryMuted, borderStyle: 'dashed',
  },
  goalTag: { position: 'absolute', right: 0, top: -12, fontFamily: 'Barlow-Regular', fontSize: 9, color: Colors.textMuted },

  labels:   { flexDirection: 'row', gap: COL_GAP, marginTop: 6 },
  label:    { fontFamily: 'Barlow-Regular', fontSize: 9, color: Colors.textMuted },
  labelNow: { color: Colors.textPrimary, fontFamily: 'Barlow-SemiBold' },

  legend:     { flexDirection: 'row', gap: 14, marginTop: 10 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot:  { width: 8, height: 8, borderRadius: 2 },
  legendTxt:  { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },

  emptyText: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, textAlign: 'center', marginTop: 12 },
});
