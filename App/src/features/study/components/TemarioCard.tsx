import { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { IconChevronDown, IconChevronRight, IconCheck, IconArrowsSort, IconChartLine, IconChartHistogram, IconStack2, IconFilter, IconHistory } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { SectionCard } from './SectionCard';
import { FilterTabs, FilterChips } from './Filters';
import { ExamFreqModal } from './ExamFreqModal';
import { BlocTile } from './BlocTile';
import type { StudyBloc, StudySort, TemaScore } from '../types';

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

type Props = { blocs: StudyBloc[]; temes: TemaScore[] };
type View_ = 'bloc' | 'tema';

const TEMA_COLS = 5;
const TEMA_INITIAL = 15;   // 3 files; la resta, «+N temes més»

// Mateixos criteris que els blocs. «Menys vistos» → els que tenen menys tests.
function sortTemes(temes: TemaScore[], sort: StudySort): TemaScore[] {
  const arr = [...temes];
  if (sort === 'leastSeenPct' || sort === 'leastSeenAbs') return arr.sort((a, b) => a.tests - b.tests || a.numero - b.numero);
  const dir = sort === 'bestMark' ? -1 : 1;
  return arr.sort((a, b) => {
    if (a.last === null && b.last === null) return a.numero - b.numero;
    if (a.last === null) return 1;
    if (b.last === null) return -1;
    return dir * (a.last - b.last);
  });
}

// Todavía sin datos: la rejilla de blocs a cero dice la verdad pero no dice qué
// hacer con ella. Nueve caselles buides es fácil leerlas como "app a medias" en
// vez de "encara no has començat". Se sustituye por una frase y la acción.
const isEmpty = (blocs: StudyBloc[]) => blocs.every(b => b.seenTemes === 0);

export function TemarioCard({ blocs, temes }: Props) {
  const router = useRouter();
  // Filtre Blocs | Temes (Pau, 01/12/2026)
  const [view, setView] = useState<View_>('bloc');
  // A «Temes», quins blocs (lletres A–I, selecció múltiple com els trams de Fit). [] = tots
  const [pickedBlocs, setPickedBlocs] = useState<string[]>([]);
  const [freqOpen, setFreqOpen] = useState(false);   // «Què va caure als exàmens passats»
  const [sort,     setSort]     = useState<StudySort>('bestMark');
  const [menu,     setMenu]     = useState(false);
  const [expanded, setExpanded] = useState(false);

  const sorted  = useMemo(() => sortBlocs(blocs, sort), [blocs, sort]);
  const visible = expanded ? sorted : sorted.slice(0, INITIAL);

  const sortedTemes  = useMemo(
    () => sortTemes(pickedBlocs.length ? temes.filter(t => pickedBlocs.includes(t.blocId)) : temes, sort),
    [temes, sort, pickedBlocs]);
  const visibleTemes = expanded ? sortedTemes : sortedTemes.slice(0, TEMA_INITIAL);
  const rest    = view === 'bloc' ? blocs.length - INITIAL : sortedTemes.length - TEMA_INITIAL;
  const temaRows: (TemaScore | null)[][] = [];
  for (let i = 0; i < visibleTemes.length; i += TEMA_COLS) {
    const row: (TemaScore | null)[] = visibleTemes.slice(i, i + TEMA_COLS);
    while (row.length < TEMA_COLS) row.push(null);
    temaRows.push(row);
  }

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

        {/* El peu es queda: «Estadístiques» segueix valent sense tests (hi ha «Què cau més»).
            «Test ràpid» tret el 01/12/2026 (Pau): repetia la pestanya Test. */}
        <View style={s.actionsSep} />
        <View style={s.actions}>
          <TouchableOpacity style={s.action} onPress={() => router.push('/study/stats')} activeOpacity={0.7}>
            <IconChartLine size={15} color={Colors.teal} />
            <Text style={s.actionText}>Estadístiques</Text>
            <IconChevronRight size={14} color={Colors.teal} />
          </TouchableOpacity>
          <View style={s.vsep} />
          <TouchableOpacity style={s.action} onPress={() => setFreqOpen(true)} activeOpacity={0.7}>
            <IconHistory size={15} color={Colors.teal} />
            <Text style={s.actionText}>Exàmens passats</Text>
          </TouchableOpacity>
        </View>
        <ExamFreqModal visible={freqOpen} onClose={() => setFreqOpen(false)}
          onOpenBloc={id => router.push({ pathname: '/study/bloc', params: { bloc: id } })} />
      </SectionCard>
    );
  }

  return (
    <SectionCard label="TEMARI" right={sortControl}>
      {/* matriz de blocs 4 columnas — tocar un tile = fitxa del bloc (/study/bloc):
          com vas a cada tema. Abans obria el «Test ràpid» (Pau, 01/12/2026) */}
      {/* Filtres amb l'estil dels gràfics de Fit (Pau, 01/12/2026) */}
      <View style={s.filters}>
        <FilterTabs<View_>
          icon={IconStack2}
          options={[{ value: 'bloc', label: 'Blocs' }, { value: 'tema', label: 'Temes' }]}
          value={view}
          onChange={v => { setView(v); setExpanded(false); }}
        />
        {view === 'tema' ? (
          <FilterChips
            icon={IconFilter}
            options={blocs.map(b => ({ key: b.id, label: b.letter, color: b.color }))}
            picked={pickedBlocs}
            onChange={p => { setPickedBlocs(p); setExpanded(false); }}
          />
        ) : null}
      </View>

      {view === 'tema' ? (
        <View style={s.grid}>
          {temaRows.map((row, i) => (
            <View key={i} style={s.gridRow}>
              {row.map((t, j) => {
                if (!t) return <View key={`gap-${j}`} style={s.gap} />;
                const bloc = blocs.find(b => b.id === t.blocId)!;
                const has = t.last !== null;
                return (
                  <TouchableOpacity
                    key={t.numero}
                    style={[s.temaTile, has ? { backgroundColor: bloc.bgColor ?? Colors.surfaceRaised } : s.temaTileEmpty]}
                    onPress={() => router.push({ pathname: '/study/bloc', params: { bloc: t.blocId } })}
                    activeOpacity={0.8}
                  >
                    <Text style={[s.temaNum, { color: has ? (bloc.textColor ?? Colors.textSecondary) : Colors.textDim }]}>T{t.numero}</Text>
                    <Text style={[s.temaScore, { color: has ? '#FFFFFF' : Colors.textMuted }]}>
                      {has ? t.last!.toFixed(1).replace('.', ',') : '—'}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
      ) : (
      <View style={s.grid}>
        {rows.map((row, i) => (
          <View key={i} style={s.gridRow}>
            {row.map((bloc, j) =>
              bloc
                ? <BlocTile key={bloc.id} bloc={bloc} onPress={() => router.push({ pathname: '/study/bloc', params: { bloc: bloc.id } })} />
                : <View key={`gap-${j}`} style={s.gap} />
            )}
          </View>
        ))}
      </View>
      )}

      {/* desplegar / colapsar */}
      {rest > 0 && (
        <TouchableOpacity style={s.moreBtn} onPress={() => setExpanded(e => !e)} activeOpacity={0.7}>
          <Text style={s.moreText}>{expanded ? 'Mostrar menys' : `+${rest} ${view === 'bloc' ? 'blocs' : 'temes'} més`}</Text>
        </TouchableOpacity>
      )}

      {/* Peu: les teves estadístiques | què va caure als exàmens passats (Pau, 01/12/2026) */}
      <View style={s.actionsSep} />
      <View style={s.actions}>
        <TouchableOpacity style={s.action} onPress={() => router.push('/study/stats')} activeOpacity={0.7}>
          <IconChartLine size={15} color={Colors.teal} />
          <Text style={s.actionText}>Estadístiques</Text>
          <IconChevronRight size={14} color={Colors.teal} />
        </TouchableOpacity>

        <View style={s.vsep} />

        <TouchableOpacity style={s.action} onPress={() => setFreqOpen(true)} activeOpacity={0.7}>
          <IconHistory size={15} color={Colors.teal} />
          <Text style={s.actionText}>Exàmens passats</Text>
        </TouchableOpacity>
      </View>
      <ExamFreqModal
        visible={freqOpen}
        onClose={() => setFreqOpen(false)}
        onOpenBloc={id => router.push({ pathname: '/study/bloc', params: { bloc: id } })}
      />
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
  filters: { gap: 6, alignItems: 'center' },
  vsep:    { width: 1, alignSelf: 'stretch', backgroundColor: Colors.border },

  // rajola de tema: més petita que la de bloc (n'hi ha 34). Mateixos colors del bloc
  temaTile:      { flex: 1, aspectRatio: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 1 },
  temaTileEmpty: { backgroundColor: Colors.bgDark, borderWidth: 1, borderColor: Colors.border },
  temaNum:       { fontFamily: 'Barlow-SemiBold', fontSize: 10.5 },
  temaScore:     { fontFamily: 'BarlowCondensed-Bold', fontSize: 15, lineHeight: 16 },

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
});
