import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { IconChevronLeft } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { LEGAL_TEXTS, isLegalDoc } from '@/features/legal/texts';

// Textos legals — /legal?doc=avis|privacitat|termes|cookies
// Una sola pantalla per als quatre (regla 5): només canvia el text.
export default function LegalScreen() {
  const router = useRouter();
  const { doc } = useLocalSearchParams<{ doc?: string }>();
  const text = LEGAL_TEXTS[isLegalDoc(doc) ? doc : 'privacitat'];

  // En web es pot entrar per URL directa: sense historial, `back()` no fa res.
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/perfil'));

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      <View style={s.header}>
        <TouchableOpacity style={s.back} onPress={goBack} activeOpacity={0.7} accessibilityLabel="Enrere">
          <IconChevronLeft size={22} color={Colors.textDim} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>{text.title}</Text>
        <View style={s.back} />
      </View>

      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.updated}>Darrera actualització: {text.updated}</Text>
        {text.sections.map((sec, i) => (
          <View key={i} style={s.section}>
            {sec.title && <Text style={s.title}>{sec.title}</Text>}
            {sec.body.map((p, j) => <Text key={j} style={s.p}>{p}</Text>)}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDark },

  header:      { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingTop: 4, paddingBottom: 6 },
  back:        { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', fontFamily: 'Barlow-SemiBold', fontSize: 13, letterSpacing: 0.4, color: Colors.textDim },

  scroll:  { paddingHorizontal: 20, paddingBottom: 40, gap: 18 },
  updated: { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  section: { gap: 8 },
  title:   { fontFamily: 'Barlow-SemiBold', fontSize: 16, color: Colors.textPrimary },
  p:       { fontFamily: 'Barlow-Regular', fontSize: 14, lineHeight: 21, color: Colors.textDim },
});
