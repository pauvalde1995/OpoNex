import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { IconCheck, IconX, IconMinus, IconRefresh, IconArrowLeft, IconStopwatch, IconRefreshDot } from '@tabler/icons-react-native';
import { Colors, FitColors, alpha } from '@/core/theme/colors';
import { SectionCard } from './SectionCard';
import type { QuizAnswer, QuizQuestion } from '../types';
import { SIMULACRE_SPECS, EXAM_PACE_MIN, EXAM_TOTAL_PREGUNTES, WRONG_PENALTY } from '../types';
import { temaLabel } from '../blocs';
import { rewardFor } from '../rewards';

const OK   = FitColors.success;
const FAIL = FitColors.error;

// El examen real (bases 81/26): 70 + 7 de reserva = 77 preguntes en 80 minuts
// → 1,04 min por pregunta. La proyección es sobre las 77: las de reserva también
// se contestan. Sale de `types.ts`, así que si cambia el formato esto se mueve solo.
const EXAM = SIMULACRE_SPECS.complet;
const PACE_MS = EXAM_PACE_MIN * 60_000;

// Resultado del test. Vive como FASE de la pantalla, no como ruta propia
// (regla 5: menos pantallas). El usuario no ha "navegado" a ningún sitio —
// ha terminado, que es otra cosa.

function fmtTime(ms: number) {
  const total = Math.round(ms / 1000);
  const m = Math.floor(total / 60);
  const sec = total % 60;
  return m > 0 ? `${m}m ${sec}s` : `${sec}s`;
}

// Duraciones largas: por encima de la hora, "1h 52min" se lee mucho mejor que
// "112 min" — y la proyección al examen casi siempre pasa de la hora.
function fmtMinutes(min: number) {
  const r = Math.round(min);
  if (r < 60) return `${r} min`;
  const h = Math.floor(r / 60);
  const m = r % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}min`;
}

type Props = {
  questions: QuizQuestion[];
  answers: Record<string, QuizAnswer>;
  nota: number;
  encerts: number;
  // Solo el simulacre deja preguntas en blanco. Con blanques > 0 la fila de
  // KPIs pasa de dos a tres y el ritmo baja al bloque de proyección: tres
  // números y el ritmo en la misma fila no caben en un móvil.
  blanques?: number;
  msTotal: number;
  questionsTotal?: number | null;   // preguntes fetes des de sempre (comptador, Pau 29/11/2026)
  isSucre?: boolean;      // "Ets de sucre": la nota NO cuenta para la media
  onRepeat: () => void;
  onExit: () => void;
  onRetryFailed?: () => void;   // repasar lo PENDIENTE de este test: fallado + en blanco
};

export function QuizResults({ questions, answers, nota, encerts, blanques = 0, msTotal, questionsTotal, isSucre, onRepeat, onExit, onRetryFailed }: Props) {
  // Mismo acento que la celebración: esa se va a los 2-3 s y el número se queda.
  // Si no compartieran color, el premio se iría con el overlay.
  const reward = rewardFor(nota);

  // El ritmo se mide sobre las preguntas REALMENTE contestadas, no sobre el
  // total pedido: si abandona a la 3ª de 10, su ritmo es el de esas 3.
  const answered = Object.keys(answers).length;
  const responded = Object.values(answers).filter(a => a.chosen !== null).length;   // sense les en blanc
  const pace = answered ? msTotal / answered : 0;
  const projMin = (pace * EXAM_TOTAL_PREGUNTES) / 60_000;
  const onTime = projMin <= EXAM.minuts;
  // Cuenta valoración O comentario: desde que el campo de texto es independiente
  // de los iconos, alguien puede aportar sin haber puntuado — y ese gesto merece
  // el mismo reconocimiento.
  const valorades = Object.values(answers).filter(a => a.valoracio || a.comentari?.trim()).length;
  // Fallada = contestada y mal. Una en blanco no es un fallo: no penaliza, y
  // mezclarlas escondería que dejar preguntas sin contestar tiene otro remedio
  // (tiempo, orden de respuesta) que fallarlas (temario).
  const fallades = Object.values(answers).filter(a => a.chosen !== null && !a.correct).length;
  // Cuántos puntos le ha costado fallar. Se enseña porque el examen penaliza
  // (¼ de acierto por error) y esa regla cambia cómo hay que contestar: sin
  // verla, la nota parece salir solo de los aciertos.
  const penal = questions.length
    ? (fallades * WRONG_PENALTY * 10) / questions.length
    : 0;

  return (
    <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
      <SectionCard label="RESULTAT">
        <View style={s.notaRow}>
          <Text style={[s.nota, { color: reward.accent }]}>{nota.toFixed(1).replace('.', ',')}</Text>
          <Text style={s.notaMax}>/10</Text>
        </View>
        <View style={s.tierRow}>
          <reward.icon size={15} color={reward.accent} />
          <Text style={[s.tierLabel, { color: reward.accent }]}>{reward.label}</Text>
        </View>
        {/* Se avisa AQUÍ, pegado al número: enterarte de que la nota no contaba
            después de celebrarla es la peor manera de descubrirlo. */}
        {isSucre ? <Text style={s.sucreNote}>No compta per a la mitjana</Text> : null}
        {/* Comptador: les d'aquest test + les de sempre (el número que creix cada dia) */}
        {questionsTotal ? (
          <Text style={s.countNote}>
            +{responded} {responded === 1 ? 'pregunta' : 'preguntes'} · <Text style={s.countVal}>{questionsTotal.toLocaleString('ca-ES')}</Text> en total
          </Text>
        ) : null}
        {fallades > 0 ? (
          <Text style={s.penalNote}>
            {fallades} {fallades === 1 ? 'error' : 'errors'} · <Text style={s.penalVal}>−{penal.toFixed(2).replace('.', ',')}</Text> punts
            {"\nL'examen descompta ¼ d'encert per cada error"}
          </Text>
        ) : null}
        <View style={s.divider} />
        <View style={s.kpis}>
          <View style={s.kpi}>
            <Text style={s.kpiVal}>{encerts}<Text style={s.kpiUnit}>/{questions.length}</Text></Text>
            <Text style={s.kpiLabel}>Encerts</Text>
          </View>
          <View style={s.vline} />
          {blanques > 0 ? (
            <>
              <View style={s.kpi}>
                <Text style={[s.kpiVal, fallades > 0 ? { color: FAIL } : null]}>{fallades}</Text>
                <Text style={s.kpiLabel}>Fallades</Text>
              </View>
              <View style={s.vline} />
              <View style={s.kpi}>
                <Text style={[s.kpiVal, { color: Colors.textDim }]}>{blanques}</Text>
                <Text style={s.kpiLabel}>En blanc</Text>
              </View>
            </>
          ) : (
          <View style={s.kpi}>
            <Text style={[s.kpiVal, answered && pace > PACE_MS ? { color: FAIL } : null]}>
              {fmtTime(pace)}
            </Text>
            {/* El examen da 1,14 min por pregunta (70 en 80 minuts), así que el
                ritmo propio se lee solo con ese número al lado. Sin él, "34s"
                no dice nada. */}
            <Text style={s.kpiLabel}>Per pregunta · en donen {fmtTime(PACE_MS)}</Text>
          </View>
          )}
        </View>

        {/* Proyección al examen real. El tiempo total de un test de 10 preguntas
            no le dice nada a nadie; lo que importa es si a ESE ritmo llegarías a
            acabar el oficial. Por eso el número va SIEMPRE contra el límite: sin
            la referencia, "112 min" no se puede interpretar. */}
        {answered > 0 ? (
          <>
            <View style={s.divider} />
            <View style={s.projRow}>
              <IconStopwatch size={17} color={onTime ? Colors.teal : FAIL} />
              <View style={s.projMain}>
                <Text style={s.projLead}>
                  A aquest ritme, les {EXAM_TOTAL_PREGUNTES} preguntes de l&apos;examen (amb les de reserva) et durarien
                </Text>
                <Text style={[s.projBig, { color: onTime ? Colors.teal : FAIL }]}>
                  {fmtMinutes(projMin)}
                </Text>
                <Text style={s.projNote}>
                  {blanques > 0 ? `${fmtTime(pace)} per pregunta · ` : ''}
                  Límit oficial {fmtMinutes(EXAM.minuts)} ·{' '}
                  {onTime
                    ? `et sobrarien ${fmtMinutes(EXAM.minuts - projMin)}`
                    : `et faltarien ${fmtMinutes(projMin - EXAM.minuts)}`}
                </Text>
              </View>
            </View>
          </>
        ) : null}
      </SectionCard>

      <SectionCard label="REPÀS">
        {questions.map((q, i) => {
          const a = answers[q.codi];
          const Icon = !a || a.chosen === null ? IconMinus : a.correct ? IconCheck : IconX;
          const color = !a || a.chosen === null ? Colors.textMuted : a.correct ? OK : FAIL;
          return (
            <View key={q.codi} style={[s.reviewRow, i > 0 ? s.reviewRowBorder : null]}>
              <Icon size={16} color={color} />
              <View style={s.reviewMain}>
                <Text style={s.reviewQ} numberOfLines={2}>{q.enunciat}</Text>
                <Text style={s.reviewMeta}>{temaLabel(q.tema)} · {q.codi}</Text>
              </View>
              {a?.valoracio ? <View style={[s.dot, { backgroundColor: valoracioColor(a.valoracio) }]} /> : null}
            </View>
          );
        })}
      </SectionCard>

      {/* Se agradece explícitamente: valorar no da nota ni recompensa propia, así
          que si nadie reconoce el gesto, deja de hacerse a la segunda sesión. */}
      {valorades > 0 ? (
        <Text style={s.thanks}>
          Has valorat {valorades} {valorades === 1 ? 'pregunta' : 'preguntes'}. Gràcies — així millorem el banc.
        </Text>
      ) : null}

      {/* El repaso va ARRIBA de las acciones y en primer plano: es el momento
          de máxima intención — acabas de ver qué has fallado. Solo aparece si
          hay algo que repasar, así que nunca es un botón muerto. */}
      {/* Una sola bolsa de PENDIENTES: fallada y en blanco pesan igual aquí
          (decisión de Pau). No haber contestado una pregunta no es haberla
          resuelto, así que separarlas en dos botones partiría en dos la única
          acción que importa en este momento: volver sobre lo que no sabes. */}
      {fallades + blanques > 0 && onRetryFailed ? (
        <TouchableOpacity style={s.retry} onPress={onRetryFailed} activeOpacity={0.85}>
          <IconRefreshDot size={17} color={Colors.teal} />
          <Text style={s.retryText}>
            {blanques > 0
              ? `Repassa les ${fallades + blanques} pendents`
              : fallades === 1 ? 'Repassa la que has fallat' : `Repassa les ${fallades} que has fallat`}
          </Text>
        </TouchableOpacity>
      ) : null}

      <View style={s.actions}>
        <TouchableOpacity style={s.btnGhost} onPress={onExit} activeOpacity={0.75}>
          <IconArrowLeft size={17} color={Colors.textSecondary} />
          <Text style={s.btnGhostText}>Sortir</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.btnMain} onPress={onRepeat} activeOpacity={0.85}>
          <IconRefresh size={17} color={Colors.onGreen} />
          <Text style={s.btnMainText}>Un altre test</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function valoracioColor(v: string) {
  return v === 'bona' ? OK : v === 'dolenta' ? FAIL : Colors.textMuted;
}

const s = StyleSheet.create({
  scroll: { padding: 14, paddingBottom: 28, gap: 4 },

  notaRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'center', gap: 2 },
  tierRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingBottom: 2 },
  tierLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase' },
  sucreNote: { textAlign: 'center', fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  countNote: { textAlign: 'center', fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted, marginTop: 4 },
  countVal:  { fontFamily: 'Barlow-SemiBold', color: Colors.textSecondary },
  penalNote: { textAlign: 'center', fontFamily: 'Barlow-Regular', fontSize: 11, lineHeight: 15, color: Colors.textMuted },
  penalVal:  { fontFamily: 'Barlow-SemiBold', color: FAIL },
  nota:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 60, lineHeight: 64 },
  notaMax: { fontFamily: 'Barlow-Regular', fontSize: 17, color: Colors.textDim },

  divider: { height: 1, backgroundColor: Colors.divider },
  kpis:  { flexDirection: 'row', alignItems: 'center' },
  kpi:   { flex: 1, alignItems: 'center', gap: 2 },
  vline: { width: 1, height: 26, backgroundColor: Colors.divider },
  kpiVal:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 20, color: Colors.textPrimary },
  kpiUnit:  { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textDim },
  kpiLabel: { fontFamily: 'Barlow-Regular', fontSize: 10, letterSpacing: 0.5, color: Colors.textMuted },

  projRow:  { flexDirection: 'row', gap: 10, paddingTop: 2 },
  projMain: { flex: 1, gap: 1 },
  projLead: { fontFamily: 'Barlow-Regular', fontSize: 12, lineHeight: 16, color: Colors.textMuted },
  projBig:  { fontFamily: 'BarlowCondensed-Bold', fontSize: 30, lineHeight: 34 },
  projNote: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textDim },

  reviewRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 9 },
  reviewRowBorder: { borderTopWidth: 1, borderTopColor: Colors.divider },
  reviewMain: { flex: 1, gap: 1 },
  reviewQ:    { fontFamily: 'Barlow-Regular', fontSize: 13, lineHeight: 17, color: Colors.textSecondary },
  reviewMeta: { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textVeryMuted },
  dot: { width: 7, height: 7, borderRadius: 4 },

  thanks: { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted, textAlign: 'center', paddingHorizontal: 18, paddingTop: 12, lineHeight: 15 },

  retry: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    marginTop: 14, borderWidth: 1, borderColor: Colors.teal, borderRadius: 13,
    paddingVertical: 13, backgroundColor: alpha(Colors.teal, 0.10),
  },
  retryText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.teal },

  actions: { flexDirection: 'row', gap: 10, paddingTop: 10 },
  btnGhost: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7,
    borderWidth: 1, borderColor: Colors.border, borderRadius: 12, paddingVertical: 13,
  },
  btnGhostText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textSecondary },
  btnMain: {
    flex: 1.4, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7,
    backgroundColor: Colors.green, borderRadius: 12, paddingVertical: 13,
  },
  btnMainText: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.onGreen },
});
