import { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Pressable,
  ScrollView, Animated, Easing, ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import {
  IconUser, IconMail, IconLock, IconAt, IconId,
  IconFlame, IconShield,
  IconCake, IconMars, IconVenus,
  IconStar, IconShieldHalf, IconMedal,
  IconCheck, IconMailCheck,
} from '@tabler/icons-react-native';
import { RangeSlider } from '@/shared/components/RangeSlider';

import { Colors, alpha } from '@/core/theme/colors';
import { INTRO_END, Rise, useWordmarkIntro } from '@/features/onboarding/components/SplashIntro';
import { Starfield } from '@/features/onboarding/components/Starfield';
import { FitIcon, StudyIcon, ConnectIcon } from '@/features/onboarding/components/ServiceIcons';
import { OnboardingNav } from '@/features/onboarding/components/OnboardingNav';
import { TextField } from '@/features/onboarding/components/TextField';
import { commitAutofill } from '../../modules/timer-notification';
import {
  signUp, isValidEmail, isAliasAvailable, FIT_GOAL_MIN, FIT_GOAL_MAX, FIT_GOAL_DEFAULT,
  isAliasOffensive, ALIAS_MIN, ALIAS_MAX, NOM_MAX, COGNOMS_MAX, EDAT_MIN, EDAT_MAX, PASSWORD_MIN,
  type Genere, type OposicionsFetes, type OnboardingData,
} from '@/features/auth/services/authService';

// Onboarding (20/11/2026): ya no es una maqueta. Los campos se pueden escribir
// y al final se crea una CUENTA de verdad (Supabase Auth) con el perfil.
//
// Orden: lo que personaliza primero, el registro AL FINAL. Pedir correo y
// contraseña antes de enseñar nada es donde más gente abandona; a esas alturas
// ya ha invertido un minuto y sabe para qué se registra.
//
// ❌ Fuera: altura y peso (datos de salud según el RGPD; la app no los usa) y
// el paso de convocatoria (la fecha ya se sabe: 30/01/2027).

const TOTAL_STEPS = 4;   // barras de progreso: oposició · perfil · objectius · compte

// ─── Primitivos compartidos ───────────────────────────────────────────────────

function BtnPrimary({
  label,
  onPress,
  disabled = false,
  loading = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}) {
  if (disabled) {
    return (
      <View style={sh.btnDisabled}>
        <Text style={sh.btnDisabledText}>{label}</Text>
      </View>
    );
  }
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.75} style={sh.btnPrimary} disabled={loading}>
      {loading
        ? <ActivityIndicator color={Colors.bgDark} />
        : <Text style={sh.btnText}>{label}</Text>}
    </TouchableOpacity>
  );
}

function FieldLabel({ children }: { children: string }) {
  return <Text style={sh.fieldLabel}>{children}</Text>;
}

// Envuelve cada paso: nav + scroll + botón pegado al fondo
function StepShell({
  step, maxStep, onBack, onForward,
  ctaLabel, onCta, ctaDisabled = false, ctaLoading = false,
  children,
}: StepProps & { ctaLabel: string; ctaLoading?: boolean; children: React.ReactNode }) {
  return (
    <View style={styles.stepContainer}>
      <OnboardingNav
        step={step}
        totalSteps={TOTAL_STEPS}
        onBack={onBack}
        onForward={onForward}
        canGoForward={maxStep > step}
      />
      <ScrollView
        style={sh.fill}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
      <View style={styles.stickyFooter}>
        <BtnPrimary label={ctaLabel} onPress={onCta} disabled={ctaDisabled} loading={ctaLoading} />
      </View>
    </View>
  );
}

// ─── PASO 0: SPLASH ──────────────────────────────────────────────────────────

function SplashStep({ onNext, onLogin }: { onNext: () => void; onLogin: () => void }) {
  const intro = useWordmarkIntro(52);
  return (
    <SafeAreaView style={styles.splashRoot} edges={['top', 'bottom']}>
      {/* L'univers de la web de fons + entrada dinàmica (Pau, 18/12/2026) */}
      <Starfield />

      {/* Hero — flex:1, centrado verticalmente */}
      <View style={styles.splashHero}>
        {/* La V es dibuixa gran i vola fins al logotip (ja no hi ha el símbol a sobre) */}
        <View style={{ marginBottom: 20 }}>{intro.logo}</View>
        <Rise delay={INTRO_END}>
        <View style={styles.subtitleRow}>
          {/* Els dos punts del mateix color (Pau, 18/12/2026) */}
          <View style={styles.dot} />
          <Text style={styles.subtitleText}>ACONSEGUEIX LA TEVA PLAÇA</Text>
          <View style={styles.dot} />
        </View>
        </Rise>
      </View>

      <Rise delay={INTRO_END + 300}>

      {/* Servicios */}
      <View style={styles.servicesRow}>
        {([
          { Icon: FitIcon,     label: 'Fit'     },
          { Icon: StudyIcon,   label: 'Estudi'  },
          { Icon: ConnectIcon, label: 'Connect' },
        ] as const).map(({ Icon, label }) => (
          <View key={label} style={styles.serviceItem}>
            <Icon size={22} />
            <Text style={styles.serviceLabel}>{label}</Text>
          </View>
        ))}
      </View>

      {/* Botón principal */}
      <Pressable
        style={({ pressed }) => [styles.splashBtn, pressed && styles.splashBtnPressed]}
        onPress={onNext}
      >
        <Text style={styles.splashBtnText}>Comença la teva preparació</Text>
      </Pressable>

      {/* Link login */}
      <Text style={styles.splashLoginText}>
        {'Ja tens compte? '}
        <Text style={styles.splashLoginLink} onPress={onLogin}>Inicia sessió</Text>
      </Text>
      </Rise>

      {intro.overlay}
    </SafeAreaView>
  );
}

// ─── PASO 1: OPOSICIÓN ───────────────────────────────────────────────────────

function OposicionStep(props: StepProps) {
  // Solo hay una: Bombers de la Generalitat. Mossos se enseña bloqueado para que
  // se vea hacia dónde va la app, pero no se puede elegir.
  return (
    <StepShell {...props} ctaLabel="Continuar">
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          A quina{' '}
          <Text style={styles.headerAccent}>oposició</Text>
          {'\n'}et presentes?
        </Text>
        <Text style={styles.headerSub}>Personalitzem la teva preparació segons el cos</Text>
      </View>

      <View style={styles.cuerpos}>
        <View style={[styles.cuerpoCard, styles.cuerpoCardSelected]}>
          <View style={[styles.cuerpoIcon, styles.bomberosBg]}>
            <IconFlame size={26} color={Colors.orange} />
          </View>
          <View style={styles.cuerpoInfo}>
            <Text style={styles.cuerpoName}>Bombers de la Generalitat</Text>
            <Text style={styles.cuerpoDesc}>Prova física i temari oficial 2026</Text>
          </View>
          <View style={[styles.cuerpoCheck, styles.cuerpoCheckSelected]}>
            <IconCheck size={13} color={Colors.bgDark} />
          </View>
        </View>

        <View style={[styles.cuerpoCard, styles.cuerpoCardLocked]}>
          <View style={[styles.cuerpoIcon, styles.mossosBg]}>
            <IconShield size={26} color={Colors.blue} />
          </View>
          <View style={styles.cuerpoInfo}>
            <Text style={styles.cuerpoName}>Mossos d&apos;Esquadra</Text>
            <Text style={styles.cuerpoDesc}>Prova física i temari oficial</Text>
            {/* Bloquejat: l'etiqueta va sota el text (abans es sobreposava al cercle) */}
            <View style={styles.badgeSoon}>
              <Text style={styles.badgeSoonText}>Properament</Text>
            </View>
          </View>
        </View>
      </View>
    </StepShell>
  );
}

// ─── PASO 2: PERFIL ──────────────────────────────────────────────────────────

function aliasOk(a: string)  { const t = a.trim(); return t.length >= ALIAS_MIN && t.length <= ALIAS_MAX; }
function parseEdat(e: string): number | null { const n = parseInt(e, 10); return Number.isFinite(n) ? n : null; }
function edatOk(e: string)   { if (!e.trim()) return true; const n = parseEdat(e); return n !== null && n >= EDAT_MIN && n <= EDAT_MAX; }

// Estat del nom: 'checking' mentre es pregunta a la BD; 'unknown' = sense
// resposta (sense xarxa) → no bloqueja, l'índex únic té l'última paraula.
type AliasState = 'idle' | 'checking' | 'free' | 'taken' | 'unknown' | 'offensive';

function PerfilStep(props: StepProps & {
  aliasState: AliasState;
  alias: string; setAlias: (v: string) => void;
  nom: string; setNom: (v: string) => void;
  cognoms: string; setCognoms: (v: string) => void;
  edat: string; setEdat: (v: string) => void;
  genere: Genere | null; setGenere: (g: Genere) => void;
}) {
  const { alias, setAlias, nom, setNom, cognoms, setCognoms, edat, setEdat, genere, setGenere, aliasState } = props;
  // L'error surt en SORTIR del camp: escrivint "28", el "2" no és cap error.
  const [edatTouched, setEdatTouched] = useState(false);
  const edatBad = edatTouched && edat.trim() !== '' && !edatOk(edat);

  return (
    <StepShell {...props} ctaLabel="Continuar">
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          El teu <Text style={styles.headerAccent}>perfil</Text>
        </Text>
        <Text style={styles.headerSub}>Explica&apos;ns una mica sobre tu</Text>
      </View>

      <View style={styles.form}>
        {/* Nom i cognoms: privats, només els veu l'usuari (Pau, 27/11/2026) */}
        <View style={styles.nameRow}>
          <View style={[sh.field, { flex: 1 }]}>
            <FieldLabel>Nom</FieldLabel>
            <TextField
              icon={c => <IconUser size={16} color={c} />}
              placeholder="Nom"
              value={nom}
              onChangeText={setNom}
              maxLength={NOM_MAX}
              autoCapitalize="words"
              autoCorrect={false}
              textContentType="givenName"
            />
          </View>
          <View style={[sh.field, { flex: 1.3 }]}>
            <FieldLabel>Cognoms</FieldLabel>
            <TextField
              icon={c => <IconId size={16} color={c} />}
              placeholder="Cognoms"
              value={cognoms}
              onChangeText={setCognoms}
              maxLength={COGNOMS_MAX}
              autoCapitalize="words"
              autoCorrect={false}
              textContentType="familyName"
            />
          </View>
        </View>
        <Text style={[styles.fieldHint, { marginTop: -8 }]}>Privat: no el veu ningú més.</Text>

        <View style={sh.field}>
          <FieldLabel>Nickname</FieldLabel>
          <TextField
            icon={c => <IconAt size={16} color={c} />}
            placeholder="Com et veuran els altres"
            value={alias}
            onChangeText={setAlias}
            maxLength={ALIAS_MAX}
            autoCapitalize="words"
            autoCorrect={false}
            textContentType="nickname"
            invalid={aliasState === 'taken' || aliasState === 'offensive'}
          />
          {aliasState === 'offensive' && <Text style={styles.fieldError}>Aquest nom no està permès. Tria&apos;n un altre.</Text>}
          {aliasState === 'taken' && <Text style={styles.fieldError}>Aquest nom ja està agafat. Prova&apos;n un altre.</Text>}
          {aliasState === 'free' && <Text style={styles.fieldOk}>Disponible</Text>}
          {aliasState === 'checking' && <Text style={styles.fieldHint}>Comprovant…</Text>}
          {(aliasState === 'idle' || aliasState === 'unknown') && (
            <Text style={styles.fieldHint}>És l&apos;únic que veuen els altres (rànquing, Torn).</Text>
          )}
        </View>

        <View style={sh.field}>
          <FieldLabel>Gènere</FieldLabel>
          <View style={styles.generoRow}>
            {([
              { g: 'H' as const, label: 'Home', Icon: IconMars },
              { g: 'M' as const, label: 'Dona', Icon: IconVenus },
            ]).map(({ g, label, Icon }) => {
              const active = genere === g;
              return (
                <TouchableOpacity
                  key={g}
                  style={[styles.generoBtn, active && styles.generoBtnActive]}
                  onPress={() => setGenere(g)}
                >
                  <Icon size={14} color={active ? Colors.blue : Colors.textMuted} />
                  <Text style={[styles.generoBtnText, active && styles.generoBtnTextActive]}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          {/* Sin esto la pregunta parece gratuita: es lo que decide el barem */}
          <Text style={styles.fieldHint}>Decideix quin barem de la prova física t&apos;aplica (bases 81/26).</Text>
        </View>

        <View style={sh.field}>
          <FieldLabel>Edat · opcional</FieldLabel>
          <TextField
            icon={c => <IconCake size={16} color={c} />}
            placeholder="28"
            value={edat}
            onChangeText={t => setEdat(t.replace(/[^0-9]/g, ''))}
            onFocus={() => setEdatTouched(false)}
            onBlur={() => setEdatTouched(true)}
            keyboardType="number-pad"
            maxLength={2}
            invalid={edatBad}
          />
          {edatBad && <Text style={styles.fieldError}>Ha de ser entre {EDAT_MIN} i {EDAT_MAX} anys.</Text>}
        </View>
      </View>
    </StepShell>
  );
}

// ─── PASO 3: OBJETIVOS ───────────────────────────────────────────────────────

function ObjetivosStep(props: StepProps & {
  trainH: number; setTrainH: (n: number) => void;
  studyH: number; setStudyH: (n: number) => void;
  level: OposicionsFetes; setLevel: (l: OposicionsFetes) => void;
}) {
  const { trainH, setTrainH, studyH, setStudyH, level, setLevel } = props;

  return (
    <StepShell {...props} ctaLabel="Continuar">
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Els teus <Text style={styles.headerAccent}>objectius</Text>
        </Text>
        <Text style={styles.headerSub}>Organitzem la teva preparació a mida</Text>
      </View>

      <View style={sh.field}>
        <FieldLabel>Entrenaments / setmana</FieldLabel>
        <View style={styles.sliderCard}>
          <View style={styles.sliderTop}>
            <Text style={styles.sliderSubLabel}>Entrenaments</Text>
            <Text style={[styles.sliderValue, { color: Colors.orange }]}>{trainH}</Text>
          </View>
          <RangeSlider
            style={styles.slider}
            minimumValue={FIT_GOAL_MIN} maximumValue={FIT_GOAL_MAX} step={1} value={trainH}
            onValueChange={setTrainH}
            minimumTrackTintColor={Colors.orange}
            maximumTrackTintColor={Colors.border}
            thumbTintColor={Colors.orange}
          />
          <View style={styles.sliderRange}>
            <Text style={styles.sliderRangeText}>{FIT_GOAL_MIN}</Text>
            <Text style={styles.sliderRangeText}>{FIT_GOAL_MAX}</Text>
          </View>
        </View>
        {/* Entrenaments i no hores: Fit encara no registra hores. Fins a 14 perquè
            es pot entrenar més d'un cop al dia (Pau, 03/12/2026) */}
        <Text style={styles.fieldHint}>Quants entrenaments vols fer a la setmana (pots fer-ne més d&apos;un al dia). El pots canviar quan vulguis.</Text>
      </View>

      <View style={sh.field}>
        <FieldLabel>Hores d&apos;estudi / setmana</FieldLabel>
        <View style={styles.sliderCard}>
          <View style={styles.sliderTop}>
            <Text style={styles.sliderSubLabel}>Hores</Text>
            <Text style={[styles.sliderValue, { color: Colors.teal }]}>{studyH}h</Text>
          </View>
          <RangeSlider
            style={styles.slider}
            minimumValue={1} maximumValue={40} step={1} value={studyH}
            onValueChange={setStudyH}
            minimumTrackTintColor={Colors.teal}
            maximumTrackTintColor={Colors.border}
            thumbTintColor={Colors.teal}
          />
          <View style={styles.sliderRange}>
            <Text style={styles.sliderRangeText}>1h</Text>
            <Text style={styles.sliderRangeText}>40h</Text>
          </View>
        </View>
        <Text style={styles.fieldHint}>És l&apos;objectiu setmanal d&apos;Estudi. El pots canviar quan vulguis.</Text>
      </View>

      <View style={sh.field}>
        <FieldLabel>Oposicions fetes</FieldLabel>
        <View style={styles.levelCards}>
          {([
            { id: 0 as const, Icon: IconStar,       num: '0',   label: 'Primera' },
            { id: 1 as const, Icon: IconShieldHalf, num: '1-2', label: 'Amb experiència' },
            { id: 2 as const, Icon: IconMedal,      num: '>2',  label: 'Veterà' },
          ] as const).map(({ id, Icon, num, label }) => {
            const active = level === id;
            return (
              <TouchableOpacity
                key={id}
                style={[styles.levelCard, active && styles.levelCardActive]}
                onPress={() => setLevel(id)}
                activeOpacity={0.85}
              >
                <Icon size={22} color={active ? Colors.blue : Colors.textMuted} />
                <Text style={[styles.levelNum, active && styles.levelNumActive]}>{num}</Text>
                <Text style={[styles.levelLabel, active && styles.levelLabelActive]}>{label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </StepShell>
  );
}

// ─── PASO 4: REGISTRO ────────────────────────────────────────────────────────

function RegistroStep(props: StepProps & {
  alias: string;
  onSubmit: (email: string, password: string) => Promise<void>;
  error: string | null;
  loading: boolean;
}) {
  const { alias, onSubmit, error, loading } = props;
  const router = useRouter();   // enllaços als textos legals: /legal es posa a sobre i torna aquí
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailBad = touched.email && !isValidEmail(email);
  const passBad  = touched.password && password.length < PASSWORD_MIN;
  const ready    = isValidEmail(email) && password.length >= PASSWORD_MIN;

  return (
    <StepShell
      {...props}
      ctaLabel="Crear compte"
      ctaDisabled={!ready}
      ctaLoading={loading}
      onCta={() => void onSubmit(email, password)}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Crea el teu{' '}
          <Text style={styles.headerAccent}>compte</Text>
        </Text>
        <Text style={styles.headerSub}>
          {alias.trim() ? `${alias.trim()}, ` : ''}així no perds el teu progrés si canvies de mòbil
        </Text>
      </View>

      <View style={styles.form}>
        <View style={sh.field}>
          <FieldLabel>Correu electrònic</FieldLabel>
          <TextField
            icon={c => <IconMail size={16} color={c} />}
            placeholder="tu@correu.com"
            value={email}
            onChangeText={setEmail}
            onBlur={() => setTouched(t => ({ ...t, email: true }))}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            // iOS: «username» (no «emailAddress») perquè el clauer associï el correu a la contrasenya
            textContentType="username"
            invalid={emailBad}
          />
          {emailBad && <Text style={styles.fieldError}>Aquest correu no sembla vàlid.</Text>}
        </View>
        <View style={sh.field}>
          <FieldLabel>Contrasenya</FieldLabel>
          <TextField
            icon={c => <IconLock size={16} color={c} />}
            placeholder={`Mínim ${PASSWORD_MIN} caràcters`}
            value={password}
            onChangeText={setPassword}
            onBlur={() => setTouched(t => ({ ...t, password: true }))}
            password
            autoCapitalize="none"
            autoComplete="new-password"
            textContentType="newPassword"
            invalid={passBad}
          />
          {passBad && <Text style={styles.fieldError}>Ha de tenir com a mínim {PASSWORD_MIN} caràcters.</Text>}
          {!passBad && <Text style={styles.fieldHint}>Desa-la o apunta-la: {"la necessitaràs per entrar des d'un altre mòbil."}</Text>}
        </View>

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorBoxText}>{error}</Text>
          </View>
        )}

        <Text style={styles.terms}>
          En registrar-te acceptes els{' '}
          <Text style={styles.termsLink} onPress={() => router.push({ pathname: '/legal', params: { doc: 'termes' } })}>Termes d&apos;ús</Text>
          {'\n'}i la <Text style={styles.termsLink} onPress={() => router.push({ pathname: '/legal', params: { doc: 'privacitat' } })}>Política de privacitat</Text>
        </Text>
      </View>
    </StepShell>
  );
}

// Compte creat però Supabase demana confirmar el correu abans de deixar entrar.
function ConfirmEmailStep({ onLogin }: { onLogin: () => void }) {
  return (
    <View style={styles.buildingContainer}>
      <IconMailCheck size={56} color={Colors.blue} />
      <Text style={styles.buildingTitle}>Confirma el{'\n'}teu correu</Text>
      <Text style={styles.buildingSub}>
        T&apos;hem enviat un enllaç per activar el compte. Obre&apos;l i després inicia sessió:
        el teu perfil ja està desat.
      </Text>
      <View style={{ alignSelf: 'stretch' }}>
        <BtnPrimary label="Ja l'he confirmat · Inicia sessió" onPress={onLogin} />
      </View>
    </View>
  );
}

// ─── PASO 5: CONSTRUYENDO PERFIL ─────────────────────────────────────────────

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function BuildingProfileStep({ onDone }: { onDone: () => void }) {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const [percent, setPercent] = useState(0);
  // Ref: si el pare passa una funció nova a cada render, l'animació no es reinicia
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 2800,
      useNativeDriver: false,
      easing: Easing.inOut(Easing.ease),
    }).start();

    let p = 0;
    const interval = setInterval(() => {
      p = Math.min(100, p + 2);
      setPercent(p);
      if (p >= 100) { clearInterval(interval); setTimeout(() => done.current(), 400); }
    }, 56);
    return () => clearInterval(interval);
  }, [progressAnim]);

  const strokeDashoffset = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [CIRCUMFERENCE, 0],
  });

  return (
    <View style={styles.buildingContainer}>
      <View style={styles.svgWrapper}>
        <Svg width={148} height={148} viewBox="0 0 148 148">
          <Circle cx="74" cy="74" r={RADIUS} stroke={Colors.surface} strokeWidth={9} fill="none" />
          <AnimatedCircle
            cx="74" cy="74" r={RADIUS}
            stroke={Colors.blue}
            strokeWidth={9}
            fill="none"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset as any}
            strokeLinecap="round"
            rotation={-90}
            origin="74, 74"
          />
        </Svg>
        <View style={styles.circleCenter}>
          <Text style={styles.buildingPercent}>{percent}%</Text>
        </View>
      </View>
      <Text style={styles.buildingTitle}>Construint{'\n'}el teu perfil</Text>
      <Text style={styles.buildingSub}>Preparant la teva experiència personalitzada...</Text>
    </View>
  );
}

// ─── TIPOS ───────────────────────────────────────────────────────────────────

interface StepProps {
  step: number;
  maxStep: number;
  onBack: () => void;
  onForward: () => void;
  onCta: () => void;
  ctaDisabled?: boolean;
}

// ─── WIZARD ──────────────────────────────────────────────────────────────────

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const router = useRouter();

  // Las respuestas viven AQUÍ, no en cada paso: así ir atrás y adelante no las
  // borra, y el registro las tiene todas para crear el perfil de una vez.
  const [alias, setAlias]   = useState('');
  const [nom, setNom]       = useState('');
  const [cognoms, setCognoms] = useState('');
  const [edat, setEdat]     = useState('');
  const [genere, setGenere] = useState<Genere | null>(null);
  const [trainH, setTrainH] = useState(FIT_GOAL_DEFAULT);   // entrenaments / setmana
  const [studyH, setStudyH] = useState(15);
  const [level, setLevel]   = useState<OposicionsFetes>(0);

  // Nom únic: es pregunta a la BD 400 ms després de deixar d'escriure, no a
  // cada tecla. `seq` descarta respostes velles que arribin tard.
  const [aliasState, setAliasState] = useState<AliasState>('idle');
  const seq = useRef(0);
  useEffect(() => {
    if (!aliasOk(alias)) { setAliasState('idle'); return; }
    if (isAliasOffensive(alias)) { setAliasState('offensive'); return; }
    const n = ++seq.current;
    setAliasState('checking');
    const t = setTimeout(() => {
      void isAliasAvailable(alias).then(ok => {
        if (n !== seq.current) return;
        setAliasState(ok === null ? 'unknown' : ok ? 'free' : 'taken');
      });
    }, 400);
    return () => clearTimeout(t);
  }, [alias]);

  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);
  const [needsConfirm, setNeedsConfirm] = useState(false);

  function goNext() {
    const next = step + 1;
    setStep(next);
    setMaxStep((m) => Math.max(m, next));
  }
  function goBack() {
    // Desde el primer paso del wizard se vuelve al splash, que es step 0
    setStep((s) => Math.max(0, s - 1));
  }
  function goForward() { setStep((s) => Math.min(maxStep, s + 1)); }
  function finish()    { router.replace('/(tabs)'); }
  function goLogin()   { router.push('/login'); }

  async function register(email: string, password: string) {
    if (!genere) return;
    const data: OnboardingData = {
      alias: alias.trim(),
      nom: nom.trim(),
      cognoms: cognoms.trim(),
      genere,
      edat: edat.trim() ? parseEdat(edat) : null,
      oposicio: 'bombers_gene',
      objectiuEstudi: studyH,
      objectiuFit: trainH,
      oposicionsFetes: level,
    };
    setLoading(true);
    setError(null);
    const r = await signUp(email, password, data);
    setLoading(false);
    if (r.status === 'error') { setError(r.message); return; }
    commitAutofill(); // compte creat: que Android ofereixi desar la contrasenya
    if (r.status === 'confirm') setNeedsConfirm(true);
    else goNext();
  }

  const stepProps: StepProps = {
    step, maxStep,
    onBack: goBack,
    onForward: goForward,
    onCta: goNext,
  };

  const perfilReady = nom.trim().length > 0 && cognoms.trim().length > 0 && aliasOk(alias) && genere !== null && edatOk(edat)
    && (aliasState === 'free' || aliasState === 'unknown');

  if (needsConfirm) {
    return (
      <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
        <ConfirmEmailStep onLogin={goLogin} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      {step === 0 && <SplashStep onNext={goNext} onLogin={goLogin} />}
      {step === 1 && <OposicionStep {...stepProps} />}
      {step === 2 && (
        <PerfilStep
          {...stepProps}
          // No se puede avanzar con la flecha › saltándose lo obligatorio
          maxStep={perfilReady ? maxStep : step}
          ctaDisabled={!perfilReady}
          aliasState={aliasState}
          alias={alias} setAlias={setAlias}
          nom={nom} setNom={setNom}
          cognoms={cognoms} setCognoms={setCognoms}
          edat={edat} setEdat={setEdat}
          genere={genere} setGenere={setGenere}
        />
      )}
      {step === 3 && (
        <ObjetivosStep
          {...stepProps}
          trainH={trainH} setTrainH={setTrainH}
          studyH={studyH} setStudyH={setStudyH}
          level={level} setLevel={setLevel}
        />
      )}
      {step === 4 && (
        <RegistroStep
          {...stepProps}
          maxStep={step}
          alias={alias}
          onSubmit={register}
          error={error}
          loading={loading}
        />
      )}
      {step === 5 && <BuildingProfileStep onDone={finish} />}
    </SafeAreaView>
  );
}

// ─── ESTILOS COMPARTIDOS ─────────────────────────────────────────────────────

const sh = StyleSheet.create({
  fill: { flex: 1 },
  field: { gap: 6 },
  btnPrimary: {
    width: '100%',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: Colors.blue,
  },
  btnText: {
    color: Colors.bgDark,
    fontSize: 15,
    fontFamily: 'Barlow-SemiBold',
    letterSpacing: 0.3,
  },
  btnDisabled: {
    width: '100%',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  btnDisabledText: {
    color: Colors.textMuted,
    fontSize: 15,
    fontFamily: 'Barlow-SemiBold',
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: Colors.textMuted,
    fontFamily: 'Barlow-SemiBold',
  },
});

// ─── ESTILOS DE PANTALLAS ─────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDark },

  // Splash
  splashRoot: {
    flex: 1,
    backgroundColor: Colors.bgDark,
    paddingHorizontal: 28,
    paddingBottom: 36,
  },
  splashHero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitleRow:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot:          { width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.textVeryMuted },
  subtitleText: { fontFamily: 'Barlow-Medium', fontSize: 13, letterSpacing: 3, color: Colors.textVeryMuted },

  servicesRow:  { flexDirection: 'row', width: '100%', marginBottom: 30 },
  serviceItem:  { flex: 1, alignItems: 'center' },
  serviceLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 0.5, color: Colors.textMuted, marginTop: 7 },

  splashBtn:        { backgroundColor: Colors.surface, borderRadius: 16, paddingVertical: 17, alignItems: 'center' },
  splashBtnPressed: { backgroundColor: Colors.surfaceRaised },
  splashBtnText:    { fontFamily: 'Barlow_700Bold', fontSize: 16, letterSpacing: 0.3, color: Colors.textPrimary },

  splashLoginText: { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textVeryMuted, textAlign: 'center', marginTop: 16 },
  splashLoginLink: { fontFamily: 'Barlow-SemiBold', color: Colors.blue },

  // Pasos comunes
  stepContainer: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 8, gap: 16 },
  stickyFooter: {
    paddingHorizontal: 24, paddingTop: 12, paddingBottom: 24,
    backgroundColor: Colors.bgDark,
  },
  header: { gap: 6 },
  headerTitle: {
    fontFamily: 'BarlowCondensed-Bold',
    fontSize: 32, color: Colors.textPrimary,
    letterSpacing: -0.5, lineHeight: 36,
  },
  headerAccent: {
    fontFamily: 'BarlowCondensed-Bold',
    fontSize: 32, color: Colors.blue,
    letterSpacing: -0.5, lineHeight: 36,
  },
  headerSub: { fontSize: 13, color: Colors.textMuted, fontFamily: 'Barlow-Regular' },

  // Registro
  socialRow: { flexDirection: 'row', gap: 10 },
  socialBtn: {
    flex: 1, height: 48, borderRadius: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
  },
  socialBtnText: {
    fontSize: 13, fontWeight: '600',
    color: Colors.textSecondary, fontFamily: 'Barlow-SemiBold',
  },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.divider },
  dividerText: {
    fontSize: 11, color: Colors.textVeryMuted,
    fontWeight: '600', letterSpacing: 1, fontFamily: 'Barlow-SemiBold',
  },
  form: { gap: 12 },
  terms: {
    fontSize: 11, color: Colors.textVeryMuted,
    textAlign: 'center', lineHeight: 18,
    fontFamily: 'Barlow-Regular', marginTop: 4,
  },
  termsLink: { color: Colors.blue },
  fieldHint:  { fontSize: 11, color: Colors.textMuted, fontFamily: 'Barlow-Regular', lineHeight: 15 },
  fieldError: { fontSize: 11, color: Colors.error, fontFamily: 'Barlow-Medium' },
  fieldOk:    { fontSize: 11, color: Colors.teal, fontFamily: 'Barlow-Medium' },
  errorBox: {
    borderRadius: 12, borderWidth: 1, borderColor: alpha(Colors.error, 0.5),
    backgroundColor: alpha(Colors.error, 0.1), padding: 12,
  },
  errorBoxText: { fontSize: 13, color: Colors.textPrimary, fontFamily: 'Barlow-Regular', lineHeight: 18 },

  // Oposición
  cuerpos: { gap: 12 },
  cuerpoCard: {
    borderRadius: 16, borderWidth: 1, borderColor: Colors.border,
    backgroundColor: Colors.surface,
    padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14,
  },
  cuerpoCardSelected: { borderColor: Colors.blue, backgroundColor: alpha(Colors.blue, 0.06) },
  cuerpoCardLocked: { opacity: 0.4 },
  cuerpoIcon: {
    width: 52, height: 52, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  bomberosBg: { backgroundColor: alpha(Colors.orange, 0.12) },
  mossosBg:   { backgroundColor: alpha(Colors.blue, 0.1) },
  cuerpoInfo: { flex: 1 },
  cuerpoName: {
    fontFamily: 'BarlowCondensed-Bold', fontSize: 18,
    color: Colors.textPrimary, marginBottom: 3,
  },
  cuerpoDesc: { fontSize: 12, color: Colors.textMuted, fontFamily: 'Barlow-Regular' },
  cuerpoCheck: {
    width: 22, height: 22, borderRadius: 11,
    borderWidth: 1.5, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  cuerpoCheckSelected: { backgroundColor: Colors.blue, borderColor: Colors.blue },
  badgeSoon: {
    alignSelf: 'flex-start', marginTop: 8,
    backgroundColor: 'rgba(10,74,140,0.3)',
    borderWidth: 1, borderColor: Colors.border,
    borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3,
  },
  badgeSoonText: {
    fontSize: 10, fontWeight: '700', letterSpacing: 1,
    textTransform: 'uppercase', color: Colors.textMuted, fontFamily: 'Barlow-SemiBold',
  },

  // Perfil
  rowFields: { flexDirection: 'row', gap: 10 },
  generoRow: { flexDirection: 'row', gap: 6 },
  nameRow:   { flexDirection: 'row', gap: 10 },
  generoBtn: {
    flex: 1, height: 46, borderRadius: 12,
    borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.surface,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5,
  },
  generoBtnActive: {
    borderColor: Colors.blue,
    backgroundColor: alpha(Colors.blue, 0.08),
  },
  generoBtnText: {
    fontSize: 12, fontWeight: '600', color: Colors.textMuted, fontFamily: 'Barlow-SemiBold',
  },
  generoBtnTextActive: { color: Colors.blue },

  // Objetivos
  sliderCard: {
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: 12, padding: 14,
  },
  sliderTop: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-end', marginBottom: 10,
  },
  sliderSubLabel: { fontSize: 11, color: Colors.textMuted, fontFamily: 'Barlow-Regular' },
  sliderValue: { fontFamily: 'BarlowCondensed-Bold', fontSize: 22, lineHeight: 24 },
  slider: { width: '100%', height: 32 },
  sliderRange: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  sliderRangeText: { fontSize: 10, color: Colors.textVeryMuted, fontFamily: 'Barlow-Regular' },
  levelCards: { flexDirection: 'row', gap: 8 },
  levelCard: {
    flex: 1, borderRadius: 12, borderWidth: 1, borderColor: Colors.border,
    backgroundColor: Colors.surface,
    paddingVertical: 14, paddingHorizontal: 8, alignItems: 'center', gap: 6,
  },
  levelCardActive: { borderColor: Colors.blue, backgroundColor: alpha(Colors.blue, 0.06) },
  levelNum: { fontFamily: 'BarlowCondensed-Bold', fontSize: 18, color: Colors.textMuted },
  levelNumActive: { color: Colors.blue },
  levelLabel: {
    fontSize: 10, fontWeight: '600', color: Colors.textVeryMuted, fontFamily: 'Barlow-SemiBold',
  },
  levelLabelActive: { color: Colors.blue },

  // Building profile
  buildingContainer: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    gap: 28, paddingHorizontal: 40,
  },
  svgWrapper: {
    position: 'relative', alignItems: 'center', justifyContent: 'center',
    width: 148, height: 148,
  },
  circleCenter: {
    position: 'absolute', alignItems: 'center', justifyContent: 'center',
  },
  buildingPercent: {
    fontFamily: 'BarlowCondensed-Bold', fontSize: 32, color: Colors.textPrimary,
  },
  buildingTitle: {
    fontFamily: 'BarlowCondensed-Bold', fontSize: 28, color: Colors.textPrimary,
    textAlign: 'center', lineHeight: 32, letterSpacing: -0.5,
  },
  buildingSub: {
    fontSize: 14, color: Colors.textMuted,
    textAlign: 'center', fontFamily: 'Barlow-Regular', lineHeight: 20,
  },
});
