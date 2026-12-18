import { useCallback, useState } from 'react';
import { BRAND_NAME } from '@/core/config';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, ActivityIndicator, Share, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import {
  IconChevronLeft, IconUsersGroup, IconShare, IconCopy, IconUserPlus, IconPlus, IconCrown, IconLogout, IconTrophy, IconChevronRight, IconEye, IconEyeOff,
  IconPencil, IconCheck, IconX, IconRefresh, IconUserMinus, IconChevronDown, } from '@tabler/icons-react-native';
import { IconParc } from '@/features/fit/components/IconParc';
import { FitColors, Colors, alpha } from '@/core/theme';
import {
  loadGuardies, createGuardia, joinGuardia, leaveGuardia, myUid, setAdmin, expelMember, renameGuardia, newCode, setParc,
  type Guardia, type Member,
  tornRequests, resolveRequest, type TornRequest, type Parc,
} from '@/features/fit/services/guardia';
import { ParcBox } from '@/features/fit/components/ParcBox';
import { TornSearch } from '@/features/fit/components/TornSearch';
import { GymSelect, FREE_GYM } from '@/features/fit/components/GymSelect';

// Guàrdia (27/11/2026, Pau): el grup d'opositors amb qui entrenes. Aquí es crea, s'hi
// entra amb un codi, es veuen els companys i se'n surt. Les marques dels companys
// es cronometren des del cronòmetre (selector «Marca de»).
// Admins (Pau, 27/11/2026): n'hi pot haver més d'un. Un admin pot canviar el nom,
// generar un codi nou, fer admin (o treure-ho) a un altre i expulsar membres.
//   ?id=…   una Guàrdia (des del seu botó a Fit)
//   ?add=1  crear-ne una o entrar-hi amb codi (des de «Crea la teva Guàrdia» o el +)

// Torns agrupats pel seu Parc (Lliure al final)
function parcGroups(list: Guardia[]) {
  const out: { key: string; parc: Parc | null; torns: Guardia[] }[] = [];
  for (const g of list) {
    const key = g.parc?.id ?? 'free';
    let grp = out.find(x => x.key === key);
    if (!grp) { grp = { key, parc: g.parc ?? null, torns: [] }; out.push(grp); }
    grp.torns.push(g);
  }
  return out.sort((a, b) => (a.parc ? 0 : 1) - (b.parc ? 0 : 1));
}

export default function GuardiaScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string; add?: string; gym?: string; gymName?: string }>();
  const addOnly = params.add === '1';
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState<string | null>(null);
  const [uid, setUid]           = useState<string | null>(null);
  const [guardies, setGuardies] = useState<Guardia[]>([]);
  const [members, setMembers]   = useState<Member[]>([]);
  const [mode, setMode]         = useState<'none' | 'create' | 'join'>(params.gym ? 'create' : 'none');
  const [text, setText]         = useState('');
  const [busy, setBusy]         = useState(false);
  const [formErr, setFormErr]   = useState<string | null>(null);
  const [armLeave, setArmLeave] = useState<string | null>(null);   // 2 tocs per sortir
  const [copied, setCopied]     = useState<string | null>(null);
  // El codi, amagat per defecte: es mostra tocant l'ull (Pau, 27/11/2026)
  const [shownCode, setShownCode] = useState<string | null>(null);
  // Admins: nom en edició, codi nou (2 tocs), membre obert i expulsió (2 tocs)
  const [editing, setEditing]   = useState<string | null>(null);
  const [nameDraft, setNameDraft] = useState('');
  const [armCode, setArmCode]   = useState<string | null>(null);
  const [openM, setOpenM]       = useState<string | null>(null);
  const [armExpel, setArmExpel] = useState<string | null>(null);
  // Parc del Torn nou: el NOM triat (o 'Lliure') i el gimnàs (null = Lliure). '' = encara no triat
  // ?gym=<id>|free &gymName=… : es crea des del + d'un Parc a Fit, ja triat
  const [parcName, setParcName] = useState(params.gym === 'free' ? FREE_GYM : params.gymName ?? '');
  const [parcId, setParcId]     = useState<string | null>(params.gym && params.gym !== 'free' ? params.gym : null);
  const [parcLocal, setParcLocal] = useState(false);
  const fromParc = !!params.gym;
  // Cerca de Parcs/Torns: mentre es busca s'amaga la resta. Sol·licituds pendents (admins)
  const [searching, setSearching] = useState(false);
  // Torns desplegats (si n'hi ha més d'un): d'entrada, el de ?id=
  const [openT, setOpenT] = useState<string[]>(params.id ? [params.id] : []);
  const toggleT = (id: string) => setOpenT(l => (l.includes(id) ? l.filter(x => x !== id) : [...l, id]));
  const [requests, setRequests]   = useState<Record<string, TornRequest[]>>({});
  const [resolving, setResolving] = useState<string | null>(null);

  const load = useCallback(async () => {
    setUid(await myUid());
    const r = await loadGuardies();
    setLoading(false);
    if (!r.ok) { setError(r.error); return; }
    setError(null);
    setGuardies(r.data.guardies);
    setMembers(r.data.members);
    // Les sol·licituds per entrar, dels Torns on sóc admin
    const me = await myUid();
    const mine = r.data.guardies.filter(g => r.data.members.some(m => m.guardiaId === g.id && m.userId === me && m.role === 'admin'));
    const lists = await Promise.all(mine.map(async g => [g.id, await tornRequests(g.id)] as const));
    setRequests(Object.fromEntries(lists));
  }, []);

  const goParcRanking = (p: Parc) =>
    router.navigate({ pathname: '/ranking', params: { parc: p.id, parcName: p.name } });

  // + d'un Parc: crear un Torn ja dins d'aquell Parc
  const addTornIn = (parc: Parc | null) =>
    router.push({ pathname: '/fit/guardia', params: { add: '1', gym: parc?.id ?? 'free', gymName: parc?.name ?? '' } });

  async function resolveReq(r: TornRequest, accept: boolean) {
    if (resolving) return;
    setResolving(r.id);
    const res = await resolveRequest(r.id, accept);
    setResolving(null);
    if (!res.ok) { setError(res.error ?? 'Error'); return; }
    if (accept && Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await load();
  }

  useFocusEffect(useCallback(() => { void load(); }, [load]));

  const back = () => (router.canGoBack() ? router.back() : router.navigate('/fit'));

  async function submit() {
    const v = text.trim();
    if (busy || (mode === 'create' ? v.length < 2 || !parcName : v.length !== 6)) return;
    if (mode === 'create' && parcLocal) {
      setFormErr("Aquest gimnàs només és al teu mòbil (no s'ha pogut compartir). Tria'n un altre o torna-ho a provar.");
      return;
    }
    setBusy(true);
    setFormErr(null);
    const r = mode === 'create' ? await createGuardia(v, parcId) : await joinGuardia(v);
    setBusy(false);
    if (!r.ok) { setFormErr(r.error); return; }
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setMode('none');
    setText('');
    setParcName(''); setParcId(null);
    // Ja hi ets: es mostra la Guàrdia (sense tornar a la pantalla d'afegir)
    router.replace({ pathname: '/fit/guardia', params: { id: r.data.id } });
  }

  async function leave(g: Guardia) {
    if (armLeave !== g.id) { setArmLeave(g.id); return; }
    setArmLeave(null);
    const r = await leaveGuardia(g.id);
    if (!r.ok) { setError(r.error); return; }
    back();
  }

  // Accions d'admin: si van bé, es torna a carregar (i l'error, a dalt)
  async function adminAct(fn: () => Promise<{ ok: boolean; error?: string }>) {
    const r = await fn();
    if (!r.ok) { setError(r.error ?? 'Error'); return; }
    setError(null);
    await load();
  }

  async function saveName(g: Guardia) {
    const v = nameDraft.trim();
    if (v.length < 2) return;
    setEditing(null);
    if (v !== g.name) await adminAct(() => renameGuardia(g.id, v));
  }

  async function regenerate(g: Guardia) {
    if (armCode !== g.id) { setArmCode(g.id); return; }
    setArmCode(null);
    await adminAct(() => newCode(g.id));
    setShownCode(g.id);   // el codi nou, a la vista
  }

  async function expel(g: Guardia, m: Member) {
    const key = `${g.id}:${m.userId}`;
    if (armExpel !== key) { setArmExpel(key); return; }
    setArmExpel(null);
    setOpenM(null);
    await adminAct(() => expelMember(g.id, m.userId));
  }

  async function share(g: Guardia) {
    const msg = `Entra al meu Torn «${g.name}» a ${BRAND_NAME} amb el codi ${g.code}`;
    if (Platform.OS === 'web') {
      try { await navigator.clipboard.writeText(msg); setCopied(g.id); setTimeout(() => setCopied(null), 2000); } catch { /* sense permís */ }
      return;
    }
    Share.share({ message: msg }).catch(() => {});
  }

  const form = mode !== 'none' && (
    <View style={s.card}>
      <Text style={s.formTitle}>{mode === 'create' ? 'NOU TORN' : 'ENTRAR AMB UN CODI'}</Text>
      {/* Parc > Torn (Pau, 27/11/2026): primer el PARC (el gimnàs on entreneu, o Lliure), després el nom */}
      {mode === 'create' && (
        <>
          <Text style={s.codeLabel}>1 · A QUIN PARC ENTRENEU?</Text>
          <View style={s.parcField}>
            <GymSelect value={parcName} remember={false} placeholder="Tria el gimnàs (Parc)"
              onChange={n => { setParcName(n); setFormErr(null); }}
              onPickGym={g => { setParcId(g?.id ?? null); setParcLocal(g?.status === 'local'); }} />
          </View>
          <Text style={s.parcHint}>El Parc és el gimnàs on entreneu. Un Parc pot tenir diversos Torns.</Text>
          <Text style={s.codeLabel}>2 · NOM DEL TORN</Text>
        </>
      )}
      <TextInput
        style={[s.input, mode === 'join' && s.inputCode, mode === 'create' && !parcName && s.off]}
        value={text}
        editable={mode === 'join' || !!parcName}
        onChangeText={t => { setText(mode === 'join' ? t.toUpperCase().replace(/[^A-Z0-9]/g, '') : t); setFormErr(null); }}
        placeholder={mode === 'create' ? (parcName ? 'Nom (p. ex. Matins)' : 'Primer tria el Parc') : 'ABC123'}
        placeholderTextColor={Colors.textVeryMuted}
        maxLength={mode === 'create' ? 40 : 6}
        autoCapitalize={mode === 'join' ? 'characters' : 'sentences'}
        autoFocus={mode === 'join' || fromParc}
        onSubmitEditing={submit}
      />
      {formErr && <Text style={s.err}>{formErr}</Text>}
      <View style={s.formRow}>
        <TouchableOpacity style={s.secondary} onPress={() => { setMode('none'); setText(''); setFormErr(null); }}>
          <Text style={s.secondaryTxt}>Cancel·lar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[s.primary, (mode === 'create' ? text.trim().length < 2 || !parcName : text.length !== 6) && s.off]}
          onPress={submit} disabled={busy}>
          {busy ? <ActivityIndicator color="#fff" />
            : <Text style={s.primaryTxt}>{mode === 'create' ? 'CREAR' : 'ENTRAR'}</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );

  const actions = mode === 'none' && (
    <View style={s.actions}>
      <TouchableOpacity style={s.action} onPress={() => setMode('create')} activeOpacity={0.8}>
        <IconPlus size={16} color={Colors.orange} />
        <Text style={s.actionTxt}>Crear un Torn</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.action} onPress={() => setMode('join')} activeOpacity={0.8}>
        <IconUserPlus size={16} color={Colors.orange} />
        <Text style={s.actionTxt}>Entrar amb un codi</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      <View style={s.nav}>
        <TouchableOpacity onPress={back} style={s.navBtn}>
          <IconChevronLeft size={20} color={Colors.textMuted} />
        </TouchableOpacity>
        <View style={s.navTitleRow}>
          <IconUsersGroup size={16} color={Colors.orange} />
          <Text style={s.navTitle}>{addOnly ? 'Nou Torn' : 'Torn'}</Text>
        </View>
        <View style={s.navBtn} />
      </View>

      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">
        {loading ? (
          <ActivityIndicator color={Colors.orange} style={{ marginTop: 40 }} />
        ) : !uid ? (
          <Text style={s.intro}>Per fer un Torn cal haver iniciat sessió amb el teu compte.</Text>
        ) : (
          <>
            {/* Buscar Parcs i Torns, sempre a dalt (Pau, 27/11/2026) */}
            {mode === 'none' && (
              <TornSearch onQuery={setSearching} onAddTorn={addTornIn} onRanking={goParcRanking}
                onOpen={id => router.push({ pathname: '/fit/guardia', params: { id } })} />
            )}
            {!searching && (guardies.length === 0 || addOnly) && (
              <Text style={s.intro}>
                El Torn és el teu equip d&apos;entrenament. Amb un sol mòbil podeu cronometrar-vos
                entre vosaltres: la marca arriba al company i ell l&apos;accepta.
              </Text>
            )}
            {error && <Text style={s.err}>{error}</Text>}

            {/* PARC > TORN (Pau, 27/11/2026): cada Parc un cop, i els seus Torns a sota.
                Amb més d'un Torn, PLEGATS: es despleguen tocant-los (el de ?id= surt obert) */}
            {!searching && !addOnly && parcGroups(guardies).map(grp => (
              <View key={grp.key} style={{ gap: 8 }}>
                <ParcBox parc={grp.parc} onAdd={() => addTornIn(grp.parc)}
                  onRanking={grp.parc ? () => goParcRanking(grp.parc!) : undefined} />
                {grp.torns.map(g => {
              const ms = members.filter(m => m.guardiaId === g.id);
              const admin = ms.some(m => m.userId === uid && m.role === 'admin');
              const multi = guardies.length > 1;
              const open = !multi || openT.includes(g.id);
              return (
                <View key={g.id} style={s.card}>
                  {/* TORN + icona de rànquing a dalt a la dreta (com el + de NOTA GLOBAL) */}
                  <View style={s.cardHead}>
                    <Text style={s.codeLabel}>TORN</Text>
                    <TouchableOpacity style={s.headIcon} hitSlop={6} accessibilityLabel="Rànquing del Torn"
                      onPress={() => router.navigate({ pathname: '/ranking', params: { guardia: g.id } })}>
                      <IconTrophy size={15} color={Colors.orange} />
                    </TouchableOpacity>
                  </View>
                  {editing === g.id ? (
                    <View style={s.nameEdit}>
                      <TextInput style={[s.input, { flex: 1 }]} value={nameDraft} onChangeText={setNameDraft}
                        maxLength={40} autoFocus onSubmitEditing={() => saveName(g)} />
                      <TouchableOpacity style={s.iconBtn} onPress={() => saveName(g)}>
                        <IconCheck size={16} color={Colors.orange} />
                      </TouchableOpacity>
                      <TouchableOpacity style={s.iconBtn} onPress={() => setEditing(null)}>
                        <IconX size={16} color={Colors.textMuted} />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity style={s.nameRow} disabled={!multi} activeOpacity={0.7} onPress={() => toggleT(g.id)}>
                      <View style={{ flexShrink: 1 }}>
                        <Text style={s.gName} numberOfLines={2}>{g.name}</Text>
                        {multi && !open && <Text style={s.foldSub}>{ms.length} {ms.length === 1 ? 'membre' : 'membres'}</Text>}
                      </View>
                      {admin && open && (
                        <TouchableOpacity hitSlop={10} onPress={() => { setNameDraft(g.name); setEditing(g.id); }}>
                          <IconPencil size={16} color={Colors.textMuted} />
                        </TouchableOpacity>
                      )}
                      {multi && (
                        // el gir, a la View: a web l'SVG gira des de la cantonada i desapareix
                        <View style={{ marginLeft: 'auto', transform: [{ rotate: open ? '180deg' : '0deg' }] }}>
                          <IconChevronDown size={18} color={Colors.textMuted} />
                        </View>
                      )}
                    </TouchableOpacity>
                  )}
                  {open && (<>
                  {/* Un Torn dins d'un Parc NO en canvia (Pau, 27/11/2026). Només un Torn Lliure
                      pot triar-ne un (el seu admin). Els admins de Parc, més endavant (SQL 22) */}
                  {admin && !g.parc && (
                    <GymSelect value={FREE_GYM} remember={false} onChange={() => {}}
                      renderTrigger={o => (
                        <TouchableOpacity style={s.smallAct} onPress={o}>
                          <IconParc size={13} color={Colors.textMuted} />
                          <Text style={s.smallActTxt}>Triar el Parc</Text>
                        </TouchableOpacity>
                      )}
                      onPickGym={gym => {
                        if (gym?.status === 'local') { setError("Aquest gimnàs només és al teu mòbil: no es pot fer servir de Parc."); return; }
                        void adminAct(() => setParc(g.id, gym?.id ?? null));
                      }} />
                  )}
                  <View style={s.codeRow}>
                    <View>
                      <Text style={s.codeLabel}>CODI PER ENTRAR</Text>
                      <TouchableOpacity style={s.codeLine} activeOpacity={0.7}
                        onPress={() => setShownCode(shownCode === g.id ? null : g.id)}>
                        <Text style={s.code}>{shownCode === g.id ? g.code : '••••••'}</Text>
                        {shownCode === g.id
                          ? <IconEyeOff size={18} color={Colors.textMuted} />
                          : <IconEye size={18} color={Colors.textMuted} />}
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity style={s.shareBtn} onPress={() => share(g)} activeOpacity={0.8}>
                      {Platform.OS === 'web' ? <IconCopy size={15} color={Colors.orange} /> : <IconShare size={15} color={Colors.orange} />}
                      <Text style={s.shareTxt}>{copied === g.id ? 'Copiat' : Platform.OS === 'web' ? 'Copiar' : 'Convidar'}</Text>
                    </TouchableOpacity>
                  </View>

                  {admin && (
                    <TouchableOpacity style={s.smallAct} onPress={() => regenerate(g)}>
                      <IconRefresh size={13} color={armCode === g.id ? Colors.amber : Colors.textMuted} />
                      <Text style={[s.smallActTxt, armCode === g.id && { color: Colors.amber }]}>
                        {armCode === g.id ? 'Toca per confirmar: l\'antic deixarà de valer' : 'Codi nou'}
                      </Text>
                    </TouchableOpacity>
                  )}

                  <Text style={s.codeLabel}>{ms.length} {ms.length === 1 ? 'MEMBRE' : 'MEMBRES'}</Text>
                  {ms.map(m => {
                    const key = `${g.id}:${m.userId}`;
                    const canManage = admin && m.userId !== uid;
                    const open = openM === key;
                    return (
                      <View key={m.userId}>
                        {/* TU, en blau: per trobar-te d'un cop d'ull dins del Torn (Pau, 27/11/2026) */}
                        <TouchableOpacity style={[s.member, m.userId === uid && s.meRow]} disabled={!canManage} activeOpacity={0.7}
                          onPress={() => { setOpenM(open ? null : key); setArmExpel(null); }}>
                          <View style={[s.avatar, m.userId === uid && s.meAvatar]}>
                            <Text style={[s.avatarTxt, m.userId === uid && { color: '#fff' }]}>{m.alias.slice(0, 1).toUpperCase()}</Text>
                          </View>
                          <Text style={[s.memberName, m.userId === uid && { color: Colors.blue }]} numberOfLines={1}>
                            {m.alias}{m.userId === uid ? ' (tu)' : ''}
                          </Text>
                          {m.role === 'admin' && <IconCrown size={14} color={Colors.gold} />}
                          {canManage && (
                            <View style={{ transform: [{ rotate: open ? '90deg' : '0deg' }] }}>
                              <IconChevronRight size={14} color={Colors.textMuted} />
                            </View>
                          )}
                        </TouchableOpacity>
                        {/* Admin: accions sobre aquest membre */}
                        {open && (
                          <View style={s.memberActs}>
                            <TouchableOpacity style={s.memberAct}
                              onPress={() => { setOpenM(null); void adminAct(() => setAdmin(g.id, m.userId, m.role !== 'admin')); }}>
                              <IconCrown size={14} color={Colors.gold} />
                              <Text style={s.memberActTxt}>{m.role === 'admin' ? 'Treure admin' : 'Fer admin'}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={s.memberAct} onPress={() => expel(g, m)}>
                              <IconUserMinus size={14} color={armExpel === key ? Colors.error : Colors.textMuted} />
                              <Text style={[s.memberActTxt, armExpel === key && { color: Colors.error }]}>
                                {armExpel === key ? 'Toca per confirmar' : 'Expulsar'}
                              </Text>
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                    );
                  })}

                  {/* Admins: qui demana entrar (des de la cerca) */}
                  {admin && (requests[g.id]?.length ?? 0) > 0 && (
                    <View style={s.reqBox}>
                      <Text style={[s.codeLabel, { color: Colors.orange }]}>
                        {requests[g.id].length} {requests[g.id].length === 1 ? 'SOL·LICITUD' : 'SOL·LICITUDS'} PER ENTRAR
                      </Text>
                      {requests[g.id].map(r => (
                        <View key={r.id} style={s.reqRow}>
                          <View style={s.avatar}><Text style={s.avatarTxt}>{r.alias.slice(0, 1).toUpperCase()}</Text></View>
                          <Text style={s.memberName} numberOfLines={1}>{r.alias}</Text>
                          <TouchableOpacity style={s.reqNo} onPress={() => resolveReq(r, false)} disabled={!!resolving}>
                            <IconX size={15} color={Colors.textMuted} />
                          </TouchableOpacity>
                          <TouchableOpacity style={s.reqYes} onPress={() => resolveReq(r, true)} disabled={!!resolving}>
                            {resolving === r.id ? <ActivityIndicator size="small" color="#fff" /> : <IconCheck size={15} color="#fff" />}
                          </TouchableOpacity>
                        </View>
                      ))}
                    </View>
                  )}

                  <TouchableOpacity style={s.leave} onPress={() => leave(g)}>
                    <IconLogout size={14} color={armLeave === g.id ? Colors.error : Colors.textMuted} />
                    <Text style={[s.leaveTxt, armLeave === g.id && { color: Colors.error }]}>
                      {armLeave === g.id ? 'Toca per confirmar' : 'Sortir del Torn'}
                    </Text>
                  </TouchableOpacity>
                  </>)}
                </View>
              );
                })}
              </View>
            ))}

            {/* Crear o entrar: a «afegir», o si encara no en tens cap */}
            {!searching && (addOnly || guardies.length === 0) && form}
            {!searching && (addOnly || guardies.length === 0) && actions}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: FitColors.background },
  nav:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, paddingTop: 4 },
  navBtn:      { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  navTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  navTitle:    { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },

  scroll: { padding: 16, gap: 12, paddingBottom: 40 },
  intro:  { fontFamily: 'Barlow-Regular', fontSize: 14, lineHeight: 20, color: Colors.textMuted },
  err:    { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.amber },

  card: {
    backgroundColor: FitColors.surface, borderRadius: 14, borderWidth: 1, borderColor: FitColors.border,
    padding: 14, gap: 10,
  },
  nameRow:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  parcRow:    { gap: 6 },
  foldSub:    { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  cardHead:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headIcon:   { width: 28, height: 28, borderRadius: 8, backgroundColor: alpha(Colors.orange, 0.12), alignItems: 'center', justifyContent: 'center' },
  parcChange: { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textMuted, textDecorationLine: 'underline' },
  reqBox:     { gap: 8, padding: 12, borderRadius: 12, backgroundColor: alpha(Colors.orange, 0.08), borderWidth: 1, borderColor: alpha(Colors.orange, 0.35) },
  reqRow:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
  reqNo:      { width: 36, height: 36, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  reqYes:     { width: 36, height: 36, borderRadius: 10, backgroundColor: Colors.orange, alignItems: 'center', justifyContent: 'center' },
  parcField:  { backgroundColor: Colors.surfaceSunken, borderRadius: 12, borderWidth: 1, borderColor: Colors.border },
  parcHint:   { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  nameEdit: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  iconBtn:  { width: 40, height: 40, borderRadius: 10, backgroundColor: Colors.surfaceSunken, alignItems: 'center', justifyContent: 'center' },
  smallAct:    { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 2 },
  smallActTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textMuted },
  memberActs:   { flexDirection: 'row', gap: 8, paddingLeft: 40, paddingTop: 6, paddingBottom: 4 },
  memberAct:    { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: Colors.surfaceSunken },
  memberActTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: FitColors.text },
  gName: { flexShrink: 1, fontFamily: 'BarlowCondensed-Bold', fontSize: 22, color: FitColors.text },
  codeRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  codeLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.textMuted },
  codeLine:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  code:      { fontFamily: 'BarlowCondensed-Bold', fontSize: 28, letterSpacing: 4, color: Colors.orange },
  shareBtn:  {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8,
    borderRadius: 10, backgroundColor: alpha(Colors.orange, 0.12),
  },
  shareTxt:  { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.orange },

  member:     { flexDirection: 'row', alignItems: 'center', gap: 10 },
  meRow:      { backgroundColor: alpha(Colors.blue, 0.14), borderRadius: 12, marginHorizontal: -8, paddingHorizontal: 8, paddingVertical: 6 },
  meAvatar:   { backgroundColor: Colors.blue },
  avatar:     { width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.surfaceSunken, alignItems: 'center', justifyContent: 'center' },
  avatarTxt:  { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: FitColors.text },
  memberName: { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },

  rankBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 12,
    borderRadius: 12, backgroundColor: alpha(Colors.orange, 0.1), borderWidth: 1, borderColor: alpha(Colors.orange, 0.35),
  },
  rankTxt: { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },
  leave:    { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 6, marginTop: 2 },
  leaveTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textMuted },

  actions:   { gap: 8 },
  action:    {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 13,
    borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: alpha(Colors.orange, 0.4),
  },
  actionTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.orange },

  formTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.textMuted },
  input: {
    fontFamily: 'Barlow-SemiBold', fontSize: 15, color: FitColors.text,
    backgroundColor: Colors.surfaceSunken, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 12,
    borderWidth: 1, borderColor: Colors.border, outlineStyle: 'none',
  } as any,
  inputCode: { fontFamily: 'BarlowCondensed-Bold', fontSize: 24, letterSpacing: 6, textAlign: 'center' },
  formRow:   { flexDirection: 'row', gap: 8 },
  primary:    { flex: 1, height: 46, borderRadius: 12, backgroundColor: Colors.orange, alignItems: 'center', justifyContent: 'center' },
  primaryTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 14, letterSpacing: 1.5, color: '#fff' },
  off:        { opacity: 0.35 },
  secondary:    { flex: 1, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.border },
  secondaryTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textMuted },
});
