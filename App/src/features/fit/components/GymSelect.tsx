import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, TextInput, ScrollView,
} from 'react-native';
import {
  IconChevronDown, IconCheck, IconPlus, IconX, IconSearch, IconCurrentLocation, IconTrees,
} from '@tabler/icons-react-native';
import { IconParc } from './IconParc';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FitColors, Colors, alpha } from '@/core/theme';
import { searchGyms, gymDistance, fmtDistance, type LatLng } from '../gymSearch';
import { cachedGyms, fetchGyms, hereIfAllowed, askHere, type Gym } from '../gyms';
import { AddGym } from './AddGym';

// Gimnàs on s'ha fet la marca (26/11/2026, Pau). La llista és COMPARTIDA (Supabase) i
// la fan créixer els usuaris; per no repetir-ne cap, primer es busca: la cerca no
// distingeix majúscules ni accents, i amb ubicació surten els més propers a dalt.
// Crear-ne un de nou passa pel mapa (`AddGym`). Es desa el NOM al camp `place`.
// El gimnàs és el PARC (27/11/2026, Pau): s'escriu «Gimnàs (Parc)» per familiaritzar
// la paraula. «Lliure» = no entrenes en cap gimnàs (es desa el text 'Lliure').
// Per al Parc d'un Torn: `onPickGym` dona el gimnàs sencer (amb id) o null = Lliure,
// i `remember={false}` perquè no s'ompli sol amb l'últim de les marques.
const LAST_GYM_KEY = 'fit:lastGym';
export const FREE_GYM = 'Lliure';

export function GymSelect({ value, onChange, onPickGym, remember = true, placeholder = 'Gimnàs (Parc)', renderTrigger }: {
  value: string;
  /** Un disparador propi en comptes del camp (p. ex. «Canviar» dins la caixa del Parc) */
  renderTrigger?: (open: () => void) => ReactNode;
  onChange: (g: string) => void;
  onPickGym?: (g: Gym | null) => void;
  remember?: boolean;
  placeholder?: string;
}) {
  const [open, setOpen]     = useState(false);
  const [adding, setAdding] = useState(false);
  const [gyms, setGyms]     = useState<Gym[]>([]);
  const [q, setQ]           = useState('');
  const [here, setHere]     = useState<LatLng | null>(null);
  const [asked, setAsked]   = useState(false);

  // Si encara no n'hi ha cap triat, l'últim utilitzat
  useEffect(() => {
    if (!remember) return;
    AsyncStorage.getItem(LAST_GYM_KEY).then(last => {
      if (last && !value) onChange(JSON.parse(last));
    }).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // En obrir: la còpia del dispositiu a l'instant, i la de Supabase quan arriba.
  // La ubicació només si ja hi havia permís (si no, el botó «A prop meu»)
  useEffect(() => {
    if (!open) return;
    let alive = true;
    cachedGyms().then(g => alive && setGyms(g));
    fetchGyms().then(g => alive && setGyms(g));
    hereIfAllowed().then(p => alive && p && setHere(p));
    return () => { alive = false; };
  }, [open]);

  const list = useMemo(() => searchGyms(gyms, q, here), [gyms, q, here]);

  function pick(g: string, gym: Gym | null = null) {
    onChange(g);
    onPickGym?.(gym);
    if (remember) AsyncStorage.setItem(LAST_GYM_KEY, JSON.stringify(g)).catch(() => {});
    close();
  }

  function close() {
    setOpen(false);
    setAdding(false);
    setQ('');
  }

  function nearMe() {
    setAsked(true);
    askHere().then(p => p && setHere(p));
  }

  return (
    <>
      {renderTrigger ? renderTrigger(() => setOpen(true)) : (
      <Pressable style={s.field} onPress={() => setOpen(true)}>
        <IconParc size={16} color={Colors.textMuted} />
        <Text style={[s.value, !value && s.placeholder]} numberOfLines={1}>
          {value || placeholder}
        </Text>
        <IconChevronDown size={16} color={Colors.textMuted} />
      </Pressable>
      )}

      <Modal visible={open} transparent={!adding} animationType="fade" onRequestClose={() => adding ? setAdding(false) : close()}>
        {adding ? (
          <AddGym gyms={gyms} initialName={q.trim()} onClose={() => setAdding(false)}
            onPick={g => pick(g.name, g)} />
        ) : (
          <Pressable style={s.backdrop} onPress={close}>
            <Pressable style={s.card} onPress={() => {}}>
              <View style={s.header}>
                <Text style={s.title}>GIMNÀS (PARC)</Text>
                <TouchableOpacity onPress={close} hitSlop={10}>
                  <IconX size={18} color={Colors.textMuted} />
                </TouchableOpacity>
              </View>

              <View style={s.search}>
                <IconSearch size={16} color={Colors.textMuted} />
                <TextInput style={s.searchInput} value={q} onChangeText={setQ}
                  placeholder="Busca per nom o poble" placeholderTextColor={Colors.textVeryMuted} />
                {q !== '' && (
                  <TouchableOpacity onPress={() => setQ('')} hitSlop={8}>
                    <IconX size={15} color={Colors.textMuted} />
                  </TouchableOpacity>
                )}
              </View>

              {!here && !asked && (
                <TouchableOpacity style={s.near} onPress={nearMe}>
                  <IconCurrentLocation size={14} color={Colors.textMuted} />
                  <Text style={s.nearTxt}>Ordenar per proximitat</Text>
                </TouchableOpacity>
              )}

              <ScrollView style={s.list} keyboardShouldPersistTaps="handled">
                {/* Lliure: qui no entrena en cap gimnàs (Pau, 27/11/2026) */}
                {q === '' && (
                  <TouchableOpacity style={[s.item, value === FREE_GYM && s.itemOn]} onPress={() => pick(FREE_GYM)}>
                    <IconTrees size={16} color={value === FREE_GYM ? Colors.orange : Colors.textMuted} />
                    <View style={{ flex: 1 }}>
                      <Text style={[s.itemText, value === FREE_GYM && s.itemTextOn]}>Lliure</Text>
                      <Text style={s.itemMeta}>Sense gimnàs (a l&apos;aire lliure, a casa…)</Text>
                    </View>
                    {value === FREE_GYM && <IconCheck size={16} color={Colors.orange} />}
                  </TouchableOpacity>
                )}
                {list.map(g => {
                  const on = g.name === value;
                  const d = gymDistance(g, here);
                  const meta = [g.town, d !== null ? fmtDistance(d) : null, g.status === 'local' ? 'només al mòbil' : null]
                    .filter(Boolean).join(' · ');
                  return (
                    <TouchableOpacity key={g.id} style={[s.item, on && s.itemOn]} onPress={() => pick(g.name, g)}>
                      <View style={{ flex: 1 }}>
                        <Text style={[s.itemText, on && s.itemTextOn]} numberOfLines={1}>{g.name}</Text>
                        {meta !== '' && <Text style={s.itemMeta} numberOfLines={1}>{meta}</Text>}
                      </View>
                      {on && <IconCheck size={16} color={Colors.orange} />}
                    </TouchableOpacity>
                  );
                })}
                {list.length === 0 && (
                  <Text style={s.empty}>{`Cap gimnàs amb «${q.trim()}». Comprova-ho al mapa abans d'afegir-lo.`}</Text>
                )}
              </ScrollView>

              <TouchableOpacity style={s.addOpen} onPress={() => setAdding(true)}>
                <IconPlus size={15} color={Colors.orange} />
                <Text style={s.addOpenText}>{q.trim() && list.length === 0 ? `Afegir «${q.trim()}»` : 'Afegir gimnàs (Parc)'}</Text>
              </TouchableOpacity>
            </Pressable>
          </Pressable>
        )}
      </Modal>
    </>
  );
}

const s = StyleSheet.create({
  field:       { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, minHeight: 48 },
  value:       { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },
  placeholder: { color: Colors.textVeryMuted },

  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: {
    width: '100%', maxWidth: 360, maxHeight: '75%',
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: 20, padding: 18, gap: 10,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.textMuted },

  search: {
    flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, height: 42,
    backgroundColor: Colors.surfaceSunken, borderRadius: 10, borderWidth: 1, borderColor: Colors.border,
  },
  searchInput: { flex: 1, minWidth: 0, fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text, outlineStyle: 'none' } as any,
  near:    { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 2 },
  nearTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textMuted },

  list:       { flexGrow: 0 },
  item:       { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 10 },
  itemOn:     { backgroundColor: alpha(Colors.orange, 0.12) },
  itemText:   { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: FitColors.text },
  itemTextOn: { color: Colors.orange },
  itemMeta:   { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, marginTop: 1 },
  itemMuted:  { fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textMuted },
  empty:      { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, padding: 12, lineHeight: 18 },

  addOpen:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 12, borderRadius: 10, borderWidth: 1, borderStyle: 'dashed', borderColor: alpha(Colors.orange, 0.4) },
  addOpenText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.orange },
});
