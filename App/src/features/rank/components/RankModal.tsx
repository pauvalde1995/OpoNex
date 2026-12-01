import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, ScrollView } from 'react-native';
import { IconX } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme';
import { HelmetIcon } from '@/shared/components/HelmetIcon';
import {
  RANKS, POINTS, WEEK_CAP, TEST_MIN_Q, DOWN_RITME, NOTA_DISCOUNT, NOTA_DISCOUNT_FROM, ritmeNeeded, ritmeToKeep,
  type RankView, type PointKind,
} from '../rank';

// El teu casc (Pau, 30/11/2026): s'obre tocant la icona del casc a l'Inici. Diu on ets,
// què et falta per al següent i, a sota, com funciona el sistema. Modal, no pantalla (regla 5)

const fmt = (n: number) => n.toFixed(1).replace('.', ',');

const KIND_LABEL: Record<PointKind, string> = {
  study: "Hores d'estudi", task: 'Tasques del Planning', activeDay: 'Dies actius', test: 'Tests', simulacre: 'Simulacres', mark: 'Marques físiques',
};

function Bar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.max(0, Math.min(1, max > 0 ? value / max : 1));
  return (
    <View style={s.track}><View style={[s.fill, { width: `${pct * 100}%`, backgroundColor: color }]} /></View>
  );
}

export function RankModal({ visible, onClose, rank }: { visible: boolean; onClose: () => void; rank: RankView }) {
  const lvl = rank.state.level;
  const cur = RANKS[lvl];
  const next = RANKS[lvl + 1];
  const nota = rank.notes.global;
  // El ritme que et cal BAIXA amb la nota (−12 % per punt per sobre del 6)
  const need = next ? ritmeNeeded(lvl + 1, nota) : 0;
  const ritmeOk = next ? rank.ritme >= need : true;
  // Avís NEUTRE si el ritme s'acosta al mínim per mantenir el casc (sense vermell: no alarmar)
  const keep = ritmeToKeep(lvl, nota);
  const keepWarn = lvl > 0 && rank.ritme < keep * 1.25;
  const notaOk = next ? nota !== null && nota > next.nota : true;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.card} onPress={() => {}}>
          <View style={s.header}>
            <Text style={s.title}>EL TEU CASC</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}><IconX size={18} color={Colors.textMuted} /></TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={{ gap: 14 }} showsVerticalScrollIndicator={false}>
            {/* On ets */}
            <View style={s.hero}>
              <HelmetIcon size={64} color={cur.color} />
              <Text style={s.rankName}>{cur.name}</Text>
              <Text style={s.small}>+{rank.weekPoints} punts aquesta setmana</Text>
            </View>

            {keepWarn && (
              <View style={s.keep}>
                <Text style={s.keepTxt}>Per mantenir el casc de {cur.name}, et cal un ritme de {keep} punts/setm. Ara en tens {rank.ritme}.</Text>
              </View>
            )}

            {/* Què falta per al següent: les DUES condicions */}
            <View style={s.box}>
              <Text style={s.boxTitle}>{next ? `CAP A ${next.name.toUpperCase()}` : 'HAS ARRIBAT A DALT'}</Text>
              <View style={s.row}>
                <Text style={s.label}>Ritme</Text>
                <Text style={s.value}>{rank.ritme}{next ? <Text style={s.of}> / {need}</Text> : null} <Text style={s.of}>punts/setm.</Text></Text>
              </View>
              {next && <Bar value={rank.ritme} max={need} color={ritmeOk ? Colors.teal : next.color} />}
              {next && need < next.ritme && <Text style={s.small}>Amb la teva nota, et cal {need} en lloc de {next.ritme}.</Text>}
              <View style={[s.row, { marginTop: 6 }]}>
                <Text style={s.label}>Nota</Text>
                <Text style={s.value}>{nota === null ? '—' : fmt(nota)}{next ? <Text style={s.of}> / més de {next.nota}</Text> : null}</Text>
              </View>
              {next && <Bar value={nota ?? 0} max={next.nota} color={notaOk ? Colors.teal : next.color} />}
              <Text style={s.small}>
                Estudi {rank.notes.study === null ? '—' : fmt(rank.notes.study)} · Físic {rank.notes.fit === null ? '—' : fmt(rank.notes.fit)}
                {nota === null ? ' · calen les dues notes' : ''}
              </Text>
            </View>

            {/* D'on surten els teus punts */}
            <View style={s.box}>
              <Text style={s.boxTitle}>ELS TEUS PUNTS · ÚLTIMES 4 SETMANES</Text>
              {(Object.keys(KIND_LABEL) as PointKind[]).map(k => (
                <View key={k} style={s.row}>
                  <Text style={s.label}>{KIND_LABEL[k]}</Text>
                  <Text style={s.value}>{rank.breakdown[k]}</Text>
                </View>
              ))}
            </View>

            {/* Com funciona */}
            <View style={s.box}>
              <Text style={s.boxTitle}>COM ES GUANYEN PUNTS</Text>
              <Rule txt={`Hora d'estudi (màx. ${WEEK_CAP.studyHours} h/setm.)`} pts={`+${POINTS.studyHour}`} />
              <Rule txt={`Tasca del Planning feta (màx. ${WEEK_CAP.tasks}/setm.)`} pts={`+${POINTS.task}`} />
              <Rule txt="Dia actiu (30 min d'estudi o entrenament)" pts={`+${POINTS.activeDay}`} />
              <Rule txt={`Test de ${TEST_MIN_Q}+ preguntes (màx. ${WEEK_CAP.tests}/setm.)`} pts="+ nota" />
              <Rule txt={`Simulacre (màx. ${WEEK_CAP.simulacres}/setm.)`} pts={`+ nota × ${POINTS.simulacrePerNota}`} />
              <Rule txt={`Marca física, millor de cada prova i dia (màx. ${WEEK_CAP.marks}/setm.)`} pts={`+ nota × ${POINTS.markPerNota}`} />
              <Text style={s.small}>El ritme és la mitjana de punts per setmana de les últimes 4 setmanes. Les hores dels tests no sumen com a estudi: ja puntuen per nota.</Text>
            </View>

            <View style={s.box}>
              <Text style={s.boxTitle}>ELS CASCOS</Text>
              <View style={s.row}>
                <Text style={[s.th, { flex: 1 }]} />
                <Text style={[s.th, s.col]}>RITME</Text>
                <Text style={[s.th, s.col]}>NOTA</Text>
              </View>
              {RANKS.map((r, i) => (
                <View key={r.name} style={[s.row, i === lvl && s.rowOn]}>
                  <View style={s.rankCell}>
                    <HelmetIcon size={22} color={r.color} />
                    <Text style={[s.label, i === lvl && { color: Colors.textPrimary }]}>{r.name}</Text>
                  </View>
                  <Text style={[s.value, s.col]}>{i === 0 ? '—' : r.ritme}</Text>
                  <Text style={[s.value, s.col]}>{i === 0 ? '—' : `> ${r.nota}`}</Text>
                </View>
              ))}
              <Text style={s.small}>
                Per pujar cal la NOTA per sobre del mínim i el ritme. Com més nota, menys ritme et cal: −{Math.round(NOTA_DISCOUNT * 100)} % per cada punt per sobre del {NOTA_DISCOUNT_FROM}.
                Nota = mitjana d&apos;estudi (últims 3 simulacres, o tests si no n&apos;has fet) i de la nota física.
                Baixes si la nota cau per sota del mínim del teu casc, o si el ritme cau per sota del {Math.round(DOWN_RITME * 100)} % del que et cal (per ritme, com a molt un casc per setmana).
              </Text>
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function Rule({ txt, pts }: { txt: string; pts: string }) {
  return (
    <View style={s.row}>
      <Text style={[s.label, { flex: 1 }]}>{txt}</Text>
      <Text style={s.pts}>{pts}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: {
    width: '100%', maxWidth: 380, maxHeight: '88%',
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: 20, padding: 18, gap: 12,
  },
  header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title:    { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.textMuted },
  hero:     { alignItems: 'center', gap: 4 },
  rankName: { fontFamily: 'BarlowCondensed-Bold', fontSize: 28, color: Colors.textPrimary, letterSpacing: 1 },
  box:      { backgroundColor: Colors.surfaceSunken, borderRadius: 12, padding: 12, gap: 6 },
  boxTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 1.5, color: Colors.textMuted, marginBottom: 2 },
  row:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  rowOn:    { backgroundColor: alpha(Colors.teal, 0.08), borderRadius: 6, marginHorizontal: -4, paddingHorizontal: 4 },
  rankCell: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 2 },
  label:    { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textDim },
  value:    { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textPrimary },
  of:       { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  pts:      { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.teal },
  th:       { fontFamily: 'Barlow-SemiBold', fontSize: 9, letterSpacing: 1, color: Colors.textMuted },
  col:      { width: 52, textAlign: 'right' },
  small:    { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted, lineHeight: 15 },
  keep:     { borderWidth: 1, borderColor: Colors.border, borderRadius: 12, padding: 10 },
  keepTxt:  { fontFamily: 'Barlow-Medium', fontSize: 12, color: Colors.textDim, textAlign: 'center', lineHeight: 16 },
  track:    { height: 4, borderRadius: 2, backgroundColor: Colors.divider, overflow: 'hidden' },
  fill:     { height: '100%', borderRadius: 2 },
});
