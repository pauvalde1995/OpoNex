import { useMemo, useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, TextInput, ScrollView } from 'react-native';
import { IconX, IconSearch, IconCheck } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { TEMA_INDEX } from '../blocs';

const PRIMARY = Colors.green;

// Selector de UN tema — el que estás estudiando ahora. No es el selector de temes
// del test (aquel es multi-selección con tri-estado): aquí se elige uno y ya.
// Siempre se puede salir sin elegir: el tema es opcional en todo el flujo.
type Props = {
  visible: boolean;
  value:   number | null;
  onClose: () => void;
  onSelect: (tema: number | null) => void;
};

export function TemaPickerModal({ visible, value, onClose, onSelect }: Props) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TEMA_INDEX;
    return TEMA_INDEX.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.blocName.toLowerCase().includes(q) ||
      String(t.numero) === q,
    );
  }, [query]);

  function pick(numero: number) {
    onSelect(numero === value ? null : numero);   // volver a tocarlo lo quita
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.card} onPress={() => {}}>
          <View style={s.header}>
            <Text style={s.title}>Quin tema estudies?</Text>
            <TouchableOpacity style={s.close} onPress={onClose} hitSlop={8}>
              <IconX size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>

          <View style={s.searchRow}>
            <IconSearch size={15} color={Colors.textMuted} />
            <TextInput
              style={s.search}
              value={query}
              onChangeText={setQuery}
              placeholder="Cercar tema o bloc…"
              placeholderTextColor={Colors.textVeryMuted}
            />
          </View>

          <ScrollView style={s.list} showsVerticalScrollIndicator={false}>
            {results.map(t => {
              const active = t.numero === value;
              return (
                <TouchableOpacity
                  key={t.numero}
                  style={[s.row, active && s.rowActive]}
                  onPress={() => pick(t.numero)}
                  activeOpacity={0.8}
                >
                  <Text style={[s.num, active && { color: PRIMARY }]}>T{t.numero}</Text>
                  <View style={s.rowText}>
                    <Text style={[s.name, active && { color: Colors.textPrimary }]} numberOfLines={1}>{t.name}</Text>
                    <Text style={s.bloc} numberOfLines={1}>{t.blocName}</Text>
                  </View>
                  {active && <IconCheck size={16} color={PRIMARY} />}
                </TouchableOpacity>
              );
            })}
            {results.length === 0 && <Text style={s.empty}>Cap tema trobat</Text>}
          </ScrollView>

          {/* sortida explícita: estudiar sense dir el tema és perfectament vàlid */}
          <TouchableOpacity
            style={s.skip}
            onPress={() => { onSelect(null); onClose(); }}
            activeOpacity={0.7}
          >
            <Text style={s.skipText}>Sense tema</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card:     { width: '100%', maxWidth: 360, maxHeight: '78%', backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 20, padding: 18, gap: 12 },

  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 16, color: Colors.textPrimary },
  close:  { width: 30, height: 30, alignItems: 'center', justifyContent: 'center', borderRadius: 9 },

  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.bgDark, borderWidth: 1, borderColor: Colors.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  search:    { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textPrimary, padding: 0 },

  list: { maxHeight: 340 },
  row:       { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 10, paddingHorizontal: 8, borderRadius: 10 },
  rowActive: { backgroundColor: alpha(Colors.green, 0.10) },
  num:       { fontFamily: 'BarlowCondensed-Bold', fontSize: 16, color: Colors.textMuted, width: 30 },
  rowText:   { flex: 1 },
  name:      { fontFamily: 'Barlow-Medium', fontSize: 13.5, color: Colors.textSecondary },
  bloc:      { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textVeryMuted },
  empty:     { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, textAlign: 'center', paddingVertical: 20 },

  skip:     { alignItems: 'center', paddingVertical: 6 },
  skipText: { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted },
});
