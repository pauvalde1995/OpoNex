import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { IconPlayerPlayFilled, IconChevronDown, IconChevronRight, IconCandy, IconCandyOff } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { QuestionCountBadge } from './QuestionCountBadge';
import { TemaLaunchRow } from './TemaLaunchRow';
import { MOCK_TEMES } from '../mock';
import { TEMARI } from '../temariTheme';
import { DEFAULT_BLOC_PREGUNTES } from '../types';
import type { StudyBloc, StudyTema } from '../types';

const PRIMARY      = Colors.green;
const PRIMARY_TEXT = Colors.onGreen;
const SUCRE        = Colors.greenLight;   // candy actiu — "de sucre" (aquesta tirada no compta)

// Fila de bloc en la lista de lanzamiento rápido. Badge de preguntas
// (default 15), toggle "de sucre", play y expand de temas.
type Props = {
  bloc: StudyBloc;
  initiallyExpanded?: boolean;
  onLaunchBloc: (bloc: StudyBloc, preguntes: number, sucre: boolean) => void;
  onLaunchTema: (bloc: StudyBloc, tema: StudyTema, preguntes: number, sucre: boolean) => void;
};

export function BlocLaunchRow({ bloc, initiallyExpanded, onLaunchBloc, onLaunchTema }: Props) {
  const [expanded,  setExpanded]  = useState(!!initiallyExpanded);
  const [preguntes, setPreguntes] = useState(DEFAULT_BLOC_PREGUNTES);
  const [sucre,     setSucre]     = useState(false);   // de sucre = aquesta tirada no compta
  const [menuOpen,  setMenuOpen]  = useState(false);   // eleva la fila si un dropdown de preguntes está abierto
  const Icon  = bloc.icon;
  const temes = MOCK_TEMES[bloc.id] ?? [];
  const hasScore = bloc.mark !== null;
  // Mòbil estret (< 380 px): els 5 controls no deixen lloc al nom ("LEGISLACI Ó…").
  // Llavors els controls baixen a una segona línia, alineats a la dreta.
  const compact = useWindowDimensions().width < 380;

  return (
    <View style={[s.card, menuOpen && s.cardRaised]}>
      <View style={compact ? undefined : s.rowWide}>
      <View style={[s.rowContent, !compact && { flex: 1, paddingRight: 0 }]}>
        <View style={s.iconWrap}>
          <Icon size={20} color={bloc.color} />
        </View>

        <TouchableOpacity style={s.info} onPress={() => setExpanded(e => !e)} activeOpacity={0.7}>
          <Text style={s.name} numberOfLines={2}>{bloc.name}</Text>
          <Text style={s.sub}>{temes.length} temes</Text>
        </TouchableOpacity>

        {compact && <Chevron expanded={expanded} onPress={() => setExpanded(e => !e)} />}
      </View>
      <View style={compact ? s.controlsCompact : s.controlsInline}>
        <View style={s.nota}>
          <Text style={[s.notaText, !hasScore && s.notaEmpty]}>{hasScore ? bloc.mark!.toFixed(1).replace('.', ',') : '—'}</Text>
        </View>

        {/* de sucre: icono toggle (off = caramelo tachado · on = caramelo verde) */}
        <TouchableOpacity style={[s.sucre, sucre && s.sucreOn]} onPress={() => setSucre(v => !v)} activeOpacity={0.7}>
          {sucre
            ? <IconCandy size={16} color={SUCRE} />
            : <IconCandyOff size={16} color={Colors.textMuted} />}
        </TouchableOpacity>

        <QuestionCountBadge value={preguntes} onChange={setPreguntes} onOpenChange={setMenuOpen} />

        <TouchableOpacity style={s.play} onPress={() => onLaunchBloc(bloc, preguntes, sucre)} activeOpacity={0.85}>
          <IconPlayerPlayFilled size={12} color={PRIMARY_TEXT} />
        </TouchableOpacity>

        {!compact && <Chevron expanded={expanded} onPress={() => setExpanded(e => !e)} />}
      </View>

      </View>

      {expanded && (
        <View style={s.temes}>
          {temes.map(tema => (
            <TemaLaunchRow
              key={tema.numero}
              tema={tema}
              onLaunch={(tm, n, sc) => onLaunchTema(bloc, tm, n, sc)}
              onMenuOpenChange={setMenuOpen}
            />
          ))}
        </View>
      )}
    </View>
  );
}

function Chevron({ expanded, onPress }: { expanded: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity style={s.chevron} onPress={onPress} activeOpacity={0.7}>
      {expanded
        ? <IconChevronDown size={16} color={Colors.textMuted} />
        : <IconChevronRight size={16} color={Colors.textMuted} />}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  rowWide:         { flexDirection: 'row', alignItems: 'center' },
  controlsInline:  { flexDirection: 'row', alignItems: 'center', gap: 6, paddingRight: 8, paddingLeft: 6 },
  controlsCompact: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 8, paddingHorizontal: 8, paddingBottom: 8, marginTop: -4 },
  card:       { backgroundColor: Colors.surfaceSunken, borderWidth: 1, borderColor: Colors.divider, borderRadius: 12 },
  cardRaised: { zIndex: 50, elevation: 12 },
  rowContent: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10, paddingHorizontal: 8 },
  iconWrap:   { width: 28, alignItems: 'center', justifyContent: 'center' },
  info:       { flex: 1, gap: 2 },
  name:       { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textPrimary, fontVariant: ['small-caps'] },
  sub:        { fontFamily: 'Barlow-Regular', fontSize: 10.5, color: Colors.textMuted },
  nota:       { minWidth: 32, alignItems: 'center', justifyContent: 'center', paddingVertical: 4, paddingHorizontal: 7, borderRadius: 7, backgroundColor: TEMARI.elevated },
  notaText:   { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textSecondary },
  notaEmpty:  { color: Colors.textMuted },
  sucre:      { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  sucreOn:    { backgroundColor: alpha(Colors.greenLight, 0.16) },
  play:       { width: 23, height: 23, borderRadius: 11.5, backgroundColor: PRIMARY, alignItems: 'center', justifyContent: 'center' },
  chevron:    { width: 22, alignItems: 'center', justifyContent: 'center' },
  temes:      { borderTopWidth: 1, borderTopColor: TEMARI.border, paddingBottom: 4 },
});
