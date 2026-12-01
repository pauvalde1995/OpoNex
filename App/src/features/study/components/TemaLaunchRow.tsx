import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconPlayerPlayFilled, IconCandy, IconCandyOff } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { QuestionCountBadge } from './QuestionCountBadge';
import { TEMARI } from '../temariTheme';
import type { StudyTema } from '../types';

const PRIMARY = Colors.green;
const SUCRE   = Colors.greenLight;   // candy actiu — "de sucre" (aquesta tirada no compta)

// Sub-fila de tema (indentada) dentro de un bloc expandido.
type Props = {
  tema: StudyTema;
  onLaunch: (tema: StudyTema, preguntes: number, sucre: boolean) => void;
  onMenuOpenChange?: (open: boolean) => void;
};

export function TemaLaunchRow({ tema, onLaunch, onMenuOpenChange }: Props) {
  const [preguntes, setPreguntes] = useState(tema.defaultPreguntes);
  const [sucre,     setSucre]     = useState(false);   // de sucre = aquesta tirada no compta
  const hasScore = tema.score !== null;

  return (
    <View style={s.row}>
      <View style={s.info}>
        <Text style={s.name} numberOfLines={2}>T{tema.numero}. {tema.name}</Text>
      </View>
      <View style={s.nota}>
        <Text style={[s.notaText, !hasScore && s.notaEmpty]}>{hasScore ? tema.score!.toFixed(1) : '—'}</Text>
      </View>
      {/* de sucre: icono toggle (off = caramelo tachado · on = caramelo verde) */}
      <TouchableOpacity style={[s.sucre, sucre && s.sucreOn]} onPress={() => setSucre(v => !v)} activeOpacity={0.7}>
        {sucre
          ? <IconCandy size={16} color={SUCRE} />
          : <IconCandyOff size={16} color={Colors.textMuted} />}
      </TouchableOpacity>
      <QuestionCountBadge value={preguntes} onChange={setPreguntes} onOpenChange={onMenuOpenChange} />
      <TouchableOpacity style={s.play} onPress={() => onLaunch(tema, preguntes, sucre)} activeOpacity={0.85}>
        <IconPlayerPlayFilled size={12} color={PRIMARY} />
      </TouchableOpacity>
      {/* alinea badge/play con la fila del bloc (que lleva chevron) */}
      <View style={s.chevSpacer} />
    </View>
  );
}

const s = StyleSheet.create({
  row:       { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8, paddingHorizontal: 8 },
  info:      { flex: 1 },
  name:      { fontFamily: 'Barlow-Medium', fontSize: 12, color: Colors.textSecondary },
  nota:      { minWidth: 32, alignItems: 'center', justifyContent: 'center', paddingVertical: 4, paddingHorizontal: 7, borderRadius: 7, backgroundColor: TEMARI.elevated },
  notaText:  { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.textSecondary },
  notaEmpty: { color: Colors.textMuted },
  sucre:     { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  sucreOn:   { backgroundColor: alpha(Colors.greenLight, 0.16) },
  play:      { width: 23, height: 23, borderRadius: 11.5, borderWidth: 1.5, borderColor: PRIMARY, alignItems: 'center', justifyContent: 'center' },
  chevSpacer:{ width: 22 },
});
