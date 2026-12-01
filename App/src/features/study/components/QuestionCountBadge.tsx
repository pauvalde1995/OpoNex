import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, Pressable } from 'react-native';
import { IconChevronDown } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { QUESTION_COUNTS } from '../types';
import { TEMARI } from '../temariTheme';

const BRIGHT = Colors.textSecondary;   // número más brillante sobre fondo oscuro
const ITEM_H = 36;          // alçada fixa de cada opció (per a snap/scroll)
const VISIBLE = 3.5;        // opcions visibles → menú reduït i scrollable

// Badge "15 P ▾" con selector inline de nº de preguntas (5..30). El menú se
// renderiza en un Modal anclado a la posición del badge: se cierra al tocar
// fuera (o cualquier otro botón), tiene el mismo ancho que la caja y arranca
// posicionado sobre la opción seleccionada. Snap por ítem al hacer scroll.
type Props = {
  value: number;
  onChange: (n: number) => void;
  onOpenChange?: (open: boolean) => void;
};

export function QuestionCountBadge({ value, onChange, onOpenChange }: Props) {
  const [open, setOpen] = useState(false);
  const [pos,  setPos]  = useState({ x: 0, y: 0, w: 0 });
  const btnRef    = useRef<View>(null);
  const scrollRef = useRef<ScrollView>(null);

  const selIndex = Math.max(0, QUESTION_COUNTS.indexOf(value as (typeof QUESTION_COUNTS)[number]));

  function openMenu() {
    btnRef.current?.measureInWindow((x, y, w) => {
      setPos({ x, y, w });
      setOpen(true);
      onOpenChange?.(true);
    });
  }
  function close() { setOpen(false); onOpenChange?.(false); }

  // al abrir, posiciona el scroll sobre la opción seleccionada (queda sobre la caja)
  useEffect(() => {
    if (open) requestAnimationFrame(() => scrollRef.current?.scrollTo({ y: selIndex * ITEM_H, animated: false }));
  }, [open, selIndex]);

  return (
    <View>
      <TouchableOpacity ref={btnRef} style={s.badge} onPress={() => (open ? close() : openMenu())} activeOpacity={0.7}>
        <Text style={s.badgeText} numberOfLines={1}>{value} P</Text>
        <IconChevronDown size={11} color={BRIGHT} />
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="none" onRequestClose={close}>
        <View style={s.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={close} />
          <View style={[s.menu, { left: pos.x, top: pos.y, width: pos.w }]}>
            <ScrollView
              ref={scrollRef}
              style={{ maxHeight: ITEM_H * VISIBLE }}
              showsVerticalScrollIndicator={false}
              snapToInterval={ITEM_H}
              decelerationRate="fast"
              onMomentumScrollEnd={(e) => {
                const idx = Math.round(e.nativeEvent.contentOffset.y / ITEM_H);
                const n = QUESTION_COUNTS[Math.max(0, Math.min(QUESTION_COUNTS.length - 1, idx))];
                if (n != null && n !== value) onChange(n);
              }}
            >
              {QUESTION_COUNTS.map(n => (
                <TouchableOpacity
                  key={n}
                  style={s.item}
                  onPress={() => { onChange(n); close(); }}
                  activeOpacity={0.7}
                >
                  <Text style={[s.itemText, n === value && s.itemTextActive]}>{n} P</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  // ancho fijo (cabe "30 P ▾") → todas las filas alineadas; borde = fondo del badge
  badge:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 2, width: 47, backgroundColor: TEMARI.elevated, borderWidth: 1, borderColor: TEMARI.elevated, borderRadius: 8, paddingVertical: 6, paddingHorizontal: 5 },
  badgeText:     { fontFamily: 'Barlow-SemiBold', fontSize: 9.5, color: BRIGHT, flexShrink: 0 },

  overlay:       { flex: 1 },
  menu:          { position: 'absolute', backgroundColor: TEMARI.card, borderWidth: 1, borderColor: TEMARI.border, borderRadius: 8, overflow: 'hidden' },
  item:          { height: ITEM_H, alignItems: 'center', justifyContent: 'center' },
  itemText:      { fontFamily: 'Barlow-SemiBold', fontSize: 9.5, color: Colors.textMuted },
  itemTextActive:{ color: BRIGHT },
});
