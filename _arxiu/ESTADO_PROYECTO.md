# OpoNex — Estado del Proyecto

**Última actualización:** 2026-09-06 (2ª sesión)

> **Este fichero es el "¿dónde estamos?"**, nada más. El detalle de la app vive en
> `App/CLAUDE.md` (arquitectura, reglas de diseño, cada pantalla) y el del backend en
> `supabase/README.md`. Si algo se contradice, **manda `App/CLAUDE.md`**.

---

## 🎯 Objetivo actual: validar el banco de preguntas con usuarios reales

Hay **1.756 preguntas propias generadas** (34 temas) y **556 oficiales** remapeadas, pero solo
72 revisadas: revisarlas a mano una a una es inviable. Se invierte el problema — se sirven en la
app a un grupo de amigos, y su uso real produce el feedback para una 2ª vuelta.

# 🚀 **https://oponex-study.netlify.app** — repartido a los amigos el 06/09/2026

| | Fase | Estado |
|---|---|---|
| 0 | Alinear numeración app ↔ vault (34 temas, 9 blocs) | ✅ |
| 3 | Pantalla de test + valoración de preguntas | ✅ |
| 1 | Supabase: proyecto, schema y RLS | ✅ |
| 2 | ETL vault → Postgres (1.756 preguntas) | ✅ |
| — | Conectar la app (leer preguntas, escribir respuestas) | ✅ |
| 4 | **Deploy web** | ✅ |

**Ahora toca esperar el feedback.** Se lee en Supabase → Table Editor → Views:
`question_health` (ordenada por prioridad) · `comentaris` · `tema_health` · `activitat`.

⚠️ **Regla de trabajo: se valida con Pau antes de pasar de fase o de implementar nada.**

---

## Pantallas

| Pantalla | Módulo | Estado |
|----------|--------|--------|
| Onboarding (wizard 7 pasos) | General | ✅ |
| Dashboard principal | General | ✅ *(faltan fecha de examen, % temario y horas de Fit)* |
| Planner semanal | General | ✅ |
| Fit — home · add-score · historial · gráficas · navette · retos | Fit | ✅ |
| Study — home | Study | ✅ *(horas reales; medias de notas mock)* |
| Study — Temari (lanzamiento rápido) | Study | ✅ UI *(acciones stub)* |
| Study — Test (5 propósitos) | Study | ✅ Test clàssic operativo; los otros 4 visibles con etiqueta `AVIAT` |
| Study — **Fer un test** (`app/test-run.tsx`) | Study | ✅ **preguntas reales de Supabase** |
| Study — Estadísticas | Study | ✅ **todo real** (notas del registro local, examen oficial del banco) |
| Study — Temps d'estudi · Foco | Study | ✅ **datos reales** |
| Ranking · Perfil | General | 🔜 Placeholder |

---

## Decisiones confirmadas

### Stack
- Frontend: **React Native + Expo SDK 53** (cambio de Flutter, 2026-06-13) · expo-router v5
- **Backend: Supabase (Postgres)** — decidido 05/09/2026. Sustituye al "Node.js + PostgreSQL"
  planeado: el schema ya estaba diseñado y para esta fase no hace falta servidor propio
- Reparto de la prueba: **web** (una URL, sin instalar nada) · identidad por **alias**, sin login
- Pagos: Stripe *(planeado, para Connect)*

### Datos
- **Temari oficial 2026: 34 temas, 9 blocs (A–I)** — Resolució ISP/2428/2026. 🔴 NO coincide con
  los 32 antiguos (el T8 era Física y hoy es Teoria del foc)
- **Examen real: 105 preguntas (95 + 10 de reserva) en 105 minutos** = 1 min por pregunta
- 🔴 **Sin confirmar: ¿penaliza los errores?** Si resta, la nota actual está inflada

### Diseño
- **Fit:** fondo oscuro `#020B18`, acento naranja `#E8651A`
- **Study:** mismo fondo oscuro, acento teal `#00D4A8` (+ verde CTA `#1D9E75`). El tema claro
  `StudyColors` existe pero quedó sin uso
- **Tipografía:** Barlow Condensed Bold (métricas) + Barlow Regular/Medium/SemiBold (textos)
- Rankings estilo Strava como diferenciador clave
- Datos reales de las pruebas Bombers: navette, agilidad, press banca, dummy, natación 50m

---

## Próximos pasos

⚠️ **El link desplegado NO tiene los cambios del 06/09 (tarde).** Sigue sirviendo el build
anterior: sin repàs de falladas, sin estado vacío y con la paleta vieja. **Hay que recompilar
y volver a subir** (`npx expo export --platform web` → arrastrar `dist` a Netlify) antes de
pedirle a nadie que lo pruebe.

**Esperando el feedback de los amigos.** Con él llega el 2º batch de preguntas.

Mientras tanto, por orden de lo que desbloquea:

1. 🔴 **¿El examen penaliza los errores?** Si resta, la nota `encerts/total×10` está inflada y
   la app entrena a contestar todo en vez de dejar en blanco. Está en las bases de la convocatoria
2. **Vocabulari y Fórmules** — modelo cerrado (ver `supabase/README.md`), falta implementarlo
3. **Simulacre y Examen oficial** — el segundo necesita importar las 556 del banco oficial
4. 🎨 **Refinar el cian** de las superficies — la dirección convence, el tono concreto no del
   todo. Datos para iterar en `App/.design/_*.json`
5. Repaso de diseño pendiente: hueco vacío bajo las opciones · tema duplicado al corregir ·
   la barra que no llega al 100 % · daltonismo (atenuar la incorrecta) · Barlow-Italic
5. Estado vacío del primer uso: la sección entera a cero es honesta pero árida
6. Fit, Dashboard, Ranking y Perfil — lo que `STUDY_ONLY` oculta
7. ⚠️ Rotar la contraseña de la BD de Supabase
