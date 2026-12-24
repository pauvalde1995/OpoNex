import { useCallback, useState } from 'react';
import { BRAND_NAME, FONTS_OFICIALS } from '@/core/config';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  IconUser, IconChevronRight, IconClipboardCheck, IconTrash,
  IconCalendar, IconLogout,
  IconScale, IconLock, IconFileText, IconCookie, IconPencil, IconRun, IconExternalLink,
} from '@tabler/icons-react-native';
import { FitIcon, StudyIcon } from '@/features/onboarding/components/ServiceIcons';
import { Colors, alpha } from '@/core/theme/colors';
import { useRouter, useFocusEffect } from 'expo-router';
import {
  signOut, fitGoalOf, updateProfile, OPOSICIO_LABEL, FETES_LABEL,
  FIT_GOAL_MIN, FIT_GOAL_MAX, FIT_GOAL_DEFAULT, type OnboardingData,
} from '@/features/auth/services/authService';
import { HelmetIcon } from '@/shared/components/HelmetIcon';
import { useRank } from '@/features/rank/useRank';
import { RANKS } from '@/features/rank/rank';
import { RankModal } from '@/features/rank/components/RankModal';
import { EditProfileModal, GoalModal, ExamDateModal, ExperienceModal, DeleteAccountModal } from '@/features/auth/components/ProfileModals';
import {
  readPhysicalExamDate, savePhysicalExamDate, readTheoryExamDate, saveTheoryExamDate,
  fmtExamDate, todayIso, THEORY_EXAM_DEFAULT,
} from '@/shared/utils/examDates';
import { GOAL_MIN, GOAL_MAX, fmtDuration } from '@/features/study/hoursLog';
import { useUserInfo } from '@/features/auth/hooks/useUserInfo';
import { useStudyHours } from '@/features/study/hooks/useStudyHours';
import { useTestResults } from '@/features/study/hooks/useTestResults';
import { useFitSummary } from '@/features/fit/hooks/useFitSummary';
import { questionsStats } from '@/features/study/resultsLog';
import { NotificationsSection } from '@/features/notifications/components/NotificationsSection';

// 🔴 20/11/2026 — ja no hi ha cap USER inventat: tot surt del perfil del compte
// (`user:info`), del registre d'hores i del de tests. Sense perfil (p. ex. amb
// DEV_START = 'dashboard') es veu "—", mai un nom o una ratxa de mentida.

function Row({
  label, value, onPress, accent,
}: {
  label: string;
  value?: string;
  onPress?: () => void;
  accent?: string;
}) {
  return (
    <TouchableOpacity
      style={s.row}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <Text style={s.rowLabel}>{label}</Text>
      <View style={s.rowRight}>
        {value && <Text style={[s.rowValue, accent ? { color: accent } : {}]}>{value}</Text>}
        {onPress && <IconChevronRight size={14} color={Colors.textMuted} />}
      </View>
    </TouchableOpacity>
  );
}

export default function PerfilPage() {
  const router = useRouter();
  const loaded = useUserInfo();
  // Després d'editar es mostra el valor nou sense esperar a tornar a la pantalla
  const [edited, setEdited] = useState<OnboardingData | null>(null);
  const info = edited ?? loaded;
  const { log: hoursLog, goalHours, setGoal } = useStudyHours();
  const { totalSessions } = useFitSummary();

  const [editOpen,  setEditOpen]  = useState(false);
  const [expOpen,   setExpOpen]   = useState(false);
  const [goalOpen,  setGoalOpen]  = useState<'fit' | 'study' | null>(null);
  const [dateOpen,  setDateOpen]  = useState<'theory' | 'physical' | null>(null);
  const [physDate,  setPhysDate]  = useState<string | null>(null);
  const [theoryDate, setTheoryDate] = useState(THEORY_EXAM_DEFAULT);
  useFocusEffect(useCallback(() => {
    void readPhysicalExamDate().then(setPhysDate);
    void readTheoryExamDate().then(setTheoryDate);
  }, []));

  // Base si encara no hi ha perfil al dispositiu (p. ex. amb DEV_START)
  const fallback: OnboardingData = {
    alias: '', genere: 'H', edat: null, oposicio: 'bombers_gene',
    objectiuEstudi: goalHours, objectiuFit: FIT_GOAL_DEFAULT, oposicionsFetes: 0,
  };
  const save = async (patch: Partial<OnboardingData>): Promise<string | null> => {
    const r = await updateProfile(patch, info ?? fallback);
    if (!r.ok) return r.error;
    setEdited({ ...(info ?? fallback), ...patch });
    return null;
  };
  const { results } = useTestResults();
  // Totals des de sempre (Pau, 27/11/2026): sessions d'entrenament · preguntes · hores d'estudi
  const totalQuestions = questionsStats(results).total;
  const totalHours = hoursLog.reduce((a, e) => a + e.hours, 0);

  const name   = info?.alias ?? '—';
  // "Futur Bomber" només surt a l'inici de sessió (decisió de Pau, 23/11/2026)
  const handle = info ? OPOSICIO_LABEL[info.oposicio] : 'Sense perfil';

  // Cierra la sesión y vuelve al principio. `replace`: no tiene sentido poder
  // volver atrás a una app de la que acabas de salir.
  const { rank } = useRank();
  const [rankOpen, setRankOpen] = useState(false);
  const rankInfo = rank ? RANKS[rank.state.level] : null;

  const [deleteOpen, setDeleteOpen] = useState(false);

  const logout = async () => {
    await signOut();
    router.replace('/welcome');
  };

  return (
    <SafeAreaView style={s.root} edges={['top']}>

      <View style={s.header}>
        <View style={{ width: 52 }} />
        <View style={s.headerIcon}>
          <IconUser size={22} color={Colors.textSecondary} />
        </View>
        <View style={{ width: 52 }} />
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Avatar + nombre ── */}
        <View style={s.avatarSection}>
          {/* Casc = categoria (30/11/2026): color del rang i, sota el nom, el rang en petit.
              Tocar-lo obre els punts i el sistema, com a l'Inici */}
          <TouchableOpacity style={[s.avatar, rankInfo && { backgroundColor: alpha(rankInfo.color, 0.12) }]}
            onPress={() => rank && setRankOpen(true)} activeOpacity={0.75}>
            <HelmetIcon size={48} color={rankInfo?.color} />
          </TouchableOpacity>
          <Text style={s.userName}>{name.toUpperCase()}</Text>
          {rankInfo && <Text style={[s.rankLabel, { color: rankInfo.color }]}>{rankInfo.name}</Text>}
          {/* Nom real: només aquí, al teu perfil (privat). Sense nom → convida a posar-lo */}
          {info?.nom ? <Text style={s.userHandle}>{`${info.nom} ${info.cognoms ?? ''}`.trim()}</Text>
            : info ? <Text style={[s.userHandle, { color: Colors.amber }]}>Afegeix el teu nom i cognoms</Text> : null}
          <Text style={s.userHandle}>{handle}</Text>
          <TouchableOpacity style={s.editBtn} onPress={() => setEditOpen(true)} activeOpacity={0.75}>
            <IconPencil size={13} color={Colors.blue} />
            <Text style={s.editText}>Editar perfil</Text>
          </TouchableOpacity>
        </View>

        {/* Stats row */}
        <View style={s.statsRow}>
          <View style={s.statChip}>
            <View style={s.statIconRow}>
              <FitIcon size={12} color={Colors.orange} />
              <Text style={[s.statValue, { color: Colors.orange }]}>{totalSessions}</Text>
            </View>
            <Text style={s.statLabel}>{totalSessions === 1 ? 'sessió' : 'sessions'}</Text>
          </View>
          <View style={s.statDivider} />
          <View style={s.statChip}>
            <View style={s.statIconRow}>
              <IconClipboardCheck size={12} color={Colors.teal} />
              <Text style={[s.statValue, { color: Colors.teal }]}>{totalQuestions.toLocaleString('ca-ES')}</Text>
            </View>
            <Text style={s.statLabel}>preguntes</Text>
          </View>
          <View style={s.statDivider} />
          <View style={s.statChip}>
            <View style={s.statIconRow}>
              <StudyIcon size={12} color={Colors.teal} />
              <Text style={[s.statValue, { color: Colors.teal }]}>{totalHours > 0 ? fmtDuration(totalHours) : '0h'}</Text>
            </View>
            <Text style={s.statLabel}>d&apos;estudi</Text>
          </View>
        </View>

        {/* ── Oposición ── */}
        <Text style={s.sectionLabel}>OPOSICIÓ</Text>
        <View style={s.card}>
          <Row label="Cos"        value={info ? OPOSICIO_LABEL[info.oposicio] : '—'} />
          <View style={s.divider} />
          <Row label="Experiència" value={info ? FETES_LABEL[info.oposicionsFetes] : '—'}
            onPress={info ? () => setExpOpen(true) : undefined} />
          <View style={s.divider} />
          {/* Totes dues editables. Teòric en teal (Estudi), física en taronja (Fit) */}
          <TouchableOpacity style={s.row} onPress={() => setDateOpen('theory')} activeOpacity={0.7}>
            <View style={s.rowLabelRow}>
              <IconCalendar size={13} color={Colors.teal} />
              <Text style={s.rowLabel}>Examen teòric</Text>
            </View>
            <View style={s.rowRight}>
              <Text style={[s.rowValue, { color: Colors.teal }]}>{fmtExamDate(theoryDate)}</Text>
              <IconChevronRight size={14} color={Colors.textMuted} />
            </View>
          </TouchableOpacity>
          <View style={s.divider} />
          <TouchableOpacity style={s.row} onPress={() => setDateOpen('physical')} activeOpacity={0.7}>
            <View style={s.rowLabelRow}>
              <IconRun size={13} color={Colors.orange} />
              <Text style={s.rowLabel}>Prova física</Text>
            </View>
            <View style={s.rowRight}>
              <Text style={[s.rowValue, { color: physDate ? Colors.orange : Colors.textMuted }]}>
                {physDate ? fmtExamDate(physDate) : 'Per confirmar'}
              </Text>
              <IconChevronRight size={14} color={Colors.textMuted} />
            </View>
          </TouchableOpacity>
        </View>

        {/* ── Objetivos ── */}
        <Text style={s.sectionLabel}>OBJECTIUS SETMANALS</Text>
        <View style={s.card}>
          <TouchableOpacity style={s.row} onPress={() => setGoalOpen('fit')} activeOpacity={0.7}>
            <View style={s.rowLabelRow}>
              <FitIcon size={13} color={Colors.orange} />
              <Text style={s.rowLabel}>Entrenament</Text>
            </View>
            <View style={s.rowRight}>
              <Text style={[s.rowValue, { color: Colors.orange }]}>{info ? `${fitGoalOf(info)} / setm.` : '—'}</Text>
              <IconChevronRight size={14} color={Colors.textMuted} />
            </View>
          </TouchableOpacity>
          <View style={s.divider} />
          <TouchableOpacity style={s.row} onPress={() => setGoalOpen('study')} activeOpacity={0.7}>
            <View style={s.rowLabelRow}>
              <StudyIcon size={13} color={Colors.teal} />
              <Text style={s.rowLabel}>Estudi</Text>
            </View>
            <View style={s.rowRight}>
              <Text style={[s.rowValue, { color: Colors.teal }]}>{goalHours}h</Text>
              <IconChevronRight size={14} color={Colors.textMuted} />
            </View>
          </TouchableOpacity>
        </View>

        {/* ── Notificacions (10/12/2026) ── */}
        <Text style={s.sectionLabel}>NOTIFICACIONS</Text>
        <NotificationsSection cardStyle={s.card} dividerStyle={s.divider} />

        {/* ── Configuración ── */}
        <Text style={s.sectionLabel}>CONFIGURACIÓ</Text>
        <View style={s.card}>
          <TouchableOpacity style={s.logoutRow} activeOpacity={0.7} onPress={() => void logout()}>
            <IconLogout size={14} color={Colors.error} />
            <Text style={s.logoutText}>Tancar sessió</Text>
          </TouchableOpacity>
          <View style={s.divider} />
          {/* Obligatori a Google Play i l'App Store (04/12/2026) */}
          <TouchableOpacity style={s.logoutRow} activeOpacity={0.7} onPress={() => setDeleteOpen(true)}>
            <IconTrash size={14} color={Colors.textMuted} />
            <Text style={s.deleteText}>Esborrar el compte</Text>
          </TouchableOpacity>
        </View>

        {/* ── Legal ── */}
        {/* Obligatorio por LSSI + GDPR para operar en España */}
        <Text style={s.sectionLabel}>LEGAL</Text>
        <View style={s.card}>
          <TouchableOpacity style={s.legalRow} activeOpacity={0.7} onPress={() => router.push({ pathname: '/legal', params: { doc: 'avis' } })}>
            <View style={s.rowLabelRow}>
              <IconScale size={13} color={Colors.textMuted} />
              <Text style={s.rowLabel}>Avís Legal</Text>
            </View>
            <IconChevronRight size={14} color={Colors.textMuted} />
          </TouchableOpacity>
          <View style={s.divider} />
          <TouchableOpacity style={s.legalRow} activeOpacity={0.7} onPress={() => router.push({ pathname: '/legal', params: { doc: 'privacitat' } })}>
            <View style={s.rowLabelRow}>
              <IconLock size={13} color={Colors.textMuted} />
              <Text style={s.rowLabel}>Política de Privacitat</Text>
            </View>
            <IconChevronRight size={14} color={Colors.textMuted} />
          </TouchableOpacity>
          <View style={s.divider} />
          <TouchableOpacity style={s.legalRow} activeOpacity={0.7} onPress={() => router.push({ pathname: '/legal', params: { doc: 'termes' } })}>
            <View style={s.rowLabelRow}>
              <IconFileText size={13} color={Colors.textMuted} />
              <Text style={s.rowLabel}>Termes i Condicions</Text>
            </View>
            <IconChevronRight size={14} color={Colors.textMuted} />
          </TouchableOpacity>
          <View style={s.divider} />
          <TouchableOpacity style={s.legalRow} activeOpacity={0.7} onPress={() => router.push({ pathname: '/legal', params: { doc: 'cookies' } })}>
            <View style={s.rowLabelRow}>
              <IconCookie size={13} color={Colors.textMuted} />
              <Text style={s.rowLabel}>Política de Cookies</Text>
            </View>
            <IconChevronRight size={14} color={Colors.textMuted} />
          </TouchableOpacity>
          {/* 24/12/2026: fonts oficials, exigides per Google Play (afirmacions enganyoses) */}
          {FONTS_OFICIALS.map(f => (
            <View key={f.url}>
              <View style={s.divider} />
              <TouchableOpacity style={s.legalRow} activeOpacity={0.7} onPress={() => Linking.openURL(f.url)}>
                <View style={s.rowLabelRow}>
                  <IconExternalLink size={13} color={Colors.textMuted} />
                  <Text style={s.rowLabel}>{f.label}</Text>
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </View>
        <Text style={s.disclaimer}>
          {BRAND_NAME} no representa cap entitat pública ni té cap vinculació amb la Generalitat de Catalunya ni amb el cos de Bombers. La informació oficial és la de la convocatòria i el DOGC.
        </Text>

        {/* Versión app */}
        <View style={s.versionBlock}>
          <Text style={s.versionText}>{BRAND_NAME} · v1.0.0</Text>
          <Text style={s.versionSub}>© 2026 {BRAND_NAME}. Tots els drets reservats.</Text>
        </View>

      </ScrollView>

      <ExperienceModal
        visible={expOpen} value={info?.oposicionsFetes ?? 0}
        onClose={() => setExpOpen(false)}
        onSave={async v => { await save({ oposicionsFetes: v }); }}
      />
      <EditProfileModal
        visible={editOpen} info={info}
        onClose={() => setEditOpen(false)}
        onSave={save}
      />
      <GoalModal
        visible={goalOpen === 'fit'} title="Objectiu d'entrenament"
        value={fitGoalOf(info ?? fallback)} min={FIT_GOAL_MIN} max={FIT_GOAL_MAX}
        unit={n => (n === 1 ? 'entrenament / setm.' : 'entrenaments / setm.')}
        accent={Colors.orange}
        onClose={() => setGoalOpen(null)}
        onSave={async n => { await save({ objectiuFit: n }); }}
      />
      <GoalModal
        visible={goalOpen === 'study'} title="Objectiu d'estudi"
        value={goalHours} min={GOAL_MIN} max={GOAL_MAX}
        unit={() => 'hores / setm.'}
        accent={Colors.teal}
        onClose={() => setGoalOpen(null)}
        // setGoal actualitza Estudi a l'instant; updateProfile ho puja al compte
        onSave={async n => { await setGoal(n); await save({ objectiuEstudi: n }); }}
      />
      <ExamDateModal
        visible={dateOpen === 'theory'} title="Data de l'examen teòric"
        value={theoryDate} minDate={todayIso()} minLabel="Ha de ser a partir d'avui."
        accent={Colors.teal}
        onClose={() => setDateOpen(null)}
        onSave={async iso => { if (iso) { await saveTheoryExamDate(iso); setTheoryDate(iso); } }}
      />
      <ExamDateModal
        visible={dateOpen === 'physical'} title="Data de la prova física"
        value={physDate} minDate={theoryDate} minLabel="Ha de ser després de l'examen teòric."
        accent={Colors.orange} clearLabel="Encara no la sé"
        onClose={() => setDateOpen(null)}
        onSave={async iso => { await savePhysicalExamDate(iso); setPhysDate(iso); }}
      />
      {rank && <RankModal visible={rankOpen} onClose={() => setRankOpen(false)} rank={rank} />}
      <DeleteAccountModal visible={deleteOpen} onClose={() => setDeleteOpen(false)} onDeleted={() => router.replace('/welcome')} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  editBtn:  { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 10, backgroundColor: alpha(Colors.blue, 0.12) },
  editText: { fontFamily: 'Barlow-SemiBold', fontSize: 12.5, color: Colors.blue },
  root:         { flex: 1, backgroundColor: Colors.bgDark },
  scroll:       { paddingHorizontal: 16, paddingBottom: 40, gap: 6 },
  sectionLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.textMuted, paddingHorizontal: 4, paddingTop: 10, paddingBottom: 4 },

  header:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 4, paddingHorizontal: 16, paddingTop: 8 },
  headerIcon: { width: 42, height: 42, borderRadius: 13, backgroundColor: 'rgba(202,240,248,0.06)', alignItems: 'center', justifyContent: 'center' },

  avatarSection: { alignItems: 'center', paddingVertical: 8, gap: 8 },
  avatar:        { width: 72, height: 72, borderRadius: 22, backgroundColor: alpha(Colors.blue, 0.15), borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  userName:      { fontFamily: 'BarlowCondensed-Bold', fontSize: 26, color: Colors.textPrimary, letterSpacing: 1 },
  rankLabel:     { fontFamily: 'Barlow-SemiBold', fontSize: 12, letterSpacing: 1, marginTop: -2 },
  userHandle:    { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },

  statsRow:    { flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, paddingVertical: 14 },
  statChip:    { flex: 1, alignItems: 'center', gap: 4 },
  statIconRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statValue:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 22, color: Colors.textPrimary, lineHeight: 24 },
  statLabel:   { fontFamily: 'Barlow-Regular', fontSize: 9, color: Colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 },
  statDivider: { width: 1, backgroundColor: Colors.border },

  card:    { backgroundColor: Colors.surface, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 14, paddingVertical: 4 },
  divider: { height: 1, backgroundColor: Colors.divider },

  row:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 13 },
  rowLabelRow:  { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowLabel:     { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textSecondary },
  rowRight:     { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rowValue:     { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textPrimary },


  logoutRow:  { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 13 },
  logoutText: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.error },
  deleteText: { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textMuted },

  legalRow:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 13 },

  versionBlock: { alignItems: 'center', gap: 4, paddingTop: 12, paddingBottom: 8 },
  versionText:  { fontFamily: 'Barlow-SemiBold', fontSize: 10, color: Colors.textVeryMuted, letterSpacing: 1 },
  disclaimer:   { fontFamily: 'Barlow-Regular', fontSize: 11, lineHeight: 15, color: Colors.textMuted, marginTop: 8, paddingHorizontal: 4 },
  versionSub:   { fontFamily: 'Barlow-Regular', fontSize: 9, color: Colors.textVeryMuted },
});
