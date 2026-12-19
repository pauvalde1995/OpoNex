import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { shuffle, shuffleOptions } from '@/shared/utils/shuffle';
import { pickSimulacre } from '@/features/study/simulacreMix';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, ActivityIndicator, useWindowDimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import {
  IconChevronLeft, IconArrowRight, IconArrowLeft, IconLayoutGrid,
  IconMoodEmpty, IconWifiOff, IconBook,
} from '@tabler/icons-react-native';
import { Colors, FitColors, alpha } from '@/core/theme/colors';
import { AnswerOption, type OptionState } from '@/features/study/components/AnswerOption';
import { QuestionFeedback } from '@/features/study/components/QuestionFeedback';
import { SHOW_QUESTION_FEEDBACK } from '@/core/config';
import { QuizResults } from '@/features/study/components/QuizResults';
import { QuestionMap } from '@/features/study/components/QuestionMap';
import { CelebrationOverlay } from '@/shared/components/CelebrationOverlay';
import { temaLabel } from '@/features/study/blocs';
import { fetchExamQuestions, fetchQuestionsWithSource, OFFICIAL_EXAMS, OFFICIAL_EXAM_TOTAL } from '@/features/study/questionsService';
import { citaNumbers } from '@/features/study/temariService';
import { getProfile, type LocalProfile } from '@/features/study/profileService';
import { saveSession } from '@/features/study/sessionService';
import { appendHours, MIN_LOGGABLE_HOURS } from '@/features/study/hoursLog';
import { markTodayDone } from '@/features/fit/planner';
import { appendResult, notaOf, pendingCodis, readRepasReset, readResults, questionsStats } from '@/features/study/resultsLog';
import { rewardFor } from '@/features/study/rewards';
import type { QuizAnswer, QuizQuestion, QuestionValoracio } from '@/features/study/types';
import { TEMPS_EXAMEN, examMinutesFor } from '@/features/study/types';

// Pantalla de HACER un test — la pieza que faltaba para que todo el flujo de
// tests dejara de acabar en console.log.
//
// Vive en la raíz (sin tab bar), como `/focus`: mientras haces un test no debe
// haber una barra invitándote a irte. Y el RESULTADO no es otra ruta, es una
// fase de esta misma pantalla (regla 5 — el usuario no ha navegado, ha acabado).
//
// ⚠️ Corrección INMEDIATA (decisión de Pau, 05/09): al marcar se corrige y se
// explica. Es el core loop de la app aplicado a los tests, y además coloca la
// valoración de la pregunta en el único momento en que el usuario tiene opinión
// formada sobre ella.
//
// Las preguntas salen de **Supabase** (`questionsService`), de la vista
// `questions_servibles`. Sin `.env` cae a las 12 mock para que la app arranque
// igual. Al cargarse por red hay dos estados que antes no existían: CARGANDO y
// ERROR — y van separados del estado vacío, porque "aún no ha llegado" y "no
// hay ninguna" no son lo mismo.

// mm:ss — el formato de un examen. Por encima de la hora sigue contando minutos
// (75:00 y no 1:15:00): en una prueba cronometrada se piensa en minutos.
function fmtClock(ms: number) {
  const total = Math.ceil(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

// Fins a quantes preguntes la barra de progrés va per trams (un per pregunta)
const SEGMENTS_MAX = 30;

export default function TestRunScreen() {
  // Mòbil petit: el full de correcció no pot menjar-se la pregunta
  const { height: winH } = useWindowDimensions();
  const router = useRouter();
  // Configuración que llega del configurador (`/study/test`), del Repàs o d'AVUI. `temes` viaja como CSV porque los params de
  // expo-router son cadenas; vacío o ausente = todos.
  // `plan`: id de la tasca d'AVUI que ha llançat el test → en acabar es marca feta
  const { n, temes, temps, sucre, only, mode, plan, examen } = useLocalSearchParams<{
    n?: string; temes?: string; temps?: string; sucre?: string; only?: string; mode?: string; plan?: string; examen?: string;
  }>();

  // 🔴 SIMULACRE = modo examen, y es otro juego:
  //
  //   · NO se corrige al responder. Contestas o pasas, y no sabes nada hasta
  //     entregar. Corregir por pregunta enseña, pero entonces no simula: en el
  //     examen real vas a ciegas, y aprender a gestionar esa incertidumbre es
  //     justo lo que se entrena aquí.
  //   · Se puede pasar SIN contestar y volver luego a cualquier pregunta, con
  //     un mapa para encontrar lo que te dejaste (decisión de Pau).
  //   · Se puede CAMBIAR una respuesta mientras no hayas entregado.
  //   · Las en blanco no penalizan (bases 81/26), y entregar es un acto
  //     explícito: hay botón de finalizar.
  // EXAMEN OFICIAL (Pau, 30/11/2026): les preguntes d'una convocatòria real, en el seu ordre,
  // jugades i puntuades COM UN SIMULACRE (compta per a la mitjana de simulacres i el casc)
  const isOfi = mode === 'oficial' && !!examen;
  const exam = OFFICIAL_EXAMS.find(e => e.id === examen);
  const isSim = mode === 'simulacre' || isOfi;
  // VOCABULARI (Pau, 30/11/2026): la pregunta és NOMÉS el terme i les opcions, definicions.
  // Mateix joc que el test (corregeix al moment) però NO es desa a `study:resultsLog`: no
  // ha de moure la nota, els temes dominats ni el repàs de pendents dels tests
  const isVoc = mode === 'vocabulari';

  // `only=pendents` → solo las pendientes: la última vez que las viste, o las
  // fallaste o las dejaste en blanco. Se sigue aceptando `fallades`, que es como
  // se llamaba cuando no existían los blancos.
  const onlyFailed = only === 'pendents' || only === 'fallades';

  // `n=all` → todas las disponibles (hoy solo lo usa el Repàs: "Totes" ya no se elige).
  const wantsAll = n === 'all';
  const temesFilter = useMemo(
    () => (temes ? temes.split(',').map(Number).filter(Boolean) : []),
    [temes],
  );

  // Las preguntas vienen de Supabase (o del mock si no hay `.env`). Se cargan
  // UNA vez por montaje y se congelan: barajar en cada render las cambiaría al
  // responder.
  const [pool, setPool] = useState<QuizQuestion[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  // Cuándo se cachearon las preguntas que se están sirviendo, si vienen del
  // dispositivo porque Supabase no contestó. `null` = llegaron de la red.
  const [cachedAt, setCachedAt] = useState<number | null>(null);

  // Los códigos pendientes se leen UNA vez al montar: si se recalcularan al
  // guardar el resultado, la lista cambiaría bajo los pies del test en curso.
  const [pendingSet, setPendingSet] = useState<Set<string>>(new Set());
  useEffect(() => {
    void Promise.all([readResults(), readRepasReset()])
      .then(([r, reset]) => setPendingSet(new Set(pendingCodis(r, reset))));
  }, []);

  useEffect(() => {
    let alive = true;
    setPool(null);
    setLoadError(null);
    setCachedAt(null);
    (isOfi ? fetchExamQuestions(examen!) : fetchQuestionsWithSource(temesFilter, isVoc ? 'vocabulari' : 'test'))
      .then(r => { if (!alive) return; setPool(r.questions); if (r.source === 'cache') setCachedAt(r.at ?? 0); })
      .catch(e => { if (alive) setLoadError(e?.message ?? 'Error desconegut'); });
    // `alive` evita escribir estado si el usuario sale antes de que llegue.
    return () => { alive = false; };
  }, [temesFilter, isVoc, isOfi, examen]);

  // Es barreja UN cop per pool: si `pendingSet` arriba més tard, només es filtra
  // i l'ordre es manté (abans es tornava a barrejar a mig test).
  // L'examen oficial NO es barreja: va en l'ordre en què va sortir.
  // A la resta també es barregen les OPCIONS de cada pregunta (un cop per test).
  const shuffledPool = useMemo(
    () => (pool ? (isOfi ? pool : shuffle(pool).map(shuffleOptions)) : null),
    [pool, isOfi],
  );
  const byCodi = useMemo(() => new Map((pool ?? []).map(q => [q.codi, q])), [pool]);

  const { questions, wanted } = useMemo(() => {
    if (!shuffledPool) return { questions: [] as QuizQuestion[], wanted: 0 };
    const shuffled = onlyFailed ? shuffledPool.filter(q => pendingSet.has(q.codi)) : shuffledPool;
    // El cupo se resuelve DESPUÉS de filtrar: "totes" significa todas las que
    // quedan tras el filtro de temes, no todas las del banco.
    const take = wantsAll || isOfi ? shuffled.length : (Number(n) || 10);
    // Simulacre (no l'oficial ni el repàs): repartiment de dificultat fix
    const pick = mode === 'simulacre' && !onlyFailed && !wantsAll
      ? pickSimulacre(shuffled, take) : shuffled.slice(0, take);
    return { questions: pick, wanted: take };
  }, [shuffledPool, wantsAll, n, onlyFailed, pendingSet, isOfi, mode]);

  // ⚠️ Puede haber MENOS preguntas de las pedidas: un tema que no dé para
  // tantas, o preguntas descartadas durante la validación. El caso existe igual con Supabase, así que se
  // dice en voz alta en vez de recortar en silencio: pedir 20 y recibir 8 sin
  // explicación se lee como un error de la app.
  // Con "Totes" nunca aplica: pediste las que hubiera, y las tienes todas.
  const short = !wantsAll && !onlyFailed && !isOfi && questions.length < wanted;

  // Límite de tiempo. "Lliure" (o ausente) = sin cronómetro.
  // "Examen" = ritme oficial sobre les preguntes que hi ha de veritat.
  const limitMs = useMemo(() => {
    if (temps === TEMPS_EXAMEN || isOfi) return questions.length ? Math.round(examMinutesFor(questions.length) * 60_000) : 0;
    const min = Number(String(temps ?? '').replace(/\D/g, ''));
    return min > 0 ? min * 60_000 : 0;
  }, [temps, questions.length, isOfi]);

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuizAnswer>>({});
  const [done, setDone] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [questionsTotal, setQuestionsTotal] = useState<number | null>(null);   // comptador global (resultat)
  const [mapOpen, setMapOpen] = useState(false);
  // Aviso antes de entregar con preguntas sin contestar. No bloquea: en el
  // examen real puedes entregar en blanco lo que quieras — solo evita hacerlo
  // sin darte cuenta.
  const [confirmFinish, setConfirmFinish] = useState(false);

  // El perfil solo se LEE: la bienvenida (alias + objetivo) vive en la home de
  // Estudi, que es por donde se entra. Si alguien llega aquí por URL directa sin
  // perfil, el test funciona igual y la sesión se guarda sin atribuir.
  const [profile, setProfile] = useState<LocalProfile | null | undefined>(undefined);
  const saved = useRef(false);   // guard: guardar dos veces duplicaría respuestas

  useEffect(() => { void getProfile().then(setProfile); }, []);



  // El tiempo se mide con timestamps, no acumulando ticks — misma regla que la
  // sesión de estudio: los timers de JS se congelan en segundo plano.
  // `startedAt` = rellotge de paret: només per al LÍMIT de temps (com a l'examen, corre igual).
  const startedAt = useRef(Date.now());
  // El rellotge arrenca quan arriben les preguntes, no en obrir la pantalla: amb mala
  // cobertura la càrrega es menjava segons del límit (validació 01/12/2026)
  const clockArmed = useRef(false);
  useEffect(() => {
    if (questions.length && !clockArmed.current) { clockArmed.current = true; startedAt.current = Date.now(); }
  }, [questions.length]);

  // TEMPS ACTIU (Pau, 29/11/2026): abans es gravava com a estudi tot el temps entre
  // començar i acabar, encara que el mòbil estigués encès sense fer res o la app en
  // segon pla. Ara compta només mentre hi ha activitat:
  //   · IDLE_WARN sense tocar res → avís «Encara hi ets?»
  //   · IDLE_STOP més sense resposta → el temps S'ATURA. Es compta fins a l'avís (llegir
  //     una pregunta llarga també és estudiar), la resta no
  //   · Tornar de segon pla després d'estona = el mateix (es mira amb timestamps)
  const IDLE_WARN = 3.5 * 60_000;   // Pau: 2 min era poc
  const IDLE_STOP = 60_000;
  const activeMs = useRef(0);                         // temps actiu ja tancat
  const segStart = useRef<number | null>(Date.now()); // tros actiu en curs (null = aturat)
  const lastAct = useRef(Date.now());
  const [idle, setIdle] = useState<null | 'warn' | 'paused'>(null);
  const activeNow = () => activeMs.current + (segStart.current !== null ? Date.now() - segStart.current : 0);
  const pauseAt = (at: number) => {
    if (segStart.current === null) return;
    activeMs.current += Math.max(0, at - segStart.current);
    segStart.current = null;
  };
  // Qualsevol toc o scroll: hi ets. Si estava aturat, NO es reprèn sol: cal «Continuar»
  // Amb l'avís obert, només els seus botons el resolen (un toc a fora no compta)
  const bump = () => {
    if (idle !== null) return;
    lastAct.current = Date.now();
  };
  // Pau, 29/11/2026: si tarda més de IDLE_LATE a contestar l'avís, els 3,5 min quiets
  // tampoc compten (no hi era). Si contesta de pressa, sí (estava llegint)
  const IDLE_LATE = 30_000;
  const closeQuiet = () => {
    const warnedAt = lastAct.current + IDLE_WARN;
    if (Date.now() - warnedAt > IDLE_LATE) pauseAt(lastAct.current);
    else pauseAt(Math.min(Date.now(), warnedAt));
  };
  const resume = () => {
    if (idle === 'warn') closeQuiet();
    if (segStart.current === null) segStart.current = Date.now();
    lastAct.current = Date.now();
    setIdle(null);
  };
  // Temps de cada pregunta, també en temps actiu (el ritme del resultat no s'infla)
  const questionAt = useRef(0);

  const q = questions[idx];
  // El § al que apunta la explicación. Si cita varias (`§2.1 · §2.4`) se abre
  // la primera: es la principal, y las demás se leen igual haciendo scroll.
  const citaTarget = citaNumbers(q?.citaFont)[0];
  const current = q ? answers[q.codi] : undefined;
  const answered = current !== undefined;

  const encerts = Object.values(answers).filter(a => a.chosen !== null && a.correct).length;
  // En blanco = la vio y pasó sin marcar nada. En el test clàssic no puede
  // haber ninguna (hay que responder para avanzar); en el simulacre son parte
  // del resultado y no penalizan.
  const blanques = questions.filter(qq => {
    const a = answers[qq.codi];
    return a === undefined || a.chosen === null;
  });
  const msTotal = Object.values(answers).reduce((sum, a) => sum + a.msSpent, 0);
  // La nota sale de `notaOf`, que aplica la penalización oficial (cada error
  // resta 1/4 de acierto, bases 81/26). NO se calcula aquí: si esta pantalla
  // tuviera su propia fórmula, la nota del resultado y la de las medias del
  // historial acabarían discrepando.
  // Misma regla que al guardar (ver `finish`): el simulacre divide entre TODAS
  // las preguntas y el test solo entre las contestadas. Si la nota de pantalla
  // y la guardada usaran divisores distintos, el resultado y el historial
  // dirían dos cosas del mismo test.
  const nota = notaOf(
    isSim
      ? { encerts, total: questions.length, blanks: blanques.length }
      : { encerts, total: Object.keys(answers).length },
  );
  // El tramo manda sobre icono, color, titular y duración de la celebración:
  // un 9 tiene que sentirse distinto de un 7, no solo puntuar distinto.
  const reward = rewardFor(nota);
  // Celebració: preguntes contestades i de quin tema (un → el nom; pocs → «T3 · T12»)
  const responded = Object.values(answers).filter(a => a.chosen !== null).length;
  const temesFets = [...new Set(questions.filter(qq => answers[qq.codi]?.chosen != null).map(qq => qq.tema))].sort((a, b) => a - b);
  const temesTxt = temesFets.length === 1 ? temaLabel(temesFets[0])
    : temesFets.length <= 4 ? temesFets.map(n => `T${n}`).join(' · ') : `${temesFets.length} temes`;

  const choose = (i: number) => {
    // En el test no se rectifica: ya has visto la solución. En el simulacre sí,
    // porque nadie te ha dicho nada todavía — igual que tachar y reescribir en
    // la hoja de respuestas.
    if (answered && !isSim) return;
    const correct = i === q.correcta;
    // El háptico de acierto/error solo tiene sentido si se corrige. En el
    // simulacre sería un chivatazo: te diría si has acertado sin enseñártelo.
    if (isSim) {
      Haptics.selectionAsync();
    } else {
      Haptics.notificationAsync(
        correct ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning,
      );
    }
    setAnswers(prev => ({
      ...prev,
      [q.codi]: {
        ...prev[q.codi],
        codi: q.codi,
        chosen: i,
        correct,
        // Al cambiar de respuesta el tiempo se ACUMULA sobre lo ya gastado en
        // esa pregunta: volver a ella y dudar otra vez también es tiempo suyo.
        msSpent: (prev[q.codi]?.msSpent ?? 0) + (activeNow() - questionAt.current),
      },
    }));
    questionAt.current = activeNow();
  };

  const patch = (p: Partial<QuizAnswer>) =>
    setAnswers(prev => ({ ...prev, [q.codi]: { ...prev[q.codi], ...p } }));

  // Manda el lote a Supabase y cierra la sesión. Se llama al terminar Y al
  // abandonar: un test dejado a la 3ª de 10 también es dato — dice dónde se cae
  // la gente. El guard evita duplicar si se dispara dos veces.
  const persist = useCallback(async (completed: boolean) => {
    if (saved.current) return;
    saved.current = true;
    await saveSession(profile ?? null, {
      scope: { temes: temesFilter, demanades: wantsAll ? 'all' : wanted },
      isSucre: sucre === '1',
      questions,
      answers,
      secondsSpent: activeNow() / 1000,
      completed,
    });
  }, [profile, temesFilter, wantsAll, wanted, sucre, questions, answers]);

  // Desa el resultat al dispositiu. `partial` = test deixat a mitges: només les contestades,
  // compten al comptador i al repàs però no a la nota (Pau, 29/11/2026)
  const saveResult = useCallback((partial: boolean) => {
    // Les preguntes es busquen pel CODI de cada resposta a tot el pool, no a `questions`:
    // si la llista es regenera a mig test (p. ex. una recàrrega en desenvolupament), abans
    // es desava un resultat amb total 0 i el comptador no pujava (Pau, 29/11/2026).
    // El simulacre acabat sí que recorre totes: les no vistes són «en blanc»
    const answeredQs = Object.keys(answers).map(c => byCodi.get(c)).filter((x): x is QuizQuestion => !!x);
    const source = isSim && !partial ? questions : answeredQs;
    // El resultado se guarda EN EL DISPOSITIVO. De aquí salen la media de la
    // home, las notas por tema y los KPIs. A Supabase va lo mismo, pero eso es
    // telemetría para Pau: el usuario no puede leerla de vuelta.
    // Desglose POR TEMA: un test de varios temas da una nota a cada uno con sus
    // propias preguntas — si no, un tema flojo queda tapado por otro bueno.
    //
    // ⚠️ Qué entra en el `total` (la N de la fórmula) NO es lo mismo en los dos
    // modos, y es a propósito:
    //   · Simulacre → TODAS las preguntas, en blanco incluidas. Es un examen:
    //     si te dejas 6 de 70 sin contestar, tu nota se divide entre 70, no
    //     entre 64. Dejar en blanco cuesta, aunque no penalice.
    //   · Test → solo las contestadas. No es un examen, es entrenamiento: si lo
    //     dejas a la 3ª de 10, tu nota es la de esas 3.
    const perTema: Record<number, { total: number; encerts: number; blanks?: number }> = {};
    for (const qq of source) {
      const a = answers[qq.codi];
      if (!a && (!isSim || partial)) continue;   // a mitges: només les vistes
      const t = (perTema[qq.tema] ??= { total: 0, encerts: 0 });
      t.total += 1;
      if (a?.chosen != null && a.correct) t.encerts += 1;
      // En blanc (simulacre): ni suma ni resta. Es guarda perquè la nota PER TEMA no la
      // compti com a error (abans restava ¼, Pau 01/12/2026)
      else if (isSim && (!a || a.chosen === null)) t.blanks = (t.blanks ?? 0) + 1;
    }
    // Qué acertó y qué falló, por código. Las dos listas, no solo los fallos:
    // acertar una pregunta tiene que poder SACARLA del saco de pendientes.
    // Tres sacos, no dos: contestadas bien, contestadas mal y **en blanco**.
    // Las en blanco solo aparecen en el simulacre, y hacen falta para que la
    // nota no las cuente como error y para que el repàs las recoja.
    const vistes = answeredQs;
    const encertades = vistes.filter(qq => answers[qq.codi].chosen !== null && answers[qq.codi].correct);
    const fallades   = vistes.filter(qq => answers[qq.codi].chosen !== null && !answers[qq.codi].correct);
    return appendResult({
      isSucre: sucre === '1',
      total: Object.values(perTema).reduce((n, t) => n + t.total, 0),
      encerts,
      msTotal,
      perTema,
      encertades: encertades.map(qq => qq.codi),
      fallades:   fallades.map(qq => qq.codi),
      // Solo el simulacre deja blancos. En el test, una pregunta a la que no
      // llegaste no es "en blanco": es una pregunta que no te hicieron, y
      // meterla en el saco de pendientes te haría repasar lo que nunca viste.
      blanques:   isSim && !partial ? blanques.map(qq => qq.codi) : [],
      simulacre:  isSim,
      // Simulacre acabat: també les en blanc (si no, al Repàs les oficials anaven a «sense tema»)
      temaOf:     Object.fromEntries(source.filter(qq => answers[qq.codi] || (isSim && !partial)).map(qq => [qq.codi, qq.tema])),
      ...(partial ? { partial: true } : {}),
    });
  }, [questions, answers, encerts, msTotal, sucre, blanques, isSim, byCodi]);

  const finish = useCallback(async () => {
    pauseAt(Date.now());   // el test s'acaba: el temps actiu queda tancat
    const hours = activeMs.current / 3_600_000;
    // La tubería que llevaba meses esperando: el tiempo de test también es
    // tiempo de estudio. Mismo umbral que la sesión de foco.
    if (hours >= MIN_LOGGABLE_HOURS) await appendHours(hours, 'test');
    if (plan) await markTodayDone(plan);

    const log = isVoc ? await readResults() : await saveResult(false);

    setQuestionsTotal(questionsStats(log).total);
    void persist(true);
    setCelebrating(true);
    setDone(true);
  }, [persist, saveResult, plan, isVoc]);

  const next = () => {
    // En el test, pasar de la última ES acabar. En el simulacre no: acabar es
    // un acto explícito ("Finalitzar"), porque puedes querer volver atrás desde
    // la última pregunta a rellenar lo que te dejaste.
    if (idx + 1 >= questions.length) { if (!isSim) void finish(); return; }
    setIdx(i => i + 1);
    questionAt.current = activeNow();
  };

  const prev = () => {
    if (idx === 0) return;
    setIdx(i => i - 1);
    questionAt.current = activeNow();
  };

  const goTo = (i: number) => {
    setIdx(Math.max(0, Math.min(questions.length - 1, i)));
    questionAt.current = activeNow();
  };

  // Entregar: si quedan en blanco se avisa una vez y se deja decidir.
  const tryFinish = () => {
    if (blanques.length > 0) { setMapOpen(false); setConfirmFinish(true); return; }
    void finish();
  };

  // ⚠️ El tiempo restante se DERIVA de timestamps, nunca de restar ticks —
  // misma regla que la sesión de estudio: los timers de JS se congelan en
  // segundo plano y contar ticks regalaría minutos a quien saliera de la app.
  // El intervalo solo repinta; la medida sale de `startedAt`.
  const [, forceTick] = useState(0);
  useEffect(() => {
    if (!limitMs || done || !questions.length) return;
    const t = setInterval(() => forceTick(x => x + 1), 1000);
    return () => clearInterval(t);
  }, [limitMs, done, questions.length]);

  // Vigilant d'inactivitat: cada segon mira quant fa del darrer toc (timestamps, així
  // tornar de segon pla també compta com a inactivitat)
  useEffect(() => {
    if (done || !questions.length) return;
    const t = setInterval(() => {
      if (segStart.current === null) return;
      const quiet = Date.now() - lastAct.current;
      // sense resposta a l'avís: s'atura i no compta res del temps quiet
      if (quiet >= IDLE_WARN + IDLE_STOP) { pauseAt(lastAct.current); setIdle('paused'); }
      else if (quiet >= IDLE_WARN) setIdle(i => i ?? 'warn');
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, questions.length]);

  // Deixar el test a mitges: el temps actiu SÍ era estudi, i les preguntes contestades
  // sumen al comptador (Pau, 29/11/2026), sense nota
  // 🔴 S'ESPERA a desar abans de sortir: abans es desava «de fons» i la pantalla d'on
  // tornaves llegia el registre abans que s'escrivís (el comptador no pujava — Pau)
  const logAbandon = async () => {
    pauseAt(Date.now());
    const h = activeMs.current / 3_600_000;
    if (h >= MIN_LOGGABLE_HOURS) await appendHours(h, 'test');
    if (!isVoc && Object.values(answers).some(a => a.chosen !== null)) await saveResult(true);
  };

  // Des de l'avís d'inactivitat: sortir sense passar per «Vols deixar el test?»
  const leaveForLater = () => {
    if (idle === 'warn') closeQuiet();
    setIdle(null);
    void logAbandon().then(() => { void persist(false); exitToConfig(); });
  };

  const remainingMs = limitMs ? Math.max(0, limitMs - (Date.now() - startedAt.current)) : 0;

  // Se acabó el tiempo: cierra el test con lo que haya. En un efecto y no en el
  // render porque `finish` escribe estado y horas. Sin preguntas no hay test que
  // cerrar — si no, un test vacío con límite saltaría solo al resultado.
  useEffect(() => {
    if (limitMs && !done && questions.length && remainingMs === 0) void finish();
  }, [limitMs, done, questions.length, remainingMs, finish]);

  // ⚠️ Destino EXPLÍCITO, no `router.back()`. El historial no es de fiar aquí:
  // en web se puede entrar por URL directa (y entonces back no tiene adónde ir,
  // el botón se queda muerto), y tras "Un altre test" el usuario ha hecho varios
  // tests sin apilar rutas. Salir de un test significa siempre lo mismo —
  // volver al configurador— así que se dice, no se deduce.
  // `replace` y no `push`: un test terminado no debe quedar en el historial.
  const exitToConfig = useCallback(() => {
    router.replace('/study/test');
  }, [router]);

  // ⚠️ Modal propio y NO `Alert.alert`: en react-native-web `Alert.alert` es una
  // función vacía, así que en web (que es como se reparte) el diálogo no
  // aparecería y el botón de salir no haría nada. Además es el idioma que ya usa
  // la app para lo mismo (EndSessionModal).
  const leave = () => {
    if (done || Object.keys(answers).length === 0) { exitToConfig(); return; }
    setConfirmLeave(true);
  };

  const restart = () => {
    void persist(true);                   // cierra el test que se deja atrás
    setAnswers({}); setIdx(0); setDone(false);
    // Sesión NUEVA: reutilizarla mezclaría dos tests en una sola fila y el
    // `unique(session_id, question_id)` rechazaría las repetidas.
    saved.current = false;                // el siguiente test es una sesión nueva
    startedAt.current = Date.now(); questionAt.current = 0;
    activeMs.current = 0; segStart.current = Date.now(); lastAct.current = Date.now(); setIdle(null);
  };

  // La barra mide preguntas DEJADAS ATRÁS, no contestadas: avanza al pulsar
  // "Següent" (decisión de Pau). Así el gesto de pasar de pregunta es lo que
  // mueve la barra — responder ya tiene su propia recompensa en la corrección.
  // ⚠️ La guarda de length no es paranoia: sin ella, 0/0 = NaN y el ancho
  // animado se vuelve "NaN%".
  // ⚠️ En el SIMULACRE la barra mide otra cosa: preguntas CONTESTADAS. Con
  // navegación libre, "por dónde vas" ya no es una línea recta — puedes estar
  // en la 70 con 40 sin contestar, y una barra llena sería mentira.
  const answeredCount = Object.keys(answers).length;
  const progress = useSharedValue(0);
  useEffect(() => {
    if (!questions.length) return;
    const ratio = isSim ? answeredCount / questions.length : idx / questions.length;
    progress.value = withTiming(ratio, { duration: 320 });
  }, [idx, answeredCount, isSim, questions.length, progress]);
  const progressStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));

  const stateOf = (i: number): OptionState => {
    // Simulacre: la única señal es "esta la he marcado". Sin verde ni rojo,
    // porque nadie ha corregido nada todavía.
    if (isSim) return current?.chosen === i ? 'chosen' : 'idle';
    if (!answered) return 'idle';
    if (i === q.correcta) return 'correct';
    if (i === current!.chosen) return 'wrong';
    return 'dim';
  };

  // ── Cargando / error de red ──────────────────────────────────────────────
  // Van ANTES del estado vacío: "aún no ha llegado" y "no hay ninguna" son
  // cosas distintas, y confundirlas haría creer que el tema está vacío cuando
  // solo va lenta la conexión.
  if (pool === null || loadError) {
    return (
      <SafeAreaView style={s.root} edges={['top', 'bottom']}>
        <View style={s.header}>
          <TouchableOpacity style={s.back} onPress={exitToConfig} activeOpacity={0.7}>
            <IconChevronLeft size={22} color={Colors.textSecondary} />
          </TouchableOpacity>
          <Text style={s.headerTitle} />
          <View style={s.back} />
        </View>

        <View style={s.empty}>
          {loadError ? (
            <>
              <IconWifiOff size={44} color={FitColors.error} />
              <Text style={s.emptyTitle}>No s&apos;han pogut carregar les preguntes</Text>
              <Text style={s.emptyBody}>Comprova la connexió i torna-ho a provar.</Text>
              <Text style={s.errDetail} numberOfLines={3}>{loadError}</Text>
              <TouchableOpacity style={s.emptyBtn} onPress={exitToConfig} activeOpacity={0.85}>
                <Text style={s.emptyBtnText}>Tornar</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <ActivityIndicator size="large" color={Colors.teal} />
              <Text style={s.emptyBody}>Carregant les preguntes…</Text>
            </>
          )}
        </View>
      </SafeAreaView>
    );
  }

  // ── Sin preguntas ────────────────────────────────────────────────────────
  // Hoy pasa porque el mock solo cubre 3 temes, pero el caso es permanente:
  // Vocabulari y Fórmules serán subconjuntos pequeños, y la validación va a ir
  // descartando preguntas hasta dejar algún filtro a cero. No puede reventar ni
  // rebotar en silencio — hay que decir qué ha pasado y dar la salida.
  if (!questions.length) {
    return (
      <SafeAreaView style={s.root} edges={['top', 'bottom']}>
        <View style={s.header}>
          <TouchableOpacity style={s.back} onPress={exitToConfig} activeOpacity={0.7}>
            <IconChevronLeft size={22} color={Colors.textSecondary} />
          </TouchableOpacity>
          <Text style={s.headerTitle} />
          <View style={s.back} />
        </View>

        <View style={s.empty}>
          <IconMoodEmpty size={44} color={Colors.textMuted} />
          <Text style={s.emptyTitle}>Cap pregunta disponible</Text>
          <Text style={s.emptyBody}>
            {temesFilter.length === 1
              ? 'Encara no hi ha preguntes d’aquest tema.'
              : 'Encara no hi ha preguntes dels temes que has triat.'}
            {' '}Tria’n uns altres i torna-ho a provar.
          </Text>
          <TouchableOpacity style={s.emptyBtn} onPress={exitToConfig} activeOpacity={0.85}>
            <Text style={s.emptyBtnText}>Canviar la selecció</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}
      // qualsevol toc (també ratolí a web) compta com a activitat, sense robar-lo als botons
      onStartShouldSetResponderCapture={() => { bump(); return false; }}
      onTouchStart={bump}>
      <View style={s.header}>
        <TouchableOpacity style={s.back} onPress={leave} activeOpacity={0.7}>
          <IconChevronLeft size={22} color={Colors.textSecondary} />
        </TouchableOpacity>
        {/* La cabecera es el sitio del cronómetro: queda libre desde que el
            contador bajó a la barra. Sin límite de tiempo no se enseña nada —
            un reloj a cero sería ruido. */}
        {done ? (
          <Text style={s.headerTitle}>{isOfi ? 'Examen acabat' : isSim ? 'Simulacre acabat' : isVoc ? 'Vocabulari acabat' : 'Test acabat'}</Text>
        ) : limitMs ? (
          <Text style={[s.clock, remainingMs <= 60_000 ? s.clockUrgent : null]}>
            {fmtClock(remainingMs)}
          </Text>
        ) : (
          <Text style={s.headerTitle}>{isOfi ? `EXAMEN ${exam?.label ?? ''}` : isSim ? 'SIMULACRE' : isVoc ? 'VOCABULARI' : ''}</Text>
        )}
        <View style={s.back} />
      </View>

      {/* El contador vive PEGADO a la barra, no en la cabecera: son el mismo dato
          — cuánto llevas — leído de dos maneras, una aproximada y otra exacta.
          Separarlos obligaba a mirar a dos sitios para saber lo mismo. */}
      {!done ? (
        <View style={s.progressWrap}>
          {/* Estil A (Pau, 01/12/2026): un tram per pregunta fins a 30; amb més,
              els trams serien ratlles i es torna a la barra contínua. */}
          {questions.length <= SEGMENTS_MAX ? (
            <View style={s.segments}>
              {questions.map((qq, i) => {
                const filled = isSim ? answers[qq.codi] !== undefined : i < idx;
                return (
                  <View key={i} style={[s.segment, filled && s.segmentOn, !filled && i === idx && s.segmentNow]} />
                );
              })}
            </View>
          ) : (
            <View style={s.progressTrack}>
              <Animated.View style={[s.progressFill, progressStyle]} />
            </View>
          )}
          <Text style={s.counter}>
            {idx + 1}<Text style={s.counterTotal}>/{questions.length}</Text>
          </Text>
        </View>
      ) : null}

      {done ? (
        <QuizResults
          questions={questions}
          answers={answers}
          nota={nota}
          encerts={encerts}
          blanques={isSim ? blanques.length : 0}
          msTotal={msTotal}
          questionsTotal={questionsTotal}
          isSucre={sucre === '1'}
          onRetryFailed={() => router.replace({
            pathname: '/test-run',
            params: { n: 'all', only: 'pendents' },
          })}
          onRepeat={restart}
          onExit={exitToConfig}
        />
      ) : (
        <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false} onScroll={bump} scrollEventThrottle={500}>
          {/* Sin nivel de dificultad (decisión de Pau): anunciarlo condiciona —
              leer "avançat" antes de contestar predispone a fallar, y leer
              "bàsic" a confiarse. El dato sigue en `QuizQuestion` porque sirve
              para COMPONER tests equilibrados, no para enseñarlo. */}
          {/* Solo en la primera: es un aviso de contexto, no un error que deba
              perseguir al usuario por todo el test. */}
          {/* Las preguntas salen del dispositivo porque Supabase no contestó.
              Se dice, y solo en la primera: el test funciona igual, pero si el
              banco se ha corregido desde entonces estas no lo llevan. */}
          {cachedAt !== null && idx === 0 ? (
            <Text style={s.shortNote}>
              Sense connexió: preguntes desades al dispositiu
              {cachedAt ? ` (${new Date(cachedAt).toLocaleDateString('ca-ES')})` : ''}.
            </Text>
          ) : null}

          {isOfi && idx === 0 ? (
            <Text style={s.shortNote}>
              Examen {exam?.label ?? examen} adaptat al temari 2026: {questions.length} de {OFFICIAL_EXAM_TOTAL} preguntes.
              S&apos;han tret les que ja no entren al temari, les anul·lades pel tribunal i les de normes
              derogades.
            </Text>
          ) : null}

          {short && idx === 0 ? (
            <Text style={s.shortNote}>
              Dels temes triats només hi ha {questions.length} preguntes disponibles
              {wanted > questions.length ? ` (n'havies demanat ${wanted})` : ''}.
            </Text>
          ) : null}

          {/* Estil A: la pregunta dins d'una caixa, amb el tema en una pastilla.
              El número ja el diu el comptador: fora de l'enunciat. */}
          <View style={s.qCard}>
            <View style={s.qHead}>
              <Text style={s.temaChip} numberOfLines={1}>{temaLabel(q.tema).toUpperCase()}</Text>
              <Text style={s.qNum}>Pregunta {idx + 1}</Text>
            </View>
            <Text style={s.enunciat}>{q.enunciat}</Text>
          </View>

          <View style={s.options}>
            {q.opcions.map((text, i) => (
              <AnswerOption
                key={i}
                index={i}
                text={text}
                state={stateOf(i)}
                disabled={answered}
                onPress={() => choose(i)}
              />
            ))}
          </View>

          {/* Explicación + valoración: solo tras responder, y NUNCA en el
              simulacre — ahí no se corrige hasta entregar, así que enseñar la
              explicación sería enseñar la respuesta. */}
          {/* L'explicació viu al FULL de baix (estil C). Aquí només queda la
              valoració, quan està activada. */}
          {answered && !isSim && SHOW_QUESTION_FEEDBACK ? (
            <View style={s.afterBox}>
              {SHOW_QUESTION_FEEDBACK ? (
                <>
                  <QuestionFeedback
                    valoracio={current?.valoracio}
                    comentari={current?.comentari}
                    onValorar={(v?: QuestionValoracio) => patch({ valoracio: v })}
                    onComentar={(text: string) => patch({ comentari: text })}
                  />
                </>
              ) : null}
            </View>
          ) : null}
        </ScrollView>
      )}

      {/* ── Pie del SIMULACRE ──────────────────────────────────────────────
          Navegación libre: se puede pasar sin contestar y volver cuando sea.
          El botón del medio abre el mapa y a la vez ES el contador, así que
          "22/70" y "dónde me dejé algo" se resuelven en el mismo sitio.
          "Finalitzar" está SIEMPRE disponible: entregar es decisión del
          usuario, no un premio por haber llegado al final. */}
      {isSim && !done ? (
        <View style={s.footer}>
          <View style={s.simNav}>
            <TouchableOpacity
              style={[s.simSide, idx === 0 && s.simSideOff]}
              onPress={prev}
              disabled={idx === 0}
              activeOpacity={0.75}
            >
              <IconArrowLeft size={18} color={idx === 0 ? Colors.textVeryMuted : Colors.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity style={s.simMapBtn} onPress={() => setMapOpen(true)} activeOpacity={0.75}>
              <IconLayoutGrid size={15} color={Colors.textSecondary} />
              <Text style={s.simMapText}>
                {Object.keys(answers).length}<Text style={s.simMapTotal}>/{questions.length}</Text>
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[s.simSide, idx + 1 >= questions.length && s.simSideOff]}
              onPress={next}
              disabled={idx + 1 >= questions.length}
              activeOpacity={0.75}
            >
              <IconArrowRight size={18} color={idx + 1 >= questions.length ? Colors.textVeryMuted : Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={s.nextBtn} onPress={tryFinish} activeOpacity={0.85}>
            <Text style={s.nextText}>{isOfi ? "Finalitzar l'examen" : 'Finalitzar el simulacre'}</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {/* ── Full de correcció (estil C, Pau 01/12/2026) ────────────────────
          Puja quan respons: què era, si va al repàs, l'explicació i els dos
          botons on tens el dit. L'explicació llarga fa scroll DINS del full. */}
      {answered && !done && !isSim ? (
        <View style={s.sheet}>
          <View style={s.sheetHandle} />
          {/* Capçalera = d'on surt la resposta (Pau: quina era ja es veu als colors) */}
          <View style={s.sheetHead}>
            <View style={s.sheetIcon}>
              <IconBook size={18} color={Colors.teal} />
            </View>
            <View style={s.sheetTitles}>
              <Text style={s.sheetTitle}>Temari</Text>
              <Text style={s.sheetSub} numberOfLines={1}>
                {temaLabel(q.tema)}{q.citaFont ? ` · ${q.citaFont}` : ''}
              </Text>
            </View>
          </View>
          {q.explicacio ? (
            <ScrollView style={{ maxHeight: winH < 700 ? 88 : 150 }} showsVerticalScrollIndicator={false}>
              <Text style={s.expl}>{q.explicacio}</Text>
            </ScrollView>
          ) : null}
          <View style={s.sheetBtns}>
            {citaTarget ? (
              <TouchableOpacity
                style={s.temariBtn}
                onPress={() => router.push({
                  pathname: '/tema',
                  // clau + expl: perquè el temari marqui la frase on hi ha la dada
                  params: {
                    tema: String(q.tema), cita: citaTarget,
                    clau: q.opcions[q.correcta], expl: q.explicacio ?? '',
                  },
                })}
                activeOpacity={0.8}
              >
                <Text style={s.temariText}>Llegir §{citaTarget}</Text>
              </TouchableOpacity>
            ) : null}
            <TouchableOpacity style={[s.nextBtn, s.sheetNext]} onPress={next} activeOpacity={0.85}>
              <Text style={s.nextText}>
                {idx + 1 >= questions.length ? 'Veure el resultat' : 'Següent'}
              </Text>
              <IconArrowRight size={18} color={Colors.onGreen} />
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      {/* Inactivitat: avís i, si no respon, temps aturat. Neutre, sense alarma */}
      <Modal visible={idle !== null && !done} transparent animationType="fade" onRequestClose={resume}>
        <View style={s.modalBg}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>{idle === 'paused' ? 'Temps aturat' : 'Encara hi ets?'}</Text>
            <Text style={s.modalBody}>
              {idle === 'paused'
                ? 'Feia estona que no responies: hem aturat el temps d’estudi i els minuts sense activitat no compten. Quan tornis, continua on ho havies deixat.'
                : 'Fa una estona que no toques res. Si no continues, el temps d’estudi s’aturarà d’aquí a un minut.'}
            </Text>
            <TouchableOpacity style={s.modalGhost} onPress={resume} activeOpacity={0.75}>
              <Text style={s.modalGhostText}>Continuar el test</Text>
            </TouchableOpacity>
            {/* Sortir ja (Pau, 29/11/2026): com «Deixar-lo», el temps fet i les contestades queden desats */}
            <TouchableOpacity style={s.modalPlain} onPress={leaveForLater} activeOpacity={0.75}>
              <Text style={s.modalPlainText}>Deixar-ho per més tard</Text>
            </TouchableOpacity>
            {Object.values(answers).some(a => a.chosen !== null) ? (
              <Text style={s.modalFoot}>Les preguntes contestades ja compten.</Text>
            ) : null}
          </View>
        </View>
      </Modal>

      <Modal visible={confirmLeave} transparent animationType="fade" onRequestClose={() => setConfirmLeave(false)}>
        <View style={s.modalBg}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>Vols deixar el test?</Text>
            <Text style={s.modalBody}>
              {Object.keys(answers).length === 1 ? 'La pregunta que has contestat sumarà' : `Les ${Object.keys(answers).length} preguntes que has contestat sumaran`} al teu comptador, però el test no tindrà nota.
            </Text>
            <TouchableOpacity style={s.modalGhost} onPress={() => setConfirmLeave(false)} activeOpacity={0.75}>
              <Text style={s.modalGhostText}>Continuar el test</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={s.modalDanger}
              onPress={() => { setConfirmLeave(false); void logAbandon().then(() => { void persist(false); exitToConfig(); }); }}
              activeOpacity={0.75}
            >
              <Text style={s.modalDangerText}>Deixar-lo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>


      {/* Entregar con preguntas sin contestar. Se avisa porque en el simulacre
          pasar de largo es un gesto normal y es fácil olvidarse de volver; pero
          NO se prohíbe: entregar en blanco es una decisión legítima de examen. */}
      <Modal visible={confirmFinish} transparent animationType="fade" onRequestClose={() => setConfirmFinish(false)}>
        <View style={s.modalBg}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>
              Et deixes {blanques.length} {blanques.length === 1 ? 'pregunta' : 'preguntes'} en blanc
            </Text>
            <Text style={s.modalBody}>
              Les preguntes en blanc no resten punts, però tampoc en sumen: la nota es
              divideix entre les {questions.length} preguntes.
            </Text>
            <TouchableOpacity
              style={s.modalGhost}
              onPress={() => { setConfirmFinish(false); goTo(questions.findIndex(qq => !answers[qq.codi])); }}
              activeOpacity={0.75}
            >
              <Text style={s.modalGhostText}>Anar a la primera en blanc</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={s.modalConfirm}
              onPress={() => { setConfirmFinish(false); void finish(); }}
              activeOpacity={0.85}
            >
              <Text style={s.modalConfirmText}>Finalitzar igualment</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Mapa de preguntas: la visión global del simulacre. */}
      <QuestionMap
        finishLabel={isOfi ? "Finalitzar l'examen" : undefined}
        visible={mapOpen}
        total={questions.length}
        current={idx}
        isAnswered={(i) => answers[questions[i]?.codi] !== undefined}
        onGo={goTo}
        onClose={() => setMapOpen(false)}
        onFinish={() => { setMapOpen(false); tryFinish(); }}
      />

      {/* Core loop (regla 2): acabar un test NUNCA es silencioso. Misma
          celebración que guardar marcas en Fit o una sesión de estudio. */}
      {celebrating ? (
        <CelebrationOverlay
          icon={<reward.icon size={34} color={reward.accent} />}
          accent={reward.accent}
          // Test acabat (Pau, 29/11/2026): a més del tram de nota, en GRAN les preguntes
          // fetes i el tema; a sota, la nota, els encerts i el comptador total
          kicker={isOfi ? 'EXAMEN ACABAT' : isSim ? 'SIMULACRE ACABAT' : isVoc ? 'VOCABULARI ACABAT' : 'TEST ACABAT'}
          title={reward.title}
          hero={{ value: `+${responded}`, label: responded === 1 ? 'pregunta' : 'preguntes', sub: temesTxt }}
          rows={[
            { label: 'Nota', value: `${nota.toFixed(1).replace('.', ',')}/10` },
            { label: 'Encerts', value: `${encerts}/${questions.length}` },
            ...(questionsTotal ? [{ label: 'En total', value: questionsTotal.toLocaleString('ca-ES') }] : []),
          ]}
          durationMs={reward.durationMs + 1200}
          onDone={() => setCelebrating(false)}
        />
      ) : null}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDark },

  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingTop: 4, paddingBottom: 6 },
  back:   { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', fontFamily: 'Barlow-SemiBold', fontSize: 13, letterSpacing: 0.4, color: Colors.textDim },
  clock: {
    flex: 1, textAlign: 'center',
    fontFamily: 'BarlowCondensed-Bold', fontSize: 22, color: Colors.textSecondary,
    fontVariant: ['tabular-nums'],   // sin esto el reloj baila al cambiar de cifra
  },
  clockUrgent: { color: FitColors.error },

  empty:      { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, padding: 32, paddingBottom: 90 },
  emptyTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 18, color: Colors.textPrimary, textAlign: 'center' },
  emptyBody:  { fontFamily: 'Barlow-Regular', fontSize: 14, lineHeight: 20, color: Colors.textDim, textAlign: 'center', maxWidth: 300 },
  emptyBtn:   { marginTop: 8, backgroundColor: Colors.surfaceRaised, borderRadius: 13, paddingVertical: 13, paddingHorizontal: 22 },
  emptyBtnText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textSecondary },
  errDetail:  { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textVeryMuted, textAlign: 'center', maxWidth: 320 },

  shortNote: {
    fontFamily: 'Barlow-Regular', fontSize: 12, lineHeight: 17, color: Colors.textDim,
    backgroundColor: Colors.surfaceRaised, borderRadius: 10, padding: 11,
  },

  progressWrap:  { paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  segments:      { flex: 1, flexDirection: 'row', gap: 4 },
  segment:       { flex: 1, height: 6, borderRadius: 3, backgroundColor: Colors.divider },
  segmentOn:     { backgroundColor: Colors.teal },
  segmentNow:    { backgroundColor: alpha(Colors.teal, 0.4) },
  counter:       { minWidth: 34, textAlign: 'right', fontFamily: 'BarlowCondensed-Bold', fontSize: 20, lineHeight: 22, color: Colors.teal },
  counterTotal:  { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textDim },
  progressTrack: { flex: 1, height: 3, backgroundColor: Colors.divider, borderRadius: 2, overflow: 'hidden' },
  progressFill:  { height: 3, backgroundColor: Colors.teal, borderRadius: 2 },

  scroll: { padding: 14, paddingBottom: 24, gap: 14 },

  qCard:    { backgroundColor: Colors.surface, borderRadius: 18, padding: 16, gap: 10 },
  qHead:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  temaChip: {
    flexShrink: 1, fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 0.5, color: Colors.teal,
    backgroundColor: Colors.surfaceSunken, borderRadius: 8, paddingVertical: 4, paddingHorizontal: 8, overflow: 'hidden',
  },
  qNum:     { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textDim },
  enunciat: { fontFamily: 'Barlow-SemiBold', fontSize: 19.5, lineHeight: 26, color: Colors.textPrimary },

  options: { gap: 10 },

  // Misma caja elevada y sin borde que las opciones: el bloque de después es
  // del mismo material, no una tarjeta distinta.
  afterBox: {
    backgroundColor: Colors.surfaceRaised,
    borderRadius: 15, padding: 15, gap: 11,
  },
  expl: { fontFamily: 'Barlow-Regular', fontSize: 14, lineHeight: 20, color: Colors.textSecondary },

  footer: { padding: 14, paddingTop: 8, gap: 9 },

  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 22, borderTopRightRadius: 22,
    paddingHorizontal: 18, paddingTop: 10, paddingBottom: 14, gap: 12,
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 20, shadowOffset: { width: 0, height: -8 }, elevation: 16,
  },
  sheetHandle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: Colors.border },
  sheetHead:   { flexDirection: 'row', alignItems: 'center', gap: 10 },
  sheetIcon:   { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: alpha(Colors.teal, 0.12) },
  sheetTitles: { flex: 1 },
  sheetTitle:  { fontFamily: 'Barlow-SemiBold', fontSize: 16.5, color: Colors.textPrimary },
  sheetSub:    { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textDim },
  sheetBtns:   { flexDirection: 'row', gap: 10 },
  temariBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: Colors.surfaceSunken, borderRadius: 15, paddingVertical: 15,
  },
  temariText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.teal },
  sheetNext:  { flex: 1.3 },

  // Fila de navegación del simulacre. Las flechas son cuadros hundidos y el
  // centro (mapa + contador) es lo que pesa: moverse una pregunta es barato,
  // pero ver el conjunto es la acción que evita entregar con blancos sin saberlo.
  simNav:      { flexDirection: 'row', alignItems: 'center', gap: 8 },
  simSide:     { width: 46, height: 42, borderRadius: 12, backgroundColor: Colors.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  simSideOff:  { backgroundColor: Colors.surfaceSunken },
  simMapBtn:   { flex: 1, height: 42, borderRadius: 12, backgroundColor: Colors.surfaceRaised, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 },
  simMapText:  { fontFamily: 'BarlowCondensed-Bold', fontSize: 18, color: Colors.textSecondary },
  simMapTotal: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textDim },
  nextBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: Colors.green, borderRadius: 15, paddingVertical: 15,
  },
  nextText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.onGreen },

  modalBg: { flex: 1, backgroundColor: alpha(Colors.bgDark, 0.82), alignItems: 'center', justifyContent: 'center', padding: 26 },
  modalCard: {
    width: '100%', maxWidth: 340, backgroundColor: Colors.surface,
    borderWidth: 1, borderColor: Colors.border, borderRadius: 16, padding: 18, gap: 10,
  },
  modalTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 17, color: Colors.textPrimary },
  modalBody:  { fontFamily: 'Barlow-Regular', fontSize: 13, lineHeight: 18, color: Colors.textDim, paddingBottom: 4 },
  modalGhost: { borderWidth: 1, borderColor: Colors.border, borderRadius: 11, paddingVertical: 12, alignItems: 'center' },
  modalGhostText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textSecondary },
  modalPlain: { paddingVertical: 10, alignItems: 'center' },
  modalPlainText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textMuted },
  modalFoot: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted, textAlign: 'center', marginTop: -4 },
  modalDanger: { borderRadius: 11, paddingVertical: 12, alignItems: 'center', backgroundColor: alpha(Colors.error, 0.12) },
  modalDangerText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.error },
  modalConfirm:     { borderRadius: 11, paddingVertical: 12, alignItems: 'center', backgroundColor: Colors.green },
  modalConfirmText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.onGreen },
});
