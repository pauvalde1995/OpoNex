import { View, Text, StyleSheet, Switch, type SwitchProps } from 'react-native';
import { IconCandy, IconCandyOff } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { TEMARI } from '../temariTheme';

// Tokens del switch — AZUL, no verde.
//
// ⚠️ Iba en verde y chocaba: el verde es el botón "Comença el test", que está
// tres dedos más abajo en la misma pantalla. Dos verdes activos a la vez y ya
// no se sabe cuál es el que acciona. El azul es el color de lo que INFORMA en
// esta pantalla (el desplegable de orden, "Veure tots"), que es justo lo que
// hace este switch: avisar de que la nota no contará.
const ON_TRACK  = Colors.blue;                   // track ON
const ON_KNOB   = Colors.blueLight;              // knob ON
const ON_TINT   = alpha(Colors.blue, 0.10);      // fondo de la fila ON
const ON_BORDER = alpha(Colors.blue, 0.45);      // borde de la fila ON
// ⚠️ El texto va en `blueLight`, no en `blue`: el azul base sobre su propio
// tinte al 10 % se queda en 4,06 de contraste, por debajo del mínimo legible.
const ON_TEXT   = Colors.blueLight;              // icono + textos ON
const OFF_BORDER   = Colors.border;              // borde neutro (mismo que el resto de cuadros)
const OFF_THUMB    = Colors.textDim;             // knob OFF (gris claro)

// `activeThumbColor`/`activeTrackColor` existen en react-native-web pero NO en
// los tipos de react-native, así que entran por aquí. En nativo se ignoran.
const WEB_ON_COLORS = {
  activeThumbColor: ON_KNOB,
  activeTrackColor: ON_TRACK,
} as unknown as Partial<SwitchProps>;

// Switch "Ets de sucre": ON  = el test NO compta per a la mitjana/KPIs (antic "Pràctica").
//                        OFF = el test SÍ compta (antic "Avaluació"). Default OFF.
// Reemplaza el segmented Pràctica/Avaluació. En Simulacre no se muestra (lo decide el parent).
type Props = {
  value: boolean;                  // isSucre
  onChange: (v: boolean) => void;
};

export function SucreToggle({ value, onChange }: Props) {
  const accent = value ? ON_TEXT : Colors.textMuted;       // icono + subtítulo
  const title  = value ? ON_TEXT : Colors.textSecondary;   // título
  const Icon   = value ? IconCandy : IconCandyOff;            // OFF: caramelo tachado (més visible que no està actiu)
  const sub    = value
    ? 'Practica sense por: aquesta nota no compta'
    : 'Desactivat · Aquesta nota compta per a la mitjana';

  return (
    <View style={[s.row, value ? s.rowOn : s.rowOff]}>
      <Icon size={20} color={accent} />
      <View style={s.texts}>
        <Text style={[s.title, { color: title }]}>Ets de sucre</Text>
        <Text style={[s.sub, { color: accent }]}>{sub}</Text>
      </View>
      {/* 🔴 En react-native-web `thumbColor` SOLO se aplica con el switch en
          OFF: con `value` a true usa `activeThumbColor`, y sin pasarlo cae en
          el default de la librería (`#009688`, un verde). O sea que el círculo
          encendido nunca fue nuestro — hay que dar los dos colores.
          `activeThumbColor`/`activeTrackColor` son props de RNW; en nativo se
          ignoran y manda `trackColor`/`thumbColor`. */}
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: OFF_BORDER, true: ON_TRACK }}
        thumbColor={value ? ON_KNOB : OFF_THUMB}
        {...WEB_ON_COLORS}
        ios_backgroundColor={OFF_BORDER}
      />
    </View>
  );
}

const s = StyleSheet.create({
  row:    { flexDirection: 'row', alignItems: 'center', gap: 11, borderRadius: 10, borderWidth: 1, paddingVertical: 10, paddingHorizontal: 12 },
  rowOff: { backgroundColor: TEMARI.elevated, borderColor: OFF_BORDER },
  rowOn:  { backgroundColor: ON_TINT, borderColor: ON_BORDER },
  texts:  { flex: 1, gap: 1 },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 13 },
  sub:    { fontFamily: 'Barlow-Regular', fontSize: 10.5, lineHeight: 14 },
});
