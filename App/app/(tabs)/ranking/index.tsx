import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, PanResponder, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IconTrophy, IconUsersGroup, IconPlus, IconCrown, IconX, IconSearch, IconLock } from '@tabler/icons-react-native';
import { IconParc } from '@/features/fit/components/IconParc';
import { Colors, alpha } from '@/core/theme/colors';
import { RANKING_MONTHS, EXERCISE_KEYS, EXERCISE_META, BAREM_KEY, fmtMark, fmtTime, type Barem, type ExerciseKey } from '@/features/fit/types';
import { EXERCISE_ICON, EXERCISE_COLOR } from '@/features/fit/icons';
import { markColor } from '@/features/fit/markColor';
import { OponexMark } from '@/features/onboarding/components/OpoNexLogo';
import {
  windowSlice, searchTorns, type TornHit, loadGuardies, guardiaRanking, communityRanking, parcRanking, publishSummary, myUid, type Guardia, type RankRow, type Parc,
} from '@/features/fit/services/guardia';

const BLUE    = Colors.blue;
const BLUE_BG = alpha(Colors.blue, 0.10);
const GOLD    = Colors.gold;
const SILVER  = '#9CA3AF';
const BRONZE  = '#C97C3C';
const PODIUM  = [GOLD, SILVER, BRONZE];
const TOP_LIST = 10;   // posicions que es mostren sempre (després, la teva)

// Rànquing de la prova física (27/11/2026, Pau). Tres filtres:
//   · ON:     una Guàrdia teva o tota la COMUNITAT
//   · BAREM:  Dones o Resta (cada barem té les seves taules: no es barregen)
//   · PROVA:  Totes (nota global) o una prova (nota + temps)
// A dalt, el podi (1, 2, 3). Només surt el NOM D'USUARI (àlies), mai dades personals.
// Cada usuari publica un resum de notes i temps (`publishSummary`), mai les marques.
// `?guardia=<id>` obre directament aquella Guàrdia.

type Scope = 'comunitat' | string;          // id de Torn, o 'parc:<id>' (21_ranking_parc.sql)
const isParc = (sc: Scope | null) => !!sc && sc.startsWith('parc:');
type Prova = 'totes' | ExerciseKey;

export default function RankingPage() {
  const router = useRouter();
  const params = useLocalSearchParams<{ guardia?: string; parc?: string; parcName?: string; scope?: string }>();
  const [loading, setLoading]   = useState(true);
  const [uid, setUid]           = useState<string | null>(null);
  const [guardies, setGuardies] = useState<Guardia[]>([]);
  const [parcs, setParcs]       = useState<Parc[]>([]);
  const [scope, setScope]       = useState<Scope | null>(null);
  const [barem, setBarem]       = useState<Barem | 'tots'>('resta');   // 'tots': només als Torns
  const [myBarem, setMyBarem]   = useState<Barem>('resta');
  const [showAll, setShowAll]   = useState(false);   // «veure més»: tota la llista
  // 🔍 Buscar un Parc o un Torn concret (Pau, 27/11/2026)
  const [findOpen, setFindOpen] = useState(false);
  const [q, setQ]               = useState('');
  const [hits, setHits]         = useState<TornHit[]>([]);
  const [finding, setFinding]   = useState(false);
  const [prova, setProva]       = useState<Prova>('totes');
  const [period, setPeriod]     = useState<'ara' | 'rec'>('ara');   // últims N mesos o rècord
  const [months, setMonths]     = useState(2);                      // slider 1–6 (Pau, 27/11/2026)
  const [rows, setRows]         = useState<RankRow[]>([]);
  const [fetching, setFetching] = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const [podOpen, setPodOpen]   = useState(false);   // detall del podi: en tocar-lo

  // En entrar: el meu resum al dia, les meves Guàrdies i el meu barem per defecte
  useFocusEffect(useCallback(() => {
    let alive = true;
    void (async () => {
      const me = await myUid();
      if (!alive) return;
      setUid(me);
      if (!me) { setLoading(false); return; }
      const b = await AsyncStorage.getItem(BAREM_KEY).catch(() => null);
      await publishSummary();
      const g = await loadGuardies();
      if (!alive) return;
      const list = g.ok ? g.data.guardies : [];
      setGuardies(list);
      // Els Parcs dels meus Torns (+ el que arriba per ?parc= des d'un Parc on no sóc)
      const ps: Parc[] = [];
      for (const x of list) if (x.parc && !ps.some(p => p.id === x.parc!.id)) ps.push(x.parc);
      if (params.parc && !ps.some(p => p.id === params.parc)) ps.push({ id: params.parc, name: params.parcName ?? 'Parc', town: null });
      setParcs(ps);
      if (b) setMyBarem(JSON.parse(b));
      setScope(prev => (params.parc ? `parc:${params.parc}` : params.scope === 'comunitat' ? 'comunitat' : undefined)
        ?? list.find(x => x.id === params.guardia)?.id
        ?? (prev && (prev === 'comunitat' || list.some(x => x.id === prev) || ps.some(p => prev === `parc:${p.id}`)) ? prev : list[0]?.id ?? 'comunitat'));
      setLoading(false);
    })();
    return () => { alive = false; };
  }, [params.guardia, params.parc, params.parcName, params.scope]));

  // Dins d'un Torn, d'entrada TOTHOM (Pau, 27/11/2026: «hauria de sortir tota la gent»): la nota
  // ja és sobre 10 amb el barem de cadascú. A Parc i Comunitat, el teu barem (són molts)
  const isTorn = !!scope && scope !== 'comunitat' && !isParc(scope);
  const isGroup = isTorn || isParc(scope);   // Torn o Parc: grups petits, hi surt TOTHOM
  useEffect(() => { setBarem(isGroup ? 'tots' : myBarem); setShowAll(false); }, [scope, isGroup, myBarem]);

  useEffect(() => {
    const t = q.trim();
    if (!findOpen || t.length < 2) { setHits([]); setFinding(false); return; }
    setFinding(true);
    let alive = true;
    const id = setTimeout(() => {
      void searchTorns(t).then(r => { if (!alive) return; setFinding(false); setHits(r.ok ? r.data : []); });
    }, 300);
    return () => { alive = false; clearTimeout(id); };
  }, [q, findOpen]);
  const closeFind = () => { setFindOpen(false); setQ(''); setHits([]); };
  const pickParc = (p: Parc) => {
    setParcs(l => (l.some(x => x.id === p.id) ? l : [...l, p]));
    setScope(`parc:${p.id}`); closeFind();
  };
  const hitParcs = useMemo(() => {
    const out: Parc[] = [];
    for (const h of hits) if (h.parc && !out.some(p => p.id === h.parc!.id)) out.push(h.parc);
    return out;
  }, [hits]);

  // Carregar el rànquing quan canvia on o el barem (la comunitat es filtra al servidor)
  useEffect(() => {
    if (!scope || !uid) return;
    let alive = true;
    setFetching(true);
    void (scope === 'comunitat' ? communityRanking(barem === 'tots' ? myBarem : barem) : isParc(scope) ? parcRanking(scope.slice(5)) : guardiaRanking(scope)).then(r => {
      if (!alive) return;
      setFetching(false);
      if (r.ok) { setRows(r.data); setError(null); } else setError(r.error);
    });
    return () => { alive = false; };
  }, [scope, barem, myBarem, uid]);

  // Període (Pau, 27/11/2026): els últims 2 mesos o el rècord de sempre
  const src   = useCallback((r: RankRow) => (period === 'rec' ? r.rec : windowSlice(r, months)), [period, months]);
  const value = useCallback((r: RankRow) => (prova === 'totes' ? src(r).nota : src(r).marks[prova]), [prova, src]);
  const time  = useCallback((r: RankRow) => (prova === 'totes' ? null : src(r).secs[prova]), [prova, src]);

  const { ranked, without } = useMemo(() => {
    const ofBarem = rows.filter(r => barem === 'tots' || r.barem === barem || (scope !== 'comunitat' && r.barem === null));
    const ranked = ofBarem.filter(r => value(r) !== null).sort((a, b) =>
      (value(b)! - value(a)!) || ((time(a) ?? 1e9) - (time(b) ?? 1e9)) || a.alias.localeCompare(b.alias, 'ca'));
    // A la Guàrdia, qui no té nota també hi és (a la comunitat, no)
    const without = scope === 'comunitat' ? [] : ofBarem.filter(r => value(r) === null);
    return { ranked, without };
  }, [rows, barem, scope, value, time]);

  const podium = ranked.slice(0, 3);
  // Després del podi: del 4 al 10; si quedes més avall, «…» i la TEVA posició amb les 2 següents
  // (Pau, 27/11/2026). El que queda per sota es resumeix en una última fila «…».
  const myIdx = ranked.findIndex(r => r.userId === uid);
  const listRows: ({ kind: 'row'; idx: number } | { kind: 'gap'; more?: number })[] = [];
  const top = showAll || isTorn ? ranked.length : TOP_LIST;   // al Torn, sempre tothom
  for (let i = 3; i < Math.min(top, ranked.length); i++) listRows.push({ kind: 'row', idx: i });
  let lastShown = Math.min(top, ranked.length) - 1;
  if (myIdx >= top) {
    if (myIdx > TOP_LIST) listRows.push({ kind: 'gap' });
    for (let i = myIdx; i < Math.min(myIdx + 3, ranked.length); i++) listRows.push({ kind: 'row', idx: i });
    lastShown = Math.min(myIdx + 3, ranked.length) - 1;
  }
  if (lastShown < ranked.length - 1) listRows.push({ kind: 'gap', more: ranked.length - 1 - lastShown });
  const canCollapse = showAll && !isTorn && ranked.length > TOP_LIST;
  const valueColor = (v: number) => markColor(v);

  if (loading) {
    return (
      <SafeAreaView style={s.root} edges={['top']}>
        <ActivityIndicator color={BLUE} style={{ marginTop: 60 }} />
      </SafeAreaView>
    );
  }

  if (!uid) {
    return (
      <SafeAreaView style={s.root} edges={['top']}>
        <View style={s.empty}>
          <IconTrophy size={40} color={Colors.textVeryMuted} />
          <Text style={s.emptyTitle}>Rànquing</Text>
          <Text style={s.emptyText}>Inicia sessió amb el teu compte per veure com vas respecte als altres opositors.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.root} edges={['top']}>
      <View style={s.header}>
        <View style={s.headerIcon}><IconTrophy size={22} color={BLUE} /></View>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* ON: les meves Guàrdies + tota la comunitat */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.pillRow}>
          <TouchableOpacity style={[s.findBtn, findOpen && { borderColor: BLUE, backgroundColor: BLUE }]} activeOpacity={0.75}
            onPress={() => (findOpen ? closeFind() : setFindOpen(true))} accessibilityLabel="Buscar un Parc o un Torn">
            {findOpen ? <IconX size={16} color={Colors.bgDark} /> : <IconSearch size={16} color={Colors.textSecondary} />}
          </TouchableOpacity>
          {/* Parc > Torn: primer els Parcs, després els Torns */}
          {parcs.map(p => (
            <Pill key={p.id} on={scope === `parc:${p.id}`} onPress={() => setScope(`parc:${p.id}`)} label={p.name}
              color={Colors.parc} icon={c => <IconParc size={13} color={c} />} />
          ))}
          {guardies.map(g => (
            <Pill key={g.id} on={scope === g.id} onPress={() => setScope(g.id)} label={g.name}
              icon={c => <IconUsersGroup size={13} color={c} />} />
          ))}
          <Pill on={scope === 'comunitat'} onPress={() => setScope('comunitat')} label="Comunitat"
            icon={() => <OponexMark size={15} />} />
          {guardies.length === 0 && (
            <Pill on={false} label="Crea el teu Torn" icon={c => <IconPlus size={13} color={c} />}
              onPress={() => router.navigate({ pathname: '/fit/guardia', params: { add: '1' } })} />
          )}
        </ScrollView>

        {findOpen && (
          <View style={s.findBox}>
            <View style={s.findInput}>
              <IconSearch size={16} color={Colors.textMuted} />
              <TextInput style={s.findTxt} value={q} onChangeText={setQ} autoFocus placeholder="Busca un Parc o un Torn"
                placeholderTextColor={Colors.textMuted} />
              {finding && <ActivityIndicator size="small" color={BLUE} />}
            </View>
            {q.trim().length >= 2 && !finding && hits.length === 0 && <Text style={s.findNone}>No hi ha cap Parc ni Torn amb aquest nom.</Text>}
            {hitParcs.map(p => (
              <TouchableOpacity key={p.id} style={s.findRow} onPress={() => pickParc(p)} activeOpacity={0.7}>
                <IconParc size={16} color={Colors.parc} />
                <Text style={s.findName} numberOfLines={1}>{p.name}</Text>
                {p.town ? <Text style={s.findMeta}>{p.town}</Text> : null}
              </TouchableOpacity>
            ))}
            {hits.map(h => (
              // El rànquing d'un Torn només el veuen els seus membres: si no hi ets, el del seu Parc
              <TouchableOpacity key={h.id} style={s.findRow} activeOpacity={0.7} disabled={!h.isMember && !h.parc}
                onPress={() => (h.isMember ? (setScope(h.id), closeFind()) : h.parc && pickParc(h.parc))}>
                <IconUsersGroup size={16} color={h.isMember ? BLUE : Colors.textMuted} />
                <Text style={s.findName} numberOfLines={1}>{h.name}</Text>
                <Text style={s.findMeta} numberOfLines={1}>
                  {h.isMember ? `${h.members} membres` : h.parc ? `Veure ${h.parc.name}` : ''}
                </Text>
                {!h.isMember && <IconLock size={13} color={Colors.textMuted} />}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* FILTRES en una caixa: barem i període en una fila, i les proves a sota */}
        <View style={s.filters}>
          <View style={s.filterRow}>
            <Segment value={barem} onChange={setBarem}
              options={[...(isGroup ? [['tots', 'Tots'] as const] : []), ['dones', 'Dones'] as const, ['resta', 'Resta'] as const]} />
            {/* Mesos: es pot ARROSSEGAR d'1 a 6 (minimalista, dins del mateix botó) · Rècord */}
            <View style={s.seg}>
              <MonthsOpt on={period === 'ara'} months={months} onSelect={() => setPeriod('ara')} onChange={setMonths} />
              <TouchableOpacity style={[s.segOpt, period === 'rec' && s.segOptOn]} onPress={() => setPeriod('rec')} activeOpacity={0.8}>
                <Text style={[s.segTxt, period === 'rec' && s.segTxtOn]} numberOfLines={1}>Rècord</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={s.provaRow}>
            <ProvaOpt on={prova === 'totes'} onPress={() => setProva('totes')} label="Totes" color={BLUE}
              icon={c => <IconTrophy size={16} color={c} />} />
            {EXERCISE_KEYS.map(k => {
              const I = EXERCISE_ICON[k];
              return (
                <ProvaOpt key={k} on={prova === k} onPress={() => setProva(k)} color={EXERCISE_COLOR[k]}
                  label={EXERCISE_META[k].label.replace(/^[A-Z]\. /, '')} icon={c => <I size={16} color={c} />} />
              );
            })}
          </View>
        </View>

        {error && <Text style={s.err}>{error}</Text>}

        {fetching && !rows.length ? (
          <ActivityIndicator color={BLUE} style={{ marginTop: 30 }} />
        ) : ranked.length === 0 ? (
          <Text style={s.none}>
            {scope === 'comunitat' || isParc(scope)
              ? 'Encara no hi ha ningú amb nota en aquest barem.'
              : 'Ningú del Torn té nota encara en aquest barem i prova.'}
          </Text>
        ) : (
          <>
            {/* PODI: 2 · 1 · 3 — tocar-lo obre el detall (Pau, 27/11/2026) */}
            <TouchableOpacity style={s.podium} activeOpacity={0.85} onPress={() => setPodOpen(o => !o)}>
              {[1, 0, 2].map(i => {
                const r = podium[i];
                if (!r) return <View key={i} style={s.podCol} />;
                const v = value(r)!;
                const t = time(r);
                const c = PODIUM[i];
                const me = r.userId === uid;
                return (
                  <View key={r.userId} style={s.podCol}>
                    {i === 0 && <IconCrown size={18} color={GOLD} style={{ marginBottom: 2 }} />}
                    <View style={[s.podAvatar, { borderColor: c }, i === 0 && s.podAvatarFirst]}>
                      <Text style={[s.podInitial, i === 0 && { fontSize: 22 }]}>{r.alias.slice(0, 1).toUpperCase()}</Text>
                    </View>
                    <Text style={[s.podName, me && { color: BLUE }]} numberOfLines={1}>{r.alias}{me ? ' (tu)' : ''}</Text>
                    {/* Per prova, el TEMPS en gran i la nota petita (Pau, 27/11/2026) */}
                    {t !== null ? (<>
                      <Text style={[s.podValue, { color: Colors.textPrimary }]}>{fmtTime(t)}</Text>
                      <Text style={[s.podTime, { color: valueColor(v) }]}>{fmtMark(v, 1)}</Text>
                    </>) : (
                      <Text style={[s.podValue, { color: valueColor(v) }]}>{fmtMark(v, 2)}</Text>
                    )}
                    <View style={[s.podBlock, { height: i === 0 ? 64 : i === 1 ? 46 : 34, backgroundColor: alpha(c, 0.16), borderColor: alpha(c, 0.5) }]}>
                      <Text style={[s.podPos, { color: c }]}>{i + 1}</Text>
                    </View>
                  </View>
                );
              })}
            </TouchableOpacity>
            {!podOpen && <Text style={s.podHint}>Toca el podi per veure&apos;n el detall</Text>}

            {podOpen && (
              <View style={s.card}>
                <View style={s.detailHead}>
                  <Text style={s.cardLabel}>DETALL DEL PODI</Text>
                  <TouchableOpacity onPress={() => setPodOpen(false)} hitSlop={8}><IconX size={15} color={Colors.textMuted} /></TouchableOpacity>
                </View>
                {podium.map((r, i) => (
                  <View key={r.userId} style={s.detailRow}>
                    <Text style={[s.detailPos, { color: PODIUM[i] }]}>{i + 1}</Text>
                    <Text style={s.detailName} numberOfLines={1}>{r.alias}</Text>
                    <MarkChips r={src(r)} />
                  </View>
                ))}
              </View>
            )}

            {/* La resta de la classificació */}
            {listRows.length > 0 && (
              <View style={s.card}>
                {listRows.map((it, k) => {
                  if (it.kind === 'gap') {
                    return (
                      <TouchableOpacity key={`gap${k}`} style={s.gapRow} onPress={() => setShowAll(true)} activeOpacity={0.7}>
                        <Text style={s.gapDots}>···</Text>
                        <Text style={s.gapTxt}>{it.more ? `Veure'n ${it.more} més` : 'Veure tota la llista'}</Text>
                      </TouchableOpacity>
                    );
                  }
                  const r = ranked[it.idx];
                  const pos = it.idx + 1;
                  const me = r.userId === uid;
                  const v = value(r)!;
                  const t = time(r);
                  return (
                    <View key={r.userId}>
                      {k > 0 && listRows[k - 1].kind === 'row' && <View style={s.divider} />}
                      <View style={[s.rankRow, me && s.meRow]}>
                        <View style={s.rankCircle}><Text style={s.rankCircleNum}>{pos}</Text></View>
                        <View style={s.rankInfo}>
                          <Text style={[s.rankName, me && { color: BLUE }]} numberOfLines={1}>{r.alias}{me ? ' (tu)' : ''}</Text>
                          {prova === 'totes' && <MarkChips r={src(r)} />}
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                          {t !== null ? (<>
                            <Text style={[s.rankScore, { color: Colors.textPrimary }]}>{fmtTime(t)}</Text>
                            <View style={s.subMark}>
                              <ProvaIcon k={prova as ExerciseKey} />
                              <Text style={[s.rankTime, { color: valueColor(v) }]}>{fmtMark(v, 1)}</Text>
                            </View>
                          </>) : (
                            <Text style={[s.rankScore, { color: valueColor(v) }]}>{fmtMark(v, 2)}</Text>
                          )}
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}
          </>
        )}

        {/* Tornar a la llista curta */}
        {canCollapse && (
          <TouchableOpacity style={s.gapRow} onPress={() => setShowAll(false)} activeOpacity={0.7}>
            <Text style={s.gapDots}>···</Text>
            <Text style={s.gapTxt}>Mostrar menys</Text>
          </TouchableOpacity>
        )}

        {/* Qui encara no té nota també hi surt (Pau: al Torn, TOTS els membres) */}
        {without.length > 0 && (
          <View style={s.card}>
            <Text style={s.cardLabel}>
              SENSE NOTA{prova === 'totes' ? ' (ELS FALTA ALGUNA PROVA)' : ''}
            </Text>
            {without.map(r => {
              const me = r.userId === uid;
              return (
                <View key={r.userId} style={[s.rankRow, me && s.meRow]}>
                  <View style={s.rankCircle}><Text style={s.rankCircleNum}>–</Text></View>
                  <View style={s.rankInfo}>
                    <Text style={[s.rankName, me && { color: BLUE }]} numberOfLines={1}>{r.alias}{me ? ' (tu)' : ''}</Text>
                    {prova === 'totes' && <MarkChips r={src(r)} />}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        <Text style={s.foot}>
          {period === 'ara'
            ? `Compta la millor marca de cada prova ${months === 1 ? "de l'últim mes" : `dels últims ${months} mesos`}. Arrossega «mesos» per canviar-ho.`
            : 'Rècord: la millor marca de sempre de cada prova.'}
          {scope === 'comunitat' ? ' Només surt el nom d\'usuari de cadascú.' : ''}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

/** Nota i temps de cada prova, petit */
function MarkChips({ r }: { r: Pick<RankRow, 'marks' | 'secs'> }) {
  return (
    <View style={s.marks}>
      {EXERCISE_KEYS.map(k => {
        const I = EXERCISE_ICON[k];
        const v = r.marks[k];
        const t = r.secs[k];
        return (
          <View key={k} style={s.markChip}>
            <I size={11} color={EXERCISE_COLOR[k]} />
            <Text style={s.markTxt}>{v !== null ? fmtMark(v) : '—'}</Text>
            {t !== null && <Text style={s.markTime}>{fmtTime(t)}</Text>}
          </View>
        );
      })}
    </View>
  );
}

/** «N mesos» que es mou arrossegant (o tocant a la posició): 6 puntets marquen on ets */
function MonthsOpt({ on, months, onSelect, onChange }: {
  on: boolean; months: number; onSelect: () => void; onChange: (m: number) => void;
}) {
  const w = useRef(1), x0 = useRef(0);
  const cb = useRef({ onSelect, onChange });
  cb.current = { onSelect, onChange };
  const at = (x: number) => Math.min(RANKING_MONTHS, Math.max(1, Math.floor((x / w.current) * RANKING_MONTHS) + 1));
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: e => { x0.current = e.nativeEvent.locationX; cb.current.onSelect(); },
    onPanResponderMove: (_, g) => { if (Math.abs(g.dx) > 4) cb.current.onChange(at(x0.current + g.dx)); },
    onPanResponderRelease: (_, g) => { if (Math.abs(g.dx) <= 4 && Math.abs(g.dy) <= 4) cb.current.onChange(at(x0.current)); },
  })).current;
  return (
    <View style={[s.segOpt, on && s.segOptOn, { gap: 3 }]} onLayout={e => { w.current = e.nativeEvent.layout.width || 1; }}
      {...pan.panHandlers}>
      <Text selectable={false} style={[s.segTxt, on && s.segTxtOn]} numberOfLines={1}>{months} {months === 1 ? 'mes' : 'mesos'}</Text>
      <View style={s.dots} pointerEvents="none">
        {Array.from({ length: RANKING_MONTHS }, (_, i) => (
          <View key={i} style={[s.dot, i < months && { backgroundColor: on ? BLUE : Colors.textMuted }]} />
        ))}
      </View>
    </View>
  );
}

function ProvaIcon({ k }: { k: ExerciseKey }) {
  const I = EXERCISE_ICON[k];
  return <I size={12} color={EXERCISE_COLOR[k]} />;
}

function Segment<T extends string>({ value, onChange, options }: {
  value: T | string; onChange: (v: T) => void; options: readonly (readonly [T, string])[];
}) {
  return (
    <View style={s.seg}>
      {options.map(([v, label]) => (
        <TouchableOpacity key={v} style={[s.segOpt, value === v && s.segOptOn]} onPress={() => onChange(v)} activeOpacity={0.8}>
          <Text style={[s.segTxt, value === v && s.segTxtOn]} numberOfLines={1}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function ProvaOpt({ on, onPress, label, icon, color }: {
  on: boolean; onPress: () => void; label: string; color: string; icon: (c: string) => React.ReactNode;
}) {
  const c = on ? color : Colors.textMuted;
  return (
    <TouchableOpacity style={[s.provaOpt, on && { backgroundColor: alpha(color, 0.14), borderColor: alpha(color, 0.6) }]}
      onPress={onPress} activeOpacity={0.75}>
      {icon(c)}
      <Text style={[s.provaTxt, { color: on ? color : Colors.textSecondary }]} numberOfLines={1}>{label}</Text>
    </TouchableOpacity>
  );
}

function Pill({ on, onPress, label, icon, small, color }: {
  on: boolean; onPress: () => void; label: string; small?: boolean; color?: string;
  icon?: (c: string) => React.ReactNode;
}) {
  const c = on ? Colors.bgDark : Colors.textSecondary;
  return (
    <TouchableOpacity style={[s.pill, small && s.pillSmall, on && { borderColor: color ?? BLUE, backgroundColor: color ?? BLUE }]}
      onPress={onPress} activeOpacity={0.75}>
      {icon?.(c)}
      <Text style={[s.pillTxt, small && { fontSize: 12 }, { color: c }]} numberOfLines={1}>{label}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  root:       { flex: 1, backgroundColor: Colors.bgDark },
  empty:      { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 36, gap: 12 },
  emptyTitle: { fontFamily: 'BarlowCondensed-Bold', fontSize: 24, color: Colors.textPrimary, textAlign: 'center' },
  emptyText:  { fontFamily: 'Barlow-Regular', fontSize: 14, lineHeight: 20, color: Colors.textMuted, textAlign: 'center' },

  header:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 4, paddingHorizontal: 16, paddingTop: 8 },
  headerIcon: { width: 42, height: 42, borderRadius: 13, backgroundColor: BLUE_BG, alignItems: 'center', justifyContent: 'center' },

  scroll:  { paddingHorizontal: 16, paddingBottom: 32, gap: 10 },
  err:     { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.amber, paddingHorizontal: 4 },
  none:    { fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textMuted, textAlign: 'center', paddingVertical: 30, paddingHorizontal: 20 },
  foot:    { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, paddingHorizontal: 4 },

  pillRow:   { flexDirection: 'row', gap: 8, paddingVertical: 2 },
  pill:      { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.surface, maxWidth: 220 },
  pillSmall: { paddingHorizontal: 11, paddingVertical: 7 },
  pillTxt:   { fontFamily: 'Barlow-SemiBold', fontSize: 13 },

  filters:   { backgroundColor: Colors.surface, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 10, gap: 10 },
  filterRow: { flexDirection: 'row', gap: 8 },
  seg:       { flex: 1, flexDirection: 'row', backgroundColor: Colors.bgDark, borderRadius: 10, padding: 3 },
  segOpt:    { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 7, borderRadius: 8 },
  segOptOn:  { backgroundColor: alpha(BLUE, 0.16) },
  segTxt:    { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textMuted },
  segTxtOn:  { color: BLUE },
  dots:      { flexDirection: 'row', gap: 3 },
  dot:       { width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.border },
  findBtn:   { width: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 10, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.surface },
  findBox:   { gap: 4 },
  findInput: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, height: 42, backgroundColor: Colors.bgDark, borderRadius: 12, borderWidth: 1, borderColor: Colors.border },
  findTxt:   { flex: 1, minWidth: 0, fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textPrimary },
  findNone:  { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, padding: 8 },
  findRow:   { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.divider },
  findName:  { flexShrink: 1, fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textPrimary },
  findMeta:  { marginLeft: 'auto', fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  provaRow:  { flexDirection: 'row', gap: 6 },
  provaOpt:  { flex: 1, alignItems: 'center', gap: 4, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: 'transparent', backgroundColor: Colors.bgDark },
  provaTxt:  { fontFamily: 'Barlow-SemiBold', fontSize: 11 },
  subMark:   { flexDirection: 'row', alignItems: 'center', gap: 4 },

  podium:         { flexDirection: 'row', alignItems: 'flex-end', gap: 8, paddingTop: 10 },
  podCol:         { flex: 1, alignItems: 'center', gap: 3, minWidth: 0 },
  podAvatar:      { width: 44, height: 44, borderRadius: 22, borderWidth: 2, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center' },
  podAvatarFirst: { width: 56, height: 56, borderRadius: 28 },
  podInitial:     { fontFamily: 'Barlow-SemiBold', fontSize: 17, color: Colors.textPrimary },
  podName:        { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textPrimary, maxWidth: '100%' },
  podValue:       { fontFamily: 'BarlowCondensed-Bold', fontSize: 24, lineHeight: 26 },
  podTime:        { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  podBlock:       { alignSelf: 'stretch', borderTopLeftRadius: 10, borderTopRightRadius: 10, borderWidth: 1, borderBottomWidth: 0, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  podPos:         { fontFamily: 'BarlowCondensed-Bold', fontSize: 22 },

  card:      { backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, padding: 12, gap: 10 },
  cardLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.textMuted },
  divider:   { height: 1, backgroundColor: Colors.divider, marginVertical: 2 },

  rankRow:       { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 4, borderRadius: 10 },
  meRow:         { backgroundColor: BLUE_BG },
  rankCircle:    { width: 34, height: 34, borderRadius: 10, backgroundColor: Colors.bgDark, borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  rankCircleNum: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textMuted },
  rankInfo:      { flex: 1, gap: 4, minWidth: 0 },
  rankName:      { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textPrimary },
  rankScore:     { fontFamily: 'BarlowCondensed-Bold', fontSize: 24, lineHeight: 26 },
  rankTime:      { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },

  marks:    { flexDirection: 'row', flexWrap: 'wrap', columnGap: 10, rowGap: 2 },
  markChip: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  markTxt:  { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textSecondary },
  markTime: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },

  podHint:    { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, textAlign: 'center', marginTop: -4 },
  detailHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  gapRow:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 2 },
  gapDots:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 20, color: Colors.textMuted, letterSpacing: 2 },
  gapTxt:     { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  detailRow:  { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  detailPos:  { fontFamily: 'BarlowCondensed-Bold', fontSize: 18, width: 14 },
  detailName: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textPrimary, width: 90 },

});
