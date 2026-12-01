import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Svg, { Rect, Line, Defs, Pattern, G, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';
import {
  IconPlus, IconChevronRight, IconX, IconCalendar, IconTrophy, IconMathAvg, IconStack2, IconStar, IconClock,
} from '@tabler/icons-react-native';
import { FitColors, Colors, alpha } from '@/core/theme';
import {
  EXERCISE_META, BAREMS, PASS_MARK, bestByPeriod, bestSplitByPeriod, periodsSince, periodKey, groupsOf, spansOf, entryMark, countsForMark, isComplete, totalSec, fmtTime, fmtMark,
} from '../types';
import type { ExerciseKey, ScoreEntry, Barem, Period, PeriodAgg, SplitGroup, SegSpan } from '../types';
import { EXERCISE_ICON, EXERCISE_COLOR } from '../icons';
import { useSplitCuts } from '../hooks/useSplitCuts';


// ─── Gràfic de BARRES (25/11/2026, Pau): una barra per període ────────────────
// Sempre MÉS ALT = MILLOR: la nota (0–10) i també el temps, amb l'escala invertida i els
// ticks on cauen el 0, el 5 i el 10 del barem. Si la millor marca del període té tots els
// parcials, la barra es parteix en trams (de baix a dalt) proporcionals al temps.
// Avui és sempre l'última barra; cap a l'esquerra, scroll fins a la primera marca.
// Simulacre = ratllat. Període sense marca = un traç a terra.

const H = 150;
const PAD = { top: 16, bottom: 18 };
const AXIS_W = 34;      // columna fixa dels ticks (no fa scroll)
const SLOT = 34;        // amplada de cada període: hi cap «25/11» i «4:22»

const MONTHS = ['gen', 'febr', 'març', 'abr', 'maig', 'juny', 'jul', 'ag', 'set', 'oct', 'nov', 'des'];

// Etiqueta sota cada barra: el dia (o l'inici de la setmana), o el mes
function xLabel(iso: string, period: Period): string {
  const day = Number(iso.slice(8)); const month = Number(iso.slice(5, 7));
  return period === 'month' ? MONTHS[month - 1] : `${day}/${month}`;
}

const PERIOD_TABS: { p: Period; label: string }[] = [
  { p: 'day', label: 'Dies' }, { p: 'week', label: 'Setm.' }, { p: 'month', label: 'Mesos' },
];

// Trams dins d'una barra: del to ple (1r, a baix) al més apagat. El color va lligat al
// TRAM (no a la posició dins la barra): veient només el tram 2, té el color del 2 a la llegenda
const shade = (i: number, n: number) => 1 - (0.55 * i) / Math.max(1, n - 1);

/** `frac`: alçada de 0 a 1 (ja invertida si és temps) · `label`: el valor sobre la barra ·
 *  `segs`: trams de baix a dalt, amb el seu color (null = barra d'un sol color). Un tros
 *  amb diversos colors (`cs`) = blocs que aquella marca té ajuntats: franges verticals */
type Bar = { start: string; frac: number | null; label: string; sim: boolean; segs: { v: number; cs: string[] }[] | null };
type Tick = { frac: number; label: string; pass?: boolean };

// Simulacre = RATLLAT en diagonal (Pau, 25/11/2026: el to més clar no es distingia prou).
// Funciona igual sobre qualsevol color de tram
function HatchDef({ id }: { id: string }) {
  return (
    <Defs>
      <Pattern id={id} patternUnits="userSpaceOnUse" width={5} height={5} patternTransform="rotate(45)">
        <Rect x={0} y={0} width={2} height={5} fill={FitColors.surface} opacity={0.75} />
      </Pattern>
    </Defs>
  );
}

function Swatch({ color, sim, id }: { color: string; sim?: boolean; id: string }) {
  return (
    <Svg width={10} height={10}>
      {sim && <HatchDef id={id} />}
      <Rect x={0} y={0} width={10} height={10} rx={2} fill={color} />
      {sim && <Rect x={0} y={0} width={10} height={10} rx={2} fill={`url(#${id})`} />}
    </Svg>
  );
}

function BarChart({ id, bars, period, color, ticks, picked, onPick }: {
  id: string; bars: Bar[]; period: Period; color: string; ticks: Tick[];
  picked: string | null; onPick: (start: string | null) => void;   // barra tocada (detall a sobre)
}) {
  const ref = useRef<ScrollView>(null);
  const ch = H - PAD.top - PAD.bottom;
  const toY = (f: number) => PAD.top + (1 - Math.max(0, Math.min(1, f))) * ch;
  const base = toY(0);
  const bw = 20;
  const GAP = 1.5;
  const width = bars.length * SLOT;
  const hatch = `hatch-${id}`;

  return (
    <View style={{ flexDirection: 'row', height: H }}>
      {/* Eix fix: els ticks es veuen encara que facis scroll */}
      <Svg width={AXIS_W} height={H}>
        {ticks.map(t => (
          <SvgText key={t.label} fontFamily="Barlow-SemiBold" x={AXIS_W - 6} y={toY(t.frac) + 3} fontSize="9"
            fill={Colors.textMuted} textAnchor="end">{t.label}</SvgText>
        ))}
      </Svg>
      <ScrollView ref={ref} horizontal showsHorizontalScrollIndicator={false} style={{ flex: 1 }}
        // arrenca a la dreta: avui sempre és l'última barra
        onContentSizeChange={() => ref.current?.scrollToEnd({ animated: false })}>
        <View style={{ width, height: H }}>
        <Svg width={width} height={H}>
          <HatchDef id={hatch} />
          {ticks.map(t => (
            <Line key={t.label} x1={0} x2={width} y1={toY(t.frac)} y2={toY(t.frac)}
              stroke={t.pass ? Colors.textVeryMuted : Colors.divider} strokeWidth={1}
              strokeDasharray={t.pass ? '3 4' : undefined} />
          ))}
          {bars.map((b, i) => {
            const cx = SLOT * (i + 0.5);
            const x = cx - bw / 2;
            const now = i === bars.length - 1;
            const xl = (
              <SvgText fontFamily="Barlow-SemiBold" x={cx} y={H - 4} fontSize="9" textAnchor="middle"
                fill={now ? FitColors.text : Colors.textMuted}>{xLabel(b.start, period)}</SvgText>
            );
            if (b.frac === null) {
              return (
                <React.Fragment key={b.start}>
                  <Line x1={x + 4} x2={x + bw - 4} y1={base} y2={base} stroke={Colors.border} strokeWidth={2} strokeLinecap="round" />
                  {xl}
                </React.Fragment>
              );
            }
            const f = Math.max(0.03, b.frac);   // per sota del 0 encara es veu una mica
            const top = toY(f);
            const h = base - top;
            // Massa baixa per partir-la: un sol bloc, amb el color del primer tram
            const segs = b.segs && (b.segs.length === 1 || h > b.segs.length * 4) ? b.segs : null;
            const c = b.segs?.[0]?.cs[0] ?? color;
            const sum = segs ? segs.reduce((acc, x) => acc + x.v, 0) : 0;
            const rects: { y: number; h: number; cs: string[]; rx: number }[] = [];
            if (segs) {
              let y = base;
              segs.forEach((sg, j) => {
                const sh = (sg.v / sum) * h;
                y -= sh;
                const last = j === segs.length - 1;
                rects.push({ y: y + (last ? 0 : GAP / 2), h: Math.max(1, sh - (last ? GAP / 2 : GAP)), cs: sg.cs, rx: 2 });
              });
            } else {
              rects.push({ y: top, h: Math.max(1, h), cs: [c], rx: 3 });
            }
            return (
              <G key={b.start} opacity={picked && picked !== b.start ? 0.35 : 1}>
                {rects.map((r, j) => (
                  <React.Fragment key={j}>
                    {r.cs.length === 1
                      ? <Rect x={x} y={r.y} width={bw} height={r.h} rx={r.rx} fill={r.cs[0]} />
                      // blocs ajuntats: franges verticals (un degradat amb talls secs), una per bloc
                      : (<>
                        <Defs>
                          <LinearGradient id={`j-${id}-${i}-${j}`} x1="0" y1="0" x2="1" y2="0">
                            {r.cs.flatMap((cc, q) => [
                              <Stop key={`${q}a`} offset={q / r.cs.length} stopColor={cc} />,
                              <Stop key={`${q}b`} offset={(q + 1) / r.cs.length} stopColor={cc} />,
                            ])}
                          </LinearGradient>
                        </Defs>
                        <Rect x={x} y={r.y} width={bw} height={r.h} rx={r.rx} fill={`url(#j-${id}-${i}-${j})`} />
                      </>)}
                    {b.sim && <Rect x={x} y={r.y} width={bw} height={r.h} rx={r.rx} fill={`url(#${hatch})`} />}
                  </React.Fragment>
                ))}
                <SvgText fontFamily="Barlow-SemiBold" x={cx} y={top - 4} fontSize="9"
                  fill={now ? FitColors.text : Colors.textDim} textAnchor="middle">{b.label}</SvgText>
                {xl}
              </G>
            );
          })}
        </Svg>
        {/* Zones tàctils per sobre de cada barra amb marca: tocar = detall; tornar-hi = tancar */}
        {bars.map((b, i) => b.frac === null ? null : (
          <TouchableOpacity key={b.start} activeOpacity={1} accessibilityLabel={`Barra ${b.start}`}
            onPress={() => onPick(picked === b.start ? null : b.start)}
            style={{ position: 'absolute', left: i * SLOT, top: 0, width: SLOT, height: H }} />
        ))}
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Secció d'una prova ───────────────────────────────────────────────────────

export function ExerciseSection({ k, entries, barem, onAdd, onHistory }: {
  k: ExerciseKey;
  entries: ScoreEntry[];     // la més recent primer
  barem: Barem | null;
  onAdd: () => void;
  onHistory: () => void;   // "Sessions" obre l'historial: l'únic lloc on s'esborren marques
}) {
  const meta = EXERCISE_META[k];
  const Icon = EXERCISE_ICON[k];
  const tint = EXERCISE_COLOR[k];

  const [period, setPeriodRaw] = useState<Period>('day');   // per defecte, dies (Pau, 25/11/2026)
  // Barra tocada → targeta de detall a dalt del gràfic. Canviar qualsevol filtre la tanca
  const [pick, setPick] = useState<string | null>(null);
  const setPeriod = (p: Period) => { setPick(null); setPeriodRaw(p); };
  // Filtre de trams, MÚLTIPLE (Pau, 25/11/2026): [] = Tot (la prova sencera, amb nota).
  // Triar-ne uns quants suma els seus temps; triar-los tots torna a Tot
  const [sel, setSel] = useState<number[]>([]);
  const { cuts } = useSplitCuts();
  const groups = groupsOf(k, cuts[k]);
  const hasSplits = groups.length > 1 && entries.some(e => (e.splits?.length ?? 0) > 1);
  const picked = hasSplits ? sel.filter(i => i < groups.length) : [];
  const g = picked.length > 0 ? picked.map(i => groups[i]) : null;
  const toggleTram = (i: number) => { setPick(null); setSel(prev => {
    const next = prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i].sort((a, b) => a - b);
    return next.length >= groups.length ? [] : next;
  }); };
  const tramColor = (i: number) => alpha(tint, shade(i, groups.length));

  // Nota o temps (de vegades es millora el temps sense pujar de nota) · millor o mitjana
  // (Pau, 25/11/2026). Un parcial no té nota: amb un tram triat, sempre temps
  const [metric, setMetric] = useState<'mark' | 'time'>('mark');
  const [agg, setAgg] = useState<PeriodAgg>('best');
  const byTime = !!g || metric === 'time';

  // Tots els períodes des de la primera marca: el gràfic fa scroll cap al passat
  const count = periodsSince(entries, period);
  const points = barem ? bestByPeriod(k, barem, entries, period, { agg, count, groups: hasSplits ? groups : undefined }) : [];
  const splitPts = g ? bestSplitByPeriod(k, entries, period, g, { agg, count }) : [];

  // Escala de TEMPS invertida (més alt = més ràpid). Prova sencera: del 0 al 10 del barem,
  // amb el 5 discontinu — la mateixa forma que la nota. Un tram no té barem: del més lent
  // (una mica per sota) al més ràpid (una mica per sobre)
  const table = barem ? BAREMS[k][barem] : null;
  let tFast = 0, tSlow = 1, t5: number | null = null;
  if (g) {
    const v = splitPts.map(p => p.sec).filter((x): x is number => x !== null);
    tFast = Math.floor((Math.min(...v, Infinity) * 0.85) / 5) * 5 || 0;
    tSlow = Math.ceil((Math.max(...v, 0) * 1.1) / 5) * 5 || 10;
    if (tSlow <= tFast) tSlow = tFast + 10;
  } else if (table) {
    tSlow = table[table.length - 1] + 6; t5 = table[10];
    // Més ràpid que el 10: l'eix s'allarga cap amunt fins a la teva millor marca (Pau,
    // 25/11/2026: un 2:39 quedava enganxat al 3:20 del 10)
    const v = points.map(p => p.total).filter((x): x is number => x !== null);
    const fastest = Math.min(...v, Infinity);
    tFast = fastest < table[0] ? Math.floor((fastest - 4) / 5) * 5 : table[0];
  }
  const tFrac = (t: number) => (tSlow - t) / (tSlow - tFast);

  // Cada tros de barra porta el color del SEU tram (el mateix que a la llegenda)
  const colorSegs = (v: SegSpan[] | null, idx: number[]) =>
    v ? v.map(x => ({ v: x.sec, cs: x.span.map(j => tramColor(idx[j])) })) : null;
  const all = groups.map((_, i) => i);
  const bars: Bar[] = g
    ? splitPts.map(p => ({ start: p.start, frac: p.sec !== null ? tFrac(p.sec) : null, sim: p.sim, segs: colorSegs(p.segs, picked), label: p.sec !== null ? fmtTime(p.sec) : '' }))
    : byTime
      ? points.map(p => ({ start: p.start, frac: p.total !== null ? tFrac(p.total) : null, sim: p.sim, segs: hasSplits ? colorSegs(p.segs, all) : null, label: p.total !== null ? fmtTime(p.total) : '' }))
      : points.map(p => ({ start: p.start, frac: p.mark !== null ? p.mark / 10 : null, sim: p.sim, segs: hasSplits ? colorSegs(p.segs, all) : null, label: p.mark !== null ? fmtMark(p.mark) : '' }));
  const ticks: Tick[] = !byTime
    ? [{ frac: 0, label: '0' }, { frac: PASS_MARK / 10, label: String(PASS_MARK), pass: true }, { frac: 1, label: '10' }]
    : g
      ? [{ frac: 0, label: fmtTime(tSlow) }, { frac: 0.5, label: fmtTime(Math.round((tSlow + tFast) / 2)) }, { frac: 1, label: fmtTime(tFast) }]
      : [
          { frac: 0, label: fmtTime(tSlow) },
          { frac: tFrac(t5 ?? tSlow), label: fmtTime(t5 ?? tSlow), pass: true },
          // el 10 del barem sempre marcat; si l'eix puja per sobre, també el temps de dalt
          { frac: tFrac(table ? table[0] : tFast), label: fmtTime(table ? table[0] : tFast) },
          ...(table && tFast < table[0] && tFrac(table[0]) < 0.88 ? [{ frac: 1, label: fmtTime(tFast) }] : []),
        ];
  const anySegs = bars.some(b => b.segs);
  const anyJoined = bars.some(b => b.segs?.some(x => x.cs.length > 1));
  const legendTrams = g ? picked : all;
  // «Última» = l'última prova SENCERA (les de només parcials no tenen total)
  const latest = entries.find(isComplete);
  // La millor, només entre les que compten per a la nota (sense armilla, fora)
  const best = entries.filter(countsForMark).reduce<ScoreEntry | null>(
    (b, e) => (b === null || totalSec(k, e) < totalSec(k, b) ? e : b), null,
  );

  // Amb trams triats, Última / Millor són DELS TRAMS (la suma dels triats), no de la prova
  // sencera: el peu diu el mateix que el gràfic (Pau, 25/11/2026)
  const tramSum = (e: ScoreEntry): number | null => {
    if (!g || e.vest === false) return null;
    const v = spansOf(k, e, g);   // també amb blocs triats que la marca té ajuntats
    return v ? v.reduce((a, x) => a + x.sec, 0) : null;
  };
  const tramEntries = g ? entries.filter(e => tramSum(e) !== null) : [];
  const tramLatest = tramEntries[0] ? tramSum(tramEntries[0]) : null;
  const tramBest = tramEntries.reduce<number | null>((m, e) => { const v = tramSum(e)!; return m === null || v < m ? v : m; }, null);

  // Detall de la barra tocada: la marca que la fa (millor) o quantes en fan la mitjana
  const pickBar = pick ? bars.find(b => b.start === pick && b.frac !== null) ?? null : null;
  const pickList = pickBar
    ? entries.filter(e => periodKey(e.date, period) === pickBar.start && (g ? tramSum(e) !== null : countsForMark(e)))
    : [];
  const valueOf = (e: ScoreEntry) => (g ? tramSum(e)! : totalSec(k, e));
  const pickBest = pickList.reduce<ScoreEntry | null>((m, e) => (m === null || valueOf(e) < valueOf(m) ? e : m), null);

  return (
    <View style={[s.card, { borderColor: alpha(tint, 0.3) }]}>
      <View style={s.head}>
        <View style={[s.iconWrap, { backgroundColor: alpha(tint, 0.12) }]}>
          <Icon size={16} color={tint} />
        </View>
        {/* Sense la descripció de la prova: més net (Pau, 25/11/2026) */}
        <Text style={[s.title, { flex: 1 }]}>{meta.title}</Text>
        {/* El Barem ja no és aquí: és a la targeta NOTA GLOBAL, al costat de la nota (Pau, 25/11/2026) */}
      </View>

      {entries.length === 0 || !barem ? (
        <TouchableOpacity style={[s.empty, { borderColor: alpha(tint, 0.3) }]} onPress={onAdd} activeOpacity={0.8}>
          <IconPlus size={14} color={tint} />
          <Text style={[s.emptyText, { color: tint }]}>
            {entries.length === 0 ? 'Registra la primera marca' : 'Falta el barem per calcular la nota'}
          </Text>
        </TouchableOpacity>
      ) : (
        <>
          {/* Filtres v5 (Pau, 25/11/2026). A dalt, QUÈ es mira, en dues caixes:
                [📅 Dies · Setm. · Mesos]   [▤ Tot · 1 · 2 · 3]  (trams: selecció múltiple)
              Enganxat al gràfic, COM es llegeix:
                ⭐ Nota · 🕐 Temps (escala de l'eix Y)  ···  🏆 Millor · ⌀ Mitjana */}
          {hasSplits && (
          <View style={s.filterRow}>
            {(
              <View style={s.filterBox}>
                <IconStack2 size={13} color={Colors.textMuted} />
                <TouchableOpacity onPress={() => { setPick(null); setSel([]); }} hitSlop={6}>
                  <Text style={[s.tab, !g && { color: tint }]}>Tot</Text>
                </TouchableOpacity>
                {groups.map((gg, i) => {
                  const on = picked.includes(i);
                  return (
                    <TouchableOpacity key={gg.to} onPress={() => toggleTram(i)} hitSlop={6}
                      accessibilityLabel={`Tram ${i + 1}`} style={[s.tramChip, on && { backgroundColor: tramColor(i) }]}>
                      <Text style={[s.tab, on && { color: FitColors.surface }]}>
                        {gg.from === gg.to ? String(gg.from + 1) : `${gg.from + 1}–${gg.to + 1}`}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          </View>
          )}

          {pickBar ? (
            <PickCard k={k} bar={pickBar} period={period} agg={agg} n={pickList.length} e={pickBest}
              barem={barem} groups={groups} picked={picked} tint={tint} onClose={() => setPick(null)} />
          ) : (
          <View style={s.readRow}>
            <View style={s.iconSeg}>
              {([['mark', IconStar, 'Nota'], ['time', IconClock, 'Temps']] as const).map(([m, I, label]) => {
                const off = m === 'mark' && !!g;   // un tram no té nota
                const on = m === 'time' ? byTime : !byTime;
                return (
                  <TouchableOpacity key={m} onPress={() => { setPick(null); setMetric(m); }} disabled={off} hitSlop={4}
                    style={[s.yOpt, on && s.iconOptOn]}>
                    <I size={12} color={off ? Colors.divider : on ? tint : Colors.textMuted} />
                    <Text style={[s.yOptTxt, on && { color: tint }, off && s.tabOff]}>{label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <View style={s.iconSeg}>
              {([['best', IconTrophy, 'Millor'], ['avg', IconMathAvg, 'Mitjana']] as const).map(([a2, I, label]) => (
                <TouchableOpacity key={a2} onPress={() => { setPick(null); setAgg(a2); }} accessibilityLabel={label} hitSlop={4}
                  style={[s.yOpt, agg === a2 && s.iconOptOn]}>
                  <I size={12} color={agg === a2 ? tint : Colors.textMuted} />
                  <Text style={[s.yOptTxt, agg === a2 && { color: tint }]}>{label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          )}
          <BarChart id={k} key={`${period}-${picked.join('')}`} bars={bars} period={period} color={tint} ticks={ticks}
            picked={pickBar ? pickBar.start : null} onPick={setPick} />

          {/* Període just sota l'eix X: es llegeix amb les dates (Pau, 25/11/2026) */}
          <View style={s.filterRow}>
            <View style={s.filterBox}>
              <IconCalendar size={13} color={Colors.textMuted} />
              {PERIOD_TABS.map(({ p, label }) => (
                <TouchableOpacity key={p} onPress={() => setPeriod(p)} hitSlop={6}>
                  <Text style={[s.tab, period === p && { color: tint }]}>{label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Llegenda: entrenament (llis) · simulacre (ratllat), en el verd de la prova;
              després, el color de cada tram. Tot centrat */}
          <View style={s.legend}>
            <View style={s.legendItem}>
              <Swatch id={`lg-t-${k}`} color={tint} />
              <Text style={s.legendText}>Entrenament</Text>
            </View>
            <View style={s.legendItem}>
              <Swatch id={`lg-s-${k}`} color={tint} sim />
              <Text style={s.legendText}>Simulacre</Text>
            </View>
            {/* Trams: una mini barra amb el número dins, com un tros de barra del gràfic.
                Així el verd del Tram 1 no es confon amb el d'Entrenament (Pau, 25/11/2026) */}
            {anySegs && (
              <View style={s.legendItem}>
                <View style={s.legendSep} />
                <Text style={s.legendText}>Trams</Text>
                <View style={s.tramPill}>
                  {legendTrams.map(i => {
                    const gg = groups[i];
                    return (
                      <View key={gg.to} style={[s.tramPillSeg, { backgroundColor: tramColor(i) }]}>
                        <Text style={[s.tramPillTxt, { color: shade(i, groups.length) > 0.7 ? FitColors.surface : FitColors.text }]}>
                          {gg.from === gg.to ? String(gg.from + 1) : `${gg.from + 1}–${gg.to + 1}`}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            )}
            {/* Una marca amb blocs ajuntats: el tros es pinta amb franges dels seus colors */}
            {anyJoined && (
              <View style={s.legendItem}>
                <View style={s.joinedSw}>
                  <View style={{ flex: 1, backgroundColor: tramColor(0) }} />
                  <View style={{ flex: 1, backgroundColor: tramColor(Math.max(1, groups.length - 1)) }} />
                </View>
                <Text style={s.legendText}>Ajuntats</Text>
              </View>
            )}
          </View>

          <View style={s.stats}>
            {g ? (
              <>
                <Stat label="Última" value={tramLatest !== null ? fmtTime(tramLatest) : '—'} sub="" />
                <View style={s.vbar} />
                <Stat label="Millor" value={tramBest !== null ? fmtTime(tramBest) : '—'} sub="" />
              </>
            ) : (
              <>
                <Stat label="Última" value={latest ? fmtTime(totalSec(k, latest)) : '—'}
                  sub={!latest ? '' : countsForMark(latest) ? fmtMark(entryMark(k, barem, latest)) : 'sense armilla'} />
                <View style={s.vbar} />
                <Stat label="Millor" value={best ? fmtTime(totalSec(k, best)) : '—'} sub={best ? fmtMark(entryMark(k, barem, best)) : ''} />
              </>
            )}
            <View style={s.vbar} />
            <TouchableOpacity style={s.stat} onPress={onHistory} activeOpacity={0.7}>
              <Text style={s.statLabel}>Sessions</Text>
              <View style={s.statRow}>
                <Text style={s.statValue}>{entries.length}</Text>
                <IconChevronRight size={12} color={Colors.textMuted} />
              </View>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const WEEKDAYS = ['dg.', 'dl.', 'dt.', 'dc.', 'dj.', 'dv.', 'ds.'];
const MONTHS_FULL = ['gener', 'febrer', 'març', 'abril', 'maig', 'juny', 'juliol', 'agost', 'setembre', 'octubre', 'novembre', 'desembre'];

function periodTitle(iso: string, period: Period): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (period === 'month') return `${MONTHS_FULL[m - 1]} ${y}`;
  if (period === 'week') return `setm. del ${d}/${m}`;
  return `${WEEKDAYS[new Date(y, m - 1, d).getDay()]} ${d}/${m}`;
}

// Targeta de la barra tocada (Pau, 25/11/2026). «Millor»: la marca concreta, amb nota,
// temps, trams, penalitzacions i lloc. «Mitjana»: el valor i de quantes marques surt
function PickCard({ k, bar, period, agg, n, e, barem, groups, picked, tint, onClose }: {
  k: ExerciseKey; bar: Bar; period: Period; agg: PeriodAgg; n: number; e: ScoreEntry | null;
  barem: Barem; groups: SplitGroup[]; picked: number[]; tint: string; onClose: () => void;
}) {
  const avg = agg === 'avg' && n > 1;
  // Els parcials d'aquella marca en els blocs d'ara; un tros ajuntat surt «3–4 1:20»
  const tramT = (e && spansOf(k, e, groups)) || [];
  const hasTrams = tramT.length > 1;
  const pen = e ? e.penalties * EXERCISE_META[k].penaltySec : 0;
  const tramsView = picked.length > 0;
  const head = [periodTitle(bar.start, period), avg ? `mitjana de ${n} marques` : e?.type === 'simulacro' ? 'Simulacre' : 'Entrenament']
    .join(' · ');
  return (
    <View style={[s.pick, { borderColor: alpha(tint, 0.35) }]}>
      <View style={s.pickRow}>
        <Text style={s.pickHead} numberOfLines={1}>{head}</Text>
        {!avg && !tramsView && e && <Text style={[s.pickMark, { color: tint }]}>{fmtMark(entryMark(k, barem, e))}</Text>}
        <TouchableOpacity onPress={onClose} hitSlop={8} accessibilityLabel="Tanca el detall">
          <IconX size={14} color={Colors.textMuted} />
        </TouchableOpacity>
      </View>
      {avg || !e ? (
        <Text style={s.pickTime}>{bar.label}</Text>
      ) : (
        <Text style={s.pickTime} numberOfLines={2}>
          {tramsView ? bar.label : fmtTime(totalSec(k, e))}
          {hasTrams && (
            <Text style={s.pickSub}>{'  ('}{tramT.map((t, i) => (
              <Text key={i} style={t.span.some(j => picked.includes(j)) ? { color: FitColors.text } : undefined}>
                {(i ? ' · ' : '') + (t.span.length > 1
                  ? `${groups[t.span[0]].from + 1}–${groups[t.span[t.span.length - 1]].to + 1} ` : '') + fmtTime(t.sec)}
              </Text>
            ))}{')'}</Text>
          )}
          {!tramsView && pen > 0 && <Text style={s.pickPen}>{`  (+${pen} s)`}</Text>}
          {e.place ? <Text style={s.pickSub}>{`  · ${e.place}`}</Text> : null}
        </Text>
      )}
    </View>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <View style={s.stat}>
      <Text style={s.statLabel}>{label}</Text>
      <View style={s.statRow}>
        <Text style={s.statValue}>{value}</Text>
        {sub ? <Text style={s.statSub}>{sub}</Text> : null}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    backgroundColor: FitColors.surface, borderRadius: 14, borderWidth: 1,
    padding: 14, gap: 10,
  },
  head:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconWrap: { width: 32, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  title:    { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },
  summary:  { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted, marginTop: 1 },


  tab:       { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.textVeryMuted },
  filterRow:   { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 8 },
  filterBox:   {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: Colors.surfaceSunken, borderRadius: 9, paddingHorizontal: 9, height: 30,
  },
  tramChip:    { minWidth: 18, alignItems: 'center', paddingHorizontal: 4, paddingVertical: 2, borderRadius: 5 },
  readRow:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: -6 },
  iconSeg:     { flexDirection: 'row', gap: 2 },
  iconOptOn:   { backgroundColor: Colors.surfaceRaised },
  yOpt:        { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  yOptTxt:     { fontFamily: 'Barlow-SemiBold', fontSize: 10, color: Colors.textMuted },

  legend:     { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', columnGap: 9, rowGap: 4 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  joinedSw:   { flexDirection: 'row', width: 10, height: 10, borderRadius: 2, overflow: 'hidden' },
  tabOff:     { color: Colors.divider },
  legendText: { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textMuted },
  legendSep:  { width: 1, height: 12, backgroundColor: Colors.divider, marginRight: 5 },
  tramPill:   { flexDirection: 'row', gap: 1.5, borderRadius: 3, overflow: 'hidden' },
  tramPillSeg: { minWidth: 15, paddingHorizontal: 3, height: 14, alignItems: 'center', justifyContent: 'center' },
  tramPillTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 9 },

  pick:     { borderWidth: 1, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, gap: 2, marginBottom: -6 },
  pickRow:  { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pickHead: { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.textMuted },
  pickMark: { fontFamily: 'BarlowCondensed-Bold', fontSize: 16 },
  pickTime: { fontFamily: 'BarlowCondensed-Bold', fontSize: 16, color: FitColors.text },
  pickSub:  { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  pickPen:  { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.error },


  stats:     { flexDirection: 'row', alignItems: 'center', paddingTop: 10, borderTopWidth: 1, borderTopColor: Colors.divider },
  stat:      { flex: 1, alignItems: 'center', gap: 2 },
  statLabel: { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textMuted },
  statRow:   { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  statValue: { fontFamily: 'BarlowCondensed-Bold', fontSize: 18, color: FitColors.text },
  statSub:   { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.textDim },
  vbar:      { width: 1, height: 24, backgroundColor: Colors.divider },

  empty: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    paddingVertical: 14, borderRadius: 10, borderWidth: 1, borderStyle: 'dashed',
  },
  emptyText: { fontFamily: 'Barlow-SemiBold', fontSize: 13 },
});
