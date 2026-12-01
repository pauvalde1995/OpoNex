import { ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconChevronRight, IconChevronDown, IconTrendingUp, IconTrendingDown } from '@tabler/icons-react-native';
import { Colors, FitColors } from '@/core/theme/colors';
import type { TablerIcon } from '../types';

const UP   = FitColors.success;
const DOWN = Colors.textMuted;   // baixar es diu en gris (regla «no alarmar»)

// Fila-barra genérica de la pantalla de stats. La usan las 4 combinaciones
// (personal/oficial × bloc/tema): cambia el `value` que se muestra y el ancho
// del relleno, no la fila. `fillPct` ya viene normalizado (0-100) por la
// pantalla, que sabe contra qué escala comparar.
//
// `trend` es el delta contra la referencia (última nota − media): positivo =
// mejorando. Solo se pasa en modo "última nota"; null/undefined = sin flecha.
type Props = {
  color: string;
  label: string;
  value: string;           // "16.0%" | "8.4" | "—"
  fillPct: number;         // 0-100, ancho del relleno
  icon?: TablerIcon;
  note?: string;           // apostilla a la derecha del label (ej. "3 tests")
  trend?: number | null;
  compact?: boolean;       // fila anidada (tema dentro de un bloc)
  expanded?: boolean;      // si se pasa, la fila muestra chevron y es plegable
  onToggle?: () => void;
  onPress?: () => void;
  children?: ReactNode;    // filas anidadas, visibles solo si expanded
};

export function StatBar({
  color, label, value, fillPct, icon: Icon, note, trend,
  compact, expanded, onToggle, onPress, children,
}: Props) {
  const collapsible = expanded !== undefined;
  const Chevron = expanded ? IconChevronDown : IconChevronRight;
  const handlePress = onToggle ?? onPress;

  // la flecha solo aparece si hay diferencia real contra la media
  const showTrend = trend !== null && trend !== undefined && Math.abs(trend) >= 0.05;
  const Trend = showTrend && trend! > 0 ? IconTrendingUp : IconTrendingDown;
  const trendColor = showTrend && trend! > 0 ? UP : DOWN;

  return (
    <View>
      <TouchableOpacity
        style={[s.row, compact && s.rowCompact]}
        onPress={handlePress}
        activeOpacity={handlePress ? 0.7 : 1}
        disabled={!handlePress}
      >
        {Icon ? <Icon size={compact ? 13 : 15} color={color} /> : null}

        <View style={s.main}>
          <View style={s.labelRow}>
            <Text style={[s.label, compact && s.labelCompact]} numberOfLines={1}>{label}</Text>
            {note ? <Text style={s.note}>{note}</Text> : null}

            <View style={s.valueGroup}>
              {showTrend && <Trend size={12} color={trendColor} />}
              <Text style={[s.value, compact && s.valueCompact]}>{value}</Text>
            </View>
          </View>

          <View style={[s.track, compact && s.trackCompact]}>
            <View style={[s.fill, { width: `${Math.max(0, Math.min(100, fillPct))}%` as any, backgroundColor: color }]} />
          </View>
        </View>

        {collapsible ? <Chevron size={14} color={Colors.textMuted} /> : null}
      </TouchableOpacity>

      {collapsible && expanded && <View style={s.nested}>{children}</View>}
    </View>
  );
}

const s = StyleSheet.create({
  row:         { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 7 },
  rowCompact:  { paddingVertical: 5, gap: 8 },
  main:        { flex: 1, gap: 4 },
  labelRow:    { flexDirection: 'row', alignItems: 'baseline', gap: 6 },

  label:        { flex: 1, fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textPrimary },
  labelCompact: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textDim },
  note:         { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textVeryMuted },

  valueGroup:   { flexDirection: 'row', alignItems: 'center', gap: 3 },
  value:        { fontFamily: 'BarlowCondensed-Bold', fontSize: 14, color: Colors.textSecondary },
  valueCompact: { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.textDim },

  track:        { width: '100%', height: 4, borderRadius: 2, backgroundColor: Colors.border, overflow: 'hidden' },
  trackCompact: { height: 3 },
  fill:         { height: '100%', borderRadius: 2 },

  // sangrado a la altura del texto de la fila padre (icono 15 + gap 10)
  nested:       { paddingLeft: 25, paddingBottom: 6 },
});
