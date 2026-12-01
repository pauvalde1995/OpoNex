import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import * as Haptics from 'expo-haptics';
import { IconThumbUp, IconThumbDown, IconMoodNeutral } from '@tabler/icons-react-native';
import { Colors, FitColors } from '@/core/theme/colors';
import type { QuestionValoracio } from '../types';

// Valoración de la pregunta, justo después de corregirla — el momento en que el
// usuario tiene la opinión formada. Es la materia prima de la fase de validación.
//
// Dos decisiones que sostienen el diseño:
//  1. ESCALA DE VALENCIA, no lista de problemas. Recoger solo quejas te dice qué
//     preguntas chirrían pero nunca cuáles funcionan, y para decidir qué banco
//     sobrevive hace falta lo segundo.
//  2. LA VALORACIÓN SE GUARDA AL TOCAR EL ICONO, sin botón de enviar. Si dependiera
//     de escribir, casi nadie valoraría y perderíamos la señal barata (que es la
//     mayoritaria).
//  3. EL COMENTARIO ES INDEPENDIENTE DE LA VALORACIÓN (decisión de Pau): siempre
//     está ahí abajo y se puede escribir sin puntuar. Los dos caminos son
//     válidos por separado — hay quien no quiere etiquetar la pregunta pero sí
//     decir algo, y esconder el campo detrás de un 👎 perdía ese comentario.

// Orden 👎 😐 👍 — de peor a mejor, de izquierda a derecha (decisión de Pau).
const CHOICES: { value: QuestionValoracio; icon: typeof IconThumbUp; color: string; label: string }[] = [
  { value: 'dolenta', icon: IconThumbDown,   color: FitColors.error,   label: 'Dolenta' },
  { value: 'neutral', icon: IconMoodNeutral, color: Colors.textDim,    label: 'Normal' },
  { value: 'bona',    icon: IconThumbUp,     color: FitColors.success, label: 'Bona' },
];

type Props = {
  valoracio?: QuestionValoracio;
  comentari?: string;
  // Recibe el valor RESULTANTE (undefined = desmarcada). El toggle se resuelve
  // aquí y en un solo sitio: si el padre también lo calculara, los dos podrían
  // discrepar sobre qué significa "volver a tocar el mismo icono".
  onValorar: (v?: QuestionValoracio) => void;
  onComentar: (text: string) => void;
};

export function QuestionFeedback({ valoracio, comentari, onValorar, onComentar }: Props) {
  const pick = (v: QuestionValoracio) => {
    // Volver a tocar el mismo icono lo desmarca: valorar sin querer no puede ser
    // irreversible, o el dato deja de ser fiable. El comentario NO se toca al
    // hacerlo: es independiente y borrarlo sería tirar lo que ya había escrito.
    Haptics.selectionAsync();
    onValorar(valoracio === v ? undefined : v);
  };

  return (
    <View style={s.wrap}>
      <View style={s.row}>
        <Text style={s.label}>Què et sembla la pregunta?</Text>
        <View style={s.icons}>
          {CHOICES.map(({ value, icon: Icon, color, label }) => {
            const on = valoracio === value;
            return (
              <TouchableOpacity
                key={value}
                style={[s.iconBtn, on ? { backgroundColor: `${color}29` } : null]}
                onPress={() => pick(value)}
                activeOpacity={0.7}
                accessibilityLabel={label}
              >
                <Icon size={17} color={on ? color : Colors.textMuted} />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Siempre visible: comentar no depende de haber puntuado */}
      <TextInput
        style={s.input}
        value={comentari ?? ''}
        onChangeText={onComentar}
        placeholder="Vols dir-hi alguna cosa? (opcional)"
        placeholderTextColor={Colors.textVeryMuted}
        multiline
        maxLength={400}
      />
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { gap: 8 },
  row:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  label: { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  icons: { flexDirection: 'row', gap: 6 },
  // Sin borde y en hueco, como el chip de la letra: van dentro de la caja
  // elevada, así que se hunden en vez de dibujarse encima.
  iconBtn: {
    width: 32, height: 32, borderRadius: 9,
    backgroundColor: Colors.surfaceSunken,
    alignItems: 'center', justifyContent: 'center',
  },
  input: {
    backgroundColor: Colors.surfaceSunken,
    borderWidth: 0, borderRadius: 10,
    paddingHorizontal: 11, paddingVertical: 9,
    // Arranca bajo y crece al escribir: está en TODAS las preguntas, así que un
    // recuadro alto y vacío pesaría en cada pantalla sin aportar nada.
    minHeight: 44, textAlignVertical: 'top',
    fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textPrimary,
  },
});
