import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { IconChevronLeft, IconWifiOff, IconArrowUp } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { Markdown } from '@/features/study/components/Markdown';
import { temaLabel } from '@/features/study/mock';
import { fetchTema, resolveCita, type TemariSeccio } from '@/features/study/temariService';
import { findKeySpot } from '@/features/study/keyPhrase';

// LECTOR DE TEMA — el destino del "Veure més" de una explicación.
//
// Para qué existe: fallas una pregunta, la explicación te dice de dónde sale
// (`T9 · Física · §2.5`) y hasta hoy esa cita era una referencia muerta. Aquí
// se abre el tema ENTERO posicionado en esa sección, con la sección marcada y
// el resto alrededor para poder seguir leyendo — que es lo que uno quiere
// cuando descubre que no sabía algo.
//
// Vive en la raíz (sin tab bar), como `/test-run`: se entra desde un test y se
// vuelve a él, no es un destino de navegación permanente.
//
// ⚠️ NO sustituye a `/study/temari`, que sigue siendo el lanzador de tests
// (decisión de Pau): esta pantalla solo se abre desde una cita.
export default function TemaScreen() {
  const router = useRouter();
  const { tema: temaParam, cita, clau, expl } =
    useLocalSearchParams<{ tema?: string; cita?: string; clau?: string; expl?: string }>();
  const tema = Number(temaParam) || 0;

  const [seccions, setSeccions] = useState<TemariSeccio[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const scrollRef = useRef<ScrollView | null>(null);
  // Posición Y de cada sección, medida al montarse. Es la única forma de hacer
  // scroll a un sitio concreto en una lista de altura variable: las alturas
  // dependen del texto y no se pueden calcular por adelantado.
  const tops = useRef<Record<number, number>>({});
  const jumped = useRef(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let alive = true;
    setSeccions(null); setError(null);
    fetchTema(tema)
      .then(rows => { if (alive) setSeccions(rows); })
      .catch(e => { if (alive) setError(e?.message ?? 'Error desconegut'); });
    return () => { alive = false; };
  }, [tema]);

  const target = seccions && cita ? resolveCita(seccions, cita) : null;

  // Frase clau dins la secció citada (Pau, 01/12/2026): la resposta correcta i
  // l'explicació de la pregunta d'on venim. Si no se'n troba cap prou clara, res.
  const spot = useMemo(
    () => (seccions && target !== null && clau ? findKeySpot(seccions[target].cos, clau, expl ?? '') : null),
    [seccions, target, clau, expl],
  );
  // On cau la frase: y de la secció + y del Markdown dins la secció + y del bloc.
  const mdTop = useRef<number | undefined>(undefined);
  const spotTop = useRef<number | undefined>(undefined);
  const spotJumped = useRef(false);
  const tryJumpToSpot = useCallback(() => {
    const sec = target !== null ? tops.current[target] : undefined;
    if (spotJumped.current || sec === undefined || mdTop.current === undefined || spotTop.current === undefined) return;
    spotJumped.current = true;
    // Un terç de pantalla per sobre: es veu la frase i una mica de context.
    const y = sec + mdTop.current + spotTop.current - 160;
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ y: Math.max(0, y), animated: true }));
  }, [target]);

  // El salto se hace cuando la sección de destino YA se ha medido, no al
  // cargar: si se lanzara antes, `tops` estaría vacío y el scroll se quedaría
  // en 0 sin avisar de nada.
  const onSectionLayout = useCallback((i: number, y: number) => {
    tops.current[i] = y;
    if (jumped.current || target === null || i !== target) return;
    jumped.current = true;
    // El -14 deja la cabecera de la sección despegada del borde: pegada arriba
    // parece cortada y no se ve que empieza ahí.
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ y: Math.max(0, y - 14), animated: false }));
    tryJumpToSpot();
  }, [target, tryJumpToSpot]);

  const header = (
    <View style={s.header}>
      <TouchableOpacity style={s.back} onPress={() => router.back()} activeOpacity={0.7}>
        <IconChevronLeft size={22} color={Colors.textSecondary} />
      </TouchableOpacity>
      <Text style={s.headerTitle} numberOfLines={1}>{tema ? temaLabel(tema) : 'Temari'}</Text>
      <View style={s.back} />
    </View>
  );

  if (seccions === null || error) {
    return (
      <SafeAreaView style={s.root} edges={['top', 'bottom']}>
        {header}
        <View style={s.center}>
          {error ? (
            <>
              <IconWifiOff size={34} color={Colors.textMuted} />
              <Text style={s.emptyTitle}>No s&apos;ha pogut carregar el tema</Text>
              <Text style={s.emptyBody}>Comprova la connexió i torna-ho a provar.</Text>
              <Text style={s.errDetail}>{error}</Text>
            </>
          ) : (
            <ActivityIndicator color={Colors.teal} />
          )}
        </View>
      </SafeAreaView>
    );
  }

  if (!seccions.length) {
    return (
      <SafeAreaView style={s.root} edges={['top', 'bottom']}>
        {header}
        <View style={s.center}>
          <Text style={s.emptyTitle}>Aquest tema encara no té text</Text>
          <Text style={s.emptyBody}>
            El temari es va publicant per temes. Aquest està en camí.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.root} edges={['top', 'bottom']}>
      {header}

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={s.scroll}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={200}
        onScroll={e => setShowTop(e.nativeEvent.contentOffset.y > 700)}
      >
        {/* Aviso de que has aterrizado a media página: sin él, abrir un tema por
            el medio parece que el tema empieza ahí. */}
        {target !== null && target > 0 ? (
          <Text style={s.landed}>
            T&apos;hem portat a §{seccions[target].numero}
            {cita && seccions[target].numero !== cita ? ` (la cita era §${cita})` : ''}. Pots pujar
            i llegir el tema sencer.
          </Text>
        ) : null}

        {seccions.map((sec, i) => (
          <View
            key={sec.ordre}
            onLayout={e => onSectionLayout(i, e.nativeEvent.layout.y)}
            style={[
              s.section,
              // La sección citada va marcada: has venido a ESTA, y en un tema de
              // 50 secciones hay que poder verlo sin buscarla.
              i === target && s.sectionTarget,
            ]}
          >
            <Text style={[s.h, sec.nivell === 2 ? s.h2 : sec.nivell === 3 ? s.h3 : s.h4]}>
              {sec.numero ? <Text style={s.hNum}>{sec.numero}. </Text> : null}
              {sec.titol}
            </Text>
            {sec.cos.trim() ? (
              i === target && spot ? (
                <View onLayout={e => { mdTop.current = e.nativeEvent.layout.y; tryJumpToSpot(); }}>
                  <Markdown
                    source={sec.cos}
                    spot={spot}
                    onSpotLayout={y => { spotTop.current = y; tryJumpToSpot(); }}
                  />
                </View>
              ) : <Markdown source={sec.cos} />
            ) : null}
          </View>
        ))}

        <Text style={s.foot}>Fi del tema · {seccions.length} seccions</Text>
      </ScrollView>

      {showTop ? (
        <TouchableOpacity
          style={s.toTop}
          onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
          activeOpacity={0.8}
        >
          <IconArrowUp size={18} color={Colors.textSecondary} />
        </TouchableOpacity>
      ) : null}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDark },

  header:      { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingTop: 4, paddingBottom: 6 },
  back:        { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', fontFamily: 'Barlow-SemiBold', fontSize: 13, letterSpacing: 0.4, color: Colors.textDim },

  center:     { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, padding: 32 },
  emptyTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 18, color: Colors.textPrimary, textAlign: 'center' },
  emptyBody:  { fontFamily: 'Barlow-Regular', fontSize: 14, lineHeight: 20, color: Colors.textDim, textAlign: 'center', maxWidth: 300 },
  errDetail:  { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textVeryMuted, textAlign: 'center', maxWidth: 320 },

  scroll: { padding: 14, paddingBottom: 40, gap: 14 },

  landed: {
    fontFamily: 'Barlow-Regular', fontSize: 12, lineHeight: 17, color: Colors.textDim,
    backgroundColor: Colors.surfaceRaised, borderRadius: 10, padding: 11,
  },

  section:       { gap: 7 },
  // El destino se marca con una barra lateral y un fondo tenue, no con un
  // borde completo: la sección sigue siendo parte del tema, no una tarjeta
  // aparte que se haya pegado encima.
  sectionTarget: {
    borderLeftWidth: 2, borderLeftColor: Colors.teal,
    backgroundColor: alpha(Colors.teal, 0.05),
    paddingLeft: 11, paddingVertical: 9, paddingRight: 9,
    borderRadius: 4, marginLeft: -2,
  },

  h:    { color: Colors.textPrimary },
  h2:   { fontFamily: 'BarlowCondensed-Bold', fontSize: 24, lineHeight: 28, marginTop: 8 },
  h3:   { fontFamily: 'Barlow-SemiBold', fontSize: 17, lineHeight: 23 },
  h4:   { fontFamily: 'Barlow-SemiBold', fontSize: 14.5, lineHeight: 20, color: Colors.textSecondary },
  hNum: { color: Colors.teal },

  foot: { textAlign: 'center', fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textVeryMuted, paddingTop: 10 },

  toTop: {
    position: 'absolute', right: 14, bottom: 22,
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: Colors.surfaceRaised,
    borderWidth: 1, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
});
