import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, FitColors, alpha } from '@/core/theme/colors';

const OK   = FitColors.success;   // #22C55E
const FAIL = FitColors.error;     // #EF4444

// Una opción de respuesta. Cuatro estados, y el estado lo decide QUIEN la usa:
// el componente no sabe si el test ya está corregido, solo pinta lo que le dicen.
//
//   idle      → sin responder
//   chosen    → marcada, aún sin corregir (no se usa en corrección inmediata,
//               pero deja el componente listo si algún día hay modo examen)
//   correct   → es la buena (se enseña siempre al corregir, la marcara o no)
//   wrong     → la marcó y no era
//
// ⚠️ Sin ✓/✗ (decisión de Pau): al corregir, el COLOR es la señal. El bloque
// entero se tiñe y el chip de la letra se vuelve sólido, así que la diferencia
// se ve de lejos sin añadir iconos. Nota: eso deja el color como único canal —
// si algún día hay que cubrir daltonismo, la vía es atenuar la incorrecta, no
// devolver los iconos.
export type OptionState = 'idle' | 'chosen' | 'correct' | 'wrong';

const LETTERS = ['A', 'B', 'C', 'D'];

type Props = {
  index: number;
  text: string;
  state: OptionState;
  disabled?: boolean;
  onPress?: () => void;
};

export function AnswerOption({ index, text, state, disabled, onPress }: Props) {
  const accent =
    state === 'correct' ? OK :
    state === 'wrong'   ? FAIL :
    state === 'chosen'  ? Colors.teal : null;

  // Corregido = el bloque entero se llena. Antes de responder todas pesan lo
  // mismo, o el color guiaría la respuesta.
  const fill =
    state === 'correct' ? alpha(Colors.success, 0.17) :
    state === 'wrong'   ? alpha(Colors.error, 0.15) : null;

  const solid = state === 'correct' || state === 'wrong';
  // Simulacre: «aquesta l'he marcat». Teal (informa), mai verd ni vermell:
  // ningú ha corregit res encara. Abans `accent` es calculava però no es pintava.
  const chosen = state === 'chosen';

  return (
    <TouchableOpacity
      style={[s.row, fill ? { backgroundColor: fill } : null, chosen ? s.rowChosen : null]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
    >
      <View style={[s.letter, solid || chosen ? { backgroundColor: accent! } : null]}>
        <Text style={[s.letterText, solid ? { color: state === 'correct' ? Colors.onSuccess : Colors.onError } : null, chosen ? { color: Colors.bgDark } : null]}>
          {LETTERS[index]}
        </Text>
      </View>

      <Text style={[s.text, solid || chosen ? { color: Colors.textPrimary } : null]}>{text}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.surfaceRaised,
    borderRadius: 15,
    paddingVertical: 16, paddingHorizontal: 15,
    // Vora sempre present (transparent) perquè marcar no faci saltar el text
    borderWidth: 1.5, borderColor: 'transparent',
  },
  rowChosen: { borderColor: Colors.teal, backgroundColor: alpha(Colors.teal, 0.12) },
  letter: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: Colors.surfaceSunken,
    alignItems: 'center', justifyContent: 'center',
  },
  letterText: { fontFamily: 'Barlow-SemiBold', fontSize: 12.5, color: Colors.teal },
  text: { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 15.5, lineHeight: 21, color: Colors.textSecondary },
});
