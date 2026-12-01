import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  IconBrain, IconCoffee, IconCheck, IconPlayerPlay, IconPlayerPause, IconPlayerStop,
} from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { useStudySession } from '../SessionProvider';
import { displayMs, fmtClock } from '../session';
import { fmtDuration } from '../hoursLog';

const PRIMARY = Colors.green;
const STUDY   = Colors.teal;
const RELAX   = Colors.blue;

const TAB_BAR_H = 62;   // alto de la tab bar (`(tabs)/_layout.tsx`)

// Cronómetro minimizado. Aparece sobre la tab bar en CUALQUIER tab mientras haya
// sesión: si estás estudiando y te vas a mirar tus marcas de Fit, el tiempo sigue
// corriendo y tienes que verlo. Tocarla devuelve al foco.
export function SessionPill() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { session, now, toggle, requestEnd, dismiss } = useStudySession();

  if (!session) return null;

  const done    = session.status === 'done';
  const isBreak = session.mode === 'pomodoro' && session.phase === 'break';
  const running = session.status === 'running';

  // misma regla que en /focus: en pausa no sumas horas → café + RELAX
  const resting = isBreak || !running;
  const accent  = done ? PRIMARY : resting ? RELAX : STUDY;

  const Icon  = done ? IconCheck : resting ? IconCoffee : IconBrain;
  const label = done ? 'FET' : resting ? 'RELAX' : 'ESTUDI';
  const value = done
    ? `+${fmtDuration(session.savedHours ?? 0)} registrades`
    : fmtClock(displayMs(session, now));

  return (
    <TouchableOpacity
      style={[s.pill, { bottom: TAB_BAR_H + insets.bottom + 8, borderColor: accent }]}
      onPress={() => (done ? dismiss() : router.push('/focus'))}
      activeOpacity={0.85}
    >
      <Icon size={18} color={accent} />
      <Text style={[s.label, { color: accent }]}>{label}</Text>
      <Text style={[s.time, done ? { fontSize: 14, color: accent } : null]}>{value}</Text>

      {!done && (
        <>
          <TouchableOpacity
            style={[s.play, { borderColor: accent }]}
            onPress={toggle}
            hitSlop={8}
            activeOpacity={0.7}
          >
            {running
              ? <IconPlayerPause size={14} color={accent} />
              : <IconPlayerPlay  size={14} color={accent} fill={accent} />}
          </TouchableOpacity>

          {/* aturar: obre el mateix diàleg que a /focus (guardar o descartar) */}
          <TouchableOpacity style={s.stop} onPress={requestEnd} hitSlop={8} activeOpacity={0.7}>
            <IconPlayerStop size={14} color={Colors.textDim} fill={Colors.textDim} />
          </TouchableOpacity>
        </>
      )}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  pill: {
    position: 'absolute', left: 12, right: 12,
    flexDirection: 'row', alignItems: 'center', gap: 9,
    backgroundColor: Colors.surface,
    borderWidth: 1, borderRadius: 14,
    paddingVertical: 9, paddingHorizontal: 13,
  },
  label: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.6 },
  // el tiempo, a la derecha del todo: es lo único que cambia y siempre en el mismo sitio
  time:  { flex: 1, textAlign: 'right', fontFamily: 'BarlowCondensed-Bold', fontSize: 20, color: Colors.textPrimary },
  play:  { width: 28, height: 28, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  stop:  { width: 28, height: 28, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
});
