import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, Modal } from 'react-native';
import { IconSearch, IconX, IconUsersGroup, IconCheck, IconClock, IconUserPlus, IconPlus } from '@tabler/icons-react-native';
import { Colors, FitColors, alpha } from '@/core/theme';
import { ParcBox } from './ParcBox';
import { AddGym } from './AddGym';
import { cachedGyms, type Gym } from '../gyms';
import { searchTorns, requestJoin, cancelRequest, type TornHit, type Parc } from '../services/guardia';

// Buscar Parcs i Torns (Pau, 27/11/2026). Funciona en els dos sentids: buscar un
// Parc (gimnàs o poble) mostra tots els seus Torns; buscar un Torn el mostra dins
// del seu Parc. Dels Torns que no són teus només es veu el NOMBRE de membres.
// Des d'aquí s'envia la sol·licitud; un admin del Torn l'accepta.

export function TornSearch({ onQuery, onOpen, onAddTorn, onRanking }: {
  onQuery?: (active: boolean) => void;          // per amagar la resta de la pantalla mentre es busca
  onOpen: (id: string) => void;                 // un Torn on ja hi ets
  onAddTorn: (parc: Parc | null) => void;       // + d'un Parc: crear-hi un Torn
  onRanking: (parc: Parc) => void;              // 🏆 d'un Parc
}) {
  const [q, setQ]         = useState('');
  const [hits, setHits]   = useState<TornHit[]>([]);
  const [busy, setBusy]   = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [acting, setActing] = useState<string | null>(null);
  // Cap resultat → crear el Parc aquí mateix (Pau, 14/12/2026) i, triat, un Torn dins
  const [adding, setAdding] = useState(false);
  const [gyms, setGyms]     = useState<Gym[]>([]);
  const openAdd = () => { void cachedGyms().then(setGyms); setAdding(true); };
  const picked = (g: Gym) => {
    setAdding(false);
    // un gimnàs només del mòbil no pot ser Parc (els altres no el veurien)
    if (g.status === 'local') { setError('Aquest gimnàs només és al teu mòbil: torna-ho a provar amb connexió.'); return; }
    onAddTorn({ id: g.id, name: g.name, town: g.town });
  };
  const seq = useRef(0);
  const active = q.trim().length >= 2;

  useEffect(() => { onQuery?.(active); }, [active, onQuery]);

  const run = (text: string) => {
    const n = ++seq.current;
    setBusy(true);
    void searchTorns(text).then(r => {
      if (n !== seq.current) return;
      setBusy(false);
      if (r.ok) { setHits(r.data); setError(null); } else setError(r.error);
    });
  };

  // 300 ms després de deixar d'escriure
  useEffect(() => {
    if (!active) { seq.current++; setHits([]); setBusy(false); return; }
    const t = setTimeout(() => run(q), 300);
    return () => clearTimeout(t);
  }, [q, active]);

  async function toggle(h: TornHit) {
    if (acting) return;
    setActing(h.id);
    const r = h.pending ? await cancelRequest(h.id) : await requestJoin(h.id);
    setActing(null);
    if (!r.ok) { setError(r.error ?? 'Error'); return; }
    setHits(list => list.map(x => (x.id === h.id ? { ...x, pending: !h.pending } : x)));
  }

  // Agrupats pel Parc (Lliure al final)
  const groups: { key: string; parc: Parc | null; torns: TornHit[] }[] = [];
  for (const h of hits) {
    const key = h.parc?.id ?? 'free';
    let g = groups.find(x => x.key === key);
    if (!g) { g = { key, parc: h.parc, torns: [] }; groups.push(g); }
    g.torns.push(h);
  }
  groups.sort((a, b) => (a.parc ? 0 : 1) - (b.parc ? 0 : 1));

  return (
    <View style={{ gap: 10 }}>
      <View style={s.search}>
        <IconSearch size={16} color={Colors.textMuted} />
        <TextInput style={s.input} value={q} onChangeText={setQ}
          placeholder="Busca un Parc (gimnàs, poble) o un Torn" placeholderTextColor={Colors.textVeryMuted}
          autoCorrect={false} returnKeyType="search" />
        {busy ? <ActivityIndicator size="small" color={Colors.textMuted} />
          : q !== '' && (
            <TouchableOpacity onPress={() => setQ('')} hitSlop={8}>
              <IconX size={15} color={Colors.textMuted} />
            </TouchableOpacity>
          )}
      </View>

      {error && active && <Text style={s.err}>{error}</Text>}
      {active && !busy && hits.length === 0 && !error && (
        <View style={{ gap: 8 }}>
          <Text style={s.none}>{`Cap Parc ni Torn amb «${q.trim()}».`}</Text>
          <TouchableOpacity style={s.create} onPress={openAdd} activeOpacity={0.75}>
            <IconPlus size={15} color={Colors.parc} />
            <Text style={s.createTxt}>Crear el Parc «{q.trim()}»</Text>
          </TouchableOpacity>
        </View>
      )}
      <Modal visible={adding} animationType="fade" onRequestClose={() => setAdding(false)}>
        {adding && <AddGym gyms={gyms} initialName={q.trim()} onClose={() => setAdding(false)} onPick={picked} />}
      </Modal>

      {active && groups.map(g => (
        <ParcBox key={g.key} parc={g.parc} onAdd={() => onAddTorn(g.parc)} onRanking={g.parc ? () => onRanking(g.parc!) : undefined}>
          {g.torns.map(h => (
            <View key={h.id} style={s.torn}>
              <IconUsersGroup size={18} color={Colors.orange} />
              <View style={{ flex: 1 }}>
                <Text style={s.tornName} numberOfLines={1}>{h.name}</Text>
                <Text style={s.tornSub}>{h.members} {h.members === 1 ? 'membre' : 'membres'}</Text>
              </View>
              {h.isMember ? (
                <TouchableOpacity style={[s.btn, s.btnIn]} onPress={() => onOpen(h.id)}>
                  <IconCheck size={13} color={Colors.teal} />
                  <Text style={[s.btnTxt, { color: Colors.teal }]}>Hi ets</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={[s.btn, h.pending ? s.btnPending : s.btnAsk]} onPress={() => toggle(h)} disabled={acting === h.id}>
                  {acting === h.id ? <ActivityIndicator size="small" color={Colors.textMuted} /> : h.pending ? (
                    <>
                      <IconClock size={13} color={Colors.textMuted} />
                      <Text style={[s.btnTxt, { color: Colors.textMuted }]}>Pendent</Text>
                    </>
                  ) : (
                    <>
                      <IconUserPlus size={13} color="#fff" />
                      <Text style={[s.btnTxt, { color: '#fff' }]}>Sol·licitar</Text>
                    </>
                  )}
                </TouchableOpacity>
              )}
            </View>
          ))}
        </ParcBox>
      ))}
      {active && hits.some(h => h.pending) && (
        <Text style={s.none}>Quan un admin t&apos;accepti, el Torn et sortirà a Fit. Toca «Pendent» per desfer-la.</Text>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  search: {
    flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, height: 44,
    backgroundColor: Colors.bgDark, borderRadius: 12, borderWidth: 1, borderColor: Colors.border,
  },
  input:   { flex: 1, minWidth: 0, fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text, outlineStyle: 'none' } as object,
  err:     { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.amber },
  none:    { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, paddingHorizontal: 4 },
  create:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 11, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: alpha(Colors.parc, 0.5) },
  createTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.parc },
  torn: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: Colors.surface, borderRadius: 12, borderWidth: 1, borderColor: Colors.border,
    paddingVertical: 10, paddingHorizontal: 12,
  },
  tornName: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },
  tornSub:  { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  btn:        { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 11, height: 32, borderRadius: 9, minWidth: 92, justifyContent: 'center' },
  btnAsk:     { backgroundColor: Colors.orange },
  btnPending: { borderWidth: 1, borderColor: Colors.border },
  btnIn:      { backgroundColor: alpha(Colors.teal, 0.12) },
  btnTxt:     { fontFamily: 'Barlow-SemiBold', fontSize: 12 },
});
