import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { IconChevronLeft, IconSearch, IconX } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { XuletaDoc } from '@/features/study/components/xuleta/XuletaDoc';
import { fold, xuletaItems, XULETA_CATS, type XuletaCat } from '@/features/study/xuletaService';

// XULETA — fórmules, propietats i unitats del temari en un sol lloc (Pau, 30/11/2026).
// No és un test: és el full que l'opositor consulta.
//   · Filtre per TIPUS (Fórmules per defecte) i per MATÈRIA, i cercador sense accents.
//   · Fórmules en LaTeX (MathML) i valors en taules: font `01_Temario/_Xuleta.md`.
//   · Cada bloc porta la seva cita → obre el tema en aquell apartat.
// Viu a l'arrel (sense tab bar), com `/tema`.
export default function XuletaScreen() {
  const router = useRouter();
  const items = useMemo(() => xuletaItems(), []);
  const [cat, setCat] = useState<XuletaCat | 'tot'>('formules');
  const [tema, setTema] = useState<number | null>(null);
  const [q, setQ] = useState('');

  const needle = fold(q.trim());
  // Cercant, el tipus no limita: qui busca «densitat» la vol trobar on sigui
  const byCat = useMemo(
    () => items.filter(it => (needle ? it.search.includes(needle) : cat === 'tot' || it.cat === cat)),
    [items, cat, needle],
  );
  const materies = useMemo(() => {
    const m = new Map<number, string>();
    for (const it of byCat) if (!m.has(it.tema)) m.set(it.tema, it.materia);
    return [...m];
  }, [byCat]);
  const shown = useMemo(
    () => (tema && materies.some(([t]) => t === tema) ? byCat.filter(it => it.tema === tema) : byCat),
    [byCat, tema, materies],
  );
  const countOf = (c: XuletaCat | 'tot') => items.filter(it => c === 'tot' || it.cat === c).length;

  const exit = () => (router.canGoBack() ? router.back() : router.replace('/study/test'));
  const openCita = (t: number, cita: string | null) =>
    router.push({ pathname: '/tema', params: { tema: String(t), ...(cita ? { cita } : {}) } });

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      <View style={s.header}>
        <TouchableOpacity style={s.back} onPress={exit} activeOpacity={0.7}>
          <IconChevronLeft size={22} color={Colors.textSecondary} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>XULETA</Text>
        <View style={s.back} />
      </View>

      <View style={s.filters}>
        <View style={s.searchBox}>
          <IconSearch size={16} color={Colors.textMuted} />
          <TextInput
            value={q} onChangeText={setQ}
            placeholder="Busca: densitat, Bernoulli, ohm…"
            placeholderTextColor={Colors.textVeryMuted}
            style={s.searchInput}
            autoCorrect={false} autoCapitalize="none"
          />
          {q ? (
            <TouchableOpacity onPress={() => setQ('')} hitSlop={8}><IconX size={16} color={Colors.textMuted} /></TouchableOpacity>
          ) : null}
        </View>

        {!needle && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
            {([...XULETA_CATS, { id: 'tot', label: 'Tot' }] as { id: XuletaCat | 'tot'; label: string }[]).map(c => (
              <Chip key={c.id} label={`${c.label} · ${countOf(c.id)}`} on={cat === c.id} onPress={() => { setCat(c.id); setTema(null); }} />
            ))}
          </ScrollView>
        )}

        {materies.length > 1 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
            <Chip small label="Totes les matèries" on={!tema || !materies.some(([t]) => t === tema)} onPress={() => setTema(null)} />
            {materies.map(([t, name]) => <Chip small key={t} label={name.split(' ')[0]} on={tema === t} onPress={() => setTema(t)} />)}
          </ScrollView>
        )}
      </View>

      {shown.length === 0 ? (
        <Text style={s.empty}>{needle ? `Res amb «${q.trim()}».` : 'No hi ha res en aquest filtre.'}</Text>
      ) : (
        // `key`: canviar de filtre torna a dalt (si no, es quedava a mig scroll)
        <XuletaDoc key={`${cat}-${tema}-${needle}`} items={shown} onCita={openCita} />
      )}
    </SafeAreaView>
  );
}

function Chip({ label, on, onPress, small }: { label: string; on: boolean; onPress: () => void; small?: boolean }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.75} style={[s.chip, small && s.chipSmall, on && s.chipOn]}>
      <Text style={[s.chipTxt, small && s.chipTxtSmall, on && s.chipTxtOn]}>{label}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDark },
  header:      { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingTop: 4, paddingBottom: 6 },
  back:        { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', fontFamily: 'Barlow-SemiBold', fontSize: 13, letterSpacing: 1.5, color: Colors.textDim },

  empty: { fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textDim, textAlign: 'center', padding: 32 },

  filters:     { paddingHorizontal: 14, gap: 8, paddingBottom: 10 },
  searchBox:   {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 10,
    paddingHorizontal: 10, height: 40,
  },
  searchInput: { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textPrimary, paddingVertical: 0 },
  chips:       { gap: 6, paddingRight: 14 },
  chip:        { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, backgroundColor: Colors.surfaceSunken, borderWidth: 1, borderColor: Colors.border },
  chipSmall:   { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  chipOn:      { backgroundColor: alpha(Colors.teal, 0.14), borderColor: Colors.teal },
  chipTxt:     { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textDim },
  chipTxtSmall:{ fontSize: 12 },
  chipTxtOn:   { color: Colors.teal },
});
