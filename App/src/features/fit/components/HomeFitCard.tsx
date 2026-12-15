import { useCallback, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IconChevronRight, IconTrophy } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme';
import { cardTheme } from '@/core/theme/moduleTint';
import { FitIcon } from '@/features/onboarding/components/ServiceIcons';
import { OponexMark } from '@/features/onboarding/components/OpoNexLogo';
import { homeCardStyles } from '@/features/study/components/HomeStudyCard';
import { EXERCISE_KEYS, BAREM_KEY, fmtMark, type Barem, type ExerciseKey } from '../types';
import { EXERCISE_ICON, EXERCISE_COLOR } from '../icons';
import { markColor } from '../markColor';
import { myRankSpots, type RankSpot } from '../services/guardia';

// Caixa d'ENTRENAMENT de l'Inici (Pau, 29/11/2026). Les sessions ja surten al hero: aquí,
// la NOTA física (global + cada prova) i la teva POSICIÓ a cada Torn i a la Comunitat.
// 🔜 Sistema de punts: el casc de la categoria anirà al costat de la nota
const T = cardTheme('fit');
const tint = T.accent;
const headTint = T.head ? Colors.bgDark : tint;   // sobre la franja, en fosc

// Ordinals en català: 1r, 2n, 3r, 4t, 5è…
const ord = (n: number) => `${n}${n === 1 || n === 3 ? 'r' : n === 2 ? 'n' : n === 4 ? 't' : 'è'}`;

export function HomeFitCard({ mark, marks }: { mark: number | null; marks: Record<ExerciseKey, number | null> }) {
  const router = useRouter();
  const [spots, setSpots] = useState<{ torns: RankSpot[]; comunitat: RankSpot | null; inTorn: boolean } | null>(null);
  useFocusEffect(useCallback(() => {
    let live = true;
    void AsyncStorage.getItem(BAREM_KEY)
      .then(b => myRankSpots(b ? (JSON.parse(b) as Barem) : null))
      .then(r => { if (live) setSpots(r); })
      .catch(() => {});
    return () => { live = false; };
  }, []));

  return (
    <TouchableOpacity style={s.card} activeOpacity={0.85} onPress={() => router.push('/fit')}>
      <View style={s.head}>
        <View style={s.titleRow}>
          <FitIcon size={15} color={headTint} />
          <Text style={[s.title, { color: headTint }]}>ENTRENAMENT</Text>
        </View>
        <View style={s.chev}><IconChevronRight size={11} color={T.head ? Colors.bgDark : T.muted} /></View>
      </View>

      {/* Bloc de dalt d'alçada fixa (com a Estudi): les ratlles divisòries s'alineen */}
      <View style={s.top}>
      {/* Nota global (color de medalla, com a Fit) */}
      <View style={s.markRow}>
        <Text style={s.label}>Nota física</Text>
        <Text style={[s.big, { color: mark === null ? T.muted : T.onCell ? markColor(mark) : T.text }]}>{mark === null ? '—' : fmtMark(mark)}</Text>
      </View>

      {/* Cada prova: icona del seu color + nota */}
      <View style={s.exRow}>
        {EXERCISE_KEYS.map(k => {
          const I = EXERCISE_ICON[k];
          const m = marks[k];
          return (
            <View key={k} style={s.ex}>
              <I size={13} color={T.onCell ? EXERCISE_COLOR[k] : T.text} />
              <Text style={[s.exVal, m === null && { color: T.muted }]}>{m === null ? '—' : fmtMark(m)}</Text>
            </View>
          );
        })}
      </View>
      </View>

      <View style={s.divider} />

      {/* Rànquing: posició al teu Torn i a la Comunitat (2 mesos, com la pantalla de Rànquing) */}
      <View style={s.rank}>
        <Text style={s.label}>Rànquing</Text>
        {spots === null ? (
          <Text style={s.hint}> </Text>
        ) : (
          <>
            {/* Una fila per CADA Torn teu + la Comunitat (Pau, 01/12/2026) */}
            {spots.torns.map(t => (
              <TouchableOpacity key={t.id} style={s.rankRow} activeOpacity={0.7}
                onPress={() => router.push({ pathname: '/ranking', params: { guardia: t.id! } })}>
                <IconTrophy size={13} color={tint} />
                <Text style={s.rankPos}>{ord(t.pos)}</Text>
                <Text style={s.rankOf} numberOfLines={1}>de {t.of} · {t.name}</Text>
              </TouchableOpacity>
            ))}
            {!spots.inTorn ? (
              <TouchableOpacity style={s.rankRow} activeOpacity={0.7} onPress={() => router.push('/fit/guardia')}>
                <IconTrophy size={13} color={T.muted} />
                <Text style={s.hint} numberOfLines={1}>Uneix-te a un Torn</Text>
              </TouchableOpacity>
            ) : null}
            {spots.comunitat ? (
              <TouchableOpacity style={s.rankRow} activeOpacity={0.7}
                onPress={() => router.push({ pathname: '/ranking', params: { scope: 'comunitat' } })}>
                <OponexMark size={13} />
                <Text style={s.rankPos}>{ord(spots.comunitat.pos)}</Text>
                <Text style={s.rankOf} numberOfLines={1}>de {spots.comunitat.of} · Comunitat</Text>
              </TouchableOpacity>
            ) : (
              <Text style={s.hint} numberOfLines={2}>{mark === null ? 'Fes les 3 proves per entrar al rànquing' : ' '}</Text>
            )}
          </>
        )}
      </View>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  ...homeCardStyles(T),
  exRow:   { flexDirection: 'row', gap: 4 },
  // cada prova en una cel·la (icona a sobre, nota a sota): omple l'alçada com la minigràfica d'Estudi
  ex:      { flex: 1, alignItems: 'center', gap: 2, paddingVertical: 4, borderRadius: 8, backgroundColor: T.cell },
  exVal:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 15, lineHeight: 17, color: T.text },
  rank:    { gap: 5 },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },   // amb 'baseline' la icona quedava desquadrada (Pau, 14/12)
  rankPos: { fontFamily: 'BarlowCondensed-Bold', fontSize: 18, lineHeight: 20, color: T.text },
  rankOf:  { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 11, color: T.dim },
});
