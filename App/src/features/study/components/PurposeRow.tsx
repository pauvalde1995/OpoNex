import { ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { IconChevronDown, IconChevronRight } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import type { TestPurposeMeta } from '../testPurposes';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const PRIMARY = Colors.green;

// Alçada única de la barra de cada propòsit. Es fixa (no es deriva del text) per
// garantir que els 5 segments mesurin exactament el mateix.
export const ROW_HEIGHT = 72;

// Una fila = un propósito de test. Cerrada muestra nombre + una línea de qué es;
// abierta despliega su configurador debajo, sin salir de la pantalla.
type Props = {
  meta: TestPurposeMeta;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
  // Propósito aún sin implementar: se ve, pero no se abre. Se muestra en vez de
  // ocultarse porque enseña qué va a haber; y no se deja pulsar porque un botón
  // que no hace nada se lee como app rota, no como "todavía no".
  pending?: boolean;
  // Una dada a la dreta, abans del chevron (p. ex. les pendents del Repàs). Pau, 01/12/2026
  count?: number;
};

export function PurposeRow({ meta, expanded, onToggle, children, pending, count }: Props) {
  const Icon = meta.icon;
  const Chevron = expanded ? IconChevronDown : IconChevronRight;

  function toggle() {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onToggle();
  }

  return (
    <View style={[s.wrap, expanded && s.wrapOpen]}>
      {/* La barra NO cambia al desplegar: mismo icono, títol i descripció sempre.
          Obrir només posa el títol en verd i afegeix la config a sota. Així totes
          les files fan la mateixa alçada i queden alineades entre elles. */}
      <TouchableOpacity
        style={[s.head, pending && s.headPending]}
        onPress={toggle}
        activeOpacity={0.7}
        disabled={pending}
      >
        {/* Icona dins d'un quadrat suau (més ordre visual, mateix minimalisme) */}
        <View style={[s.iconBox, expanded && s.iconBoxOpen]}>
          <Icon size={18} color={pending ? Colors.textVeryMuted : expanded ? PRIMARY : Colors.teal} />
        </View>
        <View style={s.titles}>
          <Text
            style={[s.label, expanded && s.labelOpen, pending && s.labelPending]}
            numberOfLines={1}
          >
            {meta.label}
          </Text>
          <Text style={[s.hint, pending && s.hintPending]} numberOfLines={1}>{meta.hint}</Text>
        </View>
        {!pending && count ? <View style={s.count}><Text style={s.countText}>{count}</Text></View> : null}
        {pending
          ? <View style={s.badge}><Text style={s.badgeText}>Aviat</Text></View>
          : <Chevron size={16} color={expanded ? PRIMARY : Colors.textMuted} />}
      </TouchableOpacity>

      {expanded && !pending && <View style={s.body}>{children}</View>}
    </View>
  );
}

const s = StyleSheet.create({
  // Atenuado, no oculto: se ve que existe y se ve que aún no. La etiqueta
  // "Aviat" ocupa el sitio del chevron — donde el ojo busca "esto se abre".
  headPending:  { opacity: 0.55 },
  labelPending: { color: Colors.textMuted },
  hintPending:  { color: Colors.textVeryMuted },
  badge: {
    backgroundColor: Colors.surfaceSunken, borderRadius: 6,
    paddingHorizontal: 7, paddingVertical: 3,
  },
  badgeText: {
    fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 0.6,
    color: Colors.textDim, textTransform: 'uppercase',
  },
  // sin caja anidada: la fila abierta no es un contenedor aparte, es la misma
  // caja "CREA EL TEU..." mostrando su contenido. Lo único que cambia es que el
  // títol es posa en verd i la config cau a sota, a tot l'ample.
  wrap:     {},
  wrapOpen: {},

  // altura FIJA e idéntica en las 5 filas (no paddingVertical): así el segmento
  // mide lo mismo en todas y el contenido queda centrado por construcción, sin
  // depender de cuántas líneas ocupe el texto.
  head:     { flexDirection: 'row', alignItems: 'center', gap: 12, height: ROW_HEIGHT },
  // caja de ancho fijo: todos los títulos arrancan en la misma x aunque el glifo
  // del icono no ocupe lo mismo (Ƒ de fórmules es más estrecha que el resto)
  iconBox:  { width: 34, height: 34, borderRadius: 10, backgroundColor: alpha(Colors.teal, 0.1), alignItems: 'center', justifyContent: 'center' },
  iconBoxOpen: { backgroundColor: alpha(PRIMARY, 0.16) },
  count:     { minWidth: 22, alignItems: 'center', borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2, backgroundColor: alpha(Colors.teal, 0.14) },
  countText: { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.teal },
  titles:   { flex: 1, gap: 1 },
  label:    { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.textPrimary },
  labelOpen:{ color: PRIMARY },
  hint:     { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },

  // sin padding lateral: la config ocupa todo el ancho del elemento. El aire de
  // abajo lo pone el body (la card ya no lo pone: su padding vertical va anulado).
  body:     { gap: 12, paddingTop: 2, paddingBottom: 14 },
});
