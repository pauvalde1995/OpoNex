import { useEffect, useState, type ReactNode } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, Platform, ActivityIndicator } from 'react-native';
import { IconX, IconMinus, IconPlus, IconUser, IconMars, IconVenus, IconCake, IconAt, IconId, IconTrash } from '@tabler/icons-react-native';
import * as Haptics from 'expo-haptics';
import { Colors, alpha } from '@/core/theme/colors';
import { TextField } from '@/features/onboarding/components/TextField';
import { WheelPicker } from '@/features/study/components/WheelPicker';
import { hasAliasConflict, onAliasConflict, resolveAliasConflict, isAliasAvailable, deleteAccount } from '../services/authService';
import { ALIAS_MAX, NOM_MAX, COGNOMS_MAX, EDAT_MIN, EDAT_MAX, FETES_LABEL, type Genere, type OnboardingData, type OposicionsFetes } from '../services/authService';

// Edició del perfil des de Perfil (23/11/2026). Modals i no pantalles (regla 5):
// es canvia una cosa i es torna on eres.

const ACCENT = Colors.blue;

function Shell({ visible, title, onClose, children }: {
  visible: boolean; title: string; onClose: () => void; children: ReactNode;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        {/* el card consumeix el toc perquè no es tanqui en tocar a dins */}
        <Pressable style={s.card} onPress={() => {}}>
          <View style={s.header}>
            <Text style={s.title}>{title}</Text>
            <TouchableOpacity style={s.close} onPress={onClose} hitSlop={8} accessibilityLabel="Tancar">
              <IconX size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function SaveButton({ label, onPress, disabled, busy }: {
  label: string; onPress: () => void; disabled?: boolean; busy?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[s.confirm, (disabled || busy) && s.confirmOff]}
      onPress={onPress} disabled={disabled || busy} activeOpacity={0.85}
    >
      {busy ? <ActivityIndicator color={Colors.bgDark} /> : <Text style={s.confirmText}>{label}</Text>}
    </TouchableOpacity>
  );
}

const success = () => {
  if (Platform.OS !== 'web') void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
};

// ── Nom, gènere i edat ────────────────────────────────────────────────────────

export function EditProfileModal({ visible, info, onClose, onSave }: {
  visible: boolean;
  info: OnboardingData | null;
  onClose: () => void;
  // Retorna un missatge d'error (p. ex. nom agafat) o null si s'ha desat
  onSave: (patch: Pick<OnboardingData, 'alias' | 'nom' | 'cognoms' | 'genere' | 'edat'>) => Promise<string | null>;
}) {
  const [alias,  setAlias]  = useState('');
  const [nom,    setNom]    = useState('');
  const [cognoms, setCognoms] = useState('');
  const [genere, setGenere] = useState<Genere | null>(null);
  const [edat,   setEdat]   = useState('');
  const [error,  setError]  = useState<string | null>(null);
  const [busy,   setBusy]   = useState(false);

  useEffect(() => {
    if (!visible) return;
    setAlias(info?.alias ?? '');
    setNom(info?.nom ?? '');
    setCognoms(info?.cognoms ?? '');
    setGenere(info?.genere ?? null);
    setEdat(info?.edat ? String(info.edat) : '');
    setError(null); setBusy(false);
  }, [visible, info]);

  const edatNum = edat.trim() === '' ? null : Number(edat);
  const edatBad = edatNum !== null && (edatNum < EDAT_MIN || edatNum > EDAT_MAX);
  const canSave = nom.trim().length > 0 && cognoms.trim().length > 0 && alias.trim().length >= 2 && genere !== null && !edatBad;

  const save = async () => {
    if (!canSave || !genere) return;
    setBusy(true);
    const err = await onSave({ alias: alias.trim(), nom: nom.trim(), cognoms: cognoms.trim(), genere, edat: edatNum });
    setBusy(false);
    if (err) { setError(err); return; }
    success();
    onClose();
  };

  return (
    <Shell visible={visible} title="Editar perfil" onClose={onClose}>
      {/* Nom i cognoms: privats (Pau, 27/11/2026) */}
      <View style={s.nameRow}>
        <View style={[s.field, { flex: 1 }]}>
          <Text style={s.label}>Nom</Text>
          <TextField icon={c => <IconUser size={16} color={c} />} value={nom} onChangeText={setNom}
            maxLength={NOM_MAX} autoCapitalize="words" autoCorrect={false} />
        </View>
        <View style={[s.field, { flex: 1.3 }]}>
          <Text style={s.label}>Cognoms</Text>
          <TextField icon={c => <IconId size={16} color={c} />} value={cognoms} onChangeText={setCognoms}
            maxLength={COGNOMS_MAX} autoCapitalize="words" autoCorrect={false} />
        </View>
      </View>
      <Text style={[s.hint, { marginTop: -6 }]}>Privat: no el veu ningú més.</Text>

      <View style={s.field}>
        <Text style={s.label}>Nickname</Text>
        <TextField
          icon={c => <IconAt size={16} color={c} />}
          value={alias}
          onChangeText={t => { setAlias(t); setError(null); }}
          maxLength={ALIAS_MAX}
          autoCapitalize="words"
          autoCorrect={false}
          invalid={!!error}
        />
        {error ? <Text style={s.error}>{error}</Text>
          : <Text style={s.hint}>És l&apos;únic que veuen els altres.</Text>}
      </View>

      <View style={s.field}>
        <Text style={s.label}>Gènere</Text>
        <View style={s.genRow}>
          {([
            { g: 'H' as const, label: 'Home', Icon: IconMars },
            { g: 'M' as const, label: 'Dona', Icon: IconVenus },
          ]).map(({ g, label, Icon }) => {
            const on = genere === g;
            return (
              <TouchableOpacity key={g} style={[s.genBtn, on && s.genBtnOn]} onPress={() => setGenere(g)} activeOpacity={0.8}>
                <Icon size={14} color={on ? ACCENT : Colors.textMuted} />
                <Text style={[s.genText, on && s.genTextOn]}>{label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <Text style={s.hint}>Decideix quin barem de la prova física t&apos;aplica.</Text>
      </View>

      <View style={s.field}>
        <Text style={s.label}>Edat · opcional</Text>
        <TextField
          icon={c => <IconCake size={16} color={c} />}
          value={edat}
          onChangeText={t => setEdat(t.replace(/[^0-9]/g, ''))}
          keyboardType="number-pad"
          maxLength={2}
          invalid={edatBad}
        />
        {edatBad && <Text style={s.error}>Ha de ser entre {EDAT_MIN} i {EDAT_MAX} anys.</Text>}
      </View>

      <SaveButton label="Desar" onPress={() => void save()} disabled={!canSave} busy={busy} />
    </Shell>
  );
}

// ── Nickname agafat (02/12/2026, Pau) ─────────────────────────────────────────
// Viu al layout arrel: surt sol quan el perfil no s'ha pogut crear perquè algú
// altre ha agafat el nickname entre el registre i el primer cop que s'entra.
// Es pot tancar, però torna a sortir a la pròxima arrencada fins que es resol.

export function AliasConflictModal() {
  const [open,  setOpen]  = useState(false);
  const [alias, setAlias] = useState('');
  const [free,  setFree]  = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy,  setBusy]  = useState(false);

  useEffect(() => {
    void hasAliasConflict().then(setOpen);
    return onAliasConflict(setOpen);
  }, []);

  // Comprovació en directe, com a l'onboarding (400 ms després d'escriure)
  useEffect(() => {
    setFree(null);
    const a = alias.trim();
    if (a.length < 2) return;
    const t = setTimeout(() => { void isAliasAvailable(a).then(setFree); }, 400);
    return () => clearTimeout(t);
  }, [alias]);

  const save = async () => {
    setBusy(true);
    const err = await resolveAliasConflict(alias);
    setBusy(false);
    if (err) { setError(err); return; }
    success();
    setAlias('');
  };

  const taken = free === false;
  return (
    <Shell visible={open} title="Tria un altre nickname" onClose={() => setOpen(false)}>
      <Text style={s.hint}>
        Mentre confirmaves el correu, algú altre ha agafat el teu nickname. Tria&apos;n un de nou per acabar de crear el perfil.
      </Text>
      <View style={s.field}>
        <Text style={s.label}>Nickname</Text>
        <TextField
          icon={c => <IconAt size={16} color={c} />}
          value={alias}
          onChangeText={t => { setAlias(t); setError(null); }}
          maxLength={ALIAS_MAX}
          autoCapitalize="words"
          autoCorrect={false}
          invalid={!!error || taken}
        />
        {error ? <Text style={s.error}>{error}</Text>
          : taken ? <Text style={s.error}>Aquest nickname ja està agafat.</Text>
          : free ? <Text style={s.hint}>Disponible</Text>
          : <Text style={s.hint}>És l&apos;únic que veuen els altres.</Text>}
      </View>
      <SaveButton label="Desar" onPress={() => void save()} disabled={alias.trim().length < 2 || taken} busy={busy} />
    </Shell>
  );
}

// ── Objectiu setmanal (entrenaments o hores) ─────────────────────────────────

export function GoalModal({ visible, title, unit, value, min, max, accent, onClose, onSave }: {
  visible: boolean;
  title: string;
  unit: (n: number) => string;   // "4 entrenaments" · "15 h"
  value: number;
  min: number;
  max: number;
  accent: string;
  onClose: () => void;
  onSave: (n: number) => Promise<void>;
}) {
  const [n, setN]       = useState(value);
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (visible) { setN(value); setBusy(false); } }, [visible, value]);

  const save = async () => {
    setBusy(true);
    await onSave(n);
    setBusy(false);
    success();
    onClose();
  };

  return (
    <Shell visible={visible} title={title} onClose={onClose}>
      <View style={s.stepper}>
        <TouchableOpacity style={[s.stepBtn, n <= min && s.stepBtnOff]} onPress={() => setN(v => Math.max(min, v - 1))} disabled={n <= min} activeOpacity={0.8} accessibilityLabel="Menys">
          <IconMinus size={22} color={n <= min ? Colors.textMuted : Colors.textPrimary} />
        </TouchableOpacity>
        <View style={s.valueBox}>
          <Text style={[s.value, { color: accent }]}>{n}</Text>
          <Text style={s.valueUnit}>{unit(n)}</Text>
        </View>
        <TouchableOpacity style={[s.stepBtn, n >= max && s.stepBtnOff]} onPress={() => setN(v => Math.min(max, v + 1))} disabled={n >= max} activeOpacity={0.8} accessibilityLabel="Més">
          <IconPlus size={22} color={n >= max ? Colors.textMuted : Colors.textPrimary} />
        </TouchableOpacity>
      </View>
      <SaveButton label="Desar" onPress={() => void save()} disabled={n === value} busy={busy} />
    </Shell>
  );
}

// ── Data de la prova física ──────────────────────────────────────────────────
// Tres rodetes (dia · mes · any): la mateixa peça que el format del test, i
// sense dependre d'un selector de data natiu que no tenim instal·lat.

const MONTHS = ['gen.', 'febr.', 'març', 'abr.', 'maig', 'juny', 'jul.', 'ag.', 'set.', 'oct.', 'nov.', 'des.'];
const pad = (n: number) => String(n).padStart(2, '0');
const daysIn = (y: number, m: number) => new Date(y, m, 0).getDate();   // m 1–12

export function ExamDateModal({ visible, title, value, minDate, minLabel, accent, clearLabel, onClose, onSave }: {
  visible: boolean;
  title: string;
  value: string | null;          // 'YYYY-MM-DD'
  minDate: string;               // data mínima acceptada
  minLabel: string;              // "Ha de ser després de …"
  accent: string;
  clearLabel?: string;           // sense → no es pot esborrar (el teòric sempre en té)
  onClose: () => void;
  onSave: (iso: string | null) => Promise<void>;
}) {
  const y0 = Number(minDate.slice(0, 4));
  const YEARS = [y0, y0 + 1, y0 + 2].map(String);
  const [d, setD] = useState(1);
  const [m, setM] = useState(1);
  const [y, setY] = useState(y0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const base = value ?? minDate;
    setY(Number(base.slice(0, 4))); setM(Number(base.slice(5, 7))); setD(Number(base.slice(8, 10)));
    setBusy(false);
  }, [visible, value, minDate]);

  const maxD = daysIn(y, m);
  const day = Math.min(d, maxD);
  const iso = `${y}-${pad(m)}-${pad(day)}`;
  const tooEarly = iso < minDate;

  const save = async (v: string | null) => {
    setBusy(true);
    await onSave(v);
    setBusy(false);
    success();
    onClose();
  };

  return (
    <Shell visible={visible} title={title} onClose={onClose}>
      <View style={s.wheels}>
        <View style={s.wheelDay}>
          <WheelPicker value={String(day)} options={Array.from({ length: maxD }, (_, i) => String(i + 1))} onChange={v => setD(Number(v))} accent={accent} />
        </View>
        <View style={s.wheelMonth}>
          <WheelPicker value={MONTHS[m - 1]} options={MONTHS} onChange={v => setM(MONTHS.indexOf(v) + 1)} accent={accent} />
        </View>
        <View style={s.wheelYear}>
          <WheelPicker value={String(y)} options={YEARS} onChange={v => setY(Number(v))} accent={accent} />
        </View>
      </View>
      {tooEarly && <Text style={s.error}>{minLabel}</Text>}
      <SaveButton label="Desar" onPress={() => void save(iso)} disabled={tooEarly} busy={busy} />
      {value && clearLabel && (
        <TouchableOpacity onPress={() => void save(null)} style={s.clear} activeOpacity={0.7}>
          <Text style={s.clearText}>{clearLabel}</Text>
        </TouchableOpacity>
      )}
    </Shell>
  );
}

// ── Esborrar el compte (04/12/2026, Google Play i App Store) ──────────────────
// Irreversible: es demana escriure ESBORRAR perquè no passi per un toc distret.
const DELETE_WORD = 'ESBORRAR';

export function DeleteAccountModal({ visible, onClose, onDeleted }: {
  visible: boolean; onClose: () => void; onDeleted: () => void;
}) {
  const [word, setWord] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { if (visible) { setWord(''); setError(null); } }, [visible]);

  const confirm = async () => {
    setBusy(true);
    setError(null);
    const r = await deleteAccount();
    setBusy(false);
    if (r.status === 'error') { setError(r.message); return; }
    onClose();
    onDeleted();
  };

  return (
    <Shell visible={visible} title="Esborrar el compte" onClose={busy ? () => {} : onClose}>
      <Text style={s.body}>
        S&apos;esborraran el compte i totes les teves dades: perfil, marques, hores, tests, planificació i
        Torns. No es pot desfer.
      </Text>
      <Text style={s.hint}>
        Les respostes als tests es conserven de forma anònima, sense res que t&apos;identifiqui, per a les
        estadístiques de les preguntes.
      </Text>
      <View style={s.field}>
        <Text style={s.label}>Per confirmar-ho, escriu {DELETE_WORD}</Text>
        <TextField icon={c => <IconTrash size={16} color={c} />} value={word} onChangeText={setWord} placeholder={DELETE_WORD} autoCapitalize="characters" autoCorrect={false} />
      </View>
      {error && <Text style={s.error}>{error}</Text>}
      <TouchableOpacity
        style={[s.danger, (word.trim().toUpperCase() !== DELETE_WORD || busy) && s.confirmOff]}
        onPress={() => void confirm()} disabled={word.trim().toUpperCase() !== DELETE_WORD || busy} activeOpacity={0.85}
      >
        {busy ? <ActivityIndicator color={Colors.onError} /> : <Text style={s.dangerText}>Esborrar definitivament</Text>}
      </TouchableOpacity>
    </Shell>
  );
}

const s = StyleSheet.create({
  body:       { fontFamily: 'Barlow-Regular', fontSize: 14, lineHeight: 20, color: Colors.textSecondary },
  danger:     { backgroundColor: Colors.error, borderRadius: 14, paddingVertical: 15, alignItems: 'center' },
  dangerText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.onError },
  nameRow: { flexDirection: 'row', gap: 10 },
  wheels:     { flexDirection: 'row', gap: 8 },
  wheelDay:   { flex: 1 },
  wheelMonth: { flex: 1.3 },
  wheelYear:  { flex: 1.3 },
  clear:      { alignItems: 'center', paddingVertical: 4 },
  clearText:  { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textMuted },

  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card:     { width: '100%', maxWidth: 360, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 20, padding: 20, gap: 16 },

  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 16, color: Colors.textPrimary },
  close:  { width: 30, height: 30, alignItems: 'center', justifyContent: 'center', borderRadius: 9 },

  field: { gap: 6 },
  label: { fontFamily: 'Barlow-Medium', fontSize: 12, color: Colors.textMuted, letterSpacing: 0.4 },
  hint:  { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  error: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.error },

  genRow:    { flexDirection: 'row', gap: 8 },
  genBtn:    { flex: 1, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center', paddingVertical: 11, borderRadius: 12, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.bgDark },
  genBtnOn:  { borderColor: ACCENT, backgroundColor: alpha(ACCENT, 0.12) },
  genText:   { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textMuted },
  genTextOn: { color: ACCENT },

  stepper:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 4 },
  stepBtn:    { width: 56, height: 56, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.bgDark, alignItems: 'center', justifyContent: 'center' },
  stepBtnOff: { opacity: 0.4 },
  valueBox:   { alignItems: 'center', minWidth: 120 },
  value:      { fontFamily: 'BarlowCondensed-Bold', fontSize: 52, lineHeight: 56 },
  valueUnit:  { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textMuted },

  confirm:     { backgroundColor: ACCENT, borderRadius: 14, paddingVertical: 15, alignItems: 'center' },
  confirmOff:  { opacity: 0.45 },
  confirmText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.bgDark },
});

// ── Experiència (oposicions fetes) — editable des de Perfil (Pau, 27/11/2026) ─

export function ExperienceModal({ visible, value, onClose, onSave }: {
  visible: boolean;
  value: OposicionsFetes;
  onClose: () => void;
  onSave: (v: OposicionsFetes) => Promise<void>;
}) {
  const [v, setV]       = useState<OposicionsFetes>(value);
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (visible) { setV(value); setBusy(false); } }, [visible, value]);

  const save = async () => {
    setBusy(true);
    await onSave(v);
    setBusy(false);
    success();
    onClose();
  };

  return (
    <Shell visible={visible} title="Experiència" onClose={onClose}>
      <View style={{ gap: 8 }}>
        {([0, 1, 2] as const).map(o => {
          const on = v === o;
          return (
            <TouchableOpacity key={o} style={[s.genBtn, { flex: 0 }, on && s.genBtnOn]} onPress={() => setV(o)} activeOpacity={0.8}>
              <Text style={[s.genText, on && s.genTextOn]}>{FETES_LABEL[o]}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <SaveButton label="Desar" onPress={() => void save()} disabled={v === value} busy={busy} />
    </Shell>
  );
}
