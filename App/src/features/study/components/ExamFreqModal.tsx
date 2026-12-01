import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, ScrollView, TouchableOpacity } from 'react-native';
import { IconX } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';
import { SegmentedControl } from './SegmentedControl';
import { StatBar } from './StatBar';
import { ConvocatoriaPicker } from './ConvocatoriaPicker';
import { buildExamStats, convocatoriaSize } from '../examStats';
import { MOCK_BLOCS } from '../mock';
import { CONVOCATORIES } from '../types';
import type { ConvocatoriaId, StatGroupBy } from '../types';

// «QUÈ VA CAURE ALS EXÀMENS PASSATS» (Pau, 01/12/2026) — abans era la 2a pestanya
// d'Estadístiques («Examen oficial»), i es confonia amb l'examen oficial jugable. Ara
// és una consulta a part, com el Barem de Fit: botó «Exàmens passats» a la targeta Temari.
// Les 556 = les ~630 preguntes de les 6 convocatòries menys les 74 de temes que ja no
// existeixen al temari 2026 (EXCLOSES.md). Les anul·lades i les de reserva SÍ compten.
// Quin % de les preguntes de les convocatòries triades ha sortit de cada bloc/tema.
// Barra RELATIVA al més preguntat (els % reals van del 3 al 16 % i en escala
// absoluta no es distingirien); el número és sempre el real.

const blocById = (id: string) => MOCK_BLOCS.find(b => b.id === id)!;

// Un tema SENSE històric (nou del temari 2026) no és un 0 %: no hi ha dada.
const freqValue = (f: { pct: number; hasHistory: boolean }) =>
  f.hasHistory ? `${f.pct.toFixed(1).replace('.', ',')}%` : '—';
const freqNote = (f: { count: number; hasHistory: boolean }) =>
  f.hasHistory ? `${f.count} preg.` : 'sense històric';
const freqFill = (pct: number, max: number, hasHistory: boolean) =>
  !hasHistory || max === 0 ? 0 : (pct / max) * 100;

export function ExamFreqModal({ visible, onClose, onOpenBloc }: {
  visible: boolean;
  onClose: () => void;
  onOpenBloc: (blocId: string) => void;
}) {
  const [groupBy, setGroupBy] = useState<StatGroupBy>('bloc');
  const [convos, setConvos] = useState<ConvocatoriaId[]>([...CONVOCATORIES]);
  const [openId, setOpenId] = useState<string | null>(null);
  const exam = useMemo(() => buildExamStats(MOCK_BLOCS, convos), [convos]);
  const maxBlocPct = exam.blocs[0]?.pct ?? 0;
  const maxTemaPct = exam.temes[0]?.pct ?? 0;
  const goBloc = (id: string) => { onClose(); onOpenBloc(id); };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.card} onPress={() => {}}>
          <View style={s.header}>
            <Text style={s.title}>QUÈ VA CAURE ALS EXÀMENS PASSATS</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}>
              <IconX size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>

          <ConvocatoriaPicker selected={convos} onChange={setConvos} />
          <Text style={s.note}>
            {convos.length === 1
              ? `Convocatòria ${convos[0]} · ${exam.totalQuestions} preguntes.`
              : `${convos.length} convocatòries · ${exam.totalQuestions} preguntes.`}
            {' '}Quin % de les preguntes va ser de cada {groupBy === 'bloc' ? 'bloc' : 'tema'}. Només compten
            les que entren al temari 2026: les de temes que ja no existeixen (74) queden fora.
          </Text>

          <SegmentedControl<StatGroupBy>
            options={[{ value: 'bloc', label: 'Blocs' }, { value: 'tema', label: 'Temes' }]}
            value={groupBy}
            onChange={g => { setGroupBy(g); setOpenId(null); }}
            activeColor={Colors.teal}
          />

          <ScrollView style={s.scroll} contentContainerStyle={s.list} showsVerticalScrollIndicator={false}>
            {groupBy === 'bloc'
              ? exam.blocs.map(freq => {
                  const b = blocById(freq.blocId);
                  return (
                    <StatBar
                      key={freq.blocId}
                      color={b.color}
                      icon={b.icon}
                      label={b.name}
                      value={freqValue(freq)}
                      note={freqNote(freq)}
                      fillPct={freqFill(freq.pct, maxBlocPct, freq.hasHistory)}
                      expanded={openId === freq.blocId}
                      onToggle={() => setOpenId(id => (id === freq.blocId ? null : freq.blocId))}
                    >
                      {freq.temes.map(tema => (
                        <StatBar
                          key={tema.numero}
                          color={b.color}
                          label={`T${String(tema.numero).padStart(2, '0')} · ${tema.name}`}
                          value={freqValue(tema)}
                          note={tema.hasHistory ? undefined : 'sense històric'}
                          fillPct={freqFill(tema.pct, maxTemaPct, tema.hasHistory)}
                          compact
                          onPress={() => goBloc(freq.blocId)}
                        />
                      ))}
                    </StatBar>
                  );
                })
              : exam.temes.map(tema => {
                  const b = blocById(tema.blocId);
                  return (
                    <StatBar
                      key={tema.numero}
                      color={b.color}
                      icon={b.icon}
                      label={`T${String(tema.numero).padStart(2, '0')} · ${tema.name}`}
                      value={freqValue(tema)}
                      note={freqNote(tema)}
                      fillPct={freqFill(tema.pct, maxTemaPct, tema.hasHistory)}
                      onPress={() => goBloc(tema.blocId)}
                    />
                  );
                })}
          </ScrollView>

          <Text style={s.footnote}>
            {convos.map(c => `${c} (${convocatoriaSize(c)})`).join(' · ')}
          </Text>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 16 },
  card: {
    width: '100%', maxWidth: 420, maxHeight: '90%',
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: 20, padding: 16, gap: 10,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.textMuted },
  note:   { fontFamily: 'Barlow-Regular', fontSize: 11, lineHeight: 15, color: Colors.textMuted },
  scroll: { flexGrow: 0 },
  list:   { gap: 2 },
  footnote: { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textVeryMuted, textAlign: 'center' },
});
