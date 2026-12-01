import { useState, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { IconChevronLeft } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { SectionCard } from '@/features/study/components/SectionCard';
import { TestConfigurator } from '@/features/study/components/TestConfigurator';
import { SimulacreOptions } from '@/features/study/components/SimulacreOptions';
import { PurposeRow } from '@/features/study/components/PurposeRow';
import { StartTestButton } from '@/features/study/components/StartTestButton';
import { TEST_PURPOSES } from '@/features/study/testPurposes';
import { MOCK_BLOCS } from '@/features/study/mock';
import { pendingByTema, pendingCodis, resetRepas } from '@/features/study/resultsLog';
import { useTestResults } from '@/features/study/hooks/useTestResults';
import { TEMARI } from '@/features/study/temariTheme';
import { SIMULACRE_SPECS, examMinutesFor } from '@/features/study/types';
import type { SimulacreSize, TestPurpose } from '@/features/study/types';
import { OFFICIAL_EXAMS, OFFICIAL_EXAM_TOTAL } from '@/features/study/questionsService';

// Propósitos aún sin implementar: se ven en la lista (enseñan qué va a haber)
// pero no se abren. Al conectarlos, se quitan de aquí y ya está.
const PENDING = new Set<TestPurpose>([]);   // simulacre 23/11 · vocabulari, fórmules (xuleta) i examen oficial 30/11/2026

// Qué propósito viene ya abierto al entrar. Solo si el usuario pidió algo concreto:
//   ?bloc=<id>      → viene con un bloc elegido; sin abrir el Test la preselección
//                     no se vería, así que se abre.
//   resto ("Posa't a prova", sin params) → null: la pantalla se presenta cerrada
//   y es el usuario quien elige qué tipo de prova vol.
function purposeFromParam(mode?: string, bloc?: string): TestPurpose | null {
  if (bloc) return 'test';
  return null;
}

// CREA EL TEU TEST — 5 propósitos en acordeón, cada uno desplegando su config
// en la misma pantalla (nunca navega). Solo uno abierto a la vez: la pantalla
// pregunta "què vols fer?" y responde en el sitio.
// Entradas: ?mode=entreno|simulacre · ?bloc=<id> preselecciona bloc en el Test.
export default function StudyTestScreen() {
  const router = useRouter();
  const { mode, bloc: blocParam } = useLocalSearchParams<{ mode?: string; bloc?: string }>();

  // Cuántas preguntas tienes pendientes: la última vez que las viste, o las
  // fallaste o las dejaste en blanco (simulacre). Si son 0,
  // la fila se ve igual (Pau, 01/12/2026: explica qué es antes de fallar nada).
  const { results, repasResetAt, setRepasResetAt } = useTestResults();
  const pendents = useMemo(() => pendingCodis(results, repasResetAt).length, [results, repasResetAt]);

  // Filtre per tema del Repàs: només surten els temes que tenen pendents.
  // Cap seleccionat = tots. (Pau, 01/12/2026)
  const perTema = useMemo(() => pendingByTema(results, repasResetAt), [results, repasResetAt]);
  const temesPendents = useMemo(() => [...perTema.keys()].filter(t => t > 0).sort((a, b) => a - b), [perTema]);
  const [repasPicked, setRepasTemes] = useState<Set<number>>(new Set());
  // Un tema triat que ja no té pendents (repassat o llista buidada) deixa de comptar
  const repasTemes = useMemo(
    () => new Set([...repasPicked].filter(t => perTema.has(t))), [repasPicked, perTema]);
  const toggleRepasTema = (t: number) => setRepasTemes(cur => {
    const next = new Set(cur);
    if (next.has(t)) next.delete(t); else next.add(t);
    return next;
  });
  const repasCount = repasTemes.size
    ? [...repasTemes].reduce((n, t) => n + (perTema.get(t) ?? 0), 0)
    : pendents;

  // Buidar el repàs a DOS TOCS (mateix gest que esborrar a la resta de l'app):
  // el primer arma, el segon confirma; si no, es desarma sol als 2,5 s.
  const [resetArmed, setResetArmed] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  async function onResetRepas() {
    clearTimeout(resetTimer.current);
    if (!resetArmed) {
      setResetArmed(true);
      resetTimer.current = setTimeout(() => setResetArmed(false), 2500);
      return;
    }
    setResetArmed(false);
    await resetRepas();
    setRepasResetAt(new Date().toISOString());
  }
  const focusBloc = MOCK_BLOCS.find(b => b.id === blocParam);

  const [open, setOpen] = useState<TestPurpose | null>(purposeFromParam(mode, blocParam));

  // estado del simulacre (formato fijo, sin bloque Format)
  const [simSize, setSimSize] = useState<SimulacreSize>('complet');

  // estado de los 3 propósitos que comparten Format + Començar. Cada uno lleva
  // el suyo para que cambiar de acordeón no pise la config del vecino.
  const [examId, setExamId] = useState<string>(OFFICIAL_EXAMS[0].id);

  // tocar la fila abierta la cierra; tocar otra la abre (solo una a la vez)
  const toggle = (id: TestPurpose) => setOpen(cur => (cur === id ? null : id));

  function bodyFor(id: TestPurpose) {
    switch (id) {
      case 'test':
        return (
          <TestConfigurator
            blocs={MOCK_BLOCS}
            preselectBlocId={focusBloc?.id}
            // La config viaja entera. `temes` como CSV — los params de
            // expo-router son cadenas, no arrays.
            onStart={cfg => router.push({
              pathname: '/test-run',
              params: {
                n: String(cfg.preguntes),
                temes: cfg.temes.join(','),
                temps: cfg.temps,
                sucre: cfg.isSucre ? '1' : '0',
              },
            })}
          />
        );

      case 'repas':
        return (
          <View style={s.repasBody}>
            {pendents === 0 ? (
              <Text style={s.repasText}>
                {"Aquí s'aniran guardant les preguntes que falles o deixes en blanc. Quan les tornis a encertar, surten de la llista. Ara no en tens cap de pendent."}
              </Text>
            ) : (
              <Text style={s.repasText}>
                Tens {pendents} {pendents === 1 ? 'pregunta pendent' : 'preguntes pendents'}: les que
                has fallat o has deixat en blanc i encara no has tornat a encertar.
              </Text>
            )}
            {pendents > 0 ? (<>
            {temesPendents.length > 1 ? (
              <View style={s.field}>
                <Text style={s.fieldLabel}>Temes</Text>
                <View style={s.chips}>
                  <TouchableOpacity onPress={() => setRepasTemes(new Set())} activeOpacity={0.75}
                    style={[s.chip, repasTemes.size === 0 && s.chipOn]}>
                    <Text style={[s.chipTxt, repasTemes.size === 0 && s.chipTxtOn]}>Tots · {pendents}</Text>
                  </TouchableOpacity>
                  {temesPendents.map(t => {
                    const on = repasTemes.has(t);
                    return (
                      <TouchableOpacity key={t} onPress={() => toggleRepasTema(t)} activeOpacity={0.75}
                        style={[s.chip, on && s.chipOn]}>
                        <Text style={[s.chipTxt, on && s.chipTxtOn]}>T{t} · {perTema.get(t)}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            ) : null}
            <StartTestButton
              label={repasCount === 1 ? 'Repassar-la' : `Repassar les ${repasCount}`}
              onPress={() => router.push({
                pathname: '/test-run',
                params: {
                  n: 'all', only: 'pendents',
                  ...(repasTemes.size ? { temes: [...repasTemes].join(',') } : {}),
                },
              })}
            />
            <TouchableOpacity onPress={onResetRepas} activeOpacity={0.7} style={s.resetBtn}>
              <Text style={[s.resetText, resetArmed && s.resetTextArmed]}>
                {resetArmed ? 'Toca un altre cop per buidar la llista' : 'Començar de nou'}
              </Text>
            </TouchableOpacity>
            </>) : null}
          </View>
        );

      case 'simulacre':
        return (
          <SimulacreOptions
            size={simSize}
            onSelect={setSimSize}
            // 🔴 El simulacre va a la MISMA pantalla que el test, con
            // `mode=simulacre`: mismas preguntas, mismo render, reglas de
            // examen (sin corrección hasta entregar, navegación libre, se puede
            // dejar en blanco). Duplicar la pantalla habría duplicado también
            // el guardado de resultados y las dos versiones acabarían
            // discrepando.
            onStart={() => router.push({
              pathname: '/test-run',
              params: {
                mode: 'simulacre',
                n: String(SIMULACRE_SPECS[simSize].preguntes),
                temps: `${SIMULACRE_SPECS[simSize].minuts} min`,
              },
            })}
          />
        );

      // EXAMEN OFICIAL (Pau, 30/11/2026): una convocatòria real sencera, en el seu ordre,
      // adaptada al temari 2026. Es juga i puntua com un simulacre (compta per a la mitjana
      // de simulacres). El temps és el ritme oficial d'ara sobre les preguntes que hi queden.
      case 'oficial': {
        const ex = OFFICIAL_EXAMS.find(e => e.id === examId) ?? OFFICIAL_EXAMS[0];
        return (
          <View style={s.repasBody}>
            <View style={s.field}>
              <Text style={s.fieldLabel}>Convocatòria</Text>
              <View style={s.chips}>
                {OFFICIAL_EXAMS.map(e => (
                  <TouchableOpacity key={e.id} onPress={() => setExamId(e.id)} activeOpacity={0.75}
                    style={[s.chip, e.id === ex.id && s.chipOn]}>
                    <Text style={[s.chipTxt, e.id === ex.id && s.chipTxtOn]}>{e.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <Text style={s.repasText}>
              {ex.kept} preguntes · {Math.round(examMinutesFor(ex.kept))} min · es corregeix en entregar, i cada error resta ¼.
            </Text>
            <Text style={s.noMark}>
              Adaptat al temari 2026: de les {OFFICIAL_EXAM_TOTAL} preguntes originals se n&apos;han tret {OFFICIAL_EXAM_TOTAL - ex.kept} (les
              que ja no entren al temari, les anul·lades pel tribunal i les de normes derogades). Compta com un simulacre.
            </Text>
            <StartTestButton
              label={`Començar l'examen ${ex.label}`}
              onPress={() => router.push({ pathname: '/test-run', params: { mode: 'oficial', examen: ex.id } })}
            />
          </View>
        );
      }

      // VOCABULARI (30/11/2026, Pau): surt el TERME i tries la definició. Mateix
      // selector de temes que el Test; no dona nota (no es desa a la mitjana)
      case 'vocabulari':
        return (
          <TestConfigurator
            blocs={MOCK_BLOCS}
            noMarkNote="Surt la paraula i tries la definició. No dona nota per a la mitjana."
            onStart={cfg => router.push({
              pathname: '/test-run',
              params: { mode: 'vocabulari', n: String(cfg.preguntes), temes: cfg.temes.join(','), temps: cfg.temps },
            })}
          />
        );

      // FÓRMULES = XULETA de consulta, no un test (Pau, 30/11/2026)
      case 'formules':
        return (
          <View style={s.repasBody}>
            <Text style={s.repasText}>
              Totes les fórmules, propietats, unitats i xifres clau del temari en un sol lloc, per
              consultar-les quan vulguis.
            </Text>
            <StartTestButton label="Obrir la xuleta" onPress={() => router.push('/xuleta')} />
          </View>
        );
    }
  }

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      <View style={s.header}>
        <TouchableOpacity style={s.back} onPress={() => router.back()} activeOpacity={0.7}>
          <IconChevronLeft size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        {/* Sin título del bloc (decisión de Pau): la pantalla es "CREA EL TEU…",
            no la de un bloc concreto. `?bloc=` solo PRESELECCIONA los temes del
            configurador, y eso ya se ve dentro —el chip marcado y el recuento
            4/34—, así que el titular prometía una pantalla acotada que no lo
            está: desde aquí se puede lanzar cualquiera de los 5 propósitos
            sobre cualquier tema. */}
        <View />
        <View style={{ width: 36 }} />
      </View>
      {/* Títol de l'opció A (Pau, 01/12/2026): etiqueta PRACTICA + pregunta */}
      <View style={s.titleBox}>
        <Text style={s.kicker}>PRACTICA</Text>
        <Text style={s.title}>Què vols fer avui?</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Esta card es un CONTENEDOR de las 5 filas, no una tarjeta de
            contenido: va un peldaño por debajo (`surfaceSunken`) para que las
            filas de dentro sean lo que destaca. Antes llevaba un hex propio
            (#031426) que se quedó descolgado al cambiar la paleta. */}
        <SectionCard
          cardStyle={{ backgroundColor: Colors.surfaceSunken, borderColor: Colors.border }}
        >
          {/* Las 5 filas van en UN solo hijo: si fueran hijos sueltos, el `gap` de
              SectionCard se colaría entre ellas y descuadraría el centrado (el
              separador de cada fila va arriba, así que el gap solo sumaría por abajo). */}
          <View style={s.rows}>
            {TEST_PURPOSES.map((meta, i) => (
              <View key={meta.id}>
                {i > 0 && <View style={s.sep} />}
                <PurposeRow
                  meta={meta}
                  expanded={open === meta.id}
                  onToggle={() => toggle(meta.id)}
                  pending={PENDING.has(meta.id)}
                  count={meta.id === 'repas' ? pendents : undefined}
                >
                  {bodyFor(meta.id)}
                </PurposeRow>
              </View>
            ))}
          </View>
        </SectionCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  repasBody: { gap: 12, paddingTop: 2 },
  repasText: { fontFamily: 'Barlow-Regular', fontSize: 13.5, lineHeight: 19, color: Colors.textSecondary },
  resetBtn:  { alignSelf: 'center', paddingVertical: 6, paddingHorizontal: 12 },
  resetText: { fontFamily: 'Barlow-Medium', fontSize: 12.5, color: Colors.textMuted, textDecorationLine: 'underline' },
  resetTextArmed: { color: Colors.textPrimary, textDecorationLine: 'none' },
  root:   { flex: 1, backgroundColor: TEMARI.bg },
  scroll: { paddingHorizontal: 16, paddingBottom: 32, gap: 14 },

  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 8 },
  titleBox: { paddingHorizontal: 20, paddingBottom: 14, gap: 2 },
  kicker: { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 1.6, color: Colors.textMuted },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 24, lineHeight: 28, color: Colors.textPrimary },
  back:   { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },

  // gap 0 + margen negativo que ANULA el padding vertical (14) de SectionCard.
  // Sin esto, el primer y el último segmento median 14px más que los del medio:
  // a esos dos los delimita el borde de la card, no un separador. Ahora los 5
  // segmentos miden exactamente ROW_HEIGHT y el contenido queda centrado en todos.
  rows:   { gap: 0, marginVertical: -14 },
  sep:    { height: 1, backgroundColor: Colors.border, marginHorizontal: -14 },

  field:      { gap: 8 },
  fieldLabel: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: '#b9d8f9', fontVariant: ['small-caps'] },
  noMark:     { fontFamily: 'Barlow-Regular', fontSize: 11.5, lineHeight: 16, color: Colors.textMuted },
  chips:      { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip:       { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, backgroundColor: Colors.surfaceSunken, borderWidth: 1, borderColor: Colors.border },
  chipOn:     { backgroundColor: alpha(Colors.teal, 0.14), borderColor: Colors.teal },
  chipTxt:    { fontFamily: 'Barlow-Medium', fontSize: 13, color: Colors.textDim },
  chipTxtOn:  { color: Colors.teal },
});
