# OpoNex — Arquitectura Técnica

**Última actualización:** 2026-09-05

---

## Stack confirmado

| Capa | Tecnología |
|------|-----------|
| Frontend | React Native + Expo SDK 53 |
| Navegación | expo-router v5 (file-based) |
| Almacenamiento local | AsyncStorage + expo-secure-store |
| Backend | **Supabase** (Postgres gestionado) — decidido 05/09/2026 |
| Base de datos | Postgres · schema en `supabase/01_schema.sql` · RLS en `03_rls.sql` |
| Pagos *(planeado)* | Stripe |

---

## Principios de arquitectura

- **Modular desde el inicio:** cada segmento (Fit, Study, Connect) como módulo independiente en `src/features/`
- **Código en inglés, comentarios en español**
- Path alias `@/` → `src/`, `@app/` → `app/`
- API REST para v1; GraphQL a valorar en v2 si Connect escala

---

## Estructura real de archivos (Fase 1)

```
App/
  app/
    _layout.tsx               # Root Stack — fuentes, splash, registro de rutas
    index.tsx                 # Redirect → /(tabs)
    planner.tsx               # Planner semanal (sin tab bar, root Stack)
    (onboarding)/index.tsx    # Wizard 7 pasos
    (tabs)/
      _layout.tsx             # 5 tabs: Inicio · Fit · Study · Ranking · Perfil
      index.tsx               # Dashboard principal
      fit/
        _layout.tsx           # Stack raíz del módulo Fit
        index.tsx             # Fit home: PROGRESO · RETOS · HERRAMIENTAS
        add-score.tsx         # Formulario de marcas + CelebrationOverlay
        score-history.tsx     # Historial agrupado por fecha
        charts.tsx            # Gráficas SVG por disciplina
        navette.tsx           # Beep test interactivo
        challenges.tsx        # Árbol de retos: Cardio/Fuerza/Agilidad/Natación/Simulacro
      study/
        _layout.tsx           # Stack raíz del módulo Study
        index.tsx             # Study home: PROGRESO · EINES (Fer un test + Tiempo de estudio) · TEMARIO
        temari.tsx            # Vista lanzamiento de tests (configurador + lanzamiento rápido)
      ranking/index.tsx       # Placeholder
      perfil/index.tsx        # Placeholder
    (auth)/login.tsx          # Placeholder

  src/
    core/
      theme/
        colors.ts             # Paleta (fuente de verdad): Colors, FitColors, StudyColors
        typography.ts
        spacing.ts
        index.ts              # Barrel export
      utils/index.ts          # formatTime, formatDate

    features/
      onboarding/components/
        OpoNexLogo.tsx        # OponexLogo + OponexMark — fuente canónica
        OnboardingNav.tsx
        ServiceIcons.tsx
      fit/
        types.ts              # TestKey, ScoreEntry, FitScores, TEST_META, computeGlobalMark
        planner.ts            # EntryType, PlanEntry, WeekPlan, ENTRY_COLORS, helpers
      study/
        types.ts              # StudyBloc, StudyTema, StudySort, TestType/Mode, SIMULACRE_SPECS
        mock.ts               # 9 blocs OFICIALES (A–I) + 34 temes del temari 2026 —
                              # estructura REAL; solo seenTemes/mark/score son mock
        rewards.ts            # premios por tramo de nota
        mockQuestions.ts      # 🚧 12 preguntes del vault (fora quan hi hagi ETL)
        components/           # 18 componentes (cards Study + widgets de Temari, incl. EinesCard, SucreToggle, AddHoursModal)
      auth/index.ts           # Placeholder

  assets/
    fonts/                    # BarlowCondensed-Bold, Barlow-Regular/Medium/SemiBold
    brand/                    # ServiceIcons.tsx, OponexLogo.tsx (obsoleto — usar src/features/onboarding)
```

### AsyncStorage keys

| Key | Tipo | Descripción |
|-----|------|-------------|
| `fit:scores` | `FitScores` | Marcas por disciplina |
| `fit:activeChallenge` | `string \| null` | Reto activo seleccionado |
| `fit:weeklyPlan` | `WeekPlan` | Plan semana actual |
| `fit:weeklyPlan:YYYY-MM-DD` | `WeekPlan` | Plan semanas anteriores/futuras |
| `study:hoursLog` | `HourEntry[]` | Registro de horas — `{ id, date, hours, source, tema? }`. `source`: crono/timer/pomodoro/manual/**test**/focus |
| `study:goalHours` | `number` | Objetivo semanal (1–60, def. 20) |
| `study:activeSession` | `StudySession` | Sesión de estudio en curso (sobrevive a matar la app) |

---

## Decisiones confirmadas

- [x] Frontend: React Native + Expo SDK 53 (cambio de Flutter, 2026-06-13)
- [x] Navegación: expo-router v5 (file-based, Stack + Tabs)
- [x] Tipografía: Barlow Condensed Bold (métricas) + Barlow family (textos)
- [x] Persistencia local: AsyncStorage por semana + expo-secure-store para tokens
- [x] Animaciones: react-native-reanimated (plugin incluido en babel-preset-expo SDK 53)
- [x] Iconos: @tabler/icons-react-native exclusivamente (salvo service icons SVG propios)
- [x] Feedback táctil: expo-haptics

- [x] **Backend: Supabase** en lugar de Node.js propio (05/09/2026). El schema ya estaba
      diseñado en `OPOVAULT/_Meta/Diseno-BD.md` y para la fase de validación no hace falta
      servidor propio: una pregunta rota se arregla en el Table Editor sin redesplegar
- [x] **Identidad: alias sin contraseña** para la fase de validación. ⚠️ No es auth real —
      con la clave `anon` (pública en el bundle web) se podrían inyectar datos. Aceptable
      entre amigos, **no** para abrir al público

## Decisiones pendientes

- [ ] Autenticación real (Supabase Auth) — antes de abrir al público
- [ ] Almacenamiento de imágenes/assets: Supabase Storage vs S3
- [ ] Hosting del build web para repartir la prueba
- [ ] Push notifications: Expo Push Notifications / FCM
- [ ] Analytics: Mixpanel vs PostHog
- [ ] State management global: Zustand vs React Context (evaluar cuando se integre backend)
