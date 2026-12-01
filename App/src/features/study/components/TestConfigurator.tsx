import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconListCheck, IconChecks, IconArrowsSort } from '@tabler/icons-react-native';
import { Colors, alpha, inkOn } from '@/core/theme/colors';
import { Dropdown } from './Dropdown';
import { SucreToggle } from './SucreToggle';
import { SubjectSelectorModal } from './SubjectSelectorModal';
import { FormatFields } from './FormatFields';
import { StartTestButton } from './StartTestButton';
import { DEFAULT_TEMA_PREGUNTES, TEMPS_OPTIONS } from '../types';
import { MOCK_TEMES } from '../mock';
import { TEMARI_SURFACE_DEEP } from '../temariTheme';
import type { QuestionCount, StudyBloc } from '../types';

const BOX_BORDER = Colors.border;     // borde sutil del cuadro

const FILTERS = ['Tot el temari', 'Notes febles', 'Menys vistos', 'Ordre del temari'];

// Estado ENTRENO — test configurable. La selección se guarda a nivel de tema
// (Set<number>); vacío = tot el temari. Los chips son selección rápida por bloc
// y "Veure tots" abre el selector detallado con búsqueda y temes individuales.
type Props = {
  blocs: StudyBloc[];
  preselectBlocId?: string;
  onStart: (cfg: { temes: number[]; preguntes: QuestionCount; temps: string; isSucre: boolean; filter: string }) => void;
  // Propòsits que NO donen nota (Vocabulari): en lloc del «Ets de sucre», aquest text
  noMarkNote?: string;
};

export function TestConfigurator({ blocs, preselectBlocId, onStart, noMarkNote }: Props) {
  const [filter,    setFilter]    = useState(FILTERS[0]);
  const [selected,  setSelected]  = useState<Set<number>>(() => {
    const b = preselectBlocId ? blocs.find(x => x.id === preselectBlocId) : undefined;
    return new Set<number>(b ? b.temes : []);
  });
  // 10 per defecte (23/11/2026, Pau). Abans arrencava a "Totes" per a la validació.
  const [preguntes, setPreguntes] = useState<string>(String(DEFAULT_TEMA_PREGUNTES));
  const [temps,     setTemps]     = useState(TEMPS_OPTIONS[0]);
  const [isSucre,   setIsSucre]   = useState(false);   // "Ets de sucre" — true = el test no compta per a la mitjana
  const [modalOpen, setModalOpen] = useState(false);

  const allTemes = useMemo(() => blocs.flatMap(b => b.temes), [blocs]);
  const total    = allTemes.length;
  const isAll    = selected.size === 0 || selected.size === total;
  const selCount = isAll ? total : selected.size;

  // ⚠️ Los blocs van SIEMPRE en el orden del temari (A→I) y no se reordenan.
  // Antes los seleccionados subían al principio para que no quedaran escondidos
  // detrás de "Veure tots" — pero un chip que salta de sitio al tocarlo hace
  // perder de vista lo que acabas de pulsar. Se puede prescindir del apaño
  // porque desde el remapeo son 9 blocs y no 13: caben todos en la rejilla, así
  // que ya no hay nada que rescatar.
  //
  // Celdas de la rejilla 4-col: "Tots" + los 9 blocs + "Veure tots" = 11 → 3
  // filas, con un hueco al final. Se rellena con null para que los cuadros
  // conserven el mismo tamaño. "Veure tots" sigue existiendo: la rejilla
  // selecciona por BLOC y el modal permite bajar a temes sueltos.
  type Cell = { kind: 'tots' } | { kind: 'veure' } | { kind: 'bloc'; bloc: StudyBloc };
  const rows = useMemo(() => {
    const items: Cell[] = [
      { kind: 'tots' },
      ...blocs.map(b => ({ kind: 'bloc', bloc: b }) as Cell),
      { kind: 'veure' },
    ];
    const out: (Cell | null)[][] = [];
    for (let i = 0; i < items.length; i += 4) {
      const row: (Cell | null)[] = items.slice(i, i + 4);
      while (row.length < 4) row.push(null);
      out.push(row);
    }
    return out;
  }, [blocs]);

  // toca un chip de bloc: marca/desmarca todos sus temes. Desde "tots" (vacío)
  // arranca de cero, así el chip equivale a "només aquest bloc".
  function toggleBloc(bloc: StudyBloc) {
    setSelected(prev => {
      const next = isAll ? new Set<number>() : new Set(prev);
      const full = bloc.temes.every(n => next.has(n));
      bloc.temes.forEach(n => (full ? next.delete(n) : next.add(n)));
      return next;
    });
  }
  function selectAll() { setSelected(new Set()); }  // vacío = tots

  function start() {
    onStart({
      temes: isAll ? allTemes : [...selected],
      preguntes: Number(preguntes),
      temps,
      isSucre,
      filter,
    });
  }

  return (
    <View style={s.wrap}>
      {/* 1. Temes a incloure (+ recompte) + filtro */}
      <View style={s.labelRow}>
        <View style={s.labelLeft}>
          <Text style={s.label}>Temes a incloure</Text>
          <Text style={s.labelCount}>{selCount}/{total}</Text>
        </View>
        <Dropdown value={filter} options={FILTERS} onChange={setFilter} icon={IconArrowsSort} surface={TEMARI_SURFACE_DEEP} transparent />
      </View>

      {/* 2. Rejilla 4-col de cuadros uniformes: Tots · blocs · Veure tots */}
      <View style={s.grid}>
        {rows.map((row, i) => (
          <View key={i} style={s.gridRow}>
            {row.map((cell, j) => {
              if (!cell) return <View key={`gap-${j}`} style={s.cell} />;

              if (cell.kind === 'tots') return (
                <TouchableOpacity
                  key="tots"
                  style={[s.cell, s.box, isAll && s.boxAll]}
                  onPress={selectAll}
                  activeOpacity={0.8}
                >
                  <IconChecks size={16} color={isAll ? inkOn(Colors.teal) : Colors.textMuted} />
                  <Text style={[s.boxText, isAll && s.boxTextAll]} numberOfLines={1}>Tots</Text>
                </TouchableOpacity>
              );

              if (cell.kind === 'veure') return (
                <TouchableOpacity
                  key="veure"
                  style={[s.cell, s.box, s.boxAction]}
                  onPress={() => setModalOpen(true)}
                  activeOpacity={0.8}
                >
                  <IconListCheck size={16} color={Colors.blue} />
                  <Text style={[s.boxText, { color: Colors.blue }]} numberOfLines={1}>Veure tots</Text>
                </TouchableOpacity>
              );

              const bloc    = cell.bloc;
              const full    = !isAll && bloc.temes.every(n => selected.has(n));
              const partial = !isAll && !full && bloc.temes.some(n => selected.has(n));
              const Icon    = bloc.icon;
              return (
                <TouchableOpacity
                  key={bloc.id}
                  style={[
                    s.cell, s.box,
                    // Vora IGUAL para los nueve: con una vora por bloc la
                    // rejilla se leía como un arcoíris y el color dejaba de
                    // decir nada. En repòs el color vive solo en el icono.
                    partial && { backgroundColor: alpha(bloc.color, 0.22) },
                    // Ple: la vora se tiñe del mismo color que el fondo — un canto
                    // neutro alrededor de un bloque de color lo deja como recortado.
                    full    && { backgroundColor: bloc.color, borderColor: bloc.color },
                  ]}
                  onPress={() => toggleBloc(bloc)}
                  activeOpacity={0.8}
                >
                  <Icon size={16} color={full ? inkOn(bloc.color) : bloc.color} />
                  <Text
                    style={[
                      s.boxText,
                      partial && s.boxTextActive,
                      full && { color: inkOn(bloc.color) },
                    ]}
                    numberOfLines={1}
                  >{bloc.short}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>

      {/* 3. Format — compartit amb la resta de propòsits de test */}
      <FormatFields
        preguntes={preguntes} temps={temps}
        onPreguntes={setPreguntes} onTemps={setTemps}
      />

      {/* 4. Ets de sucre — només el test clàssic dona nota per a la mitjana */}
      {noMarkNote
        ? <Text style={s.noMark}>{noMarkNote}</Text>
        : <SucreToggle value={isSucre} onChange={setIsSucre} />}

      {/* 5. Començar test */}
      <StartTestButton onPress={start} />

      {/* selector detallat de temes */}
      <SubjectSelectorModal
        visible={modalOpen}
        blocs={blocs}
        temesByBloc={MOCK_TEMES}
        initial={isAll ? new Set(allTemes) : selected}
        onClose={() => setModalOpen(false)}
        onApply={(temes) => {
          setSelected(temes.size === total ? new Set() : temes);
          setModalOpen(false);
        }}
      />
    </View>
  );
}

const s = StyleSheet.create({
  noMark: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  wrap:     { gap: 12 },
  labelRow:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', zIndex: 30 },
  labelLeft: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  label:     { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textDim, fontVariant: ['small-caps'] },
  labelCount:{ fontFamily: 'Barlow-Medium', fontSize: 11, color: Colors.textMuted },

  grid:        { gap: 7 },
  gridRow:     { flexDirection: 'row', gap: 7 },
  cell:        { flex: 1, aspectRatio: 2 },                 // mitad de altura, uniforme (también los huecos)
  // ⚠️ La caja va VACÍA en reposo, con la MISMA vora para los nueve: el color
  // identitario del bloc lo lleva solo el icono. El relleno queda reservado
  // para decir "este bloc está dentro del test" — antes todas iban con fondo y
  // la selección se notaba únicamente en la vora, así que lo elegido y lo no
  // elegido pesaban lo mismo en la rejilla.
  box:         { alignItems: 'center', justifyContent: 'center', gap: 3, paddingHorizontal: 4, borderRadius: 9, borderWidth: 1, borderColor: BOX_BORDER, backgroundColor: 'transparent' },
  // "Tots" ple va en TEAL y no en el verde de acción: el verde es el botón que
  // pulsas para empezar, y repetirlo en un chip de selección confunde qué es
  // información y qué es acción.
  boxAll:      { backgroundColor: Colors.teal, borderColor: Colors.teal },
  boxAction:   { backgroundColor: 'transparent', borderColor: Colors.blue, borderStyle: 'dashed' },  // "Veure tots"
  boxText:     { fontFamily: 'Barlow-SemiBold', fontSize: 9, color: Colors.textMuted, textAlign: 'center', maxWidth: '94%' },
  boxTextActive: { color: Colors.textPrimary },
  boxTextAll:  { color: inkOn(Colors.teal) },

});
