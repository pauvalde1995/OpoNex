import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconDoorExit } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { useStudySession } from '../SessionProvider';

const PRIMARY      = Colors.green;
const PRIMARY_TEXT = Colors.onGreen;

const mins = (ms: number) => Math.max(1, Math.round(ms / 60_000));

// Vuelves tras una ausencia larga. La app no juzga: pregunta. Consultar apuntes o
// preguntarle algo a la IA ES estudiar, pero un cronómetro olvidado no puede
// colarse como horas buenas — las estadísticas son el corazón del producto.
export function AwayModal() {
  const { awayMs, keepAway, dropAway } = useStudySession();
  if (awayMs === null) return null;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={keepAway}>
      <View style={s.backdrop}>
        <View style={s.card}>
          <View style={s.iconWrap}>
            <IconDoorExit size={24} color={Colors.teal} />
          </View>

          <Text style={s.title}>Has estat fora {mins(awayMs)} min</Text>
          <Text style={s.sub}>Ho comptem com a temps d&apos;estudi?</Text>

          <TouchableOpacity style={s.keep} onPress={keepAway} activeOpacity={0.85}>
            <Text style={s.keepText}>Sí, estava consultant</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.drop} onPress={dropAway} activeOpacity={0.85}>
            <Text style={s.dropText}>No, descompta&apos;ls</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card:     { width: '100%', maxWidth: 340, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 20, padding: 22, gap: 10, alignItems: 'center' },

  iconWrap: { width: 48, height: 48, borderRadius: 24, backgroundColor: alpha(Colors.teal, 0.12), alignItems: 'center', justifyContent: 'center', marginBottom: 2 },
  title:    { fontFamily: 'Barlow-SemiBold', fontSize: 18, color: Colors.textPrimary, textAlign: 'center' },
  sub:      { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, textAlign: 'center', marginBottom: 6 },

  keep:     { width: '100%', backgroundColor: PRIMARY, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  keepText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: PRIMARY_TEXT },
  drop:     { width: '100%', borderWidth: 1, borderColor: Colors.border, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  dropText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.textMuted },
});
