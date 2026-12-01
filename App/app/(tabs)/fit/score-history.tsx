import { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { IconChevronLeft, IconPlus, IconPencil } from '@tabler/icons-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FitColors, Colors, alpha } from '@/core/theme';
import { DeleteButton } from '@/shared/components/DeleteButton';
import { formatDate } from '@/core/utils';
import {
  EXERCISE_META, EXERCISE_KEYS, EMPTY_SCORES, SCORES_KEY, BAREM_KEY,
  entryMark, countsForMark, totalSec, fmtTime, fmtMark, partsOf, isRestedFull,
} from '@/features/fit/types';
import type { FitScores, ExerciseKey, ScoreEntry, Barem } from '@/features/fit/types';

const TYPE_LABEL: Record<string, string> = {
  training:  'Entrenament',
  simulacro: 'Simulacre',
};

// Marca de NOMÉS PARCIALS: quins trams es van fer, ajuntant els seguits («Trams 1–2, 4»)
function partialLabel(k: ExerciseKey, e: ScoreEntry): string {
  if (!e.partial) return '';
  const runs: [number, number][] = [];
  let from = 0;
  for (const p of partsOf(k, e)) {
    if (p.sec !== null) {
      const last = runs[runs.length - 1];
      if (last && last[1] === from - 1) last[1] = p.to; else runs.push([from, p.to]);
    }
    from = p.to + 1;
  }
  const txt = runs.map(([a, b]) => (a === b ? String(a + 1) : `${a + 1}–${b + 1}`));
  return `${runs.length === 1 && runs[0][0] === runs[0][1] ? 'Tram' : 'Trams'} ${txt.join(', ')}`;
}

// Els parcials d'una marca, en una línia: «1 · 1:10   2 · 1:15   3–4 · 0:50»
function splitsLine(k: ExerciseKey, e: ScoreEntry): { label: string; sec: number | null }[] {
  let from = 0;
  return partsOf(k, e).map(p => {
    const label = from === p.to ? String(from + 1) : `${from + 1}–${p.to + 1}`;
    from = p.to + 1;
    return { label, sec: p.sec };
  });
}

export default function ScoreHistory() {
  const router = useRouter();
  const [scores, setScores] = useState<FitScores>(EMPTY_SCORES);
  const [barem, setBarem]   = useState<Barem | null>(null);
  useFocusEffect(
    useCallback(() => {
      Promise.all([AsyncStorage.getItem(SCORES_KEY), AsyncStorage.getItem(BAREM_KEY)]).then(([raw, b]) => {
        if (raw) setScores({ ...EMPTY_SCORES, ...JSON.parse(raw) });
        if (b) setBarem(JSON.parse(b));
      });
    }, [])
  );

  // el gesto de dos toques vive en DeleteButton: aquí solo se borra
  function deleteEntry(testKey: ExerciseKey, entryId: string) {
    const updated: FitScores = {
      ...scores,
      [testKey]: scores[testKey].filter(e => e.id !== entryId),
    };
    setScores(updated);
    AsyncStorage.setItem(SCORES_KEY, JSON.stringify(updated));
  }

  // Agrupar por fecha, más reciente primero
  const allEntries: { date: string; key: ExerciseKey; entry: ScoreEntry }[] = [];
  EXERCISE_KEYS.forEach(key => {
    scores[key].forEach(entry => allEntries.push({ date: entry.date, key, entry }));
  });
  allEntries.sort((a, b) => b.date.localeCompare(a.date));

  const byDate = new Map<string, { key: ExerciseKey; entry: ScoreEntry }[]>();
  allEntries.forEach(({ date, key, entry }) => {
    if (!byDate.has(date)) byDate.set(date, []);
    byDate.get(date)!.push({ key, entry });
  });
  const dates = [...byDate.keys()];

  return (
    <SafeAreaView style={s.root} edges={['top']}>

      {/* Nav */}
      <View style={s.nav}>
        <TouchableOpacity onPress={() => (router.canGoBack() ? router.back() : router.navigate('/fit'))} style={s.navBtn}>
          <IconChevronLeft size={20} color={FitColors.text} />
        </TouchableOpacity>
        <Text style={s.navTitle}>HISTORIAL DE MARQUES</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>

        {/* Card añadir */}
        <TouchableOpacity style={s.addCard} activeOpacity={0.8} onPress={() => router.push('/fit/add-score')}>
          <View style={s.addIconWrap}>
            <IconPlus size={18} color={Colors.orange} />
          </View>
          <View>
            <Text style={s.addTitle}>Afegir nova marca</Text>
            <Text style={s.addSub}>Entrenament o simulacre</Text>
          </View>
        </TouchableOpacity>

        {/* Secciones por fecha */}
        {dates.length === 0 ? (
          <Text style={s.empty}>Encara no hi ha marques registrades.</Text>
        ) : (
          dates.map(date => {
            const entries = byDate.get(date)!;
            return (
              <View key={date} style={s.section}>
                <Text style={s.sectionTitle}>{formatDate(new Date(date + 'T00:00'))}</Text>
                <View style={s.sectionCard}>
                  {entries.map(({ key, entry }, i) => {
                    const meta = EXERCISE_META[key];
                    // Amb descans i tots els trams: temps i nota «de mentida», entre cometes —
                    // orienta, però no és una prova feta (Pau, 25/11/2026)
                    const fict = isRestedFull(key, entry);
                    // sense armilla: no compta per a la nota → «—»
                    const mark = !barem ? null
                      : countsForMark(entry) || (fict && entry.vest !== false) ? entryMark(key, barem, entry) : null;
                    // El temps gran és el TOTAL (penalitzacions incloses: és el que dona la nota);
                    // a part, quantes n'hi ha i quant hi sumen (Pau, 25/11/2026)
                    const time = fmtTime(totalSec(key, entry));
                    const penSec = entry.penalties * meta.penaltySec;
                    const splits = entry.splits?.length ? splitsLine(key, entry) : [];
                    const info = [
                      entry.partial && !fict ? partialLabel(key, entry) : '',
                      entry.rested ? 'amb descans' : '',
                      entry.place,
                      entry.vest === false ? 'sense armilla' : '',
                      entry.by ? `crono: ${entry.by}` : '',
                    ].filter(Boolean);
                    return (
                      <View
                        key={entry.id}
                        style={[s.entryRow, i < entries.length - 1 && s.entryDivider, entry.partial && s.entryPartial]}
                      >
                        <View style={s.entryMain}>
                          {/* 1a línia: la prova */}
                          <Text style={s.disciplineName}>{meta.label}</Text>
                          {/* 2a: el temps i, al costat entre parèntesis, els parcials */}
                          <View style={s.timeLine}>
                            {/* Σ = suma de trams a mitges · ≈ = amb descans, s'hi acosta però no és una prova */}
                            {entry.partial && <Text style={s.sigma}>{fict ? '≈' : 'Σ'}</Text>}
                            <Text style={[s.valueNum, entry.partial && s.valueSum]}>{time}</Text>
                            {splits.length > 0 && (
                              <Text style={s.splitsTxt}>
                                ({splits.map(p => (p.sec !== null ? fmtTime(p.sec) : '—')).join(' · ')})
                              </Text>
                            )}
                            {penSec > 0 && (
                              <Text style={s.penTxt}>
                                (+{penSec} s)
                              </Text>
                            )}
                          </View>
                          {/* 3a: context — trams, descans, gimnàs, armilla */}
                          {info.length > 0 && <Text style={s.infoTxt} numberOfLines={2}>{info.join(' · ')}</Text>}
                        </View>

                        {/* Tipus centrat a l'altura de la nota, just a la seva esquerra (Pau, 25/11/2026) */}
                        <View style={[s.typeBadge, entry.type === 'simulacro' && s.typeBadgeSim]}>
                          <Text style={[s.typeBadgeText, entry.type === 'simulacro' && s.typeBadgeTextSim]}>
                            {TYPE_LABEL[entry.type] ?? entry.type}
                          </Text>
                        </View>
                        {/* Taronja = marca real (també per sota del 5); apagat = ≈ amb descans (Pau, 25/11/2026) */}
                        <Text style={[s.colMark, mark !== null && !fict && s.colMarkPass]}>
                          {/* amb descans: ≈ i color apagat, com el temps — orienta però no compta */}
                          {mark !== null ? `${fict ? '≈' : ''}${fmtMark(mark)}` : '—'}
                        </Text>

                        {/* Editar (a l'esquerra de la paperera) i esborrar a dos tocs */}
                        <View style={s.actions}>
                          <TouchableOpacity
                            onPress={() => router.push({ pathname: '/fit/add-score', params: { edit: entry.id, ex: key } })}
                            hitSlop={6} style={s.editBtn} accessibilityLabel="Editar la marca"
                          >
                            <IconPencil size={17} color={Colors.textMuted} />
                          </TouchableOpacity>
                          <DeleteButton onConfirm={() => deleteEntry(key, entry.id)} />
                        </View>
                      </View>
                    );
                  })}
                </View>
              </View>
            );
          })
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: FitColors.background },

  nav: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  navBtn:   { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  navTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.textMuted },

  content: { paddingHorizontal: 16, paddingBottom: 48, gap: 16 },

  // Add card
  addCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: FitColors.surface,
    borderRadius: 14, borderWidth: 1, borderColor: alpha(Colors.orange, 0.4), padding: 14,
  },
  addIconWrap: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: alpha(Colors.orange, 0.12),
    alignItems: 'center', justifyContent: 'center',
  },
  addTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: FitColors.text },
  addSub:   { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, marginTop: 1 },

  // Sections
  section: { gap: 8 },
  sectionTitle: {
    fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5,
    textTransform: 'uppercase', color: Colors.textMuted,
  },
  sectionCard: {
    backgroundColor: FitColors.surface, borderRadius: 14,
    borderWidth: 1, borderColor: FitColors.border, overflow: 'hidden',
  },

  // Entry row: tres línies a l'esquerra (prova · temps (parcials) · context), nota i accions a la dreta
  entryRow:     { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12, gap: 10 },
  entryDivider: { borderBottomWidth: 1, borderBottomColor: Colors.divider },
  // Només parcials: vora pròpia (discontínua, teal) dins de la targeta del dia
  entryPartial: { borderWidth: 1, borderStyle: 'dashed', borderColor: alpha(Colors.teal, 0.55), borderRadius: 12,
                  marginHorizontal: 6, marginVertical: 4, paddingHorizontal: 8 },
  entryMain:    { flex: 1, gap: 3 },
  disciplineName: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },
  timeLine:     { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', columnGap: 6 },
  valueNum:     { fontFamily: 'BarlowCondensed-Bold', fontSize: 22, color: FitColors.text },
  valueSum:     { color: Colors.textDim },
  sigma:        { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.teal, marginRight: -3 },
  penTxt:       { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.error },
  valueUnit:    { fontFamily: 'Barlow-SemiBold', fontSize: 11, color: Colors.textMuted },
  splitsTxt:    { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textDim },
  infoTxt:      { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  colMark:      { minWidth: 34, fontFamily: 'BarlowCondensed-Bold', fontSize: 22, color: Colors.textMuted, textAlign: 'right' },
  colMarkPass:  { color: Colors.orange },
  typeBadge:        { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5, backgroundColor: Colors.bgDark },
  typeBadgeSim:     { backgroundColor: alpha(Colors.orange, 0.1) },
  typeBadgeText:    { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 0.5, color: Colors.textMuted },
  typeBadgeTextSim: { color: Colors.orange },
  actions:      { flexDirection: 'row', alignItems: 'center', gap: 6 },
  editBtn:      { padding: 4, borderRadius: 6 },

  deleteBtn:      { padding: 4, borderRadius: 6 },
  deleteBtnArmed: { backgroundColor: alpha(Colors.error, 0.12) },

  empty: { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, textAlign: 'center', paddingTop: 20 },
});
