import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';

interface Props {
  step: number;
  totalSteps?: number;
  onBack: () => void;
  onForward?: () => void;
  canGoForward?: boolean;
}

export function OnboardingNav({
  step,
  totalSteps = 5,
  onBack,
  onForward,
  canGoForward = false,
}: Props) {
  return (
    <View style={styles.container}>
      {/* Grupo centrado: ‹ [barras] › — todos en la misma fila y próximos entre sí */}
      <View style={styles.row}>
        <TouchableOpacity
          onPress={onBack}
          hitSlop={{ top: 14, bottom: 14, left: 14, right: 14 }}
          style={styles.chevronBtn}
        >
          <IconChevronLeft size={18} color="rgba(255,255,255,0.5)" strokeWidth={2.5} />
        </TouchableOpacity>

        <View style={styles.bars}>
          {Array.from({ length: totalSteps }, (_, i) => {
            const isDone   = i < step - 1;
            const isActive = i === step - 1;
            return (
              <View
                key={i}
                style={[
                  styles.bar,
                  isDone   && styles.barDone,
                  isActive && styles.barActive,
                ]}
              />
            );
          })}
        </View>

        {canGoForward && onForward ? (
          <TouchableOpacity
            onPress={onForward}
            hitSlop={{ top: 14, bottom: 14, left: 14, right: 14 }}
            style={styles.chevronBtn}
          >
            <IconChevronRight size={18} color="rgba(255,255,255,0.5)" strokeWidth={2.5} />
          </TouchableOpacity>
        ) : (
          // Placeholder invisible para mantener la simetría
          <View style={styles.chevronBtn} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 52,
    paddingBottom: 20,
    alignItems: 'center',
  },
  // El row ocupa sólo el ancho que necesita y se centra
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chevronBtn: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  bar: {
    width: 26,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  barDone:   { backgroundColor: Colors.blue },
  barActive: { backgroundColor: Colors.teal },
});
