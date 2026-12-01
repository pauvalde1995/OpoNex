import { ReactNode } from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/core/theme/colors';

// Wrapper compartido: etiqueta en mayúsculas + tarjeta con el tratamiento
// visual estándar (surface + borde sutil + radio). Garantiza que las 4
// secciones de Study compartan exactamente el mismo look de tarjeta.
type Props = {
  label?: string;            // opcional: sin label la tarjeta se pega a la anterior
  right?: ReactNode;         // accesorio en la misma línea que el label (ej. filtro de orden)
  children: ReactNode;
  cardStyle?: ViewStyle;
};

export function SectionCard({ label, right, children, cardStyle }: Props) {
  return (
    <View>
      {(label || right) ? (
        <View style={s.labelRow}>
          {label ? <Text style={s.label}>{label}</Text> : <View />}
          {right}
        </View>
      ) : null}
      <View style={[s.card, cardStyle]}>{children}</View>
    </View>
  );
}

const s = StyleSheet.create({
  // el label vive en una fila para poder llevar un accesorio a la derecha; zIndex
  // eleva la fila por si el accesorio despliega un menú flotante sobre la card.
  labelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4, paddingTop: 10, paddingBottom: 4, zIndex: 10 },
  label:    { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.textMuted },
  card:     { backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, padding: 14, gap: 10 },
});
