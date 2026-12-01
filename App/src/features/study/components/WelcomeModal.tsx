import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal } from 'react-native';
import { IconMinus, IconPlus } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { GOAL_MIN, GOAL_MAX, DEFAULT_GOAL_HOURS } from '../hoursLog';

// Bienvenida: se pide UNA vez, al entrar por primera vez a Estudi, sobre la
// propia pantalla — así se ve qué hay detrás y para qué sirve lo que te piden.
//
// Solo dos cosas, y las dos tienen consecuencia visible inmediata:
//   · el ALIAS identifica tus comentarios sobre las preguntas;
//   · las HORAS SEMANALES son la barra de objetivo de la home.
// Nada de datos "por si acaso": cada campo cambia algo que verás al cerrar.

const MIN_ALIAS = 2;
const MAX_ALIAS = 24;

type Props = {
  visible: boolean;
  onSubmit: (alias: string, goalHours: number) => void;
};

export function WelcomeModal({ visible, onSubmit }: Props) {
  const [alias, setAlias] = useState('');
  const [goal, setGoal] = useState(DEFAULT_GOAL_HOURS);
  const [focused, setFocused] = useState(false);

  const clean = alias.trim();
  const ok = clean.length >= MIN_ALIAS && clean.length <= MAX_ALIAS;
  const step = (d: number) =>
    setGoal(g => Math.min(GOAL_MAX, Math.max(GOAL_MIN, g + d)));

  return (
    <Modal visible={visible} transparent animationType="fade">
      {/* Velo translúcido, no opaco: la pantalla de Estudi se intuye detrás y
          el modal se lee como un paso previo, no como otra aplicación. */}
      <View style={s.bg}>
        <View style={s.card}>
          <Text style={s.hi}>Benvingut a OpoNex</Text>
          <Text style={s.body}>
            Dues coses i comencem.
          </Text>

          <View style={s.field}>
            <Text style={s.label}>Com et diguem?</Text>
            <TextInput
              value={alias}
              onChangeText={setAlias}
              placeholder="El teu nom"
              placeholderTextColor={Colors.textVeryMuted}
              maxLength={MAX_ALIAS}
              returnKeyType="done"
              autoCorrect={false}
              onSubmitEditing={() => ok && onSubmit(clean, goal)}
              // El navegador dibuja su propio contorno azul al enfocar, que no
              // es de la app y rompe el look. El foco se marca con el borde
              // teal de abajo, que sí lo es.
              // @ts-expect-error — `outlineStyle` es solo de react-native-web
              style={[s.input, focused && s.inputFocus, { outlineStyle: 'none' }]}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            />
            <Text style={s.help}>
              Serveix perquè, si comentes alguna pregunta, sapiguem de qui ve.
            </Text>
          </View>

          <View style={s.field}>
            <Text style={s.label}>Quantes hores vols estudiar per setmana?</Text>
            {/* Stepper y no teclado: es una decisión aproximada, no un dato
                exacto, y con botones no hay forma de escribir un disparate. */}
            <View style={s.stepper}>
              <TouchableOpacity style={s.stepBtn} onPress={() => step(-1)} activeOpacity={0.7}>
                <IconMinus size={17} color={Colors.textSecondary} />
              </TouchableOpacity>
              <View style={s.goalBox}>
                <Text style={s.goalNum}>{goal}</Text>
                <Text style={s.goalUnit}>h / setmana</Text>
              </View>
              <TouchableOpacity style={s.stepBtn} onPress={() => step(1)} activeOpacity={0.7}>
                <IconPlus size={17} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <Text style={s.help}>Ho pots canviar quan vulguis des de Temps d&apos;estudi.</Text>
          </View>

          <TouchableOpacity
            style={[s.btn, !ok && s.btnOff]}
            onPress={() => ok && onSubmit(clean, goal)}
            disabled={!ok}
            activeOpacity={0.85}
          >
            <Text style={[s.btnText, !ok && s.btnTextOff]}>Comença</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  bg:   { flex: 1, backgroundColor: alpha(Colors.bgDark, 0.82), alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: {
    width: '100%', maxWidth: 380, backgroundColor: Colors.surfaceRaised,
    borderRadius: 18, padding: 22, gap: 16,
  },
  hi:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 26, letterSpacing: 0.3, color: Colors.textPrimary },
  body: { fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textDim, marginTop: -10 },

  field: { gap: 7 },
  label: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textSecondary },
  help:  { fontFamily: 'Barlow-Regular', fontSize: 11.5, lineHeight: 16, color: Colors.textVeryMuted },

  input: {
    backgroundColor: Colors.surfaceSunken, borderRadius: 11,
    paddingHorizontal: 13, paddingVertical: 13,
    fontFamily: 'Barlow-Medium', fontSize: 16, color: Colors.textPrimary,
    borderWidth: 1, borderColor: 'transparent',
  },
  inputFocus: { borderColor: Colors.teal },

  stepper: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepBtn: {
    width: 44, height: 44, borderRadius: 11, backgroundColor: Colors.surfaceSunken,
    alignItems: 'center', justifyContent: 'center',
  },
  goalBox: {
    flex: 1, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'center', gap: 5,
    backgroundColor: Colors.surfaceSunken, borderRadius: 11, paddingVertical: 9,
  },
  goalNum:  { fontFamily: 'BarlowCondensed-Bold', fontSize: 26, color: Colors.teal },
  goalUnit: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textDim },

  btn:     { backgroundColor: Colors.green, borderRadius: 13, paddingVertical: 15, alignItems: 'center' },
  btnOff:  { backgroundColor: Colors.surfaceSunken },
  btnText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.onGreen },
  btnTextOff: { color: Colors.textVeryMuted },
});
