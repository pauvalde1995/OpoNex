import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/core/theme/colors';
import type { StudyBloc } from '../types';

// Tono neutro para blocs sin test (estado recesado + borde sutil)
const NEUTRAL_BG = Colors.bgDark;

// Cuadro 1:1 de un bloc en la matriz del Temario — variante D3.
// Columna centrada: icono · nombre abreviado · (nota + temes vistos/total).
// Con test → fondo = bgColor, nombre/temes = textColor, icono+nota blancos.
// Sin test → estado neutro gris con "—".
type Props = {
  bloc: StudyBloc;
  onPress?: () => void;
};

export function BlocTile({ bloc, onPress }: Props) {
  const hasScore = bloc.mark !== null;
  const Icon     = bloc.icon;

  const bg       = hasScore ? bloc.bgColor : NEUTRAL_BG;
  const textCol  = hasScore ? bloc.textColor : Colors.textDim;   // nombre + temes
  const iconCol  = hasScore ? '#FFFFFF' : Colors.textMuted;
  const scoreCol = hasScore ? '#FFFFFF' : Colors.textMuted;

  return (
    <TouchableOpacity
      style={[s.tile, { backgroundColor: bg }, !hasScore && s.tileEmpty]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Icon size={19} color={iconCol} />
      <Text style={[s.name, { color: textCol }]} numberOfLines={1}>{bloc.short}</Text>
      <View style={s.scoreRow}>
        <Text style={[s.score, { color: scoreCol }]}>
          {hasScore ? bloc.mark!.toFixed(1).replace('.', ',') : '—'}
        </Text>
        <Text style={[s.temes, { color: textCol }]}>{bloc.seenTemes}/{bloc.temes.length}</Text>
      </View>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  tile:      { flex: 1, aspectRatio: 1, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 3, paddingVertical: 7, paddingHorizontal: 5 },
  tileEmpty: { borderWidth: 1, borderColor: Colors.border },
  name:      { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 0.2, textAlign: 'center' },
  scoreRow:  { flexDirection: 'row', alignItems: 'baseline', gap: 3 },
  score:     { fontFamily: 'BarlowCondensed-Bold', fontSize: 14, lineHeight: 15 },
  temes:     { fontFamily: 'Barlow-SemiBold', fontSize: 8 },
});
