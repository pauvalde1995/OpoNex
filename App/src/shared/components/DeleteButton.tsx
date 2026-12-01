import { useRef, useState } from 'react';
import { StyleSheet, TouchableOpacity, Platform, type ViewStyle, type StyleProp } from 'react-native';
import { IconTrash } from '@tabler/icons-react-native';
import * as Haptics from 'expo-haptics';
import { Colors, alpha } from '@/core/theme/colors';

const DANGER = Colors.error;
const RESET_MS = 2500;

// Borrado a DOS TOQUES — el gesto destructivo de toda la app, en un solo sitio.
// Primer toque arma (la papelera se pone roja), el segundo confirma; si no
// confirmas, se desarma sola. Nació en fit/score-history y ahora lo comparten
// también las horas de estudio: el mismo gesto tiene que verse igual en todas
// partes o el usuario no lo reconoce.
type Props = {
  onConfirm: () => void;
  size?: number;
  style?: StyleProp<ViewStyle>;
};

export function DeleteButton({ onConfirm, size = 14, style }: Props) {
  const [armed, setArmed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function onPress() {
    clearTimeout(timer.current);

    if (armed) {
      setArmed(false);
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      onConfirm();
      return;
    }

    setArmed(true);
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    timer.current = setTimeout(() => setArmed(false), RESET_MS);
  }

  return (
    <TouchableOpacity
      style={[s.btn, armed && s.armed, style]}
      onPress={onPress}
      hitSlop={8}
      activeOpacity={0.7}
    >
      <IconTrash size={size} color={armed ? DANGER : Colors.textVeryMuted} />
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  btn:   { padding: 4, borderRadius: 6 },
  armed: { backgroundColor: alpha(Colors.error, 0.12) },
});
