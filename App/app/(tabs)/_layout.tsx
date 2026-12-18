import { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconHome, IconUsers, IconUser } from '@tabler/icons-react-native';
import { FitIcon, StudyIcon } from '@/features/onboarding/components/ServiceIcons';
import { SessionPill } from '@/features/study/components/SessionPill';
import { Colors } from '@/core/theme/colors';
import { STUDY_ONLY } from '@/core/config';
import { onCloudData } from '@/core/sync/userData';

// 02/12/2026 — a Android sortia una línia BLANCA just sobre la barra: React
// Navigation hi posa `borderColor` del tema per defecte (clar, #D8D8D8) i
// `elevation: 8`, i el nostre `borderTopColor` no sempre els guanya. Es fixen tots
// dos colors i es treu l'elevació (l'ombra també es pintava clara sobre el fosc).
const TAB_BAR_STYLE = {
  backgroundColor: Colors.bgDark,
  borderColor: Colors.border,
  borderTopColor: Colors.border,
  borderTopWidth: 1,
  elevation: 0,
  shadowOpacity: 0,
  paddingTop: 6,
};
// 04/12/2026 (SDK 54): Android 16 és sempre de vora a vora. Amb l'alçada fixa de 62
// les icones quedaven sota la barra de navegació del sistema: se li suma l'inset.
const TAB_BAR_H = 62;

function tabIcon(Icon: React.ComponentType<{ size: number; color: string }>) {
  const TabBarIcon = ({ color }: { color: string; focused: boolean }) => (
    <Icon size={20} color={color} />
  );
  return TabBarIcon;
}

function serviceTabIcon(Icon: React.ComponentType<{ size?: number; color?: string }>) {
  const ServiceTabBarIcon = ({ color }: { color: string; focused: boolean }) => (
    <Icon size={20} color={color} />
  );
  return ServiceTabBarIcon;
}

// Al tocar el tab (Fit / Study) volvemos siempre a la raíz de su stack — así el
// usuario aterriza en la sección principal aunque estuviera en una subpantalla.
function resetToRootOnPress(target: 'fit' | 'study') {
  return ({ navigation }: { navigation: { navigate: (name: string, params?: object) => void } }) => ({
    tabPress: (e: { preventDefault: () => void }) => {
      e.preventDefault();
      navigation.navigate(target, { screen: 'index' });
    },
  });
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  // 15/12/2026: si les dades del compte arriben amb les pestanyes ja obertes (xarxa
  // lenta en entrar), es tornen a muntar perquè cada pantalla les llegeixi de nou.
  const [epoch, setEpoch] = useState(0);
  useEffect(() => onCloudData(() => setEpoch(e => e + 1)), []);
  return (
    // La píldora flota sobre la tab bar en TODAS las tabs: una sesión de estudio en
    // curso no puede desaparecer de vista porque te vayas a mirar tus marcas de Fit.
    <View style={s.root}>
      <Tabs
      key={epoch}
      screenOptions={{
        headerShown: false,
        // el fons de l'escena per defecte és el del tema clar (gris gairebé blanc)
        sceneStyle: { backgroundColor: Colors.bgDark },
        tabBarStyle: { ...TAB_BAR_STYLE, height: TAB_BAR_H + insets.bottom, paddingBottom: insets.bottom },
        tabBarActiveTintColor: Colors.blue,
        // El gris de antes (#1A4060) quedaba a 1,8 de contraste: la pestaña
        // inactiva era ilegible con poco brillo.
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontFamily: 'Barlow-SemiBold',
          marginBottom: 4,
        },
      }}
    >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Inici', tabBarLabel: 'Inici', tabBarIcon: tabIcon(IconHome),
            // `href: null` la saca del tab bar pero NO desregistra la ruta: los
            // enlaces internos siguen resolviendo y expo-router no protesta.
            href: STUDY_ONLY ? null : undefined,
          }}
        />
        <Tabs.Screen
          name="fit"
          options={{
            title: 'Fit', tabBarLabel: 'Fit', tabBarIcon: serviceTabIcon(FitIcon),
            href: STUDY_ONLY ? null : undefined,
          }}
          listeners={resetToRootOnPress('fit')}
        />
        <Tabs.Screen
          name="study"
          options={{ title: 'Estudi', tabBarLabel: 'Estudi', tabBarIcon: serviceTabIcon(StudyIcon) }}
          listeners={resetToRootOnPress('study')}
        />
        <Tabs.Screen
          name="ranking/index"
          options={{
            title: 'Rànquing', tabBarLabel: 'Rànquing', tabBarIcon: tabIcon(IconUsers),
            href: STUDY_ONLY ? null : undefined,
          }}
        />
        <Tabs.Screen
          name="perfil/index"
          options={{
            title: 'Perfil', tabBarLabel: 'Perfil', tabBarIcon: tabIcon(IconUser),
            href: STUDY_ONLY ? null : undefined,
          }}
        />
      </Tabs>

      <SessionPill />
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDark },
});
