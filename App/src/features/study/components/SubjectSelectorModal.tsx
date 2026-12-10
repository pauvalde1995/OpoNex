import { useEffect, useMemo, useState } from 'react';
import { Modal, View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  IconSearch, IconX, IconChevronDown, IconChevronRight, IconCheck,
} from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { TEMARI } from '../temariTheme';
import type { StudyBloc, StudyTema } from '../types';

const PRIMARY      = Colors.green;
const PRIMARY_TEXT = Colors.onGreen;

// Selector detallado de temes. Búsqueda arriba + lista de blocs expansibles
// para marcar temes individuales. El draft es local; se confirma al aplicar.
type Props = {
  visible: boolean;
  blocs: StudyBloc[];
  temesByBloc: Record<string, StudyTema[]>;
  initial: Set<number>;            // selección actual ya materializada (si "tots", pasar todos)
  onClose: () => void;
  onApply: (temes: Set<number>) => void;
};

type CheckState = 'on' | 'off' | 'partial';

export function SubjectSelectorModal({ visible, blocs, temesByBloc, initial, onClose, onApply }: Props) {
  const insets = useSafeAreaInsets();   // Android de vora a vora (SDK 54)
  const allTemes = useMemo(() => blocs.flatMap(b => b.temes), [blocs]);
  const total    = allTemes.length;
  const [query,    setQuery]    = useState('');
  const [draft,    setDraft]    = useState<Set<number>>(new Set(initial));
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  // al abrir: reinicia draft con la selección actual y limpia búsqueda/expand
  useEffect(() => {
    if (visible) {
      setDraft(new Set(initial));
      setQuery('');
      setExpanded(new Set());
    }
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  const q = query.trim().toLowerCase();

  // filtra por nombre de bloc o de tema; devuelve por bloc los temes a mostrar
  const view = useMemo(() => {
    const out: { bloc: StudyBloc; temes: StudyTema[] }[] = [];
    for (const bloc of blocs) {
      const temes = temesByBloc[bloc.id] ?? [];
      if (!q) { out.push({ bloc, temes }); continue; }
      const blocMatch = bloc.name.toLowerCase().includes(q) || bloc.short.toLowerCase().includes(q);
      if (blocMatch) { out.push({ bloc, temes }); continue; }
      const hits = temes.filter(t => t.name.toLowerCase().includes(q) || String(t.numero) === q);
      if (hits.length) out.push({ bloc, temes: hits });
    }
    return out;
  }, [blocs, temesByBloc, q]);

  const toggleTema = (n: number) =>
    setDraft(prev => { const s = new Set(prev); if (s.has(n)) s.delete(n); else s.add(n); return s; });

  const toggleBloc = (bloc: StudyBloc) =>
    setDraft(prev => {
      const s = new Set(prev);
      const full = bloc.temes.every(n => s.has(n));
      bloc.temes.forEach(n => (full ? s.delete(n) : s.add(n)));
      return s;
    });

  const toggleExpand = (id: string) =>
    setExpanded(prev => { const s = new Set(prev); if (s.has(id)) s.delete(id); else s.add(id); return s; });

  const blocState = (bloc: StudyBloc): CheckState => {
    const sel = bloc.temes.filter(n => draft.has(n)).length;
    return sel === 0 ? 'off' : sel === bloc.temes.length ? 'on' : 'partial';
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={s.overlay}>
        <Pressable style={s.backdrop} onPress={onClose} />
        <View style={[s.sheet, { paddingBottom: 18 + insets.bottom }]}>
          {/* header */}
          <View style={s.head}>
            <Text style={s.title}>Selecciona temes</Text>
            <TouchableOpacity onPress={onClose} style={s.closeBtn} activeOpacity={0.7}>
              <IconX size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* search */}
          <View style={s.search}>
            <IconSearch size={16} color={Colors.textMuted} />
            <TextInput
              style={s.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Cerca bloc o tema…"
              placeholderTextColor={Colors.textMuted}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')} activeOpacity={0.7}>
                <IconX size={15} color={Colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>

          {/* master "Tots": marcat = tot seleccionat, desmarcat = neteja */}
          <View style={s.quick}>
            <Text style={s.quickCount}>{draft.size}/{total}</Text>
            <TouchableOpacity
              style={s.allToggle}
              onPress={() => setDraft(draft.size === total ? new Set() : new Set(allTemes))}
              activeOpacity={0.7}
            >
              <Text style={s.allText}>Tots</Text>
              <Checkbox
                state={draft.size === total ? 'on' : draft.size === 0 ? 'off' : 'partial'}
                color={PRIMARY}
              />
            </TouchableOpacity>
          </View>

          {/* lista de blocs expansibles */}
          <ScrollView style={s.list} contentContainerStyle={{ paddingBottom: 8 }} showsVerticalScrollIndicator={false}>
            {view.map(({ bloc, temes }) => {
              const Icon  = bloc.icon;
              const open  = expanded.has(bloc.id) || q.length > 0;
              const state = blocState(bloc);
              const sel   = bloc.temes.filter(n => draft.has(n)).length;
              return (
                <View key={bloc.id} style={s.blocWrap}>
                  <View style={s.blocHead}>
                    <TouchableOpacity style={s.blocLeft} onPress={() => toggleExpand(bloc.id)} activeOpacity={0.7}>
                      {open
                        ? <IconChevronDown size={16} color={Colors.textMuted} />
                        : <IconChevronRight size={16} color={Colors.textMuted} />}
                      <Icon size={16} color={bloc.color} />
                      <Text style={s.blocName} numberOfLines={1}>{bloc.name}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={s.blocRight} onPress={() => toggleBloc(bloc)} activeOpacity={0.7}>
                      <Text style={[s.countText, sel > 0 && { color: bloc.color }]}>{sel}/{bloc.temes.length}</Text>
                      <Checkbox state={state} color={bloc.color} />
                    </TouchableOpacity>
                  </View>

                  {open && temes.map(tema => {
                    const on = draft.has(tema.numero);
                    return (
                      <TouchableOpacity key={tema.numero} style={s.temaRow} onPress={() => toggleTema(tema.numero)} activeOpacity={0.7}>
                        <Checkbox state={on ? 'on' : 'off'} color={bloc.color} />
                        <Text style={s.temaNum}>T{tema.numero}</Text>
                        <Text style={s.temaName} numberOfLines={1}>{tema.name}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              );
            })}
            {view.length === 0 && <Text style={s.empty}>Cap resultat per «{query}».</Text>}
          </ScrollView>

          {/* footer */}
          <View style={s.footer}>
            <TouchableOpacity
              style={[s.apply, draft.size === 0 && s.applyOff]}
              disabled={draft.size === 0}
              onPress={() => onApply(new Set(draft))}
              activeOpacity={0.85}
            >
              <Text style={s.applyText}>
                {draft.size === total
                  ? 'Afegir tot el temari'
                  : `Afegir ${draft.size} ${draft.size === 1 ? 'tema' : 'temes'}`}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function Checkbox({ state, color }: { state: CheckState; color: string }) {
  if (state === 'off') return <View style={cb.box} />;
  return (
    <View style={[cb.box, { borderColor: color, backgroundColor: state === 'on' ? color : `${color}33` }]}>
      {state === 'on' && <IconCheck size={12} color="#FFFFFF" />}
      {state === 'partial' && <View style={[cb.dash, { backgroundColor: color }]} />}
    </View>
  );
}

const s = StyleSheet.create({
  overlay:  { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  sheet:    { maxHeight: '85%', backgroundColor: TEMARI.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 18 },

  head:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 20, color: Colors.textPrimary, letterSpacing: 0.5 },
  closeBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },

  search:      { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: TEMARI.elevated, borderWidth: 1, borderColor: TEMARI.border, borderRadius: 10, paddingHorizontal: 12, height: 42 },
  searchInput: { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textPrimary, paddingVertical: 0 },

  quick:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10 },
  quickCount: { fontFamily: 'Barlow-Medium', fontSize: 12, color: Colors.textMuted },
  allToggle:  { flexDirection: 'row', alignItems: 'center', gap: 8 },
  allText:    { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textSecondary },

  list:     { flexGrow: 0 },
  blocWrap: { borderBottomWidth: 1, borderBottomColor: TEMARI.border },
  blocHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 11 },
  blocLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  blocName: { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textPrimary },
  blocRight:{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 10 },
  countText:{ fontFamily: 'Barlow-Medium', fontSize: 12, color: Colors.textMuted },

  temaRow:  { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingLeft: 24, paddingRight: 4 },
  temaNum:  { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textMuted, width: 26 },
  temaName: { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textSecondary },

  empty:    { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, textAlign: 'center', paddingVertical: 24 },

  footer:   { paddingTop: 12 },
  apply:    { backgroundColor: PRIMARY, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  applyOff: { opacity: 0.4 },
  applyText:{ fontFamily: 'Barlow-SemiBold', fontSize: 14, color: PRIMARY_TEXT },
});

const cb = StyleSheet.create({
  box:  { width: 20, height: 20, borderRadius: 6, borderWidth: 1.5, borderColor: TEMARI.border, alignItems: 'center', justifyContent: 'center' },
  dash: { width: 10, height: 2, borderRadius: 1 },
});
