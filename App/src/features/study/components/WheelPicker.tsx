import { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
  type NativeSyntheticEvent, type NativeScrollEvent,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { Colors, alpha } from '@/core/theme/colors';

const ITEM_H  = 34;   // alçada de cada fila
const VISIBLE = 3;    // files visibles: l'anterior · la triada · la següent
const PAD     = ITEM_H * Math.floor(VISIBLE / 2);

// Rodeta tipus cadenat (23/11/2026, idea de Pau): es fa rodar amb el dit i el
// valor del mig és el triat. També es pot tocar una fila per anar-hi directe.
//
// El valor es decideix QUAN EL SCROLL S'ATURA, no a cada píxel: si no, el pare
// es repintaria a cada fotograma. En web no hi ha `onMomentumScrollEnd` fiable,
// així que s'espera que el scroll calli (SETTLE_MS) i es corregeix a la fila
// més propera — fa d'imant igual que `snapToInterval` en natiu.
const SETTLE_MS = 120;

type Props = {
  value: string;
  options: string[];
  onChange: (v: string) => void;
  accent?: string;
  align?: 'center' | 'left';   // 'left' per a textos llargs (temes)
  onTap?: () => void;           // tocar una fila, encara que sigui la triada (p. ex. activar)
};

export function WheelPicker({ value, options, onChange, accent = Colors.blue, align = 'center', onTap }: Props) {
  const ref    = useRef<ScrollView>(null);
  const timer  = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastIx = useRef(Math.max(0, options.indexOf(value)));
  const selIx  = Math.max(0, options.indexOf(value));

  // Posició inicial i quan el valor canvia des de fora
  useEffect(() => {
    ref.current?.scrollTo({ y: selIx * ITEM_H, animated: false });
    lastIx.current = selIx;
  }, [selIx]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const settle = (y: number) => {
    const ix = Math.max(0, Math.min(options.length - 1, Math.round(y / ITEM_H)));
    if (Math.abs(y - ix * ITEM_H) > 1) ref.current?.scrollTo({ y: ix * ITEM_H, animated: true });
    if (ix !== lastIx.current) {
      lastIx.current = ix;
      if (Platform.OS !== 'web') void Haptics.selectionAsync();
      onChange(options[ix]);
    }
  };

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => settle(y), SETTLE_MS);
  };

  const pick = (ix: number) => {
    onTap?.();
    ref.current?.scrollTo({ y: ix * ITEM_H, animated: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => settle(ix * ITEM_H), 250);
  };

  return (
    <View style={s.box}>
      {/* franja central: on queda el valor triat */}
      <View pointerEvents="none" style={[s.band, { borderColor: alpha(accent, 0.55), backgroundColor: alpha(accent, 0.1) }]} />
      <ScrollView
        ref={ref}
        style={s.scroll}
        contentContainerStyle={{ paddingVertical: PAD }}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_H}
        decelerationRate="fast"
        onScroll={onScroll}
        scrollEventThrottle={16}
        nestedScrollEnabled
      >
        {options.map((o, i) => {
          const d = Math.abs(i - selIx);
          return (
            <TouchableOpacity key={o} style={[s.item, align === 'left' && s.itemLeft]} onPress={() => pick(i)} activeOpacity={0.6}>
              <Text numberOfLines={1} style={[s.text, d === 0 ? s.textSel : d === 1 ? s.textNear : s.textFar]}>{o}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  box:    { height: ITEM_H * VISIBLE, borderRadius: 10, backgroundColor: Colors.surfaceSunken, overflow: 'hidden' },
  band:   { position: 'absolute', left: 6, right: 6, top: PAD, height: ITEM_H, borderRadius: 8, borderWidth: 1 },
  scroll: { flex: 1 },
  item:   { height: ITEM_H, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
  itemLeft: { alignItems: 'flex-start', paddingHorizontal: 14 },
  text:     { fontFamily: 'Barlow-SemiBold', fontSize: 14 },
  textSel:  { color: Colors.textPrimary, fontFamily: 'Barlow-SemiBold', fontSize: 16 },   // net (Pau, 23/11/2026): sense la condensada gran
  textNear: { color: Colors.textMuted },
  textFar:  { color: Colors.textVeryMuted },
});
