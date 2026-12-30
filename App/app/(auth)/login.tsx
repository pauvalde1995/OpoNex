import { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator,
  KeyboardAvoidingView, Platform, Keyboard,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconMail, IconLock, IconChevronLeft, IconKey, IconCheck } from '@tabler/icons-react-native';
import * as Haptics from 'expo-haptics';
import { commitAutofill } from '../../modules/timer-notification';
import { Colors, alpha } from '@/core/theme/colors';
import { OponexMark } from '@/features/onboarding/components/OpoNexLogo';
import { TextField } from '@/features/onboarding/components/TextField';
import {
  signIn, isValidEmail, readGreeting, futurLabel, requestPasswordReset, resetPasswordWithCode, PASSWORD_MIN,
} from '@/features/auth/services/authService';

// Iniciar sesión (20/11/2026). Mismo lenguaje visual que el onboarding: es la
// otra puerta de la misma casa. Al entrar, `signIn` baja el perfil y lo deja en
// el dispositivo (barem, objetivo de estudio), así un móvil nuevo no pregunta.
// 04/12/2026: «Has oblidat la contrasenya?» — a la mateixa pantalla, en dos passos
// (correu → codi + contrasenya nova). Codi i no enllaç: veure authService.
type Mode = 'login' | 'resetEmail' | 'resetCode';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // 30/12/2026 (simulador iOS): amb el teclat obert no hi cabien logo + títol + dos camps i la
  // contrasenya quedava mig tapada pel botó. Mentre el teclat és obert, fora el logo i la línia de sota.
  const [kb, setKb] = useState(false);
  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const show = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', () => setKb(true));
    const hide = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setKb(false));
    return () => { show.remove(); hide.remove(); };
  }, []);
  const [mode, setMode] = useState<Mode>('login');
  const [code, setCode] = useState('');
  const [newPass, setNewPass] = useState('');
  const [info, setInfo] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  // "Hola de nou, futur Bomber / futura Bombera / futur Mosso…": surt de qui va
  // entrar l'últim cop en aquest dispositiu (sobreviu al tancar sessió). En un
  // mòbil nou no hi ha res i queda el genèric "Hola de nou".
  const [futur, setFutur] = useState<string | null>(null);
  useEffect(() => {
    void readGreeting().then(g => setFutur(g ? futurLabel(g.genere, g.oposicio) : null));
  }, []);

  const ready = mode === 'login' ? isValidEmail(email) && password.length > 0
    : mode === 'resetEmail' ? isValidEmail(email)
    : /^\d{6,8}$/.test(code.trim()) && newPass.length >= PASSWORD_MIN;

  function go(m: Mode) { setMode(m); setError(null); setInfo(null); }

  // 29/12/2026: el botó ja no queda mort sense explicació: diu què falta
  function missing(): string {
    if (!isValidEmail(email)) return 'Escriu el correu sencer, per exemple nom@gmail.com.';
    if (mode === 'login') return 'Escriu la contrasenya.';
    if (mode === 'resetCode' && !/^\d{6,8}$/.test(code.trim())) return 'Escriu el codi de 6 xifres que t\'hem enviat per correu.';
    return `La contrasenya nova ha de tenir com a mínim ${PASSWORD_MIN} caràcters.`;
  }

  async function submit() {
    if (loading) return;
    if (!ready) { setError(missing()); return; }
    if (mode !== 'login') { await submitReset(); return; }
    setLoading(true);
    setError(null);
    const r = await signIn(email, password);
    setLoading(false);
    if (r.status === 'error') { setError(r.message); return; }
    commitAutofill(); // entrada bona: que Android ofereixi desar la contrasenya
    router.replace('/(tabs)');
  }

  async function submitReset() {
    setLoading(true);
    setError(null);
    if (mode === 'resetEmail') {
      const r = await requestPasswordReset(email);
      setLoading(false);
      if (r.status === 'error') { setError(r.message); return; }
      setMode('resetCode');
      setInfo(`Si hi ha un compte amb ${email.trim()}, t'hi hem enviat un codi. Mira també el correu brossa.`);
      return;
    }
    const r = await resetPasswordWithCode(email, code, newPass);
    setLoading(false);
    if (r.status === 'error') { setError(r.message); return; }
    commitAutofill();
    // 28/12/2026: abans entrava directament i no quedava clar que s'havia canviat
    setDone(true);
    if (Platform.OS !== 'web') void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setTimeout(() => router.replace('/(tabs)'), 1800);
  }

  if (done) {
    return (
      <SafeAreaView style={[s.root, s.doneWrap]} edges={['top', 'bottom']}>
        <View style={s.doneIcon}><IconCheck size={34} color={Colors.teal} strokeWidth={2.5} /></View>
        <Text style={s.title}>Contrasenya <Text style={s.accent}>canviada</Text></Text>
        <Text style={[s.sub, { textAlign: 'center' }]}>Ja pots entrar amb la nova. Entrant al teu compte…</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={s.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Destino explícito, no back(): en web se puede entrar por URL directa */}
        <TouchableOpacity
          style={s.back}
          onPress={() => router.replace('/welcome')}
          hitSlop={{ top: 14, bottom: 14, left: 14, right: 14 }}
        >
          <IconChevronLeft size={18} color={Colors.textMuted} strokeWidth={2.5} />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">
          {!kb && <View style={s.mark}><OponexMark size={56} /></View>}

          <View style={s.header}>
            {mode !== 'login' ? (
              <Text style={s.title}>Recupera la <Text style={s.accent}>contrasenya</Text></Text>
            ) : futur ? (
              <Text style={s.title}>Hola de nou,{'\n'}<Text style={s.accent}>{futur}</Text></Text>
            ) : (
              <Text style={s.title}>Hola de <Text style={s.accent}>nou</Text></Text>
            )}
            <Text style={s.sub}>{mode === 'login' ? 'Inicia sessió per continuar on ho vas deixar'
              : mode === 'resetEmail' ? "Escriu el correu del compte i t'hi enviarem un codi"
              : 'Escriu el codi que has rebut i la contrasenya nova'}</Text>
          </View>

          <View style={s.form}>
            <View style={s.field}>
              <Text style={s.label}>Correu electrònic</Text>
              <TextField
                icon={c => <IconMail size={16} color={c} />}
                placeholder="tu@correu.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                // iOS: «username» (no «emailAddress») perquè el clauer associï el correu a la contrasenya
                textContentType="username"
              />
            </View>
            {mode === 'login' && (<>
              <View style={s.field}>
                <Text style={s.label}>Contrasenya</Text>
                <TextField
                  icon={c => <IconLock size={16} color={c} />}
                  placeholder="Escriu la teva contrasenya"
                  value={password}
                  onChangeText={setPassword}
                  password
                  autoCapitalize="none"
                  autoComplete="current-password"
                  textContentType="password"
                  onSubmitEditing={() => void submit()}
                  returnKeyType="go"
                />
              </View>
              <Text style={s.forgot} onPress={() => go('resetEmail')}>Has oblidat la contrasenya?</Text>
            </>)}

            {mode === 'resetCode' && (<>
              <View style={s.field}>
                <Text style={s.label}>Codi del correu</Text>
                <TextField
                  icon={c => <IconKey size={16} color={c} />}
                  placeholder="123456"
                  value={code}
                  onChangeText={t => setCode(t.replace(/\D/g, '').slice(0, 8))}
                  keyboardType="number-pad"
                  autoComplete="one-time-code"
                  textContentType="oneTimeCode"
                />
              </View>
              <View style={s.field}>
                <Text style={s.label}>Contrasenya nova</Text>
                <TextField
                  icon={c => <IconLock size={16} color={c} />}
                  placeholder={`Com a mínim ${PASSWORD_MIN} caràcters`}
                  value={newPass}
                  onChangeText={setNewPass}
                  password
                  autoCapitalize="none"
                  autoComplete="new-password"
                  textContentType="newPassword"
                  onSubmitEditing={() => void submit()}
                  returnKeyType="go"
                />
              </View>
            </>)}

            {info && !error && <Text style={s.info}>{info}</Text>}

            {error && (
              <View style={s.errorBox}>
                <Text style={s.errorText}>{error}</Text>
              </View>
            )}
          </View>
        </ScrollView>

        <View style={s.footer}>
          {ready ? (
            <TouchableOpacity style={s.btn} onPress={() => void submit()} activeOpacity={0.75} disabled={loading}>
              {loading ? <ActivityIndicator color={Colors.bgDark} /> : <Text style={s.btnText}>{LABEL[mode]}</Text>}
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={s.btnDisabled} onPress={() => void submit()} activeOpacity={0.75}>
              <Text style={s.btnDisabledText}>{LABEL[mode]}</Text>
            </TouchableOpacity>
          )}
          {kb ? null : mode === 'login' ? (
            <Text style={s.alt}>
              {'Encara no tens compte? '}
              <Text style={s.altLink} onPress={() => router.replace('/welcome')}>Crea&apos;n un</Text>
            </Text>
          ) : (
            <Text style={s.alt}>
              <Text style={s.altLink} onPress={() => go('login')}>Torna a iniciar sessió</Text>
            </Text>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const LABEL: Record<Mode, string> = {
  login: 'Inicia sessió', resetEmail: 'Envia el codi', resetCode: 'Canvia la contrasenya',
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDark },
  fill: { flex: 1 },
  back: { paddingHorizontal: 20, paddingTop: 12, alignSelf: 'flex-start' },
  scroll: { paddingHorizontal: 24, paddingTop: 24, gap: 24 },
  mark: { alignItems: 'center' },
  header: { gap: 6 },
  title: { fontFamily: 'BarlowCondensed-Bold', fontSize: 32, lineHeight: 36, letterSpacing: -0.5, color: Colors.textPrimary },
  accent: { color: Colors.blue },
  sub: { fontSize: 13, color: Colors.textMuted, fontFamily: 'Barlow-Regular' },
  form: { gap: 12 },
  field: { gap: 6 },
  label: {
    fontSize: 11, letterSpacing: 1, textTransform: 'uppercase',
    color: Colors.textMuted, fontFamily: 'Barlow-SemiBold',
  },
  errorBox: {
    borderRadius: 12, borderWidth: 1, borderColor: alpha(Colors.error, 0.5),
    backgroundColor: alpha(Colors.error, 0.1), padding: 12,
  },
  errorText: { fontSize: 13, color: Colors.textPrimary, fontFamily: 'Barlow-Regular', lineHeight: 18 },
  footer: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 24, gap: 14 },
  btn: { paddingVertical: 15, borderRadius: 14, alignItems: 'center', backgroundColor: Colors.blue },
  btnText: { color: Colors.bgDark, fontSize: 15, fontFamily: 'Barlow-SemiBold', letterSpacing: 0.3 },
  btnDisabled: {
    paddingVertical: 15, borderRadius: 14, alignItems: 'center',
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
  },
  btnDisabledText: { color: Colors.textMuted, fontSize: 15, fontFamily: 'Barlow-SemiBold' },
  alt: { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textVeryMuted, textAlign: 'center' },
  altLink: { fontFamily: 'Barlow-SemiBold', color: Colors.blue },
  forgot: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.blue, alignSelf: 'flex-end' },
  doneWrap: { alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: 32 },
  doneIcon: {
    width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center',
    backgroundColor: alpha(Colors.teal, 0.14), marginBottom: 8,
  },
  info: { fontSize: 13, color: Colors.textMuted, fontFamily: 'Barlow-Regular', lineHeight: 18 },
});
