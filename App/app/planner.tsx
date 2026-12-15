import { useState, useEffect, useRef, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  type NativeSyntheticEvent, type NativeScrollEvent,
} from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle,
  withSpring, withTiming, withSequence,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  IconChevronLeft, IconPlus, IconX, IconChevronRight,
  IconTarget, IconMoon, IconGripVertical,
  IconEye, IconEyeOff, IconMedal, IconTrash, IconSchool, IconCheck, IconBook, IconCalendarDown, IconCopy, IconArrowBackUp,
} from '@tabler/icons-react-native';
import { FitIcon, StudyIcon } from '@/features/onboarding/components/ServiceIcons';
import * as Haptics from 'expo-haptics';
import { Colors, FitColors, alpha } from '@/core/theme';
import { ALLOW_PAST_PLANNING } from '@/core/config';
import {
  mondayOf, loadWeeks, saveWeek, weekDayOf, dateAt, DAY_NAMES, DAY_FULL, ENTRY_COLORS, ENTRY_LABELS,
  FIT_SUBS, STUDY_HOURS, STUDY_SUBJECTS, fitLabelOf, fitSubsOf,
  GOLDEN_COLOR, isTickable, isFitSession, dayComplete,
  todayIndex,
} from '@/features/fit/planner';
import type { WeekPlan, PlanEntry, EntryType, FitSubKey } from '@/features/fit/planner';
import { useStudyHours } from '@/features/study/hooks/useStudyHours';
import { WheelPicker } from '@/features/study/components/WheelPicker';
import { StarBurst } from '@/features/fit/components/StarBurst';
import { usePlanTicks } from '@/features/fit/hooks/usePlanTicks';
import type { HourEntry } from '@/features/study/hoursLog';
import { FIT_SUB_ICON, FitSubIconRow } from '@/features/fit/components/FitSubIcons';
import { useExamDates, isoOf, EXAM_KIND_LABEL, type ExamKind } from '@/shared/hooks/useExamDates';
import { useUserInfo } from '@/features/auth/hooks/useUserInfo';
import { fitGoalOf } from '@/features/auth/services/authService';

// ─── Helpers ──────────────────────────────────────────────────────────────────

const getMondayOf = mondayOf;

function weekRangeLabel(offset: number): string {
  const mon = getMondayOf(offset);
  const sun = new Date(mon);
  sun.setDate(mon.getDate() + 6);
  const monStr = mon.toLocaleDateString('ca-ES', { day: 'numeric' });
  const sunStr = sun.toLocaleDateString('ca-ES', { day: 'numeric', month: 'short' });
  return `${monStr} – ${sunStr}`;
}


// Fecha de un día concreto (0=Lun) dentro de la semana con offset dado
function dateForDayAt(dayIndex: number, offset: number): string {
  const mon = getMondayOf(offset);
  const day = new Date(mon);
  day.setDate(mon.getDate() + dayIndex);
  return day.toLocaleDateString('ca-ES', { day: 'numeric', month: 'short' });
}

const weekEntries = (plan: WeekPlan) => Object.values(plan).flat() as PlanEntry[];

function plannedDaysCount(plan: WeekPlan): number {
  return Object.values(plan).filter(e => (e as PlanEntry[]).some(isTickable)).length;
}
function completeDaysCount(plan: WeekPlan): number {
  return Object.values(plan).filter(e => dayComplete(e as PlanEntry[])).length;
}

function totalStudyHours(plan: WeekPlan): number {
  return weekEntries(plan).filter(e => e.type === 'study').reduce((s, e) => s + (e.hours ?? 0), 0);
}

// Hores FETES d'una setmana = el registre d'hores (crono, tests, a mà, Planning).
// Es llegeix del registre i no de les tasques: és l'única font que no compta dues vegades.
function loggedHoursInWeek(log: HourEntry[], weekOffset: number): number {
  const from = isoOf(dateAt(weekOffset, 0));
  const to   = isoOf(dateAt(weekOffset + 1, 0));
  return log.filter(e => e.date >= from && e.date < to).reduce((s, e) => s + e.hours, 0);
}

type DotType = 'study' | 'fit' | 'both' | 'none';
function dayDotType(entries: PlanEntry[]): DotType {
  const hasFit   = entries.some(isFitSession);
  const hasStudy = entries.some(e => e.type === 'study' || (e.type === 'simulacro' && !isFitSession(e)));
  if (hasFit && hasStudy) return 'both';
  if (hasFit)   return 'fit';
  if (hasStudy) return 'study';
  return 'none';
}

// "AQUESTA SETMANA" · "SETMANA VINENT" · "SETMANA PASSADA" · "16 – 22 NOV."
function weekTitle(offset: number): string {
  if (offset === 0)  return 'AQUESTA SETMANA';
  if (offset === 1)  return 'SETMANA VINENT';
  if (offset === -1) return 'SETMANA PASSADA';
  return weekRangeLabel(offset).toUpperCase();
}

// ─── Day dot ──────────────────────────────────────────────────────────────────

// Ple = FET (meitat i meitat si hi ha estudi i entrenament). Planificat però
// encara no fet = anella del seu color: es veu què falta sense pintar res de vermell.
function DayDot({ entries }: { entries: PlanEntry[] }) {
  const done    = dayDotType(entries.filter(e => e.done));
  const planned = dayDotType(entries);
  if (done === 'both') {
    return (
      <View style={[s.dotSolid, { overflow: 'hidden', flexDirection: 'row' }]}>
        <View style={{ flex: 1, backgroundColor: ENTRY_COLORS.fit }} />
        <View style={{ flex: 1, backgroundColor: ENTRY_COLORS.study }} />
      </View>
    );
  }
  if (done !== 'none') return <View style={[s.dotSolid, { backgroundColor: done === 'fit' ? ENTRY_COLORS.fit : ENTRY_COLORS.study }]} />;
  if (planned === 'none') return <View style={s.dotEmpty} />;
  const ring = planned === 'fit' ? ENTRY_COLORS.fit : planned === 'study' ? ENTRY_COLORS.study : Colors.textPrimary;
  return <View style={[s.dotEmpty, { borderColor: ring }]} />;
}

// ─── Weekly summary card ──────────────────────────────────────────────────────

function WeeklySummaryCard({ plan, today, weekOffset, hoursLog }: { plan: WeekPlan; today: number; weekOffset: number; hoursLog: HourEntry[] }) {
  // L'objectiu d'estudi és el de l'usuari (onboarding / Temps d'estudi).
  // FIT_GOAL són SESSIONS (entrenaments / setmana), el mateix objectiu que
  // l'anell d'Entrenament de l'Inici.
  const { goalHours: STUDY_GOAL } = useStudyHours();
  const FIT_GOAL   = fitGoalOf(useUserInfo());

  // 23/11/2026 (Pau): la barra plena = FET; el tram clar del darrere = PLANIFICAT.
  const days      = plannedDaysCount(plan);
  const daysDone  = completeDaysCount(plan);
  const studyDone = Math.round(loggedHoursInWeek(hoursLog, weekOffset) * 10) / 10;
  const studyPlan = totalStudyHours(plan);
  const fitAll    = weekEntries(plan).filter(isFitSession);
  const fitDone   = fitAll.filter(e => e.done).length;
  const pct = (v: number, goal: number) => `${Math.min((v / goal) * 100, 100)}%` as `${number}%`;

  return (
    <View style={s.summaryCard}>
      <View style={s.summaryTopRow}>
        <Text style={s.summaryLabel}>{weekTitle(weekOffset)}</Text>
        <Text style={s.summaryDaysText}>
          <Text style={s.summaryDaysNum}>{daysDone}</Text>{` / ${days} dies fets`}
        </Text>
      </View>

      <View style={s.progressRow}>
        <StudyIcon size={14} color={ENTRY_COLORS.study} />
        <View style={s.progressTrack}>
          <View style={[s.progressGhost, { width: pct(studyPlan, STUDY_GOAL), backgroundColor: alpha(ENTRY_COLORS.study, 0.4) }]} />
          <View style={[s.progressFill, { width: pct(studyDone, STUDY_GOAL), backgroundColor: ENTRY_COLORS.study }]} />
        </View>
        <Text style={s.progressStat}>
          <Text style={{ color: ENTRY_COLORS.study }}>{String(studyDone).replace('.', ',')}h</Text>
          {` / ${STUDY_GOAL}h`}
        </Text>
      </View>

      <View style={s.progressRow}>
        <FitIcon size={14} color={ENTRY_COLORS.fit} />
        <View style={s.progressTrack}>
          <View style={[s.progressGhost, { width: pct(fitAll.length, FIT_GOAL), backgroundColor: alpha(ENTRY_COLORS.fit, 0.45) }]} />
          <View style={[s.progressFill, { width: pct(fitDone, FIT_GOAL), backgroundColor: ENTRY_COLORS.fit }]} />
        </View>
        <Text style={s.progressStat}>
          <Text style={{ color: ENTRY_COLORS.fit }}>{fitDone}</Text>
          {` / ${FIT_GOAL} ses.`}
        </Text>
      </View>

      <Text style={s.summaryHint}>Ple = fet · clar = planificat</Text>

      <View style={s.summaryDivider} />

      {/* Semana Lun–Dom; hoy destacado solo si vemos la semana actual */}
      <View style={s.weekStrip}>
        {[0, 1, 2, 3, 4, 5, 6].map(i => {
          const entries = (plan[i] ?? []) as PlanEntry[];
          const isToday = i === today && weekOffset === 0;
          return (
            <View key={i} style={s.weekStripDay}>
              <Text style={[s.weekStripLetter, isToday && s.weekStripLetterToday]}>
                {DAY_NAMES[i]}
              </Text>
              <DayDot entries={entries} />
            </View>
          );
        })}
      </View>
    </View>
  );
}

// ─── Entry bar ────────────────────────────────────────────────────────────────

function EntryBar({ entry, onRemove, isMoving = false, isNew = false, onStartMove, onCancelMove, canTick = false, armed = false, onToggleDone }: {
  entry: PlanEntry;
  armed?: boolean;              // feta i tocada 1 cop: el 2n toc la desmarca
  onRemove: () => void;
  canTick?: boolean;            // avui i dies passats (el futur no es pot haver fet)
  onToggleDone?: () => void;
  isMoving?: boolean;
  isNew?: boolean;
  onStartMove?: () => void;
  onCancelMove?: () => void;
}) {
  const color   = ENTRY_COLORS[entry.type];
  const scale   = useSharedValue(isNew ? 0.88 : 1);
  const opacity = useSharedValue(isNew ? 0 : 1);

  useEffect(() => {
    if (isNew) {
      scale.value   = withSpring(1, { damping: 14, stiffness: 220 });
      opacity.value = withTiming(1, { duration: 180 });
    }
  }, [isNew, scale, opacity]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  // Estrelles quan passa a FETA (no en carregar-la ja feta)
  const wasDone = useRef(!!entry.done);
  const [burst, setBurst] = useState(0);
  const tickScale = useSharedValue(1);
  useEffect(() => {
    if (entry.done && !wasDone.current) {
      setBurst(b => b + 1);
      tickScale.value = withSequence(withTiming(1.35, { duration: 120 }), withSpring(1, { damping: 8, stiffness: 260 }));
    }
    wasDone.current = !!entry.done;
  }, [entry.done]);   // eslint-disable-line react-hooks/exhaustive-deps
  const tickStyle = useAnimatedStyle(() => ({ transform: [{ scale: tickScale.value }] }));
  const showTick = canTick && isTickable(entry);

  return (
    <Animated.View style={animStyle}>
      <TouchableOpacity
        style={[s.entryBar, { borderLeftColor: color, backgroundColor: color + (isMoving ? '22' : entry.done ? '0A' : '14') }, isMoving && s.entryBarMoving]}
        onLongPress={!isMoving ? onStartMove : undefined}
        onPress={isMoving ? onCancelMove : undefined}
        delayLongPress={350}
        activeOpacity={isMoving ? 0.6 : 0.9}
      >
        {/* Feta = en segon pla (Pau, 23/11/2026): apagada i ratllada; el tick es queda viu */}
        <View style={[s.entryMeta, entry.done && s.doneDim]}>
          <View style={s.entryTypeRow}>
            {entry.type === 'fit'       && <FitIcon   size={9} color={color + 'BB'} />}
            {entry.type === 'study'     && <StudyIcon size={9} color={color + 'BB'} />}
            {entry.type === 'simulacro' && <IconTarget size={9} color={color + 'BB'} />}
            {entry.type === 'rest'      && <IconMoon   size={9} color={color + 'BB'} />}
            <Text style={[s.entryType, { color: color + 'AA' }]}>{ENTRY_LABELS[entry.type].toUpperCase()}</Text>
            {entry.postponed && <Text style={[s.entryType, { color: Colors.textMuted }]}>· AJORNADA</Text>}
          </View>
          <View style={s.entryLabelRow}>
            {entry.type === 'fit' && <FitSubIconRow keys={fitSubsOf(entry)} size={14} color={color} gap={4} />}
            {entry.type === 'study' && <IconBook size={15} color={color} />}
            <Text style={[s.entryInfo, { color }, entry.done && s.doneStrike]}>{entry.label}</Text>
            {entry.hours !== undefined && (
              <View style={[s.entryHoursTag, { backgroundColor: color + '20', borderColor: color + '50' }]}>
                <Text style={[s.entryHoursText, { color }]}>{String(entry.hours).replace('.', ',')}h</Text>
              </View>
            )}
          </View>
        </View>
        {armed && <Text style={[s.undoHint, { color }]}>Toca per desmarcar</Text>}
        {isMoving
          ? <IconGripVertical size={14} color={color + '99'} />
          : !armed && (
            <TouchableOpacity onPress={onRemove} hitSlop={{ top: 10, bottom: 10, left: 10, right: 6 }}>
              <IconX size={11} color={color + '77'} />
            </TouchableOpacity>
          )
        }
        {/* El tick va a la DRETA (Pau, 23/11/2026), després de la ✕ */}
        {showTick && (
          <TouchableOpacity onPress={onToggleDone} hitSlop={{ top: 10, bottom: 10, left: 6, right: 10 }} style={s.tickWrap} activeOpacity={0.7}>
            <Animated.View style={[s.tick, { borderColor: color }, entry.done && !armed && { backgroundColor: color }, tickStyle]}>
              {armed
                ? <IconArrowBackUp size={15} color={color} strokeWidth={2.5} />
                : <IconCheck size={15} color={entry.done ? Colors.bgDark : alpha(color, 0.45)} strokeWidth={3} />}
            </Animated.View>
            {burst > 0 && <StarBurst key={burst} color={color} />}
          </TouchableOpacity>
        )}

      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Picker ───────────────────────────────────────────────────────────────────

const CAT_ICONS: Record<EntryType, React.ReactNode> = {
  fit:       <FitIcon   size={16} color={ENTRY_COLORS.fit} />,
  study:     <StudyIcon size={16} color={ENTRY_COLORS.study} />,
  simulacro: <IconTarget  size={16} color={ENTRY_COLORS.simulacro} />,
  rest:      <IconMoon    size={16} color={ENTRY_COLORS.rest} />,
};

const fmtHours = (h: number) => `${String(h).replace('.', ',')} h`;
const temaOpt  = (t: { num: number; title: string } | null) => (t ? `T${t.num} · ${t.title}` : 'Estudi general');
const TEMA_OPTS = ['Estudi general', ...STUDY_SUBJECTS.map(temaOpt)];
// Hores: 1a opció = sense especificar (Pau, 23/11/2026)
const NO_HOURS   = 'No especificar';
const HOURS_OPTS = [NO_HOURS, ...STUDY_HOURS.map(fmtHours)];

function Picker({ onAdd, onClose }: {
  onAdd: (e: Omit<PlanEntry, 'id'>) => void;
  onClose: () => void;
}) {
  const [cat,          setCat]          = useState<EntryType | null>(null);
  const [hours,        setHours]        = useState<number | null>(null);
  const [fitSel,       setFitSel]       = useState<FitSubKey[]>([]);
  const [subject,      setSubject]      = useState<{ num: number; title: string } | null>(null);

  function emit(type: EntryType, label: string, h?: number) {
    onAdd({ type, label, ...(h !== undefined ? { hours: h } : {}) });
    onClose();
  }


  // ── Paso 1 — categoría ──────────────────────────────────────────────────────
  if (!cat) {
    const DIRECT: Partial<Record<EntryType, string>> = { rest: 'Relax' };
    const types: EntryType[] = ['fit', 'study', 'simulacro', 'rest'];
    return (
      <View style={s.picker}>
        <View style={s.pickerHeader}>
          <Text style={s.pickerHint}>Què faràs?</Text>
          <TouchableOpacity onPress={onClose} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <IconX size={13} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>
        <View style={s.catRow}>
          {types.map(type => {
            const color       = ENTRY_COLORS[type];
            const directLabel = DIRECT[type];
            return (
              <TouchableOpacity
                key={type}
                style={[s.catCard, { borderColor: color + '30', backgroundColor: color + '08' }]}
                onPress={() => directLabel ? emit(type, directLabel) : setCat(type)}
                activeOpacity={0.72}
              >
                {CAT_ICONS[type]}
                <Text style={[s.catCardLabel, { color }]}>{ENTRY_LABELS[type]}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  }

  // ── Simulacro — subtipo ──────────────────────────────────────────────────────
  if (cat === 'simulacro') {
    return (
      <View style={s.picker}>
        <View style={s.pickerHeader}>
          <TouchableOpacity onPress={() => setCat(null)} style={s.backRow}>
            <IconChevronRight size={11} color={Colors.textMuted} style={{ transform: [{ rotate: '180deg' }] }} />
            <Text style={[s.pickerHint, { color: ENTRY_COLORS.simulacro }]}>Simulacre</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onClose} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <IconX size={13} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>
        <View style={s.chipRow}>
          <TouchableOpacity
            style={[s.subChip, { borderColor: ENTRY_COLORS.study + '66' }]}
            onPress={() => emit('simulacro', 'Simulacre · Estudi')}
            activeOpacity={0.75}
          >
            <StudyIcon size={14} color={ENTRY_COLORS.study} />
            <Text style={[s.subChipText, { color: ENTRY_COLORS.study }]}>Estudi</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[s.subChip, { borderColor: ENTRY_COLORS.fit + '66' }]}
            onPress={() => emit('simulacro', 'Simulacre · Físic')}
            activeOpacity={0.75}
          >
            <FitIcon size={14} color={ENTRY_COLORS.fit} />
            <Text style={[s.subChipText, { color: ENTRY_COLORS.fit }]}>Físic</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ── Entreno — sub-categoría ──────────────────────────────────────────────────
  if (cat === 'fit') {
    return (
      <View style={s.picker}>
        <View style={s.pickerHeader}>
          <TouchableOpacity onPress={() => setCat(null)} style={s.backRow}>
            <IconChevronRight size={11} color={Colors.textMuted} style={{ transform: [{ rotate: '180deg' }] }} />
            <Text style={[s.pickerHint, { color: ENTRY_COLORS.fit }]}>Entrenament</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onClose} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <IconX size={13} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>
        {/* Selecció múltiple: una sessió pot combinar coses (23/11/2026, Pau) */}
        <Text style={s.fitNote}>Pots marcar-ne més d&apos;una: tot plegat compta com 1 sessió.</Text>
        <View style={s.chipRow}>
          {FIT_SUBS.map(sub => {
            const sel = fitSel.includes(sub.key);
            const c   = sel ? Colors.bgDark : ENTRY_COLORS.fit;
            return (
              <TouchableOpacity
                key={sub.key}
                style={[s.subChip, { borderColor: ENTRY_COLORS.fit + '66' }, sel && { backgroundColor: ENTRY_COLORS.fit, borderColor: ENTRY_COLORS.fit }]}
                onPress={() => setFitSel(cur => cur.includes(sub.key) ? cur.filter(k => k !== sub.key) : [...cur, sub.key])}
                activeOpacity={0.75}
              >
                {FIT_SUB_ICON[sub.key]({ size: 14, color: c })}
                <Text style={[s.subChipText, { color: c }]}>{sub.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <TouchableOpacity
          style={[s.addStudyBtn, { backgroundColor: ENTRY_COLORS.fit }, fitSel.length === 0 && { opacity: 0.35 }]}
          disabled={fitSel.length === 0}
          onPress={() => {
            const keys = FIT_SUBS.map(f => f.key).filter(k => fitSel.includes(k));   // ordre fix
            onAdd({ type: 'fit', label: fitLabelOf(keys), subs: keys });
            onClose();
          }}
          activeOpacity={0.8}
        >
          <Text style={s.addStudyBtnText}>{fitSel.length > 1 ? `Afegir sessió (${fitSel.length})` : 'Afegir'}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── Estudio ──────────────────────────────────────────────────────────────────
  if (cat === 'study') {
    return (
      <View style={s.picker}>
        <View style={s.pickerHeader}>
          <TouchableOpacity onPress={() => setCat(null)} style={s.backRow}>
            <IconChevronRight size={11} color={Colors.textMuted} style={{ transform: [{ rotate: '180deg' }] }} />
            <Text style={[s.pickerHint, { color: ENTRY_COLORS.study }]}>Estudi</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onClose} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <IconX size={13} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Dues rodetes de costat (Pau, 23/11/2026): tema a l'esquerra, hores a la dreta */}
        <View style={s.studyWheels}>
          <View style={s.studyWheelTema}>
            <Text style={s.studySectionLabel}>TEMA</Text>
            <WheelPicker
              value={temaOpt(subject)}
              options={TEMA_OPTS}
              align="left"
              onChange={v => setSubject(STUDY_SUBJECTS[TEMA_OPTS.indexOf(v) - 1] ?? null)}
              accent={ENTRY_COLORS.study}
            />
          </View>
          <View style={s.studyWheelHours}>
            <Text style={s.studySectionLabel}>HORES</Text>
            <WheelPicker
              value={hours === null ? NO_HOURS : fmtHours(hours)}
              options={HOURS_OPTS}
              onChange={v => setHours(v === NO_HOURS ? null : STUDY_HOURS[STUDY_HOURS.map(fmtHours).indexOf(v)] ?? null)}
              accent={ENTRY_COLORS.study}
            />
          </View>
        </View>
        {/* el nom sencer: a la rodeta només hi cap el començament */}
        <Text style={s.studyTemaFull} numberOfLines={2}>
          {subject ? `T${subject.num} · ${subject.title}` : 'Estudi general'}{hours !== null ? ` · ${fmtHours(hours)}` : ''}
        </Text>

        <TouchableOpacity
          style={s.addStudyBtn}
          onPress={() => emit(
            'study',
            subject ? `T${subject.num}. ${subject.title}` : 'Estudi general',
            hours ?? undefined,
          )}
          activeOpacity={0.8}
        >
          <Text style={s.addStudyBtnText}>Afegir</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return null;
}

// ─── Day row (hoy y el resto usan el mismo componente) ────────────────────────

function DayRow({ canTick, armedId, onToggleDone, exam, dayIndex, weekOffset, entries, isToday, isOpen, onOpen, onAdd, onRemove, movingEntry, onStartMove, onDrop, onCancelMove, newEntryId, showGoldenReward, showTasks, canPlan }: {
  canTick: boolean;
  armedId: string | null;
  onToggleDone: (e: PlanEntry) => void;
  exam?: ExamKind | null;        // dia d'examen (Perfil) → marcat en groc
  dayIndex: number;
  weekOffset: number;
  entries: PlanEntry[];
  isToday: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onAdd: (e: Omit<PlanEntry, 'id'>) => void;
  onRemove: (id: string) => void;
  movingEntry: Moving | null;
  onStartMove: (entry: PlanEntry) => void;
  onDrop: () => void;
  onCancelMove: () => void;
  newEntryId: string | null;
  showGoldenReward: boolean;
  showTasks: boolean;
  canPlan: boolean;              // false = dia passat amb ALLOW_PAST_PLANNING apagat
}) {
  const isSource    = movingEntry?.fromDay === dayIndex && movingEntry.fromWeek === weekOffset;
  const isTarget    = movingEntry !== null && !isSource && canPlan;
  const isEmpty     = entries.length === 0;
  const showEntries = (showTasks || isOpen) && entries.length > 0;
  // La medalla ja no es dona per PLANIFICAR, sinó per FER-HO tot (23/11/2026)
  const isGolden    = dayComplete(entries);

  const glowOpacity = useSharedValue(0);
  useEffect(() => {
    if (showGoldenReward) {
      glowOpacity.value = withSequence(
        withTiming(1, { duration: 250 }),
        withTiming(0, { duration: 700 }),
      );
    }
  }, [showGoldenReward, glowOpacity]);
  const glowStyle = useAnimatedStyle(() => ({ opacity: glowOpacity.value }));

  if (isTarget) {
    return (
      <TouchableOpacity style={[s.dayRow, s.dayRowTarget]} onPress={onDrop} activeOpacity={0.85}>
        <View style={s.dayRowHeader}>
          <View style={s.dayMeta}>
            <View style={s.dayNameRow}>
              <Text style={[s.dayName, isToday && s.dayNameToday]}>{DAY_FULL[dayIndex]}</Text>
              <View style={s.medalSlot}>
                {isGolden && <IconMedal size={14} color={GOLDEN_COLOR} />}
              </View>
            </View>
            <Text style={s.dayDate}>{dateForDayAt(dayIndex, weekOffset)}</Text>
          </View>
          <View style={s.dayRowRight}>
            {!isEmpty && (
              <View style={s.slimSummary}>
                {entries.slice(0, 4).map(e => (
                  <View key={e.id} style={[s.activityTag, { backgroundColor: ENTRY_COLORS[e.type] + '20', borderColor: ENTRY_COLORS[e.type] + '55' }]}>
                    {e.type === 'fit'       && <FitIcon   size={10} color={ENTRY_COLORS.fit} />}
                    {e.type === 'study'     && <StudyIcon size={10} color={ENTRY_COLORS.study} />}
                    {e.type === 'simulacro' && <IconTarget size={10} color={ENTRY_COLORS.simulacro} />}
                    {e.type === 'rest'      && <IconMoon   size={10} color={ENTRY_COLORS.rest} />}
                  </View>
                ))}
              </View>
            )}
            <View style={s.dropHerePill}>
              <Text style={s.dropZoneText}>MOURE AQUÍ</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={[s.dayRow, isToday && s.dayRowToday, (isOpen || (showTasks && !isEmpty)) && s.dayRowOpen, exam && s.dayRowExam]}>
      <Animated.View style={[s.goldenGlow, glowStyle]} pointerEvents="none" />

      <TouchableOpacity style={s.dayRowHeader} onPress={onOpen} activeOpacity={0.75}>
        <View style={s.dayMeta}>
          <View style={s.dayNameRow}>
            <Text style={[s.dayName, isToday && s.dayNameToday]}>{DAY_FULL[dayIndex]}</Text>
            {/* slot de ancho fijo para mantener alineación en todos los días */}
            <View style={s.medalSlot}>
              {isGolden && <IconMedal size={14} color={GOLDEN_COLOR} />}
            </View>
          </View>
          <Text style={s.dayDate}>{dateForDayAt(dayIndex, weekOffset)}</Text>
          {exam && (
            <View style={s.examChip}>
              <IconSchool size={11} color={GOLDEN_COLOR} />
              <Text style={s.examChipText}>{EXAM_KIND_LABEL[exam]}</Text>
            </View>
          )}
        </View>
        <View style={s.dayRowRight}>
          {/* Icono-tags cuando colapsado y hay entradas */}
          {!showTasks && !isEmpty && (
            <View style={s.slimSummary}>
              {entries.slice(0, 4).map(e => {
                const isMovingThis = movingEntry?.entry.id === e.id;
                const tagStyle = [
                  s.activityTag,
                  { backgroundColor: ENTRY_COLORS[e.type] + '20', borderColor: ENTRY_COLORS[e.type] + '55' },
                  isMovingThis ? { opacity: 0.35 as number, borderColor: ENTRY_COLORS[e.type] + 'AA' } : undefined,
                ];
                const icon = (
                  <>
                    {e.type === 'fit'       && <FitIcon   size={10} color={ENTRY_COLORS.fit} />}
                    {e.type === 'study'     && <StudyIcon size={10} color={ENTRY_COLORS.study} />}
                    {e.type === 'simulacro' && <IconTarget size={10} color={ENTRY_COLORS.simulacro} />}
                    {e.type === 'rest'      && <IconMoon   size={10} color={ENTRY_COLORS.rest} />}
                  </>
                );
                // Mantenir premut = moure (també amb les tasques plegades)
                return !movingEntry ? (
                  <TouchableOpacity key={e.id} style={tagStyle} onLongPress={() => onStartMove(e)} delayLongPress={350} activeOpacity={0.6}>
                    {icon}
                  </TouchableOpacity>
                ) : (
                  <View key={e.id} style={tagStyle}>{icon}</View>
                );
              })}
              {entries.length > 4 && <Text style={s.slimMore}>+{entries.length - 4}</Text>}
            </View>
          )}
          {!movingEntry && canPlan && (
            <View style={[s.addBtn, isOpen && s.addBtnOpen]}>
              {isOpen
                ? <IconX size={13} color={Colors.blue} />
                : <IconPlus size={13} color={Colors.textMuted} />}
            </View>
          )}
        </View>
      </TouchableOpacity>

      {(showEntries || isOpen) && (
        <View style={s.dayRowExpanded}>
          {showEntries && (
            <View style={s.entryList}>
              {entries.map(e => (
                <EntryBar
                  key={e.id}
                  entry={e}
                  onRemove={() => onRemove(e.id)}
                  isMoving={isSource && movingEntry !== null && movingEntry.entry.id === e.id}
                  isNew={newEntryId === e.id}
                  onStartMove={() => onStartMove(e)}
                  onCancelMove={onCancelMove}
                  canTick={canTick}
                  armed={armedId === e.id}
                  onToggleDone={() => onToggleDone(e)}
                />
              ))}
            </View>
          )}
          {isOpen && canPlan && <Picker onAdd={onAdd} onClose={onOpen} />}
        </View>
      )}
    </View>
  );
}

type Moving = { entry: PlanEntry; fromWeek: number; fromDay: number };
type DayRef = { w: number; d: number };
const sameDay = (a: DayRef | null, w: number, d: number) => !!a && a.w === w && a.d === d;

// ─── Página ───────────────────────────────────────────────────────────────────

export default function PlannerPage() {
  const router = useRouter();
  // Sempre s'obre a AVUI (Pau, 23/11/2026), també si s'hi entra tocant un altre dia
  const start    = weekDayOf(0);

  // 🔄 23/11/2026 (Pau): ja no és una setmana amb selector, sinó una LLISTA
  // CONTÍNUA de dies que s'obre a AVUI (o al dia demanat) i es pot fer córrer
  // cap al passat i cap al futur. Les setmanes es carreguen per trams quan
  // t'acostes a una vora. El resum i les accions (moure, buidar, copiar) són
  // de la setmana que tens a la vista.
  const [range, setRange]                   = useState({ from: Math.min(-4, start.week - 1), to: Math.max(8, start.week + 4) });
  const [weeks, setWeeks]                   = useState<Record<number, WeekPlan>>({});
  // La llista es pinta quan ja hi ha dades: si no, en arribar, els dies passats
  // amb tasques creixen i empenyen AVUI cap avall després d'haver-hi fet scroll.
  const [loaded, setLoaded]                 = useState(false);
  const [openDay, setOpenDay]               = useState<DayRef | null>(null);
  const [movingEntry, setMovingEntry]       = useState<Moving | null>(null);
  const [newEntryId, setNewEntryId]         = useState<string | null>(null);
  const [goldenRewardDay, setGoldenRewardDay] = useState<DayRef | null>(null);
  const [showAllTasks, setShowAllTasks]     = useState(true);
  const [visibleWeek, setVisibleWeek]       = useState(start.week);
  const [confirmClear, setConfirmClear]     = useState(false);
  const confirmClearTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const today = todayIndex();
  const { kindOf } = useExamDates();

  const scrollRef   = useRef<ScrollView>(null);
  const headerY     = useRef<Record<number, number>>({});   // y de la capçalera de cada setmana
  const didInitial  = useRef(false);
  const startRowY   = useRef<number | null>(null);          // y del dia inicial DINS la seva setmana
  const scrollY     = useRef(0);
  const contentH    = useRef(0);
  const viewportH   = useRef(0);
  const loading     = useRef(false);
  const prependFrom = useRef<number | null>(null);          // alçada abans d'afegir setmanes a dalt

  // Càrrega inicial
  useEffect(() => { void loadWeeks(range.from, range.to).then(w => { setWeeks(w); setLoaded(true); }); }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  const extend = useCallback(async (dir: -1 | 1) => {
    if (loading.current) return;
    loading.current = true;
    const CHUNK = 4;
    if (dir === -1) {
      const from = range.from - CHUNK;
      const more = await loadWeeks(from, range.from - 1);
      prependFrom.current = contentH.current;
      setWeeks(w => ({ ...more, ...w }));
      setRange(r => ({ ...r, from }));
    } else {
      const to = range.to + CHUNK;
      const more = await loadWeeks(range.to + 1, to);
      setWeeks(w => ({ ...w, ...more }));
      setRange(r => ({ ...r, to }));
    }
    loading.current = false;
  }, [range]);

  function onScroll(e: NativeSyntheticEvent<NativeScrollEvent>) {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
    const y = contentOffset.y;
    scrollY.current = y; viewportH.current = layoutMeasurement.height;
    // setmana a la vista = l'última capçalera que ja ha passat per dalt
    let vis = range.from;
    for (let w = range.from; w <= range.to; w++) {
      const hy = headerY.current[w];
      if (hy !== undefined && hy <= y + 24) vis = w;
    }
    if (vis !== visibleWeek) setVisibleWeek(vis);
    if (!didInitial.current) return;
    if (y < 250) void extend(-1);
    if (y + layoutMeasurement.height > contentSize.height - 500) void extend(1);
  }

  function onContentSizeChange(_w: number, h: number) {
    // En afegir setmanes a DALT tot baixa: es compensa perquè no salti
    if (prependFrom.current !== null) {
      const delta = h - prependFrom.current;
      prependFrom.current = null;
      if (delta > 0) scrollRef.current?.scrollTo({ y: scrollY.current + delta, animated: false });
    }
    contentH.current = h;
  }

  // Primer dia a dalt = avui (o el demanat). Un sol cop. Cal la y de la setmana
  // I la del dia dins la setmana: els onLayout dels fills arriben ABANS que el
  // del pare, així que qui arribi segon fa el scroll.
  function tryInitialScroll() {
    if (didInitial.current) return;
    const by = headerY.current[start.week];
    if (by === undefined || startRowY.current === null) return;
    const y = Math.max(0, by + startRowY.current - 4);
    // A Android el scrollTo s'ignora si arriba abans que el ScrollView acabi de pintar
    // (Pau, 14/12/2026: al mòbil no obria a avui). Es repeteix fins que la llista hi és.
    const go = () => scrollRef.current?.scrollTo({ y, animated: false });
    go();
    [60, 200, 450].forEach(ms => setTimeout(() => { if (scrollY.current < y - 8) go(); }, ms));
    setTimeout(() => { didInitial.current = true; }, 600);
  }

  // Botó "Avui": torna ràpid al dia d'avui
  function goToday() {
    const by = headerY.current[0];
    if (by === undefined || startRowY.current === null) return;
    scrollRef.current?.scrollTo({ y: Math.max(0, by + startRowY.current - 4), animated: true });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  async function persistWeek(w: number, plan: WeekPlan) {
    setWeeks(prev => ({ ...prev, [w]: plan }));
    await saveWeek(w, plan);
  }

  // Fet / no fet: la mateixa lògica que la caixa de l'Inici
  const ticks = usePlanTicks({
    weeks,
    persistWeek: (w, p) => persistWeek(w, p),
    onDayComplete: (w, d) => {
      setGoldenRewardDay({ w, d });
      setTimeout(() => setGoldenRewardDay(null), 1500);
    },
  });

  // Copiar: el pla de la setmana PASSADA a AQUESTA (Pau, 23/11/2026). Només als
  // dies que encara venen (avui inclòs) i sense duplicar el que ja hi ha.
  const [copied, setCopied] = useState(false);
  async function copyLastWeek() {
    const src = weeks[-1] ?? {};
    const cur = weeks[0] ?? {};
    const next: WeekPlan = { ...cur };
    let added = 0;
    for (let d = ALLOW_PAST_PLANNING ? 0 : today; d < 7; d++) {
      const have = (cur[d] ?? []) as PlanEntry[];
      const fresh = ((src[d] ?? []) as PlanEntry[])
        .filter(e => !have.some(h => h.type === e.type && h.label === e.label))
        // La còpia és un PLA nou: res ve marcat com a fet
        .map(({ done: _d, doneHours: _h, hoursEntryId: _i, postponed: _p, ...e }) => ({
          ...e, id: Date.now().toString() + Math.random().toString(36).slice(2),
        }));
      if (fresh.length) { next[d] = [...have, ...fresh]; added += fresh.length; }
    }
    if (added === 0) { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); return; }
    await persistWeek(0, next);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setOpenDay(null); setMovingEntry(null);
    setCopied(true); setTimeout(() => setCopied(false), 1800);
    goToday();
  }

  function addEntry(w: number, day: number, entry: Omit<PlanEntry, 'id'>) {
    const plan        = weeks[w] ?? {};
    const current     = (plan[day] ?? []) as PlanEntry[];
    const id          = Date.now().toString();
    const newEntries  = [...current, { ...entry, id }];

    void persistWeek(w, { ...plan, [day]: newEntries });
    setOpenDay(null);
    setNewEntryId(id);
    setTimeout(() => setNewEntryId(null), 1500);

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  function removeEntry(w: number, day: number, id: string) {
    const plan = weeks[w] ?? {};
    ticks.dropHours((plan[day] ?? []).filter(e => e.id === id));
    void persistWeek(w, { ...plan, [day]: (plan[day] ?? []).filter(e => e.id !== id) });
  }

  function startMove(entry: PlanEntry, w: number, fromDay: number) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setMovingEntry({ entry, fromWeek: w, fromDay });
    setOpenDay(null);
  }

  async function dropEntry(w: number, toDay: number) {
    if (!movingEntry) return;
    const { entry, fromWeek, fromDay } = movingEntry;
    const src = weeks[fromWeek] ?? {};
    const srcNext: WeekPlan = { ...src, [fromDay]: (src[fromDay] ?? []).filter(e => e.id !== entry.id) };
    if (fromWeek === w) {
      await persistWeek(w, { ...srcNext, [toDay]: [...(srcNext[toDay] ?? []), entry] });
    } else {
      const dst = weeks[w] ?? {};
      await persistWeek(fromWeek, srcNext);
      await persistWeek(w, { ...dst, [toDay]: [...(dst[toDay] ?? []), entry] });
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setMovingEntry(null);
  }

  function cancelMove() { setMovingEntry(null); }

  function clearWeek() {
    if (!confirmClear) {
      setConfirmClear(true);
      confirmClearTimer.current = setTimeout(() => setConfirmClear(false), 3000);
    } else {
      clearTimeout(confirmClearTimer.current);
      setConfirmClear(false);
      ticks.dropHours(Object.values(weeks[0] ?? {}).flat() as PlanEntry[]);
      void persistWeek(0, {});   // sempre AQUESTA setmana, sencera
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  }

  const weekList = Array.from({ length: range.to - range.from + 1 }, (_, i) => range.from + i);

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>

      <View style={s.nav}>
        <TouchableOpacity onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={s.navBtn}>
          <IconChevronLeft size={20} color={FitColors.text} />
        </TouchableOpacity>
        <Text style={s.navTitle}>{movingEntry ? 'MOURE A...' : 'PLANIFICACIÓ'}</Text>
        {movingEntry ? (
          <TouchableOpacity onPress={cancelMove} style={s.cancelBtn}>
            <Text style={s.cancelBtnText}>Cancel·lar</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => setShowAllTasks(v => !v)} style={s.navBtn}>
            {showAllTasks
              ? <IconEyeOff size={18} color={Colors.textMuted} />
              : <IconEye    size={18} color={Colors.textMuted} />
            }
          </TouchableOpacity>
        )}
      </View>

      {/* Resum i accions de la setmana que es veu a la llista */}
      <View style={s.topFixed}>
        <WeeklySummaryCard plan={weeks[visibleWeek] ?? {}} today={today} weekOffset={visibleWeek} hoursLog={ticks.hoursLog} />

        {/* Accions (Pau, 23/11/2026): Avui · Buidar aquesta setmana · Copiar la
            passada. Moure ja no té botó: es manté premuda la tasca. */}
        <View style={s.quickActionsWrap}>
          <TouchableOpacity style={s.quickActionItem} onPress={goToday} activeOpacity={0.7}>
            <IconCalendarDown size={14} color={Colors.blue} />
            <Text style={[s.quickActionText, { color: Colors.blue }]}>Avui</Text>
          </TouchableOpacity>

          <View style={s.quickActionDivider} />

          <TouchableOpacity
            style={[s.quickActionItem, confirmClear && s.quickActionIconConfirm]}
            onPress={clearWeek}
            activeOpacity={0.7}
          >
            <IconTrash size={14} color={confirmClear ? Colors.error : alpha(Colors.error, 0.6)} />
            <Text style={[s.quickActionText, confirmClear && { color: Colors.error }]}>
              {confirmClear ? 'Segur? Toca-ho' : 'Buidar setmana'}
            </Text>
          </TouchableOpacity>

          <View style={s.quickActionDivider} />

          <TouchableOpacity style={s.quickActionItem} onPress={() => void copyLastWeek()} activeOpacity={0.7}>
            {copied ? <IconCheck size={14} color={Colors.teal} /> : <IconCopy size={14} color={Colors.textDim} />}
            <Text style={[s.quickActionText, copied && { color: Colors.teal }]}>{copied ? 'Copiada' : 'Copiar passada'}</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.moveHint}>Mantén premuda una tasca per moure-la a un altre dia</Text>
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={s.content}
        keyboardShouldPersistTaps="handled"
        onScroll={onScroll}
        scrollEventThrottle={32}
        onContentSizeChange={onContentSizeChange}
      >
        {loaded && weekList.map(w => {
          const plan = weeks[w] ?? {};
          return (
            <View key={w} style={s.weekBlock} onLayout={e => { headerY.current[w] = e.nativeEvent.layout.y; if (w === start.week) tryInitialScroll(); }}>
              <View style={s.weekSep}>
                <Text style={[s.weekSepText, w === 0 && { color: Colors.blue }]}>
                  {w === 0 ? `AQUESTA SETMANA · ${weekRangeLabel(w)}` : weekRangeLabel(w)}
                </Text>
                <View style={s.weekSepLine} />
              </View>

              {[0, 1, 2, 3, 4, 5, 6].map(i => {
                const isStart = w === start.week && i === start.day;
                return (
                  <View
                    key={i}
                    onLayout={isStart ? e => { startRowY.current = e.nativeEvent.layout.y; tryInitialScroll(); } : undefined}
                  >
                    <DayRow
                      canTick={w < 0 || (w === 0 && i <= today)}
                      armedId={ticks.armedId}
                      onToggleDone={e => ticks.toggle(w, i, e)}
                      exam={kindOf(isoOf(dateAt(w, i)))}
                      dayIndex={i}
                      weekOffset={w}
                      entries={(plan[i] ?? []) as PlanEntry[]}
                      isToday={i === today && w === 0}
                      isOpen={sameDay(openDay, w, i)}
                      onOpen={() => setOpenDay(sameDay(openDay, w, i) ? null : { w, d: i })}
                      onAdd={e => addEntry(w, i, e)}
                      onRemove={id => removeEntry(w, i, id)}
                      movingEntry={movingEntry}
                      onStartMove={e => startMove(e, w, i)}
                      onDrop={() => void dropEntry(w, i)}
                      onCancelMove={cancelMove}
                      newEntryId={newEntryId}
                      showGoldenReward={sameDay(goldenRewardDay, w, i)}
                      showTasks={showAllTasks}
                      canPlan={ALLOW_PAST_PLANNING || w > 0 || (w === 0 && i >= today)}
                    />
                  </View>
                );
              })}
            </View>
          );
        })}
      </ScrollView>

      {ticks.ui}
    </SafeAreaView>
  );
}

// ─── Estilos ──────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  root:    { flex: 1, backgroundColor: FitColors.background },
  content: { paddingHorizontal: 14, paddingBottom: 40, gap: 14 },
  topFixed: { paddingHorizontal: 14, paddingBottom: 8, gap: 8 },
  weekBlock: { gap: 10 },
  weekSep:     { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 4 },
  weekSepText: { fontFamily: 'Barlow-SemiBold', fontSize: 10.5, letterSpacing: 1.2, color: Colors.textMuted },
  weekSepLine: { flex: 1, height: 1, backgroundColor: Colors.divider },

  // ── Nav ───────────────────────────────────────────────────────────────────
  nav: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  navBtn:        { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  navTitle:      { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 3, color: Colors.textMuted },
  cancelBtn:     { paddingHorizontal: 10, paddingVertical: 6 },
  cancelBtnText: { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textMuted },

  // ── Week selector ─────────────────────────────────────────────────────────
  weekSelectorRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 2, gap: 16,
  },
  weekChevron:       { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  weekLabelPill:     { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10 },
  weekLabelPillActive: { backgroundColor: alpha(Colors.blue, 0.15) },
  weekLabel:         { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textSecondary, letterSpacing: 0.3 },
  weekLabelCurrent:  { color: Colors.blue },

  // Flame fuera de la card
  streakRow: { flexDirection: 'row', justifyContent: 'flex-start', paddingHorizontal: 2, paddingBottom: 5 },
  streakPill: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: alpha(Colors.gold, 0.12),
    paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8,
  },
  streakText: { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: GOLDEN_COLOR },

  // ── Summary card ──────────────────────────────────────────────────────────
  summaryCard: {
    backgroundColor: FitColors.surface, borderRadius: 14,
    borderWidth: 1, borderColor: FitColors.border, padding: 14, gap: 11,
  },
  summaryTopRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  summaryLabel:    { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 1.5, color: Colors.textMuted },
  summaryDaysText: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textDim },
  summaryDaysNum:  { fontFamily: 'Barlow-SemiBold', color: Colors.textPrimary },

  progressRow:  { flexDirection: 'row', alignItems: 'center', gap: 8 },
  progressTrack: {
    flex: 1, height: 4, borderRadius: 2,
    backgroundColor: Colors.border, overflow: 'hidden',
  },
  progressFill: { height: 4, borderRadius: 2 },
  progressGhost: { position: 'absolute', left: 0, top: 0, height: 4, borderRadius: 2 },
  summaryHint:  { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textVeryMuted, textAlign: 'right', marginTop: -2 },
  tickWrap:     { marginLeft: 14, alignItems: 'center', justifyContent: 'center' },
  tick:         { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  progressStat: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textDim, width: 76, textAlign: 'right' },

  summaryDivider: { height: 1, backgroundColor: Colors.divider },

  weekStrip:    { flexDirection: 'row', justifyContent: 'space-between' },
  weekStripDay: { alignItems: 'center', gap: 4, flex: 1 },
  weekStripLetter:      { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.textMuted },
  weekStripLetterToday: { color: Colors.blue },

  // Dots
  dotSolid: { width: 6, height: 6, borderRadius: 3 },
  dotEmpty: { width: 6, height: 6, borderRadius: 3, borderWidth: 1, borderColor: Colors.textVeryMuted },

  // ── Quick actions ─────────────────────────────────────────────────────────
  quickActionsWrap: {
    flexDirection: 'row',
    backgroundColor: Colors.bgDark,
    borderRadius: 12, borderWidth: 1, borderColor: Colors.border,
    overflow: 'hidden',
  },
  quickActionItem:       { flex: 1, flexDirection: 'row', gap: 6, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
  moveHint:              { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted, textAlign: 'center' },
  quickActionItemActive: { backgroundColor: alpha(Colors.blue, 0.1) },
  quickActionText:       { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textDim },
  quickActionDivider:    { width: 1, backgroundColor: Colors.border },
  quickActionIcon:       { width: 44, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
  quickActionIconConfirm:{ backgroundColor: alpha(Colors.error, 0.1) },

  // ── Day row ───────────────────────────────────────────────────────────────
  dayRow: {
    backgroundColor: FitColors.surface, borderRadius: 12,
    borderWidth: 1, borderColor: FitColors.border, overflow: 'hidden',
  },
  dayRowToday:  { borderColor: alpha(Colors.blue, 0.5) },
  dayRowExam:   { borderColor: GOLDEN_COLOR, backgroundColor: alpha(GOLDEN_COLOR, 0.08) },
  examChip:     { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4, alignSelf: 'flex-start', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 6, backgroundColor: alpha(GOLDEN_COLOR, 0.15) },
  examChipText: { fontFamily: 'Barlow-SemiBold', fontSize: 9.5, letterSpacing: 1, color: GOLDEN_COLOR },
  dayRowOpen:   { borderColor: alpha(Colors.blue, 0.25) },
  dayRowTarget: { borderColor: alpha(Colors.blue, 0.45), borderStyle: 'dashed' },

  goldenGlow: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    borderRadius: 11, backgroundColor: alpha(Colors.gold, 0.14),
    borderWidth: 1, borderColor: alpha(Colors.gold, 0.6),
  },

  dayRowHeader: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 10, gap: 8,
  },
  dayMeta:    { flex: 1, gap: 1 },
  dayNameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  medalSlot:  { width: 18, alignItems: 'center' },
  dayName:       { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: FitColors.text },
  dayNameToday:  { color: Colors.blue },
  dayDate:       { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },

  dayRowRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },

  slimSummary: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  activityTag: {
    width: 22, height: 22, borderRadius: 6,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1,
  },
  slimMore:  { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textVeryMuted },
  slimHours: { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.textDim },

  addBtn:     { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bgDark },
  addBtnOpen: { backgroundColor: alpha(Colors.blue, 0.12) },

  dayRowExpanded: { paddingHorizontal: 14, paddingBottom: 12, gap: 10 },

  // ── Entries ───────────────────────────────────────────────────────────────
  entryList:      { gap: 5 },
  entryBar:       { flexDirection: 'row', alignItems: 'center', borderLeftWidth: 3, borderTopRightRadius: 6, borderBottomRightRadius: 6, paddingVertical: 7, paddingHorizontal: 10 },
  entryBarMoving: { opacity: 0.7 },
  doneDim:        { opacity: 0.5 },
  doneStrike:     { textDecorationLine: 'line-through' },
  undoHint:       { fontFamily: 'Barlow-SemiBold', fontSize: 11 },
  entryMeta:      { flex: 1, gap: 1 },
  entryTypeRow:   { flexDirection: 'row', alignItems: 'center', gap: 3 },
  entryType:      { fontFamily: 'Barlow-SemiBold', fontSize: 7, letterSpacing: 1.2 },
  entryLabelRow:  { flexDirection: 'row', alignItems: 'center', gap: 7, flexWrap: 'wrap' },
  entryInfo:      { fontFamily: 'Barlow-SemiBold', fontSize: 13 },
  entryHoursTag:  { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5, borderWidth: 1 },
  entryHoursText: { fontFamily: 'Barlow-SemiBold', fontSize: 10 },

  dropHerePill: {
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 7,
    backgroundColor: alpha(Colors.blue, 0.12), borderWidth: 1, borderColor: alpha(Colors.blue, 0.35),
  },
  dropZoneText: { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 1.2, color: Colors.blue },

  // ── Picker ────────────────────────────────────────────────────────────────
  picker:       { gap: 12, paddingTop: 2, borderTopWidth: 1, borderTopColor: Colors.divider },
  pickerHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pickerHint:   { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 0.5, color: Colors.textMuted },
  backRow:      { flexDirection: 'row', alignItems: 'center', gap: 4 },

  catRow:  { flexDirection: 'row', gap: 6 },
  catCard: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingVertical: 10, paddingHorizontal: 4, gap: 5, borderRadius: 10, borderWidth: 1,
  },
  catCardLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 0.2, textAlign: 'center' },

  fitNote:     { fontFamily: 'Barlow-Regular', fontSize: 11.5, color: Colors.textMuted },
  chipRow:     { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  subChip:     { paddingHorizontal: 13, paddingVertical: 7, borderRadius: 16, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  subChipText: { fontFamily: 'Barlow-Regular', fontSize: 12 },

  studySection:      { gap: 7 },
  studySectionLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 8, letterSpacing: 1.5, color: Colors.textMuted },

  studyWheels:     { flexDirection: 'row', gap: 10 },
  studyWheelTema:  { flex: 1.55, gap: 7 },
  studyWheelHours: { flex: 1.15, gap: 7 },
  studyTemaFull:   { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, textAlign: 'center' },
  hoursRow: { flexDirection: 'row', gap: 5 },
  hourBtn: {
    flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: 8,
    borderWidth: 1, borderColor: ENTRY_COLORS.study + '40', backgroundColor: Colors.bgDark,
  },
  hourBtnSel:     { borderColor: ENTRY_COLORS.study, backgroundColor: ENTRY_COLORS.study },
  hourBtnText:    { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: ENTRY_COLORS.study },
  hourBtnTextSel: { color: Colors.bgDark },

  subjectSearchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 7,
    backgroundColor: Colors.bgDark, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 7,
  },
  subjectSearchInput: {
    flex: 1, fontFamily: 'Barlow-Regular', fontSize: 12,
    color: FitColors.text, paddingVertical: 0,
  },
  subjectList:        { maxHeight: 158 },
  subjectRow:         {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingVertical: 9, paddingHorizontal: 4,
    borderBottomWidth: 1, borderBottomColor: Colors.divider,
  },
  subjectRowSel:      { backgroundColor: ENTRY_COLORS.study + '0F' },
  subjectNumBadge:    {
    width: 32, height: 20, borderRadius: 4,
    backgroundColor: Colors.bgDark, alignItems: 'center', justifyContent: 'center',
  },
  subjectNumBadgeSel: { backgroundColor: ENTRY_COLORS.study + '28' },
  subjectNumText:     { fontFamily: 'Barlow-SemiBold', fontSize: 9, color: Colors.textMuted },
  subjectNumTextSel:  { color: ENTRY_COLORS.study },
  subjectTitle:       { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textSecondary },

  addStudyBtn:     { backgroundColor: ENTRY_COLORS.study, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  addStudyBtnOff:  { opacity: 0.35 },
  addStudyBtnText: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.bgDark },
});
