import { useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ViewStyle, Modal, Pressable, Dimensions,
} from 'react-native';
import { IconChevronDown, IconCheck } from '@tabler/icons-react-native';
import { Colors, SharedColors, alpha } from '@/core/theme/colors';
import type { TablerIcon } from '../types';
import type { SurfaceOverride } from '../temariTheme';

const INFO = Colors.blue;

// Dropdown reutilizable con el patrón de la app (botón azul + menú con check).
// `surface` permite override de tonos por pantalla (Temari) sin tocar el theme.
//
// ⚠️ EL MENÚ VA EN UN `Modal`, no absolutamente posicionado dentro del árbol.
// Antes lo estaba y quedaba tapado por lo que viniera debajo (el SucreToggle y
// el botón de empezar, en /study/test). No era un zIndex mal puesto: en
// react-native-web **cada `View` lleva `zIndex: 0` por defecto**, así que es un
// contexto de apilamiento y un hijo no puede salir de su padre por mucho zIndex
// que se le ponga. Encadenar zIndex hacia arriba lo arreglaba hasta que alguien
// añadiera un componente más abajo; el Modal lo cierra para siempre.
//
// El menú se ANCLA midiendo el botón (`measureInWindow`), así que sigue
// sintiéndose un desplegable y no un diálogo.
type Props = {
  value: string;
  options: string[];
  onChange: (v: string) => void;
  icon?: TablerIcon;          // icono delante (ej. orden)
  prefix?: string;            // texto fijo delante del valor (ej. "Temps")
  style?: ViewStyle;
  surface?: SurfaceOverride;
  valueColor?: string;        // color del valor + opción marcada (def: azul info); ej. blanco para resaltar la selección
  transparent?: boolean;      // sin fondo en el botón (ej. filtros de orden)
};

type Anchor = { x: number; y: number; width: number; height: number };

const GAP = 5;              // separación botón ↔ menú
const ITEM_H = 35;          // alto real de una fila del menú
const MENU_PAD = 8;         // padding vertical del menú
const MIN_W = 140;
const SCREEN_MARGIN = 12;   // aire mínimo contra los bordes

export function Dropdown({ value, options, onChange, icon: Icon, prefix, style, surface, valueColor, transparent }: Props) {
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const btnRef = useRef<View | null>(null);
  const accent = valueColor ?? INFO;

  const open = () => {
    // Se mide en el momento de abrir: la posición depende del scroll, así que
    // guardarla antes daría un menú despegado del botón.
    btnRef.current?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
  };

  // Si no cabe por debajo, el menú sube y se ancla al borde superior del botón.
  const menuH = options.length * ITEM_H + MENU_PAD;
  const screen = Dimensions.get('window');
  const fitsBelow = anchor ? anchor.y + anchor.height + GAP + menuH < screen.height - SCREEN_MARGIN : true;
  const width = Math.max(anchor?.width ?? MIN_W, MIN_W);
  const left = anchor ? Math.min(anchor.x, screen.width - width - SCREEN_MARGIN) : 0;

  return (
    <View style={[s.wrap, style]}>
      <TouchableOpacity
        ref={btnRef}
        style={[
          s.btn,
          surface && { backgroundColor: surface.field, borderColor: surface.border },
          transparent && s.btnBare,
        ]}
        onPress={open}
        activeOpacity={0.7}
      >
        {Icon && <Icon size={13} color={INFO} />}
        <Text style={[s.text, { color: accent }]} numberOfLines={1}>
          {prefix ? <Text style={s.prefix}>{prefix} </Text> : null}{value}
        </Text>
        <IconChevronDown size={13} color={INFO} />
      </TouchableOpacity>

      <Modal
        visible={anchor !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setAnchor(null)}
      >
        {/* Tocar fuera cierra: es lo que espera cualquiera de un desplegable */}
        <Pressable style={s.backdrop} onPress={() => setAnchor(null)}>
          {anchor ? (
            <View
              style={[
                s.menu,
                { width, left, [fitsBelow ? 'top' : 'bottom']:
                    fitsBelow ? anchor.y + anchor.height + GAP
                              : screen.height - anchor.y + GAP },
                surface && { backgroundColor: surface.raised, borderColor: surface.border },
              ]}
            >
              {options.map(opt => (
                <TouchableOpacity
                  key={opt}
                  style={s.item}
                  onPress={() => { onChange(opt); setAnchor(null); }}
                  activeOpacity={0.7}
                >
                  <Text style={[s.itemText, opt === value && { color: accent }]}>{opt}</Text>
                  {opt === value && <IconCheck size={13} color={accent} />}
                </TouchableOpacity>
              ))}
            </View>
          ) : null}
        </Pressable>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  wrap:     { position: 'relative' },
  // El botón lleva BORDE: sin él, sobre una card hundida el campo no tenía
  // canto y no se leía como una caja que se pueda tocar — parecía texto suelto
  // con una flecha al lado.
  btn:      { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: alpha(Colors.blue, 0.12), borderWidth: 1, borderColor: Colors.border, borderRadius: 8, paddingVertical: 8, paddingHorizontal: 11 },
  // `transparent` es el desplegable que va suelto en una fila de etiquetas (el
  // orden de "Temes a incloure"): ahí no hay caja que dibujar.
  btnBare:  { backgroundColor: 'transparent', borderColor: SharedColors.transparent, paddingHorizontal: 0 },
  text:     { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 12.5, color: INFO },
  prefix:   { color: Colors.textMuted, fontFamily: 'Barlow-Regular' },

  // Sin velo oscuro: un desplegable no atenúa la pantalla, solo captura el toque
  // de fuera para cerrarse. Oscurecer lo convertiría en un diálogo.
  backdrop: { flex: 1 },
  menu: {
    position: 'absolute',
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: 10, paddingVertical: 4,
    elevation: 8, shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 12, shadowOffset: { width: 0, height: 6 },
  },
  item:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: ITEM_H, paddingHorizontal: 12 },
  itemText: { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textSecondary },
});
