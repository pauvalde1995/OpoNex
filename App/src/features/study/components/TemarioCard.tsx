import { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { IconChevronDown, IconChevronRight, IconCheck, IconArrowsSort, IconChartLine, IconBolt, IconChartHistogram } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { SectionCard } from './SectionCard';
import { BlocTile } from './BlocTile';
import type { StudyBloc, StudySort } from '../types';

const INFO = Colors.blue;       // acento azul para el control de orden
const INITIAL = 8;              // blocs visibles antes de desplegar
const COLS = 4;

const SORT_LABELS: Record<StudySort, string> = {
  bestMark:     'Millor nota',
  worstMark:    'Pitjor nota',
  leastSeenPct: 'Menys % vistos',
  leastSeenAbs: 'Menys temes vistos',
};
const SORT_ORDER: StudySort[] = ['bestMark', 'worstMark', 'leastSeenPct', 'leastSeenAbs'];

// Ordena los blocs según el criterio. Los blocs sin nota (mark null) van al
// final en los órdenes por nota; en los órdenes por vistos manda el contador.
function sortBlocs(blocs: StudyBloc[], sort: StudySort): StudyBloc[] {
  const arr = [...blocs];
  const byMark = (dir: number) => arr.sort((a, b) => {
    if (a.mark === null && b.mark === null) return 0;
    if (a.mark === null) return 1;
    if (b.mark === null) return -1;
    return dir * (a.mark - b.mark);
  });
  switch (sort) {
    case 'bestMark':     return byMark(-1);
    case 'worstMark':    return byMark(1);
    case 'leastSeenPct': return arr.sort((a, b) => a.seenTemes / a.temes.length - b.seenTemes / b.temes.length);
    case 'leastSeenAbs': return arr.sort((a, b) => a.seenTemes - b.seenTemes);
  }
}

type Props = { blocs: StudyBloc[] };

// Todavía sin datos: la rejilla de blocs a cero dice la verdad pero no dice qué
// hacer con ella. Nueve caselles buides es fácil leerlas como "app a medias" en
// vez de "encara no has començat". Se sustituye por una frase y la acción.
const isEmpty = (blocs: StudyBloc[]) => blocs.every(b => b.seenTemes === 0);

export function TemarioCard({ blocs }: Props) {
  const router = useRouter();
  const [sort,     setSort]     = useState<StudySort>('bestMark');
  const [menu,     setMenu]     = useState(false);
  const [expanded, setExpanded] = useState(false);

  const sorted  = useMemo(() => sortBlocs(blocs, sort), [blocs, sort]);
  const visible = expanded ? sorted : sorted.slice(0, INITIAL);
  const rest    = blocs.length - INITIAL;

  // partir en filas de 4 y rellenar la última con huecos para conservar tamaño
  const rows: (StudyBloc | null)[][] = [];
  for (let i = 0; i < visible.length; i += COLS) {
    const row: (StudyBloc | null)[] = visible.slice(i, i + COLS);
    while (row.length < COLS) row.push(null);
    rows.push(row);
  }

  // control de orden — vive fuera de la card, en la línea del label "TEMARIO"
  const sortControl = (
    <View style={[s.sortWrap, menu && s.sortWrapOpen]}>
      <TouchableOpacity style={s.sortBtn} onPress={() => setMenu(m => !m)} activeOpacity={0.7}>
        <IconArrowsSort size={13} color={INFO} />
        <Text style={s.sortText}>{SORT_LABELS[sort]}</Text>
        <IconChevronDown size={13} color={INFO} />
      </TouchableOpacity>

      {menu && (
        <View style={s.menu}>
          {SORT_ORDER.map(opt => (
            <TouchableOpacity
              key={opt}
              style={s.menuItem}
              onPress={() => { setSort(opt); setMenu(false); }}
              activeOpacity={0.7}
            >
              <Text style={[s.menuLabel, opt === sort && { color: INFO }]}>{SORT_LABELS[opt]}</Text>
              {opt === sort && <IconCheck size={14} color={INFO} />}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  // Sin ningún tema visto, el control de orden tampoco tiene sentido: no hay
  // nada que ordenar.
  if (isEmpty(blocs)) {
    return (
      <SectionCard label="TEMARI">
        <View style={s.empty}>
          <IconChartHistogram size={30} color={Colors.teal} />
          <Text style={s.emptyTitle}>Encara no has fet cap test</Text>
          <Text style={s.emptyBody}>
            Fes-ne un i aquí veuràs com vas per cada bloc del temari.
          </Text>
          <TouchableOpacity
            style={s.emptyCta}
            onPress={() => router.push('/study/test')}
            activeOpacity={0.85}
          >
            <Text style={s.emptyCtaText}>Fer el primer test</Text>
          </TouchableOpacity>
        </View>

        {/* El peu se queda: "Estadístiques" y "Test ràpid" siguen valiendo, y
            quitarlos escondería dos caminos que ya funcionan. */}
        <View style={s.actionsSep} />
        <View style={s.actions}>
          <TouchableOpacity style={s.action} onPress={() => router.push('/study/stats')} activeOpacity={0.7}>
            <IconChartLine size={15} color={Colors.teal} />
            <Text style={s.actionText}>Estadístiques</Text>
          </TouchableOpacity>
          <View style={s.vsep} />
          <TouchableOpacity style={s.action} onPress={() => router.push('/study/temari')} activeOpacity={0.7}>
            <IconBolt size={15} color={Colors.teal} />
            <Text style={s.actionText}>Test ràpid</Text>
            <IconChevronRight size={14} color={Colors.teal} />
          </TouchableOpacity>
        </View>
      </SectionCard>
    );
  }

  return (
    <SectionCard label="TEMARI" right={sortControl}>
      {/* matriz de blocs 4 columnas — tocar un tile = test ràpid d'aquest bloc
          (l'acció "Test ràpid" del peu ho explica amb paraules) */}
      <View style={s.grid}>
        {rows.map((row, i) => (
          <View key={i} style={s.gridRow}>
            {row.map((bloc, j) =>
              bloc
                ? <BlocTile key={bloc.id} bloc={bloc} onPress={() => router.push(`/study/temari?bloc=${bloc.id}`)} />
                : <View key={`gap-${j}`} style={s.gap} />
            )}
          </View>
        ))}
      </View>

      {/* desplegar / colapsar */}
      {rest > 0 && (
        <TouchableOpacity style={s.moreBtn} onPress={() => setExpanded(e => !e)} activeOpacity={0.7}>
          <Text style={s.moreText}>{expanded ? 'Mostrar menys' : `+${rest} blocs més`}</Text>
        </TouchableOpacity>
      )}

      {/* Peu d'accions: les dues funcions de la caixa, amb nom. Partit per una
          línia vertical, com la caixa EINES — mateix idioma visual. */}
      <View style={s.actionsSep} />
      <View style={s.actions}>
        <TouchableOpacity style={s.action} onPress={() => router.push('/study/stats')} activeOpacity={0.7}>
          <IconChartLine size={15} color={Colors.teal} />
          <Text style={s.actionText}>Estadístiques</Text>
        </TouchableOpacity>

        <View style={s.vsep} />

        <TouchableOpacity style={s.action} onPress={() => router.push('/study/temari')} activeOpacity={0.7}>
          <IconBolt size={15} color={Colors.teal} />
          <Text style={s.actionText}>Test ràpid</Text>
          <IconChevronRight size={14} color={Colors.teal} />
        </TouchableOpacity>
      </View>
    </SectionCard>
  );
}

const s = StyleSheet.create({
  empty:      { alignItems: 'center', gap: 8, paddingTop: 14, paddingBottom: 4, paddingHorizontal: 12 },
  emptyTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textPrimary, textAlign: 'center' },
  emptyBody:  { fontFamily: 'Barlow-Regular', fontSize: 12.5, lineHeight: 17, color: Colors.textDim, textAlign: 'center', maxWidth: 260 },
  emptyCta:   { marginTop: 4, backgroundColor: Colors.green, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 22 },
  emptyCtaText: { fontFamily: 'Barlow-SemiBold', fontSize: 13.5, color: Colors.onGreen },
  // control de orden (en la línea del label) + su menú flotante
  sortWrap:     { position: 'relative' },
  sortWrapOpen: { zIndex: 30 },               // eleva al abrir para que el menú flote
  sortBtn:      { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 8, paddingVertical: 4, paddingRight: 0, paddingLeft: 10 },
  sortText:     { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: INFO },

  menu:      { position: 'absolute', top: '100%', right: 0, marginTop: 6, minWidth: 190, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 10, paddingVertical: 4, zIndex: 30, elevation: 8, shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 12, shadowOffset: { width: 0, height: 6 } },
  menuItem:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 9, paddingHorizontal: 12 },
  menuLabel: { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textSecondary },

  grid:    { gap: 6 },
  gridRow: { flexDirection: 'row', gap: 6 },
  gap:     { flex: 1 },

  // desplegar/colapsar: es navegación auxiliar, no una acción del core — bien atenuada
  moreBtn:  { alignItems: 'center', paddingVertical: 8, marginTop: 2 },
  moreText: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },

  // peu d'accions — el separador va a ample complet (compensa el padding 14 de SectionCard).
  // Les dues accions tenen el MATEIX pes: mateix color (teal). El verd PRIMARY queda
  // reservat als botons que arrenquen un test de veritat (EinesCard).
  actionsSep: { height: 1, backgroundColor: Colors.border, marginHorizontal: -14, marginTop: 2 },
  actions:    { flexDirection: 'row', alignItems: 'stretch', marginBottom: -4 },
  action:     { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 9 },
  actionText: { fontFamily: 'Barlow-SemiBold', fontSize: 12.5, color: Colors.teal },
  vsep:       { width: 1, alignSelf: 'stretch', backgroundColor: Colors.border },
});
