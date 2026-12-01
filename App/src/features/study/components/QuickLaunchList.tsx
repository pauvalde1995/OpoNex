import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/core/theme/colors';
import { BlocLaunchRow } from './BlocLaunchRow';
import type { StudyBloc, StudyTema } from '../types';

// Sección B — lanzamiento rápido por bloques. Cada fila lleva su toggle "de
// sucre" (sucre=true ⇒ esa tirada no compta para la media).
type Props = {
  blocs: StudyBloc[];
  expandedBlocId?: string;   // bloc a pre-expandir (entrada desde un BlocTile)
  title?: string;            // título de la caja en small caps; si se omite, no se muestra
  onLaunchBloc: (bloc: StudyBloc, preguntes: number, sucre: boolean) => void;
  onLaunchTema: (bloc: StudyBloc, tema: StudyTema, preguntes: number, sucre: boolean) => void;
};

export function QuickLaunchList({ blocs, expandedBlocId, title, onLaunchBloc, onLaunchTema }: Props) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.header}>{title}</Text> : null}
      <View style={s.list}>
        {blocs.map(bloc => (
          <BlocLaunchRow
            key={bloc.id}
            bloc={bloc}
            initiallyExpanded={bloc.id === expandedBlocId}
            onLaunchBloc={onLaunchBloc}
            onLaunchTema={onLaunchTema}
          />
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap:   { gap: 8 },
  header: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.textMuted, paddingHorizontal: 4, paddingTop: 6 },
  list:   { gap: 8 },
});
