import { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, type LayoutChangeEvent,
} from 'react-native';
import { useRouter } from 'expo-router';
import { IconCalendarWeek, IconChevronRight, IconSchool, IconCheck, IconBook } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { FitSubIconRow } from './FitSubIcons';
import { TickButton } from './TickButton';
import { usePlanTicks } from '../hooks/usePlanTicks';
import { useExamDates, isoOf, EXAM_KIND_LABEL, type ExamKind } from '@/shared/hooks/useExamDates';
import {
  DAY_NAMES, ENTRY_COLORS, GOLDEN_COLOR, fitSubsOf, isFitSession, isTickable, todayIndex, dateAt, weekDayOf,
  type WeekPlan, type PlanEntry, type EntryType,
} from '../planner';

// Caixa PLANIFICACIÓ de l'Inici (23/11/2026, Pau). Dues vistes:
// - SETMANA: dies en columnes (2 a la vista) que es fan córrer de dreta a
//   esquerra. Arrenca a AVUI. Sense ull: cada columna ja mostra les tasques.
// - MES: matriu (columnes = dl…dg, files = setmanes) amb cada quadrat pintat
//   amb el color del que hi ha planificat. Es fa córrer amunt/avall per veure
//   l'històric i el que ve.
// Tocar un dia obre el Planning (sempre posicionat a avui).

export const PLAN_WEEKS_FROM = -12;   // setmanes que carrega l'Inici
export const PLAN_WEEKS_TO   = 16;

const DAYS_BACK = 14;                 // vista setmana: dies abans d'avui
const DAYS_FWD  = 42;                 // i després
const MONTHS = ['GEN', 'FEB', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OCT', 'NOV', 'DES'];

// Ordre i color de les franges d'un quadrat del mes
const FILL_ORDER: EntryType[] = ['study', 'fit', 'simulacro', 'rest'];

function splitLabel(e: PlanEntry): { main: string; sub: string | null } {
  if (e.type === 'study' && e.label.includes('. ')) {
    const i = e.label.indexOf('. ');
    return { main: e.label.slice(0, i), sub: e.label.slice(i + 2).trim() };
  }
  if (e.type === 'fit' && e.label.includes(' · ')) {
    const parts = e.label.split(' · ');
    return { main: parts[0], sub: parts.slice(1).join(' · ') };
  }
  return { main: e.label, sub: null };
}

function EntryBar({ e, onTick, armed = false }: { e: PlanEntry; onTick?: () => void; armed?: boolean }) {
  const color = ENTRY_COLORS[e.type];
  const { main, sub } = splitLabel(e);
  const fitKeys = fitSubsOf(e);
  return (
    <View style={[s.entryBar, { borderLeftColor: color, backgroundColor: color + (e.done ? '0A' : '14') }]}>
      {/* Feta = apagada i ratllada; el tick es queda viu */}
      <View style={[s.entryBody, e.done && { opacity: 0.5 }]}>
      {/* Entrenament: una icona per cosa que es fa. Amb 2 o més, només icones:
          a la columna no hi caben els noms ("I. Vegetació + Força" es tallaria) */}
      {e.type === 'study' && <IconBook size={13} color={color} style={{ marginRight: 6 }} />}
      {fitKeys.length > 0 && <View style={{ marginRight: 6 }}><FitSubIconRow keys={fitKeys} size={13} color={color} gap={5} /></View>}
      {fitKeys.length < 2 && (
        <Text style={[s.entryMain, { color }, e.done && { textDecorationLine: 'line-through' }]} numberOfLines={1}>
          {e.type === 'study' && sub ? `${main} · ${sub}` : (sub ?? main)}
        </Text>
      )}
      {e.hours !== undefined && <Text style={[s.entryHours, { color }]}>{String(e.hours).replace('.', ',')}h</Text>}
      </View>
      {onTick && isTickable(e)
        ? <View style={s.tickSlot}><TickButton done={!!e.done} armed={armed} color={color} size={17} onPress={onTick} /></View>
        : e.done && <View style={[s.doneBadge, { backgroundColor: color }]}><IconCheck size={9} color={Colors.bgDark} strokeWidth={3.5} /></View>}
    </View>
  );
}

type Props = {
  weeks: Record<number, WeekPlan>;
  persistWeek: (w: number, plan: WeekPlan) => void | Promise<void>;
  onChanged?: () => void;
};

export function PlanOverviewCard({ weeks, persistWeek, onChanged }: Props) {
  // Marcar com a fet des d'aquí mateix (23/11/2026, Pau): la mateixa lògica que el Planning
  const ticks = usePlanTicks({ weeks, persistWeek, onChanged });
  const tickAt = (rel: number, e: PlanEntry) => { const { week, day } = weekDayOf(rel); ticks.toggle(week, day, e); };
  const confirmAt = (rel: number) => { const { week, day } = weekDayOf(rel); ticks.confirmDay(week, day); };
  const router = useRouter();
  const [mode, setMode] = useState<'week' | 'month'>('week');
  const [innerW, setInnerW] = useState(0);
  const { kindOf } = useExamDates();
  const examAt = (rel: number): ExamKind | null => {
    const { week, day } = weekDayOf(rel);
    return kindOf(isoOf(dateAt(week, day)));
  };

  const entriesAt = (rel: number): PlanEntry[] => {
    const { week, day } = weekDayOf(rel);
    return ((weeks[week] ?? {})[day] ?? []) as PlanEntry[];
  };
  // El Planning s'obre sempre a AVUI (Pau, 23/11/2026), toquis el dia que toquis
  const openDay = (_rel: number) => router.push('/planner');

  const onLayout = (e: LayoutChangeEvent) => setInnerW(e.nativeEvent.layout.width);

  return (
    <View style={s.card}>
      <View style={s.header}>
        <TouchableOpacity style={s.titleRow} onPress={() => router.push('/planner')} activeOpacity={0.7}>
          <IconCalendarWeek size={12} color={Colors.textMuted} />
          <Text style={s.title}>PLANIFICACIÓ</Text>
        </TouchableOpacity>
        <View style={s.headerRight}>
          <View style={s.toggle}>
            {(['week', 'month'] as const).map(m => (
              <TouchableOpacity key={m} style={[s.toggleBtn, mode === m && s.toggleBtnOn]} onPress={() => setMode(m)} activeOpacity={0.8}>
                <Text style={[s.toggleText, mode === m && s.toggleTextOn]}>{m === 'week' ? 'Setmana' : 'Mes'}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity onPress={() => router.push('/planner')} hitSlop={8} accessibilityLabel="Obrir la planificació">
            <IconChevronRight size={14} color={Colors.textVeryMuted} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={s.divider} />

      <View style={{ flexGrow: 1 }} onLayout={onLayout}>
        {innerW > 0 && (mode === 'week'
          ? <WeekView width={innerW} entriesAt={entriesAt} examAt={examAt} onOpen={openDay} onTick={tickAt} armedId={ticks.armedId} />
          : <MonthView width={innerW} entriesAt={entriesAt} examAt={examAt} onOpen={openDay} onConfirm={confirmAt} />)}
      </View>

      {/* Vista setmana: la línia Dl–Dg de la setmana actual, per veure d'un cop
          d'ull com s'ha omplert (Pau, 23/11/2026) */}
      {mode === 'week' && (
        <>
          <View style={s.divider} />
          <WeekStrip plan={weeks[0] ?? {}} examAt={examAt} />
        </>
      )}
      {ticks.ui}
    </View>
  );
}

// ── Vista setmana: columnes de dies, 2 a la vista ─────────────────────────────

function dayTag(rel: number): string | null {
  if (rel === 0) return 'AVUI';
  if (rel === 1) return 'DEMÀ';
  if (rel === -1) return 'AHIR';
  return null;
}

function WeekView({ width, entriesAt, examAt, onOpen, onTick, armedId }: {
  width: number; entriesAt: (rel: number) => PlanEntry[]; examAt: (rel: number) => ExamKind | null; onOpen: (rel: number) => void;
  onTick: (rel: number, e: PlanEntry) => void;
  armedId: string | null;
}) {
  const ref  = useRef<ScrollView>(null);
  const colW = width / 2;
  const rels = Array.from({ length: DAYS_BACK + DAYS_FWD + 1 }, (_, i) => i - DAYS_BACK);

  // Arrenca amb AVUI com a primera columna
  useEffect(() => {
    const t = setTimeout(() => ref.current?.scrollTo({ x: DAYS_BACK * colW, animated: false }), 0);
    return () => clearTimeout(t);
  }, [colW]);

  return (
    <ScrollView
      ref={ref}
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={colW}
      decelerationRate="fast"
      nestedScrollEnabled
    >
      {rels.map(rel => {
        const { week, day } = weekDayOf(rel);
        const date    = dateAt(week, day);
        const entries = entriesAt(rel);
        const tag     = dayTag(rel);
        const isToday = rel === 0;
        const past    = rel < 0;
        const exam    = examAt(rel);
        return (
          <TouchableOpacity
            key={rel}
            style={[s.col, { width: colW }]}
            onPress={() => onOpen(rel)}
            activeOpacity={0.75}
          >
            <View style={s.colHead}>
              {tag && <Text style={[s.colTag, isToday && { color: Colors.blue }]}>{tag}</Text>}
              <Text style={[s.colDay, (past || !isToday) && { color: Colors.textMuted }]}>
                {/* Dl/Dt/Dc… (abans les 3 primeres lletres: dimarts i dimecres sortien «Dim») */}
                {DAY_NAMES[day]} {date.getDate()}
              </Text>
            </View>
            {exam && (
              <View style={s.colExamRow}>
                <IconSchool size={10} color={GOLDEN_COLOR} />
                <Text style={s.colExam}>{EXAM_KIND_LABEL[exam]}</Text>
              </View>
            )}
            <View style={s.colEntries}>
              {entries.slice(0, 3).map(e => <EntryBar key={e.id} e={e} armed={armedId === e.id} onTick={rel <= 0 ? () => onTick(rel, e) : undefined} />)}
              {entries.length > 3 && <Text style={s.more}>+{entries.length - 3} més</Text>}
              {entries.length === 0 && !exam && (
                past
                  ? <Text style={s.empty}>—</Text>
                  : <View style={s.cta}><Text style={s.ctaText}>+ Planificar</Text></View>
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

// ── Línia de la setmana actual (sota la vista setmana) ───────────────────────

// Igual que al Planning: ple = FET, anella = planificat i encara no fet
function WeekDot({ entries }: { entries: PlanEntry[] }) {
  const kind = (es: PlanEntry[]) => {
    const f = es.some(isFitSession);
    const st = es.some(e => e.type === 'study' || (e.type === 'simulacro' && !isFitSession(e)));
    return f && st ? 'both' : f ? 'fit' : st ? 'study' : 'none';
  };
  const done = kind(entries.filter(e => e.done));
  const planned = kind(entries);
  if (done === 'both') {
    return (
      <View style={[s.dot, { overflow: 'hidden', flexDirection: 'row' }]}>
        <View style={{ flex: 1, backgroundColor: ENTRY_COLORS.fit }} />
        <View style={{ flex: 1, backgroundColor: ENTRY_COLORS.study }} />
      </View>
    );
  }
  if (done !== 'none') return <View style={[s.dot, { backgroundColor: done === 'fit' ? ENTRY_COLORS.fit : ENTRY_COLORS.study }]} />;
  if (planned === 'none') return <View style={[s.dot, s.dotEmpty]} />;
  const ring = planned === 'fit' ? ENTRY_COLORS.fit : planned === 'study' ? ENTRY_COLORS.study : Colors.textPrimary;
  return <View style={[s.dot, s.dotEmpty, { borderColor: ring }]} />;
}

function WeekStrip({ plan, examAt }: { plan: WeekPlan; examAt: (rel: number) => ExamKind | null }) {
  const today = todayIndex();
  return (
    <View style={s.strip}>
      {DAY_NAMES.map((d, i) => (
        <View key={d} style={s.stripDay}>
          <Text style={[s.stripLabel, i === today && s.stripLabelToday, examAt(i - today) && { color: GOLDEN_COLOR }]}>{d}</Text>
          {examAt(i - today)
            ? <View style={[s.dot, { backgroundColor: GOLDEN_COLOR }]} />
            : <WeekDot entries={(plan[i] ?? []) as PlanEntry[]} />}
        </View>
      ))}
    </View>
  );
}

// ── Vista mes: matriu de setmanes ─────────────────────────────────────────────

const ROWS_VISIBLE = 5;
const GAP = 4;

function MonthView({ width, entriesAt, examAt, onOpen, onConfirm }: {
  width: number; entriesAt: (rel: number) => PlanEntry[]; examAt: (rel: number) => ExamKind | null; onOpen: (rel: number) => void;
  onConfirm: (rel: number) => void;
}) {
  const ref    = useRef<ScrollView>(null);
  const LABEL  = 30;
  const cell   = Math.floor((width - LABEL - GAP * 6) / 7);
  const rowH   = cell + GAP;
  const today  = todayIndex();
  const weeks  = Array.from({ length: PLAN_WEEKS_TO - PLAN_WEEKS_FROM + 1 }, (_, i) => PLAN_WEEKS_FROM + i);

  // Arrenca amb la setmana actual a la 2a fila (una de context per sobre)
  useEffect(() => {
    const t = setTimeout(() => ref.current?.scrollTo({ y: (-PLAN_WEEKS_FROM - 1) * rowH, animated: false }), 0);
    return () => clearTimeout(t);
  }, [rowH]);

  return (
    <View style={{ gap: 6 }}>
      <View style={[s.mRow, { paddingLeft: LABEL }]}>
        {DAY_NAMES.map((d, i) => (
          <Text key={d} style={[s.mHead, { width: cell }, i === today && { color: Colors.textPrimary }]}>{d}</Text>
        ))}
      </View>

      <ScrollView
        ref={ref}
        style={{ height: rowH * ROWS_VISIBLE - GAP }}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
      >
        {weeks.map(w => {
          const mon = dateAt(w, 0);
          // Etiqueta de mes a la fila on comença (o a la primera)
          const firstOfMonth = [0, 1, 2, 3, 4, 5, 6].map(d => dateAt(w, d)).find(d => d.getDate() === 1);
          const label = firstOfMonth ? MONTHS[firstOfMonth.getMonth()] : w === PLAN_WEEKS_FROM ? MONTHS[mon.getMonth()] : '';
          return (
            <View key={w} style={[s.mRow, { marginBottom: GAP }]}>
              <Text style={[s.mLabel, { width: LABEL }]}>{label}</Text>
              {[0, 1, 2, 3, 4, 5, 6].map(d => {
                const rel     = w * 7 + d - today;
                const date    = dateAt(w, d);
                const entries = entriesAt(rel);
                const types   = FILL_ORDER.filter(t => entries.some(e => e.type === t));
                const isToday = rel === 0;
                const exam    = examAt(rel);
                const filled  = types.length > 0 || !!exam;
                // Dia passat amb tasques sense confirmar → tick a sobre per dir què es va fer
                const pending = rel < 0 && entries.some(e => isTickable(e) && !e.done);
                return (
                  <TouchableOpacity
                    key={d}
                    onPress={() => onOpen(rel)}
                    activeOpacity={0.7}
                    style={[
                      s.mCell,
                      { width: cell, height: cell },
                      rel < 0 && !pending && { opacity: 0.6 },
                      isToday && s.mCellToday,
                    ]}
                  >
                    {exam && <View style={[StyleSheet.absoluteFill, { backgroundColor: GOLDEN_COLOR }]} />}
                    {!exam && filled && (
                      <View style={StyleSheet.absoluteFill}>
                        {types.map(t => (
                          <View key={t} style={{ flex: 1, backgroundColor: t === 'rest' ? alpha(ENTRY_COLORS.rest, 0.45) : ENTRY_COLORS[t] }} />
                        ))}
                      </View>
                    )}
                    <Text style={[s.mNum, filled && s.mNumOnFill, date.getDate() === 1 && s.mNumFirst]}>{date.getDate()}</Text>
                    {pending && (
                      <TouchableOpacity style={s.pendingTick} onPress={() => onConfirm(rel)} hitSlop={6} activeOpacity={0.7}
                        accessibilityLabel="Confirmar què vas fer">
                        <IconCheck size={11} color={Colors.textPrimary} strokeWidth={3} />
                      </TouchableOpacity>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          );
        })}
      </ScrollView>

      <View style={s.legend}>
        {(['study', 'fit', 'simulacro'] as const).map(t => (
          <View key={t} style={s.legendItem}>
            <View style={[s.legendDot, { backgroundColor: ENTRY_COLORS[t] }]} />
            <Text style={s.legendText}>{t === 'study' ? 'Estudi' : t === 'fit' ? 'Entrenament' : 'Simulacre'}</Text>
          </View>
        ))}
        <View style={s.legendItem}>
          <View style={[s.legendDot, { backgroundColor: GOLDEN_COLOR }]} />
          <Text style={s.legendText}>Examen</Text>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card:     { flexGrow: 1, backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12, gap: 10 },
  header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  title:    { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.textMuted },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  divider:  { height: 1, backgroundColor: Colors.divider },

  toggle:       { flexDirection: 'row', backgroundColor: Colors.surfaceSunken, borderRadius: 8, padding: 2 },
  toggleBtn:    { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 6 },
  toggleBtnOn:  { backgroundColor: Colors.surfaceRaised },
  toggleText:   { fontFamily: 'Barlow-SemiBold', fontSize: 10.5, color: Colors.textMuted },
  toggleTextOn: { color: Colors.textPrimary },

  // setmana
  col:        { paddingRight: 10, gap: 6 },
  colHead:    { flexDirection: 'row', alignItems: 'baseline', gap: 5 },
  colTag:     { fontFamily: 'Barlow-SemiBold', fontSize: 8, letterSpacing: 1.5, color: Colors.textVeryMuted },
  colDay:     { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.textPrimary },
  colEntries: { gap: 4 },
  tickSlot:   { marginLeft: 6 },
  // tick de "pendent de confirmar" sobre el quadrat: a la cantonada, els colors es veuen igual
  pendingTick: { position: 'absolute', top: 2, right: 2, width: 17, height: 17, borderRadius: 5, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(2,11,24,0.72)', borderWidth: 1, borderColor: Colors.textPrimary },
  doneBadge:  { width: 14, height: 14, borderRadius: 7, alignItems: 'center', justifyContent: 'center', marginLeft: 6 },
  colExamRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  colExam:    { fontFamily: 'Barlow-SemiBold', fontSize: 9.5, letterSpacing: 0.8, color: GOLDEN_COLOR },
  entryBody:  { flex: 1, flexDirection: 'row', alignItems: 'center' },
  entryBar:   { flexDirection: 'row', alignItems: 'center', borderLeftWidth: 3, borderTopRightRadius: 5, borderBottomRightRadius: 5, paddingVertical: 4, paddingHorizontal: 6 },
  entryMain:  { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 10.5 },
  entryHours: { fontFamily: 'Barlow-SemiBold', fontSize: 10, marginLeft: 4 },
  more:       { fontFamily: 'Barlow-Medium', fontSize: 10, color: Colors.textMuted },
  empty:      { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textVeryMuted },
  cta:        { paddingVertical: 5, paddingHorizontal: 8, borderRadius: 6, borderWidth: 1, borderColor: Colors.border, alignSelf: 'flex-start' },
  ctaText:    { fontFamily: 'Barlow-SemiBold', fontSize: 10, color: Colors.textMuted },

  // línia setmanal
  strip:           { flexDirection: 'row', justifyContent: 'space-between' },
  stripDay:        { alignItems: 'center', gap: 4 },
  stripLabel:      { fontFamily: 'Barlow-SemiBold', fontSize: 9, color: Colors.textMuted },
  stripLabelToday: { color: Colors.textPrimary },
  dot:             { width: 8, height: 8, borderRadius: 4 },
  dotEmpty:        { borderWidth: 1, borderColor: Colors.border, backgroundColor: 'transparent' },

  // mes
  mRow:       { flexDirection: 'row', alignItems: 'center', gap: GAP },
  mHead:      { textAlign: 'center', fontFamily: 'Barlow-SemiBold', fontSize: 9, color: Colors.textMuted },
  mLabel:     { fontFamily: 'Barlow-SemiBold', fontSize: 8.5, letterSpacing: 0.8, color: Colors.textMuted },
  mCell:      { borderRadius: 6, backgroundColor: Colors.surfaceSunken, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  mCellToday: { borderWidth: 1.5, borderColor: Colors.blue },
  mNum:       { fontFamily: 'Barlow-Medium', fontSize: 10, color: Colors.textMuted },
  mNumOnFill: { color: Colors.bgDark, fontFamily: 'Barlow-SemiBold' },
  mNumFirst:  { fontFamily: 'BarlowCondensed-Bold' },

  legend:     { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot:  { width: 7, height: 7, borderRadius: 2 },
  legendText: { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textMuted },
});
