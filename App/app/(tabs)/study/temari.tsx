import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { IconChevronLeft, IconCandy, IconChartBar } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { QuickLaunchList } from '@/features/study/components/QuickLaunchList';
import { MOCK_BLOCS } from '@/features/study/mock';
import { blocsWithProgress } from '@/features/study/resultsLog';
import { useTestResults } from '@/features/study/hooks/useTestResults';
import { TEMARI } from '@/features/study/temariTheme';

const SUCRE = Colors.greenLight;   // candy actiu — "de sucre" (coincide con BlocLaunchRow/TemaLaunchRow)

// Vista Temari — lanzamiento rápido por bloc/tema. Entrada: toque en un BlocTile
// o en el chevron de la card TEMARIO (Study home). ?bloc=<id> expande ese bloc.
// El configurador de test vive en una pantalla aparte (/study/test).
export default function TemariScreen() {
  const router = useRouter();
  const { bloc: blocParam } = useLocalSearchParams<{ bloc?: string }>();
  // Notas y temes vistos reales, del registro local de resultados.
  const { results } = useTestResults();
  const blocs = useMemo(() => blocsWithProgress(MOCK_BLOCS, results), [results]);
  const focusBloc = blocs.find(b => b.id === blocParam);

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      {/* volver a la pantalla anterior de Study — el chevron se explica solo */}
      <TouchableOpacity style={s.back} onPress={() => router.back()} activeOpacity={0.7}>
        <IconChevronLeft size={22} color={Colors.textSecondary} />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* leyenda discreta: caramelo + cómo se calcula la media */}
        <View style={s.legend}>
          <View style={s.legendRow}>
            <IconCandy size={13} color={SUCRE} />
            <Text style={s.legendText}>El caramel verd marca tirades que no compten per a la mitjana.</Text>
          </View>
          <View style={s.legendRow}>
            <IconChartBar size={13} color={Colors.textVeryMuted} />
            <Text style={s.legendText}>La mitjana només té en compte els últims 3 tests.</Text>
          </View>
        </View>

        <QuickLaunchList
          blocs={blocs}
          expandedBlocId={focusBloc?.id}
          // Lanzamiento rápido: sin límite de tiempo (es la gracia — entrar y
          // responder). Un bloc manda todos sus temes; un tema, solo el suyo.
          onLaunchBloc={(b, n, sucre) => router.push({
            pathname: '/test-run',
            params: { n: String(n), temes: b.temes.join(','), sucre: sucre ? '1' : '0' },
          })}
          onLaunchTema={(b, tm, n, sucre) => router.push({
            pathname: '/test-run',
            params: { n: String(n), temes: String(tm.numero), sucre: sucre ? '1' : '0' },
          })}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root:   { flex: 1, backgroundColor: TEMARI.bg },
  scroll: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 32, gap: 14 },

  back:     { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' },

  // leyenda intencionadamente poco prominente (texto muy atenuado, sin caja)
  legend:     { gap: 5, paddingHorizontal: 4 },
  legendRow:  { flexDirection: 'row', alignItems: 'center', gap: 7 },
  legendText: { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 11, lineHeight: 14, color: Colors.textVeryMuted },
});
