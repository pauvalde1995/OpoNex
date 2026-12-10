import { useCallback, useRef, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { IconMedal } from '@tabler/icons-react-native';
import {
  DAY_FULL, ENTRY_COLORS, GOLDEN_COLOR, dateAt, dayComplete, isTickable,
  type PlanEntry, type WeekPlan,
} from '../planner';
import { TaskDoneToast, type TaskToast } from '../components/TaskDoneToast';
import { POINTS } from '@/features/rank/rank';
import { StudyDoneModal } from '../components/StudyDoneModal';
import { DayConfirmModal } from '../components/DayConfirmModal';
import { CelebrationOverlay } from '@/shared/components/CelebrationOverlay';
import { readHoursLog, appendHoursOn, removeHourEntry, type HourEntry } from '@/features/study/hoursLog';
import { isoOf } from '@/shared/hooks/useExamDates';

type DayRef = { w: number; d: number };

// Marcar tasques del Planning com a FETES (23/11/2026, Pau) — una sola lògica per
// a la Planificació i per a la caixa de l'Inici (vista setmana i mes):
//   · estudi → es confirmen les hores (StudyDoneModal) i van a `study:hoursLog`
//   · desmarcar treu les hores que s'havien afegit
//   · dia complet → celebració gran + medalla
// Qui la fa servir li passa les setmanes i com desar-ne una; rep `ui` per pintar
// els diàlegs i la celebració, i `confirmDay` per obrir la llista d'un dia sencer.
export function usePlanTicks({ weeks, persistWeek, onChanged, onDayComplete }: {
  weeks: Record<number, WeekPlan>;
  persistWeek: (w: number, plan: WeekPlan) => void | Promise<void>;
  onChanged?: () => void;                     // p. ex. refrescar anells de l'Inici
  onDayComplete?: (w: number, d: number) => void;
}) {
  const [hoursLog, setHoursLog]   = useState<HourEntry[]>([]);
  const [studyAsk, setStudyAsk]   = useState<{ w: number; d: number; entry: PlanEntry } | null>(null);
  const [celebrate, setCelebrate] = useState<DayRef | null>(null);
  const [dayOpen, setDayOpen]     = useState<DayRef | null>(null);
  const [toast, setToast]         = useState<TaskToast | null>(null);
  // Desmarcar costa 2 tocs (Pau, 23/11/2026): el 1r "arma" la tasca (el tick canvia
  // a ↺ uns segons) i només el 2n la desmarca. Marcar continua sent 1 toc.
  const [armedId, setArmedId]     = useState<string | null>(null);
  const armTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useFocusEffect(useCallback(() => { void readHoursLog().then(setHoursLog); }, []));

  // `onChanged` espera que el pla estigui DESAT: qui refresca (l'Inici) el rellegeix
  let lastSave: Promise<void> = Promise.resolve();
  const changed = () => { void lastSave.then(() => onChanged?.()); };

  const dayEntries = (w: number, d: number) => ((weeks[w] ?? {})[d] ?? []) as PlanEntry[];

  function patchEntry(w: number, d: number, id: string, fn: (e: PlanEntry) => PlanEntry): PlanEntry[] {
    const plan = weeks[w] ?? {};
    const next = dayEntries(w, d).map(e => (e.id === id ? fn(e) : e));
    lastSave = Promise.resolve(persistWeek(w, { ...plan, [d]: next }));
    return next;
  }

  function markDone(w: number, d: number, entry: PlanEntry, extra: Partial<PlanEntry> = {}) {
    const before = dayEntries(w, d);
    const after  = patchEntry(w, d, entry.id, e => ({ ...e, ...extra, done: true }));
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    changed();
    if (!dayComplete(before) && dayComplete(after)) {
      onDayComplete?.(w, d);
      setDayOpen(null);
      setTimeout(() => setCelebrate({ w, d }), 450);   // deixa veure abans les estrelles
    } else {
      // Enhorabona de cada tasca (Pau, 10/12/2026); el dia complet ja té la seva
      const pts = (entry.auto ? 0 : POINTS.task) + Math.round((extra.doneHours ?? 0) * POINTS.studyHour);
      setToast({ key: Date.now(), label: entry.label, color: ENTRY_COLORS[entry.type], pts });
    }
  }

  async function toggle(w: number, d: number, entry: PlanEntry) {
    if (entry.done) {
      if (armedId !== entry.id) {
        clearTimeout(armTimer.current);
        setArmedId(entry.id);
        armTimer.current = setTimeout(() => setArmedId(null), 3000);
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        return;
      }
      clearTimeout(armTimer.current);
      setArmedId(null);
      if (entry.hoursEntryId) setHoursLog(await removeHourEntry(entry.hoursEntryId));
      patchEntry(w, d, entry.id, ({ done: _d, doneHours: _h, hoursEntryId: _i, ...rest }) => rest);
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      changed();
      return;
    }
    if (entry.type === 'study') { setStudyAsk({ w, d, entry }); return; }
    markDone(w, d, entry);
  }

  async function confirmStudy(hours: number) {
    if (!studyAsk) return;
    const { w, d, entry } = studyAsk;
    setStudyAsk(null);
    if (hours <= 0) { markDone(w, d, entry, { doneHours: 0 }); return; }
    const tema = Number(/^T(\d+)\./.exec(entry.label)?.[1]) || undefined;
    const { log, id } = await appendHoursOn(isoOf(dateAt(w, d)), hours, 'plan', tema);
    setHoursLog(log);
    markDone(w, d, entry, { doneHours: hours, hoursEntryId: id });
  }

  // Esborrar tasques FETES (✕ o «Buidar setmana») treu també les hores que el seu
  // tick havia afegit al registre — com desmarcar-les (Pau, 23/11/2026)
  async function dropHours(entries: PlanEntry[]) {
    const ids = entries.map(e => e.hoursEntryId).filter((x): x is string => !!x);
    if (!ids.length) return;
    let log = hoursLog;
    for (const id of ids) log = await removeHourEntry(id);
    setHoursLog(log);
    changed();
  }

  const askDate = studyAsk ? isoOf(dateAt(studyAsk.w, studyAsk.d)) : '';
  const ui = (
    <>
      {/* La llista del dia s'amaga mentre es pregunten les hores i torna després */}
      <DayConfirmModal
        visible={!!dayOpen && !studyAsk && !celebrate}
        w={dayOpen?.w ?? 0}
        d={dayOpen?.d ?? 0}
        entries={dayOpen ? dayEntries(dayOpen.w, dayOpen.d) : []}
        armedId={armedId}
        onToggle={e => dayOpen && void toggle(dayOpen.w, dayOpen.d, e)}
        onClose={() => setDayOpen(null)}
      />
      <StudyDoneModal
        visible={!!studyAsk}
        label={studyAsk?.entry.label ?? ''}
        planned={studyAsk?.entry.hours}
        alreadyLogged={hoursLog.filter(h => h.date === askDate).reduce((a, h) => a + h.hours, 0)}
        onConfirm={h => void confirmStudy(h)}
        onCancel={() => setStudyAsk(null)}
      />
      {toast && <TaskDoneToast toast={toast} onDone={() => setToast(null)} />}
      {celebrate && (
        <CelebrationOverlay
          icon={<IconMedal size={40} color={GOLDEN_COLOR} />}
          accent={GOLDEN_COLOR}
          title="DIA COMPLET!"
          rows={[
            { label: DAY_FULL[celebrate.d], value: dateAt(celebrate.w, celebrate.d).toLocaleDateString('ca-ES', { day: 'numeric', month: 'short' }) },
            { label: 'Tasques fetes', value: String(dayEntries(celebrate.w, celebrate.d).filter(isTickable).length) },
          ]}
          onDone={() => setCelebrate(null)}
        />
      )}
    </>
  );

  return {
    hoursLog,
    armedId,
    dropHours: (es: PlanEntry[]) => void dropHours(es),
    toggle: (w: number, d: number, e: PlanEntry) => void toggle(w, d, e),
    confirmDay: (w: number, d: number) => setDayOpen({ w, d }),
    ui,
  };
}
