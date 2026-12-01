import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, FitColors, alpha } from '@/core/theme/colors';

const OK   = FitColors.success;   // #22C55E
const FAIL = FitColors.error;     // #EF4444

// Una opción de respuesta. El estado lo decide QUIEN la usa: el componente no
// sabe si el test ya está corregido, solo pinta lo que le dicen.
//
//   idle      → sin responder (caja elevada, se toca)
//   chosen    → marcada sin corregir (simulacre): teal, nunca verde ni rojo
//   correct   → la buena (se enseña siempre al corregir, la marcaras o no)
//   wrong     → la marcaste y no era
//   dim       → corregida y no es ninguna de las dos: se apaga para que el ojo
//               vaya directo a las que importan
//
// 🔄 Estilo A (Pau, 01/12/2026): al corregir, vora de color + ETIQUETA de text
// («CORRECTA» / «LA TEVA RESPOSTA»). Substitueix la regla «sense ✓/✗, només
// color»: el text diu què ha passat sense dependre del color (daltonisme).
export type OptionState = 'idle' | 'chosen' | 'correct' | 'wrong' | 'dim';

const LETTERS = ['A', 'B', 'C', 'D'];

type Props = {
  index: number;
  text: string;
  state: OptionState;
  disabled?: boolean;
  onPress?: () => void;
};

export function AnswerOption({ index, text, state, disabled, onPress }: Props) {
  const solid = state === 'correct' || state === 'wrong';
  const chosen = state === 'chosen';
  const accent = state === 'correct' ? OK : state === 'wrong' ? FAIL : Colors.teal;

  return (
    <TouchableOpacity
      style={[
        s.row,
        state === 'correct' && s.rowCorrect,
        state === 'wrong' && s.rowWrong,
        chosen && s.rowChosen,
        state === 'dim' && s.rowDim,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
    >
      <View style={s.line}>
        <View style={[s.letter, (solid || chosen) && { backgroundColor: accent }]}>
          <Text style={[
            s.letterText,
            solid && { color: state === 'correct' ? Colors.onSuccess : Colors.onError },
            chosen && { color: Colors.bgDark },
            state === 'dim' && { color: Colors.textSecondary },
          ]}>
            {LETTERS[index]}
          </Text>
        </View>
        <Text style={[s.text, (solid || chosen) && { color: Colors.textPrimary }]}>{text}</Text>
      </View>
      {solid ? (
        <Text style={[s.tag, { color: state === 'correct' ? OK : alpha(FAIL, 0.9) }]}>
          {state === 'correct' ? 'CORRECTA' : 'LA TEVA RESPOSTA'}
        </Text>
      ) : null}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  row: {
    gap: 6,
    backgroundColor: Colors.surfaceRaised,
    borderRadius: 14,
    paddingVertical: 13, paddingHorizontal: 14,
    // Vora sempre present (transparent) perquè corregir no faci saltar el text
    borderWidth: 2, borderColor: 'transparent',
  },
  rowCorrect: { borderColor: OK, backgroundColor: alpha(Colors.success, 0.14) },
  rowWrong:   { borderColor: FAIL, backgroundColor: alpha(Colors.error, 0.13) },
  rowChosen:  { borderColor: Colors.teal, backgroundColor: alpha(Colors.teal, 0.12) },
  rowDim:     { backgroundColor: 'transparent', borderColor: Colors.border, opacity: 0.6 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  letter: {
    width: 30, height: 30, borderRadius: 9,
    backgroundColor: Colors.surfaceSunken,
    alignItems: 'center', justifyContent: 'center',
  },
  letterText: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.teal },
  text: { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 15.5, lineHeight: 21, color: Colors.textSecondary },
  tag:  { alignSelf: 'flex-end', fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 0.7 },
});
