import { useEffect, useMemo, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconArrowLeft, IconCurrentLocation, IconSearch, IconX, IconMapPin } from '@tabler/icons-react-native';
import { FitColors, Colors, alpha } from '@/core/theme';
import { GymMap, type GymMapHandle, type MapMsg } from './gymMap';
import { findDuplicates, fmtDistance, distanceM, type Duplicate, type LatLng } from '../gymSearch';
import { askHere, createGym, searchPlaces, townAt, type Gym, type Place } from '../gyms';

// Afegir un gimnàs (26/11/2026, Pau): es mou el mapa fins que l'agulla queda sobre
// el gimnàs. Les icones taronja són els que ja hi són — si el teu hi surt, el tries.
// Si n'hi ha un a < 100 m amb nom semblant, abans de crear-lo es pregunta «És aquest?».

const CATALONIA: LatLng = { lat: 41.75, lng: 1.75 };

export function AddGym({ gyms, initialName, onPick, onClose }: {
  gyms: Gym[];
  initialName: string;
  onPick: (g: Gym) => void;      // triat (existent o nou)
  onClose: () => void;
}) {
  const insets = useSafeAreaInsets();
  const map = useRef<GymMapHandle>(null);
  const [center, setCenter] = useState<LatLng>(CATALONIA);
  const [zoom, setZoom]     = useState(8);   // ve del mapa: cal apropar-se prou per crear
  const [name, setName]     = useState(initialName);
  const [town, setTown]     = useState('');
  const townTouched = useRef(false);
  const [q, setQ]           = useState('');
  const [places, setPlaces] = useState<Place[]>([]);
  const [tapped, setTapped] = useState<Gym | null>(null);       // icona tocada al mapa
  const [confirm, setConfirm] = useState<Duplicate<Gym>[] | null>(null);
  const [saving, setSaving] = useState(false);
  const [locating, setLocating] = useState(false);

  // Arrenca a on ets (si dones permís); si no, a Catalunya
  function goHere() {
    setLocating(true);
    askHere().then(p => {
      setLocating(false);
      if (!p) return;
      map.current?.send({ t: 'fly', lat: p.lat, lng: p.lng, zoom: 16 });
    });
  }
  useEffect(goHere, []);

  // Poble automàtic del punt de l'agulla (si no l'has escrit tu), quan el mapa s'atura
  useEffect(() => {
    if (zoom < 13 || townTouched.current) return;
    const t = setTimeout(() => {
      townAt(center).then(tw => { if (tw && !townTouched.current) setTown(tw); });
    }, 1200);
    return () => clearTimeout(t);
  }, [center, zoom]);

  // Cerca d'adreça o poble NOMÉS en prémer «Cercar» (18/12/2026): les normes de
  // Nominatim prohibeixen la cerca mentre s'escriu (autocompletar).
  const [searching, setSearching] = useState(false);
  const [noResults, setNoResults] = useState(false);
  async function runSearch() {
    if (q.trim().length < 3 || searching) return;
    setSearching(true); setNoResults(false);
    const res = await searchPlaces(q);
    setSearching(false);
    setPlaces(res);
    setNoResults(res.length === 0);
  }
  function editQ(t: string) { setQ(t); setPlaces([]); setNoResults(false); }

  const near = zoom >= 15;
  const dups = useMemo(
    () => (near ? findDuplicates(gyms, name, town, center) : []),
    [gyms, name, town, center, near],
  );

  function onMessage(m: MapMsg) {
    if (m.t === 'center') {
      // Només un moviment de debò esborra la icona tocada (no un ajust d'1–2 m)
      setCenter(prev => {
        if (distanceM(prev, m) > 5) setTapped(null);
        return { lat: m.lat, lng: m.lng };
      });
      setZoom(m.zoom);
    }
    else if (m.t === 'pick') setTapped(gyms.find(g => g.id === m.id) ?? null);
  }

  function flyTo(p: Place) {
    map.current?.send({ t: 'fly', lat: p.lat, lng: p.lng, zoom: 16 });
    editQ('');
  }

  const ready = name.trim().length >= 2 && town.trim().length >= 2 && near;

  async function create(force: boolean) {
    if (!ready || saving) return;
    if (!force && dups.length) { setConfirm(dups); return; }
    setSaving(true);
    const { gym } = await createGym({ name, town, lat: center.lat, lng: center.lng });
    setSaving(false);
    onPick(gym);
  }

  return (
    <View style={[s.screen, { paddingTop: insets.top }]}>
      <View style={s.header}>
        <TouchableOpacity onPress={onClose} hitSlop={10}>
          <IconArrowLeft size={22} color={FitColors.text} />
        </TouchableOpacity>
        <Text style={s.title}>NOU GIMNÀS (PARC)</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={s.mapBox}>
        <GymMap ref={map} center={CATALONIA} zoom={8} gyms={gyms} onMessage={onMessage} />

        {/* Cercador d'adreça / poble, a sobre del mapa */}
        <View style={s.searchWrap}>
          <View style={s.search}>
            <IconSearch size={16} color={Colors.textMuted} />
            <TextInput style={s.searchInput} value={q} onChangeText={editQ}
              placeholder="Busca l'adreça o el poble" placeholderTextColor={Colors.textVeryMuted}
              returnKeyType="search" onSubmitEditing={runSearch} />
            {q !== '' && (
              <TouchableOpacity onPress={() => editQ('')} hitSlop={8}>
                <IconX size={16} color={Colors.textMuted} />
              </TouchableOpacity>
            )}
            {q.trim().length >= 3 && (
              <TouchableOpacity style={s.searchBtn} onPress={runSearch} disabled={searching} hitSlop={6}>
                {searching ? <ActivityIndicator size="small" color="#fff" />
                  : <Text style={s.searchBtnTxt}>Cercar</Text>}
              </TouchableOpacity>
            )}
          </View>
          {noResults && (
            <View style={s.places}>
              <Text style={[s.placeTxt, { padding: 12 }]}>Cap resultat. Prova amb el carrer i el poble.</Text>
            </View>
          )}
          {places.length > 0 && (
            <View style={s.places}>
              {places.map(p => (
                <TouchableOpacity key={`${p.lat},${p.lng}`} style={s.place} onPress={() => flyTo(p)}>
                  <IconMapPin size={14} color={Colors.textMuted} />
                  <Text style={s.placeTxt} numberOfLines={1}>{p.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <TouchableOpacity style={s.locBtn} onPress={goHere} activeOpacity={0.8}>
          {locating ? <ActivityIndicator size="small" color={Colors.orange} />
            : <IconCurrentLocation size={20} color={FitColors.text} />}
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={[s.panel, { paddingBottom: 16 + insets.bottom }]}>
          {tapped ? (
            <View style={s.found}>
              <Text style={s.foundTitle}>Ja està registrat</Text>
              <Text style={s.foundName}>{tapped.name}{tapped.town ? ` · ${tapped.town}` : ''}</Text>
              <TouchableOpacity style={s.primary} onPress={() => onPick(tapped)}>
                <Text style={s.primaryTxt}>TRIAR-LO</Text>
              </TouchableOpacity>
            </View>
          ) : confirm ? (
            <View style={s.found}>
              <Text style={s.foundTitle}>És aquest?</Text>
              {confirm.slice(0, 3).map(d => (
                <TouchableOpacity key={d.gym.id} style={s.dup} onPress={() => onPick(d.gym)}>
                  <Text style={s.dupName} numberOfLines={1}>{d.gym.name}</Text>
                  <Text style={s.dupMeta}>
                    {[d.gym.town, d.distance !== null ? `a ${fmtDistance(d.distance)}` : null].filter(Boolean).join(' · ')}
                  </Text>
                  <Text style={s.dupYes}>Sí, és aquest</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={s.secondary} onPress={() => { setConfirm(null); create(true); }}>
                <Text style={s.secondaryTxt}>{`No, n'és un altre: afegir «${name.trim()}»`}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <Text style={s.hint}>
                {near
                  ? 'Posa l\'agulla sobre el gimnàs. Les icones taronja ja estan registrats: toca\'n una per triar-lo.'
                  : 'Apropa el mapa fins al carrer del gimnàs (o busca\'l a dalt).'}
              </Text>
              <View style={s.fields}>
                <TextInput style={[s.input, { flex: 3 }]} value={name} onChangeText={setName}
                  placeholder="Nom del gimnàs" placeholderTextColor={Colors.textVeryMuted} maxLength={60} />
                <TextInput style={[s.input, { flex: 2 }]} value={town}
                  onChangeText={t => { townTouched.current = true; setTown(t); }}
                  placeholder="Poble" placeholderTextColor={Colors.textVeryMuted} maxLength={60} />
              </View>
              {dups.length > 0 && (
                <Text style={s.warn} numberOfLines={1}>
                  Sembla «{dups[0].gym.name}»{dups[0].distance !== null ? `, a ${fmtDistance(dups[0].distance)}` : ''}
                </Text>
              )}
              <TouchableOpacity style={[s.primary, !ready && s.off]} disabled={!ready || saving}
                onPress={() => create(false)}>
                {saving ? <ActivityIndicator color="#fff" /> : <Text style={s.primaryTxt}>AFEGIR GIMNÀS (PARC)</Text>}
              </TouchableOpacity>
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: FitColors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 12, letterSpacing: 2, color: Colors.textMuted },

  mapBox: { flex: 1, overflow: 'hidden' },
  searchWrap: { position: 'absolute', top: 10, left: 12, right: 12, gap: 6 },
  search: {
    flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, height: 44,
    backgroundColor: alpha(Colors.bgDark, 0.92), borderRadius: 12, borderWidth: 1, borderColor: Colors.border,
  },
  searchBtn: { backgroundColor: Colors.orange, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5, minWidth: 64, alignItems: 'center' },
  searchBtnTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: '#fff' },
  searchInput: { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text, outlineStyle: 'none' } as any,
  places: { backgroundColor: alpha(Colors.bgDark, 0.96), borderRadius: 12, borderWidth: 1, borderColor: Colors.border, paddingVertical: 4 },
  place:    { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 10 },
  placeTxt: { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 13, color: FitColors.text },
  locBtn: {
    position: 'absolute', right: 12, bottom: 12, width: 44, height: 44, borderRadius: 22,
    backgroundColor: alpha(Colors.bgDark, 0.92), borderWidth: 1, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center',
  },

  panel: { paddingHorizontal: 16, paddingTop: 14, gap: 10, borderTopWidth: 1, borderColor: Colors.border, backgroundColor: FitColors.background },
  hint:  { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, lineHeight: 18 },
  fields: { flexDirection: 'row', gap: 8 },
  input: {
    fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text, minWidth: 0,
    backgroundColor: Colors.surfaceSunken, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11,
    borderWidth: 1, borderColor: Colors.border, outlineStyle: 'none',
  } as any,
  warn: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.amber },
  primary:    { height: 48, borderRadius: 12, backgroundColor: Colors.orange, alignItems: 'center', justifyContent: 'center' },
  primaryTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 14, letterSpacing: 1.5, color: '#fff' },
  off: { opacity: 0.35 },
  secondary:    { paddingVertical: 12, alignItems: 'center' },
  secondaryTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textMuted, textAlign: 'center' },

  found:      { gap: 8 },
  foundTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 12, letterSpacing: 1.5, color: Colors.textMuted, textTransform: 'uppercase' },
  foundName:  { fontFamily: 'Barlow-SemiBold', fontSize: 17, color: FitColors.text },
  dup:     { padding: 12, borderRadius: 12, backgroundColor: alpha(Colors.orange, 0.1), borderWidth: 1, borderColor: alpha(Colors.orange, 0.4), gap: 2 },
  dupName: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: FitColors.text },
  dupMeta: { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted },
  dupYes:  { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.orange, marginTop: 4 },
});
