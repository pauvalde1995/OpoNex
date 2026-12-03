import { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconMail, IconLock, IconChevronLeft } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { OponexMark } from '@/features/onboarding/components/OpoNexLogo';
import { TextField } from '@/features/onboarding/components/TextField';
import { signIn, isValidEmail, readGreeting, futurLabel } from '@/features/auth/services/authService';

// Iniciar sesión (20/11/2026). Mismo lenguaje visual que el onboarding: es la
// otra puerta de la misma casa. Al entrar, `signIn` baja el perfil y lo deja en
// el dispositivo (barem, objetivo de estudio), así un móvil nuevo no pregunta.

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // "Hola de nou, futur Bomber / futura Bombera / futur Mosso…": surt de qui va
  // entrar l'últim cop en aquest dispositiu (sobreviu al tancar sessió). En un
  // mòbil nou no hi ha res i queda el genèric "Hola de nou".
  const [futur, setFutur] = useState<string | null>(null);
  useEffect(() => {
    void readGreeting().then(g => setFutur(g ? futurLabel(g.genere, g.oposicio) : null));
  }, []);

  const ready = isValidEmail(email) && password.length > 0;

  async function submit() {
    if (!ready || loading) return;
    setLoading(true);
    setError(null);
    const r = await signIn(email, password);
    setLoading(false);
    if (r.status === 'error') setError(r.message);
    else router.replace('/(tabs)');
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
          <View style={s.mark}><OponexMark size={56} /></View>

          <View style={s.header}>
            {futur ? (
              <Text style={s.title}>Hola de nou,{'\n'}<Text style={s.accent}>{futur}</Text></Text>
            ) : (
              <Text style={s.title}>Hola de <Text style={s.accent}>nou</Text></Text>
            )}
            <Text style={s.sub}>Inicia sessió per continuar on ho vas deixar</Text>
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
                textContentType="emailAddress"
              />
            </View>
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
              {loading ? <ActivityIndicator color={Colors.bgDark} /> : <Text style={s.btnText}>Inicia sessió</Text>}
            </TouchableOpacity>
          ) : (
            <View style={s.btnDisabled}><Text style={s.btnDisabledText}>Inicia sessió</Text></View>
          )}
          <Text style={s.alt}>
            {'Encara no tens compte? '}
            <Text style={s.altLink} onPress={() => router.replace('/welcome')}>Crea&apos;n un</Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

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
});
