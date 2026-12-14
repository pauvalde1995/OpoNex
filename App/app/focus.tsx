import { useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  IconChevronDown, IconBrain, IconCoffee,
  IconPlayerPlay, IconPlayerPause, IconPlayerStop,
} from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { useStudySession } from '@/features/study/SessionProvider';
import { displayMs, fmtClock, phaseTotalMs, phaseElapsedNow, workedMsNow } from '@/features/study/session';
import { WORK_PHRASES, BREAK_PHRASES, phraseFor } from '@/features/study/phrases';

const STUDY = Colors.teal;   // ESTUDI
const RELAX = Colors.blue;   // RELAX — no es verde: no estás sumando horas

// Vista de la sesión de estudio. Ya NO es la dueña del cronómetro: el estado vive
// en StudySessionProvider (layout raíz) y aquí solo se pinta. Por eso la ✕ pasó a
// ser un chevron: minimiza y la sesión sigue viva en la SessionPill, sobre el tab
// bar. Terminar de verdad solo se hace con "Guardar temps".
export default function FocusScreen() {
  const router = useRouter();
  const { session, ready, now, toggle, requestEnd } = useStudySession();

  const leftRef = useRef(false);

  // Botons de la notificació del crono (Android, 10/12/2026): obren /focus?act=toggle|stop.
  // Es fa un sol cop per enllaç i es treu el paràmetre perquè no es repeteixi.
  const { act } = useLocalSearchParams<{ act?: string }>();
  const actDone = useRef(false);   // la sessió canvia abans que s'esborri el paràmetre: no fer-ho 2 cops
  const hasSession = !!session;
  useEffect(() => {
    if (!act) { actDone.current = false; return; }
    if (!ready || !hasSession || actDone.current) return;
    actDone.current = true;
    if (act === 'toggle') toggle();
    else if (act === 'stop') requestEnd();
    router.setParams({ act: undefined });
  }, [act, ready, hasSession, toggle, requestEnd, router]);

  const done = session?.status === 'done';

  // Salir de aquí = DESHACER este push, para devolver al usuario a la pestaña en la
  // que estaba (Fit, Study, la que fuera) — nunca al Dashboard.
  //
  // ⚠️ El guard `leftRef` es lo que lo garantiza: al acabar, `dismiss()` pone la
  // sesión a null, y eso volvía a disparar el efecto de "sin sesión → sal", así que
  // se hacían DOS `router.back()` seguidos. El segundo desapilaba también la
  // pantalla de debajo y el usuario acababa en el Dashboard.
  const leave = useCallback(() => {
    if (leftRef.current) return;
    leftRef.current = true;
    if (router.canGoBack()) router.back();
    else router.replace('/study');   // solo si se reabrió la app directamente en /focus
  }, [router]);

  // Al acabar nos vamos: la celebración la pinta SessionCelebration desde el layout
  // raíz (la misma de Fit), así que se ve igual acabe el usuario aquí o con el foco
  // minimizado. Salir ya, y no en 1,6s, hace que el confeti caiga sobre la pantalla
  // a la que vuelve — que es donde estaba antes de ponerse a estudiar.
  useEffect(() => {
    if (done) leave();
  }, [done, leave]);

  // Sin sesión no hay nada que enseñar. Ojo: hasta que `ready`, `session` es null
  // porque aún se está leyendo el storage — echar al usuario aquí sería un bug.
  useEffect(() => {
    if (ready && !session) leave();
  }, [ready, session, leave]);


  if (!session) return <SafeAreaView style={s.root} edges={['top', 'bottom']} />;

  const { mode, config, status } = session;
  const isBreak = mode === 'pomodoro' && session.phase === 'break';
  const running = status === 'running';

  // Pausar es RELAX: en pausa NO sumas horas, exactamente igual que en el descanso
  // del pomodoro. Si el estado es el mismo, la pantalla tiene que decir lo mismo
  // (café + RELAX + azul) — el crono y el temporizador también, aunque no tengan fases.
  const resting = isBreak || !running;
  const accent  = resting ? RELAX : STUDY;
  const Icon    = resting ? IconCoffee : IconBrain;

  // progreso del tramo actual, para rellenar la barra del ciclo en curso
  const total   = phaseTotalMs(session);
  const segDone = total === Infinity || total === 0 ? 0 : (phaseElapsedNow(session, now) / total) * 100;

  // acabada: ya no pintamos nada aquí — manda SessionCelebration (ver efecto arriba)
  if (done) return <SafeAreaView style={s.root} edges={['top', 'bottom']} />;

  return (
    <SafeAreaView style={[s.root, resting && s.rootBreak]} edges={['top', 'bottom']}>
      {/* el chevron MINIMIZA: la sesión sigue corriendo en la píldora, no se pierde nada */}
      <View style={s.top}>
        <TouchableOpacity style={s.close} onPress={leave} hitSlop={10} activeOpacity={0.7}>
          <IconChevronDown size={24} color={Colors.textMuted} />
        </TouchableOpacity>
        <View style={[s.chip, { backgroundColor: resting ? alpha(Colors.blue, 0.12) : alpha(Colors.teal, 0.12) }]}>
          <Text style={[s.chipText, { color: accent }]}>{resting ? 'RELAX' : 'ESTUDI'}</Text>
        </View>

        <View style={{ width: 32 }} />
      </View>

      <View style={s.center}>
        <Icon size={64} color={accent} />

        <Text style={[s.timer, { color: accent }]}>
          {fmtClock(displayMs(session, now))}
        </Text>

        {/* la frase substitueix el text tècnic: el cicle ja el diuen les barres */}
        <Text style={s.phrase}>
          {phraseFor(resting ? BREAK_PHRASES : WORK_PHRASES, Math.floor(workedMsNow(session, now) / 1000))}
        </Text>

        {/* els dos controls de la sessió, junts i del mateix rang: pausar i aturar */}
        <View style={s.controls}>
          <TouchableOpacity
            style={[s.playBtn, { borderColor: accent }]}
            onPress={toggle}
            activeOpacity={0.8}
          >
            {running
              ? <IconPlayerPause size={22} color={accent} />
              : <IconPlayerPlay  size={22} color={accent} fill={accent} />}
          </TouchableOpacity>

          {/* aturar no decideix: obre el diàleg de guardar / descartar */}
          <TouchableOpacity style={s.stopBtn} onPress={requestEnd} activeOpacity={0.8}>
            <IconPlayerStop size={22} color={Colors.textDim} fill={Colors.textDim} />
          </TouchableOpacity>
        </View>

        {/* progrés de cicles — el cicle en curs es va omplint en viu */}
        {mode === 'pomodoro' && (
          <>
            <View style={s.cycles}>
              {Array.from({ length: config.cycles }, (_, i) => {
                const full    = i < session.doneCycles;
                const current = i === session.doneCycles && !isBreak;
                return (
                  <View key={i} style={s.cyc}>
                    <View
                      style={[
                        s.cycFill,
                        { width: `${full ? 100 : current ? segDone : 0}%` as any, backgroundColor: STUDY },
                      ]}
                    />
                  </View>
                );
              })}
            </View>
            <Text style={s.cycLabel}>{session.doneCycles} de {config.cycles} cicles completats</Text>
          </>
        )}
      </View>

    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root:      { flex: 1, backgroundColor: Colors.bgDark, paddingHorizontal: 22 },
  // el descanso cambia el fondo: se nota de un vistazo que no estás estudiando
  rootBreak: { backgroundColor: Colors.bgBreak },

  top:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 6 },
  close:    { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },

  cancelWrap: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  chip:     { paddingHorizontal: 13, paddingVertical: 6, borderRadius: 20 },
  chipText: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 2 },

  center:   { flex: 1, alignItems: 'center', justifyContent: 'center' },
  timer:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 92, lineHeight: 96, marginTop: 12 },
  // alçada fixa: la frase canvia de llargada i sense això el rellotge ballaria
  phrase:   { fontFamily: 'Barlow-Regular', fontSize: 13, lineHeight: 18, height: 36, color: Colors.textMuted, textAlign: 'center', paddingHorizontal: 20, marginTop: 2 },

  // pausar i aturar, un al costat de l'altre: mateixa mida, mateix rang
  controls: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 10 },
  playBtn:  { width: 54, height: 54, borderRadius: 27, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  // aturar no és destructiu (encara no s'ha decidit res) → neutre, ni verd ni vermell
  stopBtn:  { width: 54, height: 54, borderRadius: 27, borderWidth: 1.5, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },

  cycles:   { flexDirection: 'row', gap: 7, marginTop: 34 },
  cyc:      { width: 44, height: 5, borderRadius: 3, backgroundColor: Colors.border, overflow: 'hidden' },
  cycFill:  { height: '100%', borderRadius: 3 },
  cycLabel: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted, marginTop: 9 },
});
