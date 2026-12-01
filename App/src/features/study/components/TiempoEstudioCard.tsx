import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconClock, IconPlayerPlay } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';

// Verde menos brillante para las acciones secundarias
const CRONO        = Colors.green;
const CRONO_BORDER = alpha(Colors.green, 0.40);

// TIEMPO DE ESTUDIO — un solo acceso: arrancar la sesión (abre TimerModal, donde se
// elige cronòmetre / temporitzador / pomodoro). El método ES lo que eliges al arrancar.
//
// ⚠️ El alta manual de horas YA NO vive aquí: su "+" está en la cabecera de PROGRESO,
// junto al número que modifica (mismo sitio que en la card de marcas de Fit). Tenerlo
// en los dos lados era decir lo mismo dos veces.
type Props = {
  todayHours: number;
  onOpenTimer?: () => void;
};

export function TiempoEstudioContent({ todayHours, onOpenTimer }: Props) {
  return (
    <View style={s.root}>
      <View style={s.btnRow}>
        {/* "Cronòmetre" mentía: el modal ofrece crono, temporitzador Y pomodoro.
            "Temps" a secas: el tipo se elige dentro, y la cabecera de la caja ya
            dice de qué tiempo hablamos — repetirlo en el botón sobraba. */}
        <TouchableOpacity style={[s.actionBtn, s.actionGhost]} onPress={onOpenTimer} activeOpacity={0.85}>
          <IconPlayerPlay size={16} color={CRONO} fill={CRONO} />
          <Text style={[s.actionText, { color: CRONO }]}>Temps</Text>
        </TouchableOpacity>
      </View>

      <View style={s.divider} />

      <View style={s.footer}>
        <View style={s.todayRow}>
          <IconClock size={13} color={Colors.textMuted} />
          <Text style={s.today}>Avui: <Text style={s.todayValue}>{String(todayHours).replace('.', ',')}h</Text></Text>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root:      { gap: 10 },
  btnRow:    { flexDirection: 'row', gap: 8 },
  actionBtn:   { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 9, borderRadius: 10, borderWidth: 1 },
  actionGhost: { backgroundColor: 'transparent', borderColor: CRONO_BORDER },
  actionText:  { fontFamily: 'Barlow-SemiBold', fontSize: 12 },

  divider:    { height: 1, backgroundColor: Colors.border, marginVertical: 2 },

  footer:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  todayRow:   { flexDirection: 'row', alignItems: 'center', gap: 5 },
  today:      { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  todayValue: { fontFamily: 'Barlow-SemiBold', color: Colors.textSecondary },
});
