import { IconTrophy } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { CelebrationOverlay } from '@/shared/components/CelebrationOverlay';
import { useStudySession } from '../SessionProvider';
import { fmtDuration } from '../hoursLog';
import { temaLabel } from '../blocs';

// Celebración de la sesión de estudio — la MISMA que la de Fit al guardar marcas
// (mismo componente, cambia el acento a teal). Salta sola en cuanto la sesión
// queda registrada, tanto si el temporizador/pomodoro se agotó solo como si el
// usuario le dio a "Guardar el temps".
//
// Vive en el layout raíz: la sesión puede acabar con el foco minimizado, y la
// recompensa no puede depender de qué pantalla esté mirando el usuario.
export function SessionCelebration() {
  const { session, dismiss } = useStudySession();

  if (!session || session.status !== 'done' || session.savedHours === undefined) return null;

  const rows = [{ label: 'Temps estudiat', value: fmtDuration(session.savedHours) }];

  if (session.mode === 'pomodoro') {
    rows.push({ label: 'Cicles completats', value: `${session.doneCycles} de ${session.config.cycles}` });
  }
  if (session.tema) {
    rows.push({ label: 'Tema', value: temaLabel(session.tema) });
  }

  return (
    <CelebrationOverlay
      icon={<IconTrophy size={38} color={Colors.teal} />}
      accent={Colors.teal}
      title="TEMPS REGISTRAT!"
      rows={rows}
      onDone={dismiss}
    />
  );
}
