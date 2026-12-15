import { NoticesCard } from '@/features/fit/components/NoticesCard';
import { HomeStudyCard } from '@/features/study/components/HomeStudyCard';
import { HomeFitCard } from '@/features/fit/components/HomeFitCard';
import { RankButton } from '@/features/rank/components/RankButton';
import { RankModal } from '@/features/rank/components/RankModal';
import { useRank } from '@/features/rank/useRank';
import type { RankView } from '@/features/rank/rank';
import { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { IconPlayerPlay, IconStopwatch, IconBook, IconClipboardCheck, IconTargetArrow, IconArrowForwardUp } from '@tabler/icons-react-native';
import { FitSubIconRow } from '@/features/fit/components/FitSubIcons';
import { useStudySession } from '@/features/study/SessionProvider';
import { Colors, alpha } from '@/core/theme/colors';
import { OponexMark } from '@/features/onboarding/components/OpoNexLogo';
import { ENTRY_COLORS, GOLDEN_COLOR, todayIndex, loadWeeks, saveWeek, fitSubsOf, isFitSession, provesOf, canPostpone, postponeToTomorrow } from '@/features/fit/planner';
import { provesMarkedToday } from '@/features/fit/scores';
import { PlanOverviewCard, PLAN_WEEKS_FROM, PLAN_WEEKS_TO } from '@/features/fit/components/PlanOverviewCard';
import type { WeekPlan, PlanEntry } from '@/features/fit/planner';
import { useStudyHours } from '@/features/study/hooks/useStudyHours';
import { useTestResults } from '@/features/study/hooks/useTestResults';
import { useFitSummary } from '@/features/fit/hooks/useFitSummary';
import { EXERCISE_KEYS } from '@/features/fit/types';
import { useUserInfo } from '@/features/auth/hooks/useUserInfo';
import { fitGoalOf } from '@/features/auth/services/authService';
import { localDate, todayIso } from '@/shared/utils/examDates';
import { useExamDates } from '@/shared/hooks/useExamDates';

// ─── Paletas ──────────────────────────────────────────────────────────────────

const Fit   = { accent: Colors.orange };
const Study = { accent: Colors.teal };

// Escala del cronómetro de examen — exclusiva de aquí, no reutilizar.
//
// 🔴 ANTES acababa en ROJO (#FF5A3C <10 d) y Pau lo paró (18/11/2026): quien
// mira ese número ya sabe que el examen se le echa encima; pintárselo de rojo
// no le informa de nada que ignore, solo le añade ansiedad. Y es lo primero que
// ve al abrir la app, cada día, durante meses — un acento de alarma que no se
// puede apagar deja de ser señal y pasa a ser ruido.
//
// La escala se queda CÁLIDA al principio (el amarillo ya gustaba) y en vez de
// subir a rojo **gira a frío** justo cuando más cerca está: el último tramo es
// el teal del propio módulo de Estudi, el mismo del progreso y los aciertos.
// Es el movimiento contrario al habitual, y a propósito: en la recta final lo
// que hace falta es cabeza fría, no más adrenalina.
const EXAM_FAR  = Colors.amber;   // #F5B833 — lejos: amarillo, el de siempre
// Mezcla 60/40 de `amber` y `orange`. No es un naranja inventado ni el de Fit
// (#E8651A, demasiado encendido para esto): es el punto de la recta entre los
// dos que sigue leyéndose como "amarillo que se calienta" y no como aviso.
const EXAM_NEAR = '#F09729';      // se acerca: ámbar-naranja, sin alarma
const EXAM_NOW  = Colors.teal;    // #00D4A8 — es ya: el color de Estudi

// ─── Helpers ──────────────────────────────────────────────────────────────────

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

// ─── 1. HERO BLOCK ────────────────────────────────────────────────────────────

// Fecha del PRIMER examen de la convocatoria (bases 81/26): **30/01/2027**.
//
// La fecha sale de Perfil (`study:examDate`, por defecto 30/01/2027): ver
// `src/shared/utils/examDates.ts`. `localDate` la construye a medianoche LOCAL.
function examCountdown(EXAM_DATE: Date): { months: number; days: number } {
  const now = new Date();
  if (EXAM_DATE <= now) return { months: 0, days: 0 };
  let m = (EXAM_DATE.getFullYear() - now.getFullYear()) * 12
        + (EXAM_DATE.getMonth() - now.getMonth());
  // retroceder un mes si aún no llegamos al día del examen en ese mes
  if (new Date(now.getFullYear(), now.getMonth() + m, now.getDate()) > EXAM_DATE) m--;
  const afterM = new Date(now.getFullYear(), now.getMonth() + m, now.getDate());
  const days   = Math.floor((EXAM_DATE.getTime() - afterM.getTime()) / 86_400_000);
  return { months: Math.max(0, m), days: Math.max(0, days) };
}

// Mismos tres tramos de siempre (<10 d · <30 d · resto), colores serenos.
// El accent pinta también la barra del temari, así que el hero entero se mueve
// a la vez: con el examen cerca la tarjeta queda en teal, en familia con el
// resto de Estudi, en vez de en alerta roja.
function examAccent(months: number, days: number): string {
  const approx = months * 30 + days;
  if (approx < 10) return EXAM_NOW;
  if (approx < 30) return EXAM_NEAR;
  return EXAM_FAR;
}

// 🔴 20/11/2026 — FORA TOTES LES DADES INVENTADES d'aquesta pantalla (Pau: un
// usuari nou ha de veure-ho tot nou). Abans hi havia un 63 % de temari, 5h
// d'entreno, notes de simulacre 7,8 / 8,4 i fletxes ▲ fixes.
//   · % de temari = temes amb algun test fet / 34 (study:resultsLog)
//   · Fit NO té registre d'hores → la caixa compta SESSIONS de la setmana
//     (dies amb alguna marca). Decisió de Pau: la nota ja surt a la targeta
//     d'Entrenament de sota; a dalt, igual que l'Estudi, va l'esforç
//   · Un delta a 0 no s'ensenya: "▲ +0h" a un usuari nou és soroll

// Barra de PROGRÉS contra el Planning (Pau, 29/11/2026): el total és el que has
// planificat aquesta setmana; la rateta marca on hauries de ser AVUI (el planificat fins
// avui), així dimecres no surts «endarrerit» per les tasques de divendres. Sense res
// planificat, contra l'objectiu del Perfil. Arribar-hi = ✓, mai colors d'alarma
type Target = { week: number; toDate: number; goal: number };
function StatBox({ value, unit, accentColor, darkAccentColor, delta, label, target }: {
  value: number; unit: string; accentColor: string; darkAccentColor: string; delta: number; label: string; target: Target;
}) {
  const showDelta = delta !== 0;
  const up    = delta >= 0;
  const arrow = up ? '▲' : '▼';
  // Contra l'OBJECTIU del Perfil (Pau, 14/12/2026; abans, contra el planificat): l'objectiu
  // és estable i és el que importa; el planificat ja surt als punts d'avui. Sense objectiu, el planificat.
  const planned = !(target.goal > 0) && target.week > 0;
  const total = planned ? target.week : target.goal;
  const fill = total > 0 ? Math.min(1, value / total) : 0;
  const done = total > 0 && value >= total;
  const fmt = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');
  return (
    <View style={s.heroStatBox}>
      <View style={s.heroStatTop}>
        <Text style={[s.heroStatVal, { color: accentColor }]}>{String(value).replace('.', ',')}{unit}</Text>
        {showDelta && (
          <Text style={[s.heroStatDelta, { color: darkAccentColor }]}>
            {arrow}{up ? '+' : ''}{delta}{unit}
          </Text>
        )}
      </View>
      <Text style={s.heroStatLabel}>{label}</Text>
      {total > 0 && (
        <View style={s.planWrap}>
          <View style={s.planTrack}>
            <View style={[s.planFill, { width: `${fill * 100}%`, backgroundColor: accentColor }]} />
          </View>
          <Text style={s.planTxt}>
            {done ? '✓ ' : ''}{fmt(value)}/{fmt(total)}{unit} {planned ? 'planificat' : 'objectiu'}
          </Text>
        </View>
      )}
    </View>
  );
}

function HeroBlock({ examIso, examTitle, studyHours, studyDelta, fitSessions, fitDelta, studyTarget, fitTarget }: {
  examIso: string; examTitle: string; studyHours: number; studyDelta: number; fitSessions: number; fitDelta: number;
  studyTarget: Target; fitTarget: Target;
}) {
  const { months, days } = examCountdown(localDate(examIso));
  const accent = examAccent(months, days);

  return (
    <View style={s.heroCard}>

      {/* Marca + título cronómetro */}
      <View style={s.heroTopRow}>
        <View style={{ opacity: 0.35 }}><OponexMark size={24} /></View>
        <Text style={s.heroGreeting}>{examTitle}</Text>
        {/* Casc de la categoria (30/11/2026): el color diu el rang; tocar → punts i sistema */}
        <RankButton size={24} />
      </View>

      {/* Cronómetro: MM : DD sin caja, números grandes */}
      <View style={s.heroExamRow}>
        <View style={s.examTileWrap}>
          <Text style={[s.examTileNum, { color: accent }]}>{String(months).padStart(2, '0')}</Text>
          <Text style={s.examTileLabel}>MESOS</Text>
        </View>
        <Text style={s.examSep}>:</Text>
        <View style={s.examTileWrap}>
          <Text style={[s.examTileNum, { color: accent }]}>{String(days).padStart(2, '0')}</Text>
          <Text style={s.examTileLabel}>DIES</Text>
        </View>
      </View>

      {/* Dos cajas — horas semanales */}
      <View style={s.heroStatRow}>
        <StatBox value={studyHours} unit="h" accentColor={Study.accent} darkAccentColor="#008F6D" delta={studyDelta} label="Estudi aquesta setmana" target={studyTarget} />
        <StatBox
          value={fitSessions} unit="" accentColor={Fit.accent} darkAccentColor="#B84E14" delta={fitDelta} target={fitTarget}
          // Una sessió = un dia amb alguna marca. "Entrenaments" i no "sessions
          // d'entrenament": ha de cabre en una línia, com la d'Estudi
          label={fitSessions === 1 ? 'Entrenament aquesta setmana' : 'Entrenaments aquesta setmana'}
        />
      </View>

    </View>
  );
}

// ─── 2. AHORA / SIGUIENTE ─────────────────────────────────────────────────────

// 🔄 10/12/2026 (Pau): la RATXA (flama) se va — demasiados KPI. En su lugar, los
// PUNTS D'AVUI del sistema de cascos: «reales / posibles», donde posibles = lo que da
// el Planning de hoy hecho entero (`planPotential`). Tocar → RankModal.
// 🔄 23/11/2026 (Pau): les tasques d'AVUI, una línia cadascuna, amb els botons per
// LLANÇAR-LES a la dreta (les mateixes icones que la secció d'Estudi i Fit):
//   · Estudi → ▶ crono d'estudi (temporitzador amb les hores planificades i el
//     tema; crono lliure si no n'hi ha; continua la sessió si ja n'hi ha una)
//     + 📋 test ràpid del tema (10 preguntes)
//   · Entrenament → ⏱ cronòmetre de prova (amb la prova triada si n'és una)
//   · Simulacre → 🎯 a la pantalla de tests
// Les fetes surten ratllades i sense botons. Racha a la capçalera.
const QUICK_TEST_N = 10;

// Punts d'avui: «32 / 45 pts» + barra que s'omple en daurat. Sense res planificat,
// només els reals. Passar del possible es permet (l'esforç de més també suma)
function TodayPoints({ pts, max, onPress }: { pts: number; max: number; onPress: () => void }) {
  const full = max > 0 && pts >= max;
  // Passat el possible, només els punts fets (Pau, 14/12/2026): «47 / 33» liava
  const showMax = max > 0 && pts <= max;
  return (
    <TouchableOpacity style={s.ptsBox} onPress={onPress} hitSlop={8} activeOpacity={0.7}
      accessibilityLabel={showMax ? `${pts} de ${max} punts avui` : `${pts} punts avui`}>
      <Text style={s.ptsNum}>
        {pts}{showMax && <Text style={s.ptsMax}> / {max}</Text>}<Text style={s.ptsMax}> pts{full ? ' ✓' : ''}</Text>
      </Text>
      {max > 0 && (
        <View style={s.ptsTrack}>
          <View style={[s.ptsFill, { width: `${Math.min(100, (pts / max) * 100)}%` }]} />
        </View>
      )}
    </TouchableOpacity>
  );
}
const AHORA_ROW_H = 36;   // alçada fixa: la caixa mostra 2 files i la resta fa scroll
const AHORA_GAP   = 5;
const AHORA_PEEK  = 12;   // tros de la 3a fila que es veu: diu "hi ha més, fes scroll"

// «Passar a demà» a AVUI: només al vespre (abans, encara hi ets a temps)
const POSTPONE_FROM_HOUR = 18;

function AhoraCard({ plan, router, rank, onPostponed }: {
  plan: WeekPlan; router: ReturnType<typeof useRouter>; rank: RankView | null; onPostponed: () => void;
}) {
  const [rankOpen, setRankOpen] = useState(false);
  // Passar a demà (Pau, 10/12/2026): 2 tocs, com desmarcar; cada tasca, com a molt 1 cop
  const [armed, setArmed] = useState(false);
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 3000); return () => clearTimeout(t); }, [armed]);
  const postponable = ((plan[todayIndex()] ?? []) as PlanEntry[]).filter(canPostpone);
  const showPostpone = postponable.length > 0 && new Date().getHours() >= POSTPONE_FROM_HOUR;
  async function postpone() {
    if (!armed) { setArmed(true); return; }
    setArmed(false);
    const d = new Date();
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    await postponeToTomorrow(iso);
    if (Platform.OS !== 'web') void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onPostponed();
  }
  const { session, start } = useStudySession();
  const live    = !!session && session.status !== 'done';
  // Només el que es pot LLANÇAR des d'aquí (Pau, 23/11/2026): un entreno només de
  // Cardio/Força no té res a gravar a l'app → no surt (es marca al Planning)
  const launchable = (e: PlanEntry) => e.type !== 'rest'
    && !(e.type === 'fit' && !fitSubsOf(e).some(k => (EXERCISE_KEYS as string[]).includes(k)));
  const dayAll  = ((plan[todayIndex()] ?? []) as PlanEntry[]).filter(launchable);
  // Un cop feta, la tasca SURT d'aquí (Pau, 23/11/2026): només el que queda per fer
  const entries = dayAll.filter(e => !e.done);
  const allDone = dayAll.length > 0 && entries.length === 0;

  function startStudy(e: PlanEntry) {
    const tema = Number(/^T(\d+)\./.exec(e.label)?.[1]) || undefined;
    if (!live) {
      const mins = Math.round((e.hours ?? 0) * 60);
      start(mins > 0 ? 'timer' : 'crono', { durMin: mins || 25, workMin: 25, breakMin: 5, cycles: 4 }, tema, e.id);
    }
    router.push('/focus');
  }
  function quickTest(e: PlanEntry) {
    const tema = Number(/^T(\d+)\./.exec(e.label)?.[1]) || undefined;
    router.push({ pathname: '/test-run', params: { n: String(QUICK_TEST_N), sucre: '0', plan: e.id, ...(tema ? { temes: String(tema) } : {}) } });
  }
  // S'obre a la PRIMERA prova de la sessió que encara no té marca d'avui: amb
  // Vegetació + Estructural, després de fer la 1a el botó porta a la 2a
  async function stopwatch(e: PlanEntry) {
    const proves = provesOf(e);
    const marked = await provesMarkedToday();
    const prova = proves.find(k => !marked.has(k)) ?? proves[0];
    router.push(prova ? { pathname: '/stopwatch', params: { ex: prova } } : '/stopwatch');
  }

  return (
    <View style={s.ahoraCard}>
      <View style={s.ahoraHead}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.push('/planner')} style={{ flex: 1 }}>
          <Text style={s.ahoraSuper}>AVUI{entries.length > 2 ? ` · ${entries.length} tasques` : ''}</Text>
        </TouchableOpacity>
        {rank && <TodayPoints pts={rank.todayPoints} max={rank.todayPotential} onPress={() => setRankOpen(true)} />}
      </View>
      {rank && <RankModal visible={rankOpen} onClose={() => setRankOpen(false)} rank={rank} />}

      {dayAll.length === 0 && (
        <TouchableOpacity onPress={() => router.push('/planner')} activeOpacity={0.7}>
          <Text style={s.ahoraEmpty}>Cap tasca avui · toca per planificar</Text>
        </TouchableOpacity>
      )}
      {allDone && <Text style={[s.ahoraEmpty, { color: GOLDEN_COLOR }]}>Tot fet avui 💪</Text>}

      {/* Es veuen 2 tasques; amb més, la llista fa scroll dins la caixa */}
      <ScrollView style={{ maxHeight: AHORA_ROW_H * 2 + AHORA_GAP * 2 + AHORA_PEEK }} contentContainerStyle={{ gap: AHORA_GAP }}
        nestedScrollEnabled showsVerticalScrollIndicator={entries.length > 2}>

      {entries.map(e => {
        const color = ENTRY_COLORS[e.type];
        const { main, sub } = splitLabel(e);
        const label = e.type === 'study' && sub ? `${main} · ${sub}` : (sub ?? main);
        const btn = (key: string, icon: React.ReactNode, onPress: () => void, filled = false) => (
          <TouchableOpacity key={key} onPress={onPress} hitSlop={6} activeOpacity={0.75}
            style={[s.ahoraBtn, filled ? { backgroundColor: color } : { borderColor: color + '66', borderWidth: 1 }]}>
            {icon}
          </TouchableOpacity>
        );
        const keys = fitSubsOf(e);
        return (
          <View key={e.id} style={[s.ahoraRow, { borderLeftColor: color, backgroundColor: color + '14' }]}>
            <View style={s.ahoraRowBody}>
              {e.type === 'study' && <IconBook size={13} color={color} />}
              {keys.length > 0 && <FitSubIconRow keys={keys} size={13} color={color} gap={4} />}
              <Text style={[s.ahoraMain, { color }]} numberOfLines={1}>
                {label}
              </Text>
              {e.hours !== undefined && <Text style={[s.ahoraHours, { color }]}>{String(e.hours).replace('.', ',')}h</Text>}
              {e.postponed && <Text style={s.ahoraPostponed}>ajornada</Text>}
            </View>
            <View style={s.ahoraBtns}>
              {e.type === 'study' && <>
                {btn('test', <IconClipboardCheck size={14} color={color} />, () => quickTest(e))}
                {btn('crono', <IconPlayerPlay size={13} color={Colors.bgDark} fill={Colors.bgDark} />, () => startStudy(e), true)}
              </>}
              {e.type === 'fit' && btn('sw', <IconStopwatch size={14} color={Colors.bgDark} />, () => void stopwatch(e), true)}
              {e.type === 'simulacro' && btn('sim',
                isFitSession(e) ? <IconStopwatch size={14} color={Colors.bgDark} /> : <IconTargetArrow size={14} color={Colors.bgDark} />,
                () => (isFitSession(e) ? void stopwatch(e) : router.push('/study/test')), true)}
            </View>
          </View>
        );
      })}
      </ScrollView>

      {showPostpone && (
        <TouchableOpacity style={[s.postponeBtn, armed && s.postponeBtnArmed]} onPress={() => void postpone()} activeOpacity={0.75}>
          <IconArrowForwardUp size={14} color={armed ? Colors.blueLight : Colors.textMuted} />
          <Text style={[s.postponeText, armed && { color: Colors.blueLight }]}>
            {armed ? 'Toca per confirmar' : `Passar ${postponable.length === 1 ? 'la pendent' : `les ${postponable.length} pendents`} a demà`}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ─── 4. MODULE CARD (vertical, para layout 2 columnas) ────────────────────────

// `unit`: 'h' a Estudi (hores) · '' a Fit (entrenaments = dies amb marques).
// `score` null = encara sense nota. `trend` buit = no s'ensenya res.
// ─── Dashboard ────────────────────────────────────────────────────────────────


export default function Dashboard() {
  const router = useRouter();
  // Plans de -12 a +16 setmanes: la vista mes de la Planificació en necessita
  // l'històric i el futur; AhoraCard només fa servir la setmana actual.
  const [weeks, setWeeks] = useState<Record<number, WeekPlan>>({});
  const plan = weeks[0] ?? {};
  // Data del teòric: la de Perfil (per defecte, la oficial). En tornar de Perfil es rellegeix.
  // Compte enrere (Pau, 23/11/2026): fins a l'examen TEÒRIC; l'endemà de fer-lo,
  // passa a la PROVA FÍSICA (si està posada a Perfil). El dia de l'examen encara és el teòric.
  const exams = useExamDates();
  const toPhysical = todayIso() > exams.theory && !!exams.physical;
  const examIso   = toPhysical ? exams.physical! : exams.theory;
  const examTitle = toPhysical ? 'PER A LA PROVA FÍSICA' : 'PER A L\'EXAMEN TEÒRIC';

  // horas de estudio reales — mismo origen que la home de Study (study:hoursLog)
  const { stats: studyStats, goalHours: studyGoal, reload: reloadHours } = useStudyHours();
  const { results } = useTestResults();
  const fit = useFitSummary();
  // Un sol useRank per a la caixa AVUI: en marcar una tasca aquí mateix s'ha de recalcular
  const { rank, reload: reloadRank } = useRank();
  const info = useUserInfo();

  const fitDelta = fit.hasPrior ? fit.weekSessions - fit.lastWeekSessions : 0;
  // Hores d'estudi PLANIFICADES aquesta setmana (totes i fins avui) → barra del hero
  const studyPlanned = (() => {
    let week = 0, toDate = 0;
    for (let d = 0; d < 7; d++) {
      const h = ((plan[d] ?? []) as PlanEntry[]).filter(e => e.type === 'study').reduce((a, e) => a + (e.hours ?? 0), 0);
      week += h;
      if (d <= todayIndex()) toDate += h;
    }
    return { week, toDate, goal: studyGoal };
  })();

  const loadPlan = useCallback(() => {
    void loadWeeks(PLAN_WEEKS_FROM, PLAN_WEEKS_TO).then(setWeeks);
  }, []);

  // Carga inicial (necesario en web donde useFocusEffect puede no disparar al volver del planner)
  useEffect(() => { loadPlan(); }, [loadPlan]);
  // Recarga cada vez que la pantalla gana foco (navegar de vuelta desde el planner)
  useFocusEffect(loadPlan);

  return (
    <SafeAreaView style={s.root} edges={['top']}>
      {/* 🔴 20/11/2026 — abans la Planificació feia flex:1 i s'emportava TOT
          l'espai sobrant: en un mòbil alt quedava una caixa enorme i buida. Ara
          (Pau): la pantalla s'omple igualment, però el sobrant es REPARTEIX —
          2 parts per a Estudi/Entrenament i 1 per a la Planificació (flexGrow).
          En un mòbil petit cada caixa té la seva mida mínima i es fa scroll. */}
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

      {/* 1. Hero */}
      <HeroBlock examIso={examIso} examTitle={examTitle} studyHours={studyStats.weekHours} studyDelta={studyStats.weekDelta}
        fitSessions={fit.weekSessions} fitDelta={fitDelta}
        studyTarget={studyPlanned} fitTarget={{ ...fit.planned, goal: fitGoalOf(info) }} />

      {/* Avisos: marques per acceptar i sol·licituds als teus Torns (només si n'hi ha) */}
      <NoticesCard />

      {/* 2. Siguiente tarea + punts d'avui */}
      <AhoraCard plan={plan} router={router} rank={rank} onPostponed={() => { loadPlan(); reloadRank(); }} />

      {/* 3. Planning — setmana (dies en horitzontal) o mes (matriu) */}
      <PlanOverviewCard
        weeks={weeks}
        persistWeek={(w, p) => { setWeeks(prev => ({ ...prev, [w]: p })); return saveWeek(w, p); }}
        onChanged={() => { reloadHours(); fit.reload(); reloadRank(); }}
      />

      {/* 4. Mòduls (Pau, 29/11/2026): les hores i sessions ja són al hero; aquí, com
          estàs i què et toca. Estudi: nota de tests, preguntes, tema fluix. Fit: nota i rànquing */}
      <View style={s.modules}>
        <HomeStudyCard results={results} />
        <HomeFitCard mark={fit.mark} marks={fit.marks} />
      </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Estilos ──────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  root:       { flex: 1, backgroundColor: Colors.bgDark },
  scroll:     { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 16, gap: 8, paddingTop: 8 },

  // ── 1. Hero block ──
  heroCard:      { backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  heroTopRow:    { flexDirection: 'row', alignItems: 'center', gap: 8 },

  heroGreeting:  { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.textMuted, letterSpacing: 2, textAlign: 'center' },

  heroExamRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  examTileWrap:  { alignItems: 'center', gap: 2, minWidth: 84 },
  // Compte enrere en Space Grotesk, gran (Pau, 10/12/2026 — el de la proposta 3)
  examTileNum:   { fontFamily: 'SpaceGrotesk-Bold', fontSize: 58, lineHeight: 62, letterSpacing: -2 },
  examTileLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 2, color: Colors.textMuted },
  examSep:       { fontFamily: 'SpaceGrotesk-Bold', fontSize: 30, lineHeight: 58, color: Colors.textVeryMuted, opacity: 0.6 },
  heroStatRow:   { flexDirection: 'row', gap: 8 },
  heroStatBox:   { flex: 1, backgroundColor: Colors.bgDark, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 12, paddingVertical: 7, gap: 2, alignItems: 'center' },
  heroStatTop:   { flexDirection: 'row', alignItems: 'baseline', gap: 5 },
  heroStatVal:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 22, lineHeight: 24 },
  heroStatDelta: { fontFamily: 'Barlow-SemiBold', fontSize: 11 },
  heroStatLabel: { fontFamily: 'Barlow-Regular', fontSize: 9, color: Colors.textMuted },
  planWrap:      { alignSelf: 'stretch', gap: 3, marginTop: 3 },
  planTrack:     { height: 4, borderRadius: 2, backgroundColor: Colors.divider },
  planFill:      { height: '100%', borderRadius: 2 },
  planTxt:       { fontFamily: 'Barlow-SemiBold', fontSize: 9, color: Colors.textMuted, textAlign: 'center' },

  // ── 2. Ahora / Siguiente ──
  ahoraCard:      { backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 10, paddingTop: 6, paddingBottom: 8, gap: 5 },
  ahoraHead:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 2 },
  ahoraSuper:     { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 1.5, color: Colors.textMuted },
  ahoraEmpty:     { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textMuted, paddingHorizontal: 2 },
  ahoraRow:       { flexDirection: 'row', alignItems: 'center', gap: 8, borderLeftWidth: 3, borderTopRightRadius: 8, borderBottomRightRadius: 8, paddingLeft: 9, paddingRight: 4, height: AHORA_ROW_H },
  ahoraRowBody:   { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 7 },
  ahoraMain:      { flexShrink: 1, fontFamily: 'Barlow-SemiBold', fontSize: 13 },
  ahoraHours:     { fontFamily: 'Barlow-SemiBold', fontSize: 12 },
  ahoraPostponed: { fontFamily: 'Barlow-Medium', fontSize: 10, color: Colors.textMuted, letterSpacing: 0.3 },
  postponeBtn:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 7, borderRadius: 10, borderWidth: 1, borderColor: Colors.border },
  postponeBtnArmed: { borderColor: alpha(Colors.blue, 0.6), backgroundColor: alpha(Colors.blue, 0.12) },
  postponeText:     { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textMuted },
  ahoraBtns:      { flexDirection: 'row', gap: 6 },
  ahoraBtn:       { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  ptsBox:   { alignItems: 'flex-end', gap: 2, paddingTop: 2 },
  ptsNum:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 15, color: GOLDEN_COLOR, lineHeight: 17 },
  ptsMax:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 12, color: GOLDEN_COLOR + 'AA' },
  ptsTrack: { width: 56, height: 3, borderRadius: 2, backgroundColor: GOLDEN_COLOR + '33', overflow: 'hidden' },
  ptsFill:  { height: 3, borderRadius: 2, backgroundColor: GOLDEN_COLOR },

  // ── 3. Planning card ──






  // ── 4. Módulos en fila ──
  modules:        { flexGrow: 2, flexDirection: 'row', gap: 10 },
});
