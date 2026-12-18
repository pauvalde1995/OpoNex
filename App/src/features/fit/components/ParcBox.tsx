import type { ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconTrees, IconPlus, IconTrophy } from '@tabler/icons-react-native';
import { IconParc } from './IconParc';
import { Colors } from '@/core/theme';
import type { Parc } from '../services/guardia';

// Caixa del PARC (el gimnàs on entrena un Torn) — Pau, 27/11/2026: vermell de
// bombers suau, la icona del gimnàs + «PARC» a dalt i el nom a sota. El + crea un
// Torn nou dins d'aquest Parc. `children`: el que vagi a sota (p. ex. els Torns
// d'un resultat de cerca) i `action`: un enllaç petit (p. ex. «Canviar», admins).

export function ParcBox({ parc, onAdd, onRanking, action, children }: {
  parc: Parc | null;          // null = Lliure (sense gimnàs)
  onAdd?: () => void;
  onRanking?: () => void;     // icona de rànquing (Pau, 27/11): tothom dels Torns d'aquest Parc
  action?: ReactNode;
  children?: ReactNode;
}) {
  const Icon = parc ? IconParc : IconTrees;
  return (
    <View style={s.box}>
      <View style={s.head}>
        <View style={{ flex: 1, gap: 4 }}>
          <View style={s.labelRow}>
            <Icon size={16} color={Colors.parcInkSoft} />
            <Text style={s.label}>PARC</Text>
            {action}
          </View>
          <Text style={s.name} numberOfLines={2}>{parc ? parc.name : 'Lliure'}</Text>
          <Text style={s.town} numberOfLines={1}>{parc ? parc.town ?? '' : 'Sense gimnàs'}</Text>
        </View>
        {/* Icones a dalt a la dreta, com el + de NOTA GLOBAL */}
        <View style={s.icons}>
          {onRanking && parc && (
            <TouchableOpacity style={s.iconBtn} onPress={onRanking} hitSlop={6} accessibilityLabel="Rànquing del Parc">
              <IconTrophy size={15} color={Colors.parcInk} />
            </TouchableOpacity>
          )}
          {onAdd && (
            <TouchableOpacity style={s.iconBtn} onPress={onAdd} hitSlop={6} accessibilityLabel="Nou Torn en aquest Parc">
              <IconPlus size={15} color={Colors.parcInk} />
            </TouchableOpacity>
          )}
        </View>
      </View>
      {children}
    </View>
  );
}

const s = StyleSheet.create({
  box:      { gap: 10, padding: 14, borderRadius: 16, borderWidth: 1, borderColor: Colors.parcBorder, backgroundColor: Colors.parcSurface },
  head:     { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  label:    { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.parcInkSoft },
  name:     { fontFamily: 'BarlowCondensed-Bold', fontSize: 22, color: Colors.parcInk },
  town:     { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.parcInkSoft, marginTop: -2 },
  icons:    { flexDirection: 'row', gap: 6 },
  iconBtn:  { width: 28, height: 28, borderRadius: 8, backgroundColor: Colors.parcBorder, alignItems: 'center', justifyContent: 'center' },
});
