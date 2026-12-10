import { View, Text, StyleSheet, Modal, Pressable, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconX } from '@tabler/icons-react-native';
import { Colors, alpha, inkOn } from '@/core/theme/colors';

// Visión global de un simulacre: las N preguntas en una rejilla, con dos
// colores — contestada y sin contestar — y salto directo a cualquiera.
//
// Existe porque en el simulacre se puede pasar sin contestar (como en el examen
// real), y sin un mapa no hay manera de encontrar después lo que te dejaste: te
// obligaría a recorrer 70 preguntas de una en una para localizar 4 blancos.
//
// ⚠️ Va en un `Modal`, no en un absolute dentro del árbol: en react-native-web
// cada `View` es un contexto de apilamiento, así que un panel flotante queda
// tapado por lo que venga debajo por mucho zIndex que se le ponga.
type Props = {
  visible: boolean;
  total: number;
  current: number;                  // índice de la pregunta en pantalla (0-based)
  isAnswered: (i: number) => boolean;
  onGo: (i: number) => void;
  onClose: () => void;
  onFinish: () => void;
  finishLabel?: string;
};

export function QuestionMap({ visible, total, current, isAnswered, onGo, onClose, onFinish, finishLabel = 'Finalitzar el simulacre' }: Props) {
  const answered = Array.from({ length: total }, (_, i) => i).filter(isAnswered).length;
  const blanques = total - answered;
  const insets = useSafeAreaInsets();   // Android de vora a vora: que el botó no quedi sota la barra

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        {/* El panel come el toque: sin esto, tocar dentro cerraría el mapa. */}
        <Pressable style={[s.panel, { paddingBottom: 16 + insets.bottom }]} onPress={() => {}}>
          <View style={s.head}>
            <View style={s.headMain}>
              <Text style={s.title}>Les teves preguntes</Text>
              <Text style={s.sub}>
                <Text style={s.subOk}>{answered} {answered === 1 ? 'contestada' : 'contestades'}</Text>
                {blanques > 0 ? <Text> · <Text style={s.subBlank}>{blanques} en blanc</Text></Text> : null}
              </Text>
            </View>
            <TouchableOpacity style={s.close} onPress={onClose} activeOpacity={0.7}>
              <IconX size={18} color={Colors.textDim} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={s.grid} showsVerticalScrollIndicator={false}>
            {Array.from({ length: total }, (_, i) => {
              const done = isAnswered(i);
              const here = i === current;
              return (
                <TouchableOpacity
                  key={i}
                  style={[
                    s.cell,
                    done ? s.cellDone : s.cellBlank,
                    // La actual se marca con un aro, no con otro color: el color
                    // ya está diciendo otra cosa (contestada o no) y dos
                    // significados en el mismo canal no se leen.
                    here && s.cellHere,
                  ]}
                  onPress={() => { onGo(i); onClose(); }}
                  activeOpacity={0.75}
                >
                  <Text style={[s.num, done ? s.numDone : s.numBlank]}>{i + 1}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <TouchableOpacity style={s.finish} onPress={onFinish} activeOpacity={0.85}>
            <Text style={s.finishText}>{finishLabel}</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: alpha(Colors.bgDark, 0.82), justifyContent: 'flex-end' },
  panel: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1, borderTopColor: Colors.border,
    borderTopLeftRadius: 18, borderTopRightRadius: 18,
    padding: 16, gap: 12, maxHeight: '82%',
  },

  head:     { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  headMain: { flex: 1, gap: 2 },
  title:    { fontFamily: 'Barlow-SemiBold', fontSize: 16, color: Colors.textPrimary },
  sub:      { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  subOk:    { color: Colors.teal, fontFamily: 'Barlow-SemiBold' },
  subBlank: { color: Colors.textDim, fontFamily: 'Barlow-SemiBold' },
  close:    { width: 30, height: 30, alignItems: 'center', justifyContent: 'center' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, paddingBottom: 4 },
  // 40x40 con `flexWrap`: caben 7 por fila en un móvil estrecho y las 70 del
  // examen entran en 10 filas, que se leen de un vistazo sin hacer scroll largo.
  cell:      { width: 40, height: 40, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  cellDone:  { backgroundColor: Colors.teal, borderColor: Colors.teal },
  cellBlank: { backgroundColor: 'transparent', borderColor: Colors.border },
  cellHere:  { borderColor: Colors.textPrimary, borderWidth: 2 },
  num:       { fontFamily: 'Barlow-SemiBold', fontSize: 13 },
  numDone:   { color: inkOn(Colors.teal) },
  numBlank:  { color: Colors.textDim },

  finish:     { backgroundColor: Colors.green, borderRadius: 13, paddingVertical: 14, alignItems: 'center' },
  finishText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.onGreen },
});
