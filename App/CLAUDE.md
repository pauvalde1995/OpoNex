# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Reglas de diseño del producto

Estas reglas son no negociables. Toda pantalla nueva o feature debe evaluarse contra ellas antes de implementarse.

### 1. Core function — qué hace la app
Tracking de **entrenamiento físico** y **estudio**. Cualquier feature que no contribuya directamente a uno de estos dos pilares es accesoria.

### 2. Core loop — el ciclo de recompensa
Cada vez que el usuario registra progreso (sesión de entreno, horas de estudio, test completado) **debe recibir recompensa inmediata**:
- Feedback visual: animación, cambio de color, fill de barra, confetti, etc.
- Haptic feedback en nativo — `expo-haptics` ya instalado
- Nunca mostrar progreso sin celebrarlo

### 3. Reto activo — retención
Siempre debe haber un reto activo o pendiente de aceptar:
- **Fit**: retos de entrenamiento enviados por la comunidad (ej. "100 fondos esta semana")
- **Study**: modo foco cronometrado (ej. Pomodoro) con reto de superar tu marca anterior
- Sin reto activo = pantalla incompleta

### 4. Accessory features — secundarias
Historia, gráficas de evolución, racha de consistencia: son útiles pero **nunca a costa de complejidad extra**. Van en secciones colapsables o en tabs secundarios, nunca en primer plano.

### 5. Surface area — minimalismo de pantallas
**Menos pantallas es mejor.** Antes de crear una pantalla nueva, preguntarse:
- ¿Puede ser un modal?
- ¿Puede ser una sección de una pantalla existente?
- ¿Es realmente necesario para el core function o el core loop?

---

## Sistema de color — `src/core/theme/colors.ts`

**Fuente de verdad única.** Ningún color se escribe a mano en un componente: sale de `Colors`,
de `FitColors`/`StudyColors`, o de `temariTheme.ts` (que deriva de `Colors`). Los tintes se
piden con el helper **`alpha(token, 0.12)`**, nunca con un `rgba()` escrito a mano — un tinte
literal se queda con el color viejo al cambiar el acento y nadie lo ve hasta que dos
superficies del mismo "color" ya no coinciden.

Excepciones deliberadas, y son sólo tres:
1. **`OPONEX_COLORS`** en `OpoNexLogo.tsx` — la marca tiene sus propios naranja y teal
   (`#ff6a2b` / `#2fe0a8`) y NO se re-tiñe con el tema. Lo que está al lado del logo y lo
   imita (los dos puntos del splash) apunta ahí, no a `Colors`.
2. **`blocs.ts`** (abans `mock.ts`) — los colores por bloc del temari son DATOS inventados, pendientes de
   sustituir; no son tema.
3. **Blanco, negro y velos** (`#FFFFFF`, `rgba(0,0,0,.6)`) — no son de la paleta.

### La escala de superficies: PETROLI VIU

🔄 **10/12/2026 — PROVA B (Pau):** tota l'escala un esglaó més fosca i menys cian (mostres a `App/.design/inici_proves.html`); el fons també canvia. Valors nous a la taula; contrastos mesurats: surface/fons 1,35 · raised/fons 1,63 (> 1,2), i els textos hi guanyen. A l'Inici, compte enrere en **Space Grotesk** 58 px (`SpaceGrotesk-Bold`, `@expo-google-fonts/space-grotesk`).

El fondo era `#020B18`. Encima van cinco peldaños en el tono **198°** (petroli,
tirando a cian: queda a 30° del teal, así que la familia se lee unida en vez de como dos azules
distintos), elegido sobre seis candidatos y afinado a la variante **viu** (+16 de saturación).

| token | valor | para qué |
|---|---|---|
| `bgDark` | `#03101C` | el suelo de toda la app |
| `bgBreak` | `#081A25` | fondo del descanso en `/focus` |
| `surfaceSunken` | `#061B27` | hueco DENTRO de una caja (chip de letra, campo de comentario) |
| `surface` | `#0B2E3F` | tarjetas e inputs |
| `surfaceRaised` | `#0F3C52` | caja elevada SIN borde (opciones de test) — el relieve lo da el tono |
| `divider` · `border` | `#13445C` · `#164A61` | separadores · canto de la caja |

🔴 **Dos reglas medidas que hay que respetar al tocar esto:**
- **Por debajo de 1,2 de contraste el ojo no separa dos superficies.** La caja estaba a 1,07 y
  con el móvil a poco brillo no se veía. Hoy (prova B) `surface` está a **1,35** y `surfaceRaised` a
  **1,63** del fondo.
- **Cambiar la saturación de las superficies obliga a recalcular los textos.** Al saturar, el
  texto de encima pierde contraste: `textMuted` cayó a 4,49 (mínimo legible 4,5) y hubo que
  subir los tres apagados. Verificar siempre `textDim` / `textMuted` / `textVeryMuted` sobre
  `surfaceRaised` (hoy 5,1 · 4,8 · 3,5).

### Acentos y semánticos

| token | valor | regla |
|---|---|---|
| `teal` | `#00D4A8` | Study. **Informa**: progreso, acierto, referencia |
| `green` · `onGreen` | `#1D9E75` · `#04342C` | **Acciona**: botón "Comença", barras, píldora de sesión |
| `greenLight` | `#22B083` | "de sucre" — la tirada que no cuenta |
| `blue` | `#0090C8` | Fit, CTAs, focus |
| `orange` | `#E8651A` | acento Fit |
| `success` · `error` | `#22C55E` · `#EF4444` | + `onSuccess`/`onError` para lo que va encima |
| `gold` · `amber` | `#F0B429` · `#F5B833` | excel·lent · notable (se parecen a propósito: el salto lo marcan el icono y la duración) |

Teal y verde **no son intercambiables**: el teal dice cómo vas, el verde es el botón que
pulsas. Confundirlos deja una pantalla donde no se sabe qué es información y qué es acción.

---

## Comandos

```bash
npm run web               # Metro + abre Chrome en http://localhost:8081 (espera 5s) — macOS only: usa `open -a 'Google Chrome'`
npx expo start            # Metro para iOS/Android
npm run lint              # ESLint (expo lint)
npm run type-check        # tsc --noEmit sin emitir
```

No hay tests configurados aún.

---

## 🧹 Neteja abans de producció (19/12/2026)
- ❌ **`STUDY_ONLY`** (build de només Estudi per a Netlify) i ❌ l'interruptor **`BRAND`** amb les marques OpoNex/OpoDelta: eliminats. Recuperables del commit `551db30`. `BRAND_NAME = 'Opovers'` es queda.
- `src/features/study/mock.ts` → **`blocs.ts`**; `MOCK_BLOCS`/`MOCK_TEMES` → **`BLOCS`/`TEMES`** (és l'estructura oficial, no mock). Les notes inventades que hi havia van a `null`.
- ❌ Component `TimeField` (substituït per les rodetes): les funcions que quedaven són a `src/features/fit/timeDraft.ts`.
- 🔴 **Icones de Tabler**: `babel-plugin-tabler-icons.js` (a `babel.config.js`) reescriu cada `import { IconX } from '@tabler/icons-react-native'` al fitxer de la icona. Abans entraven les ~6.000 icones: el bundle d'Android ha passat de **8,3 MB a 4,0 MB**. S'importa com sempre; si s'afegeix una icona, no cal fer res.

---

## ⚠️ Dev routing toggle — RESETEAR ANTES DE SHIP/BUILD

`app/index.tsx` tiene una constante `DEV_START` que decide adónde arranca la app:

```ts
const DEV_START: 'dashboard' | 'onboarding' = 'onboarding';
//   'dashboard'  → salta directo a /(tabs) (atajo de desarrollo)
//   'onboarding' → flujo real: con sesión → /(tabs); sin sesión → /welcome
```

- Es un atajo **solo para desarrollo**. Producción debe ir siempre con `'onboarding'`.
- **Antes de cualquier build de release / ship: poner `DEV_START = 'onboarding'`.**
- Vocabulario para cambiarlo en sesión: "dashboard mode" → `'dashboard'`; "full flow" / "onboarding mode" / "reset routing" → `'onboarding'`.

---

## ⚠️ Dev time scale — RESETEAR ANTES DE SHIP/BUILD

`src/features/study/session.ts` tiene una constante `TIME_SCALE` que **acelera el tiempo de las sesiones de estudio** para poder probarlas sin esperar en tiempo real:

```ts
export const TIME_SCALE = 1;    // ✅ en tiempo real (reseteado al cerrar la sesión del 12-07)
//   1   → tiempo real (producción)
//   60  → 1 segundo real = 1 minuto de sesión (un pomodoro de 25' dura 25 segundos)
//   600 → 1 segundo real = 10 minutos (ausencias largas, sesiones de horas)
```

- Escala **solo lo transcurrido**, no los relojes del sistema: los timestamps guardados siguen siendo reales, así que volver a `1` no corrompe nada.
- Como todo el tiempo se deriva de aquí, es el **único punto que tocar**: afecta igual al crono, al pomodoro, a las horas que se registran y al umbral de ausencia (`AWAY_ASK_MS`) — a x60, el `AwayModal` salta a los 15 segundos fuera.
- **Antes de cualquier build de release / ship: poner `TIME_SCALE = 1`.** Verificado a x60: un temporizador de 25' se cierra solo en 25 s y registra 0,4166h (= 25 min exactos).

---

## Producto

App móvil para opositores en España. Fase inicial: **Bomberos**. Visión: marketplace de academias y gimnasios.

| Módulo | Color | Estado |
|---|---|---|
| **OpoNex Fit** | Naranja `#E8651A` | En desarrollo activo |
| **OpoNex Study** | Teal `#00D4A8` | En desarrollo activo |
| **OpoNex Connect** | Violet `#A78BFA` | Futuro |

---

## Stack

| Capa | Tecnología |
|---|---|
| Frontend | React Native + Expo SDK 53 |
| Router | expo-router v5 (file-based) |
| Backend (planeado) | Node.js + TypeScript |
| Base de datos (planeado) | PostgreSQL + Redis |
| Pagos (planeado) | Stripe |

### Dependencias clave instaladas
```
expo-router                              v5    file-based routing
react-native-svg                               logo SVG + círculo animado
react-native-reanimated                        animaciones (plugin incluido en babel-preset-expo en SDK 53)
@tabler/icons-react-native                     todos los iconos
expo-haptics                                   feedback táctil (instalado)
@react-native-async-storage/async-storage      almacenamiento persistente
@react-native-community/slider                 slider nativo (rangos, volumen)
react-native-safe-area-context
```

---

## Arquitectura

### Path aliases (tsconfig.json)
```
@/*    →  ./src/*
@app/* →  ./app/*
```

### Typed routes
`app.json` activa `experiments.typedRoutes: true`: los `href` de `router.push`/`Redirect` se validan contra las rutas existentes en tiempo de compilación. Al añadir una ruta nueva los tipos se regeneran al arrancar Metro (`.expo/types/`).

### Convención de carpetas por feature
Cada feature bajo `src/features/<x>/` está pre-scaffoldeada con `components/ hooks/ screens/ services/` + `index.ts` (barrel) + `types.ts`. Hoy la mayoría de esas subcarpetas están **vacías** salvo `components/` (y `types.ts`/`mock.ts`/`planner.ts`): no son código muerto, son los sitios canónicos donde colocar lógica nueva. Idem `src/core/{components,hooks}` y `src/shared/components`, vacías a la espera de uso. Al añadir hooks, llamadas a backend o pantallas extraídas, respetar esta estructura en vez de inventar rutas nuevas.

### Estructura de archivos
```
app/
├── _layout.tsx                Stack root — fuentes, splash, grupos + planner y focus
├── index.tsx                  Redirect condicionado por DEV_START (ver "Dev routing toggle")
├── planner.tsx                Planning semanal (root Stack — sin tab bar)
├── focus.tsx                  Sesión de estudio a pantalla completa (root Stack — sin tab bar)
│                              ?mode=crono|timer|pomodoro &dur &work &brk &cycles (minutos)
├── (onboarding)/
│   ├── _layout.tsx            Stack del grupo onboarding
│   └── welcome.tsx            Wizard (ruta /welcome) — un único archivo, step gestionado con useState(0)
├── (tabs)/
│   ├── _layout.tsx            5 tabs: Inicio, Fit, Study, Ranking, Perfil
│   ├── index.tsx              Dashboard principal
│   ├── fit/
│   │   ├── _layout.tsx        Stack raíz del módulo Fit (headerShown: false)
│   │   ├── index.tsx          Fit home: PROGRESO + RETOS + HERRAMIENTAS
│   │   ├── add-score.tsx      Formulario entrada de marcas + CelebrationOverlay
│   │   ├── score-history.tsx  Historial agrupado por fecha + delete dos toques
│   ├── study/
│   │   ├── _layout.tsx        Stack raíz del módulo Study (headerShown: false)
│   │   ├── index.tsx          Study home: PROGRESO · EINES (Posa't a prova + Tiempo de estudio) · TEMARIO
│   │   ├── test.tsx           "CREA EL TEU..." — 5 propósitos en acordeón — ?mode=entreno|simulacre &bloc=<id>
│   │   ├── stats.tsx          Estadísticas de NOTAS: personal (tus notas) / oficial (qué cae en el examen)
│   │   ├── hours.tsx          Estadísticas de TIEMPO: objectiu · volum (dies/setmanes/mesos) · registre
│   │   └── bloc.tsx           Fitxa d'un bloc: nota, temes dominats, % de l'examen i, per tema, nota · tests · encerts · repàs · «cau un X %» — ?bloc=<id>
├── stopwatch.tsx          Cronòmetre de prova física (root Stack — sin tab bar) — ?ex=vegetacio|estructural|aquatic
├── test-run.tsx           HACER un test (root Stack — sin tab bar) — ?n=<nº preguntes>
│                          Corrección inmediata · valoración 👎😐👍 + comentario · resultado
│                          como FASE de la misma pantalla, no ruta aparte
│   ├── ranking/index.tsx      Placeholder
│   └── perfil/index.tsx       Placeholder
└── (auth)/
    ├── _layout.tsx            Stack del grupo auth
    └── login.tsx              Iniciar sessió (/login) — correu + contrasenya

assets/
└── brand/
    ├── OponexLogo.tsx         Copia antigua con useFonts propio — NO usar en pantallas
    └── ServiceIcons.tsx       FitIcon · StudyIcon · ConnectIcon (SVG, props: size, color)

src/
├── core/theme/
│   ├── colors.ts              Paleta (fuente de verdad) — Colors, FitColors, StudyColors, SharedColors
│   ├── typography.ts
│   ├── spacing.ts
│   └── index.ts               Barrel export
├── core/utils/index.ts        formatTime, formatDate
└── features/
    ├── onboarding/components/
    │   ├── OpoNexLogo.tsx     OponexLogo + OponexMark — fuente canónica (sin useFonts propio)
    │   ├── OnboardingNav.tsx
    │   └── ServiceIcons.tsx   FitIcon · StudyIcon · ConnectIcon + **ModuleMark** (ver "Iconos de módulo")
    ├── fit/
    │   ├── index.ts           Barrel placeholder (exports públicos del módulo)
    │   ├── types.ts           TestKey, ScoreEntry, FitScores, TEST_META, computeGlobalMark
    │   └── planner.ts         EntryType, PlanEntry, WeekPlan, ENTRY_COLORS, FIT_SUBS…
    ├── study/
    │   ├── index.ts           Barrel placeholder
    │   ├── session.ts         Sesión de estudio ACTIVA (`study:activeSession`) — modelo puro + persistencia.
    │   │                      El tiempo se deriva de timestamps, NUNCA de ticks (ver "Sesión de estudio")
    │   ├── SessionProvider.tsx  Dueño único de la sesión — vive en el layout raíz. `useStudySession()`
    │   ├── types.ts           StudyBloc, StudyTema, StudySort, TestPurpose, CONVOCATORIES,
    │   │                      PersonalStats/BlocScore/TemaScore,
    │   │                      UserTestStats, TEMPS_OPTIONS, SIMULACRE_SPECS…
    │   ├── blocs.ts           ⚠️ 9 blocs OFICIALES (A–I) + 34 temes del temari 2026 — estructura
    │   │                      REAL, no mock (fuente: `OPOVAULT/.../_Index_Temari.md`). Mock solo
    │   │                      `seenTemes`/`mark`/`score`. Más MOCK_MARKS (medias de notas) +
    │   │                      TEMA_INDEX / temaLabel (índice plano de temes por número).
    │   │                      Las HORAS ya no son mock (`MOCK_STATS` y `WEEKLY_GOAL_HOURS` eliminados)
    │   ├── testPurposes.ts    Catálogo de los 5 propósitos de test (orden, label, hint, icono, givesMark)
    │   ├── rewards.ts         Premios por tramo de nota (suspès/aprovat/notable/excel·lent):
    │   │                      icono, color, titular y duración. `notaColor` los comparte con
    │   │                      la pantalla de resultado
    │   ├── personalStats.ts   ⚠️ PROVISIONAL — SCORE_HISTORY: { tema: [notas…] } cronológico.
    │   │                      última/media/tendencia se derivan (buildPersonalStats): no pueden contradecirse.
    │   ├── hoursLog.ts        Registro de horas (`study:hoursLog`) — **única fuente de las horas**.
    │   │                      HourEntry lleva `source: 'focus' | 'manual' | 'test'`. Hoy/semana/racha/delta
    │   │                      se DERIVAN (`buildHoursStats`, `computeStreak`): no pueden contradecirse
    │   ├── hooks/useStudyHours.ts  Único punto de lectura del log (dashboard + Study home) — `useFocusEffect`
    │   ├── phrases.ts         ⚠️ PROVISIONAL — frases motivadoras del foco (WORK/BREAK, rotan cada 45s)
    │   ├── temariTheme.ts     Paleta de PRUEBA local a Temari (TEMARI + TEMARI_SURFACE) — override
    │   │                      de superficie pasado por props a componentes genéricos; NO es el theme
    │   │                      global. Si convence → promover a colors.ts; si no → borrar y revertir imports
    │   └── components/        ProgresoCard (KPI horas + 2 medias: tests · simulacres, sin botón) ·
    │                          EinesCard (caja partida por línea vertical: 1/3 "POSA'T A PROVA" + 2/3 tiempo de estudio) ·
    │                          TiempoEstudioCard → TiempoEstudioContent (1 botón: `Temps` → TimerModal; el alta manual vive en PROGRÉS) ·
    │                          TimerModal (SOLO configura: crono/timer/pomodoro → router.push('/focus')) ·
    │                          TemarioCard (matriz de BlocTile → fitxa del bloc; botó-icona 📈 → Estadístiques) ·
    │                          BlocTile · SectionCard (label opcional + accesorio `right` en la misma línea) · Dropdown · SegmentedControl ·
    │                          PurposeRow (fila-acordeón de /study/test; ROW_HEIGHT fija = 80) ·
    │                          FormatFields (nº preguntes + temps — compartido por los 5 propósitos) ·
    │                          StartTestButton (CTA verde — compartido) · SelectorPlaceholder (🚧 hueco por definir) ·
    │                          StatBar (fila-barra de /study/stats: sirve a personal/oficial × bloc/tema) ·
    │                          HoursChart (barras de volumen de /study/hours; escala contra el pico, no contra el objetivo) ·
    │                          TestConfigurator · SucreToggle ("Ets de sucre"; solo el test clàssic da nota) · SimulacreOptions ·
    │                          AddHoursModal (Modal: stepper + chips rápidos para alta manual de horas; haptic + check animado) ·
    │                          SubjectSelectorModal (Modal: búsqueda + blocs expansibles, draft local de temes) ·
    │                          SessionPill (cronómetro minimizado, flota sobre el tab bar en TODAS las tabs) ·
    │                          AwayModal (al volver de una ausencia larga: "¿lo contamos como estudio?") ·
    │                          EndSessionModal (al aturar: guardar el temps / descartar / continuar) ·
    │                          AnswerOption (opción de test: idle/chosen/correct/wrong — sin ✓/✗, solo color) ·
    │                          QuestionFeedback (👎😐👍 + comentari lliure sempre visible) ·
    │                          QuizResults (nota + tramo · ritme · projecció a l'examen · repàs)
    └── auth/index.ts          Placeholder
```

### AsyncStorage keys
```
fit:physical         FitScores — { vegetacio|estructural|aquatic: ScoreEntry[] } (timeSec + penalties)
fit:barem            'dones' | 'resta' — quin barem aplica (sense ell no hi ha nota)
fit:gyms             string[] — gimnasos afegits per l'usuari (la llista base és BASE_GYMS)
fit:lastGym          string — últim gimnàs triat, per omplir-lo per defecte
fit:scores           ⚠️ LEGACY — model vell de 5 disciplines; ja no es llegeix
fit:activeChallenge  string | null — reto activo seleccionado
fit:weeklyPlan       WeekPlan — plan semanal (modelo PlanEntry[])
study:hoursLog       HourEntry[] — { id; date: ISO; hours; source } — registro de horas de estudio
study:goalHours      number — objetivo semanal de horas (editable en /study/hours)
study:activeSession  StudySession | ausente — sesión de estudio en curso (sobrevive a matar la app)
user:profile         { id; alias } — identitat (àlies antic o, amb compte, id = auth.uid())
user:onboarding      OnboardingData | ausente — respostes de l'onboarding PENDENTS de pujar
user:info            OnboardingData — el perfil sencer (Perfil, Inici). S'esborra en tancar sessió
user:greeting        { genere; oposicio } — per al "Hola de nou, futur Bomber" del login. SOBREVIU al tancar sessió
sb-*-auth-token      sessió de Supabase Auth (la gestiona el SDK)
```
### Horas de estudio — tracking real (`study:hoursLog`)

**El log es la única fuente de las horas. Ya no hay baseline mock** (`MOCK_STATS` con sus 14h/2,5h está eliminado): un usuario nuevo ve **0h**, que es la verdad.

- Cada entrada dice de dónde viene (`source`) — y **el tipo de sesión importa**: una hora de pomodoro y una añadida a mano no son lo mismo, y el usuario tiene que reconocer sus propias entradas para poder corregirlas:
  | source | quién | estado |
  |---|---|---|
  | `crono` / `timer` / `pomodoro` | la sesión cronometrada, al acabar (`SessionProvider` pasa `session.mode`) | ✅ |
  | `manual` | `AddHoursModal` (alta manual desde la home) | ✅ |
  | `test`  | el tiempo que se pasa haciendo un test (`app/test-run.tsx`, al acabar) | ✅ |
  | `focus` | ⚠️ LEGACY — entradas de antes de distinguir el tipo. Se muestran como "Sessió" | — |
- Cada entrada puede llevar además un **`tema`** (número, opcional).
- Todo lo demás se **deriva** en `hoursLog.ts` — hoy, semana, semana pasada, delta y **racha** (`buildHoursStats` / `computeStreak`). No pueden contradecirse porque nadie los guarda por separado.
- Lo leen **dashboard y Study home a través del mismo hook** (`hooks/useStudyHours`), nunca cada uno por su cuenta. Usa **`useFocusEffect`** (no `useEffect`): al volver de `/focus` las horas acaban de escribirse y con `useEffect` se verían datos viejos.
- La **racha** ya es real (días seguidos con horas; si hoy aún no hay nada NO se rompe: el día no ha acabado).
- El **objetivo semanal** vive en `study:goalHours` (default 20, rango 1–60) y se edita en `/study/hours`. El onboarding lo pregunta pero **aún no lo persiste**: cuando lo haga, escribe en esta misma clave.
- ⚠️ Siguen mock: las **medias de notas** (`MOCK_MARKS` — dependen de la pantalla de test). **Fit no tiene registro de horas** — sus 5h/6h del dashboard siguen hardcodeadas.

### Study — Tiempo de estudio (`app/(tabs)/study/hours.tsx`)
Estadísticas del **tiempo** (las de **notas** son `/study/stats` — son dos preguntas distintas y no se mezclan). Se entra tocando el bloque de horas de **PROGRESO** en la home: se pulsa justo el número que quieres entender. Tres secciones y ninguna más:
- **OBJECTIU SETMANAL** — stepper `− [20] +` (persiste en `study:goalHours`) + la barra de la semana. Es el único sitio donde hoy se puede subir el objetivo.
- **VOLUM** — `SegmentedControl` **Dies (30) / Setmanes (16) / Mesos (12)** + `HoursChart`, con **scroll lateral** (arranca a la derecha, en el periodo actual). Los periodos a 0 **también salen**: los huecos son justo lo que hay que ver. Las barras se escalan contra el **pico de la ventana**, no contra el objetivo (si no, una semana floja saldría plana); los números mostrados son los reales. La **línea del objetivo solo aparece en Setmanes** — es la única granularidad en la que el objetivo significa algo.
- **MITJANA** (al pie de VOLUM) — diària · setmanal · mensual. ⚠️ Se calculan sobre los **días transcurridos desde el primer registro**, no sobre los días que estudiaste: si se dividiera solo entre los días con horas, **saltarte una semana te subiría la media**. Las tres son el mismo ritmo reescalado (`computeAverages`), así que no pueden contradecirse. El denominador se enseña al lado del título (*"sobre N dies"*): sin él la media no se puede interpretar. La palabra "MITJANA" va **una sola vez** en la cabecera, no repetida en las tres columnas.
- **REGISTRE** — cada entrada con su **`source`** (Cronòmetre / Afegides a mà / Test) y borrado con `DeleteButton`. Para eso existe `HourEntry.id`. Es editable a propósito: si el usuario no puede borrar una sesión fantasma, deja de fiarse de sus propios números.

### Planner — modelo de datos (`src/features/fit/planner.ts`)
```ts
type EntryType = 'fit' | 'study' | 'rest' | 'simulacro'
type PlanEntry = { id: string; type: EntryType; label: string; hours?: number }
type WeekPlan  = Partial<Record<number, PlanEntry[]>>   // 0=Lun … 6=Dom

ENTRY_COLORS  = { fit: '#E8651A', study: '#00D4A8', rest: '#6B8FA8', simulacro: '#A855F7' }
ENTRY_LABELS  = { fit: 'Entreno', study: 'Estudio', rest: 'Relax', simulacro: 'Simulacro' }

GOLDEN_COLOR  = '#F0B429'   // usado en racha (flame) y como accent del planner
STUDY_HOURS   = [0.5, 1, 1.5, 2, 2.5, 3, 4]
STUDY_SUBJECTS = los 34 temas del temari oficial 2026 (fuente: `OPOVAULT/.../01_Temario/_Index_Temari.md`)

FIT_SUBS = [
  { label: 'Cardio', options: ['Correr', 'Series', 'Natación', 'Bici'] },
  { label: 'Fuerza' },
  { label: 'Circuito' },
  { label: 'Simulacro' },
]
```
El picker es un wizard de 3 pasos: categoría → sub-categoría → opción (solo Cardio tiene 3er paso). Relax añade instantáneamente.

isGoldenDay(entries) → true si hay actividad física Y estudio/simulacro el mismo día.

### Fit — prova física de les bases 81/26 (`src/features/fit/types.ts`) — 18/11/2026
🔴 **El model vell (navette · agilitat · press · dummy · natació) ja no existeix a la convocatòria** i s'ha eliminat (també el Navette Trainer).
Ara són **3 exercicis**, sempre en aquest ordre, i es registra **temps total + nº de penalitzacions**. La nota surt només d'aquí. Des del 19/11 també es poden anotar **parcials OPCIONALS** (molta gent en fa):
```
vegetacio    Incendi de vegetació   +10 s / penalització
estructural  Incendi estructural    +5 s  / penalització
aquatic      Rescat aquàtic         +10 s / penalització
```
- **Barems oficials** copiats de l'annex 3 a `BAREM_TABLES` (temps màxim per cada nota, 10 → 0,5). Verificats 18 casos contra les taules del PDF.
- **Barem Dones / Resta** (`fit:barem`): sense ell no hi ha nota — es demana, no se suposa. Ve del gènere de l'onboarding; `add-score` el pregunta només si falta.
- **La nota NO es guarda**: es deriva de `timeSec + penalties × penaltySec` amb el barem actual, així canviar de barem recalcula tot l'historial.
- **Nota de la prova = suma / 3**, i només amb els tres exercicis registrats (una mitjana de dos no la dona mai el tribunal). Mínim 5.
- A la home, cada exercici diu **quants segons falten per al següent mig punt** (`secsToMark`) — forma de motivar sense alarmar.
- Les gràfiques pinten la **nota** (escala fixa 0–10, línia discontínua al 5), no el temps.
- Icones per exercici a `src/features/fit/icons.ts` (`IconTrees` · `IconFlame` · `IconSwimming`).

### Study — modelo de datos (`src/features/study/types.ts` + `blocs.ts`)
```ts
type StudyBloc = { id; name; short; icon; color;        // color = base/identitario
                   bgColor?; textColor?;                // tonos oscuro/claro del tile (solo con test)
                   temes: number[]; seenTemes; mark }    // mark null = sin test
type StudyTema = { numero; name; score: number|null; defaultPreguntes }
type StudySort = 'bestMark' | 'worstMark' | 'leastSeenPct' | 'leastSeenAbs'
type StudyStats = { weekHours; goalHours; streakDays; todayHours; testAvg; simulacroAvg }
type TestType  = 'entreno' | 'simulacre'

type TestPurpose = 'test' | 'simulacre' | 'oficial' | 'vocabulari' | 'formules'
CONVOCATORIES    = ['19.1','19.2','21','23','24','25']    // convocatorias oficiales procesadas

QUESTION_COUNTS = [5,10,15,20,25,30]   DEFAULT_TEMA_PREGUNTES=10  DEFAULT_BLOC_PREGUNTES=15
TEMPS_OPTIONS   = ['Lliure','15 min','30 min','45 min','60 min']
SIMULACRE_SPECS = { complet:{preguntes:100,minuts:120}, mig:{preguntes:50,minuts:60} } // placeholders
```
⚠️ **Eliminado el "método de estudio"** (`StudyStats.method` + `STUDY_METHODS`): era un selector que solo cambiaba una etiqueta. El método ya no se declara — **es lo que eliges al arrancar la sesión** (crono / timer / pomodoro en `TimerModal`).
- 🔴 **9 blocs OFICIALES (A–I) + 34 temes**, de la Resolució ISP/2428/2026 — **estructura real, no invención nuestra**. Fuente de verdad: `OPOVAULT/Bombers_GENE/01_Temario/_Index_Temari.md`; se regenera desde ahí, no se edita a mano. Rangos **contiguos** (A=1–5, B=6–7, C=8–11, D=12–15, E=16–20, F=21–23, G=24–27, H=28–29, I=30–34), así que el bloc de un tema se DERIVA de su número: si algún día hace falta el mapeo, no se escribe una tabla aparte. La **paleta e iconos** salen de `../oponex-study-status.md` (tabla "Bloc colour palette"), reducida de 13 a las 9 mejores.
  - ⚠️ La numeración vieja de 32 temes **colisionaba** con esta (el T8 era Física, hoy es Teoria del foc). Cualquier dato anclado por número de tema anterior al 05/09/2026 es sospechoso.
- **Excepción Electricitat**: fondo ámbar claro → `textColor` oscuro `#4A2F05` (resuelto por datos, sin caso especial en código).
- **"Ets de sucre" (sustituye al enum Pràctica/Avaluació)**: bool `isSucre` por test. `true` = la nota NO compta para la media/KPIs (antiguo "Pràctica"); `false` (default) = SÍ compta (antiguo "Avaluació"). En Entreno lo controla el `SucreToggle` (just abans de "Començar test"); en las filas de lanzamiento rápido (bloc/tema) cada una lleva su propio candy toggle (off = caramelo tachado · on = caramelo verde) que viaja en el callback `onLaunch*`. Simulacre siempre compta (no muestra toggle).
- **Verde primario Study** (botones CTA de Temari): `#1D9E75` sobre texto oscuro `#04342C` — distinto del teal UI `#00D4A8`.
- **Navegación desde Study home**:
  - `POSA'T A PROVA` (caja EINES) → `/study/test?mode=entreno` — **abre SIN ningún acordeón desplegado**: la pantalla pregunta qué tipo de prueba quieres, no asume el test clásico.
  - `Temps` (caja EINES) → `TimerModal` (solo configura) → `/focus` (la sesión real).
  - `Estadístiques` (peu de TEMARIO) → `/study/stats`.
  - Un `BlocTile` → **`/study/bloc?bloc=<id>`** (fitxa del bloc). 🔄 01/12/2026 (Pau): **fora el «Test ràpid»** (botó del peu + pantalla `/study/temari` + `QuickLaunchList`/`BlocLaunchRow`/`TemaLaunchRow`/`QuestionCountBadge`): repetia la pestanya Test. La fitxa porta només una drecera «Fer un test d'aquest bloc» → `/study/test?bloc=<id>`, i tocar un tema obre el lector (`/tema?tema=N`, sense cita).
  - `?mode=simulacre` y `?bloc=<id>` SÍ abren su acordeón (la intención es explícita). Nadie enlaza hoy `?mode=simulacre`: se quitó el botón "+ Simulacro" de PROGRESO, pero la lógica sigue viva por si vuelve.
- Acciones de lanzar test / simulacre / ràpid son **stubs** (`console.log`); sin backend aún. **No existe pantalla para HACER un test** — todo el flujo acaba en `console.log`. El selector detallado de temes ya existe (`SubjectSelectorModal`, Modal con búsqueda + check tri-estado on/off/partial por bloc); la selección se confirma con `onApply` (draft local hasta aplicar).

### Study — Test (`app/(tabs)/study/test.tsx`)
"CREA EL TEU..." — el título lo completa la fila que abres (*Crea el teu… Test / …Vocabulari*). **5 propósitos planos en acordeón** (uno abierto a la vez), definidos en `testPurposes.ts`:

| # | Propósito | Config | Da nota |
|---|---|---|---|
| 1 | **Test** | graella de temes + Format + SucreToggle | ✅ |
| 2 | **Simulacre** | `SimulacreOptions` (formato fijo) | ✅ |
| 3 | **Examen oficial** | tria la convocatòria (2019.1 … 2025) → `test-run?mode=oficial&examen=81/23` | ✅ com un simulacre |
| 4 | **Vocabulari** | `TestConfigurator` (temes + Format, sense sucre) → `test-run?mode=vocabulari` | ❌ |
| 5 | Icona d'Opovers a la barra de pestanyes — ❌ **descartat (Pau, 10/12/2026)**: es va provar la V (opció C) i s'entenen millor la casa, la mancuerna i el llibre. La V es queda a les capçaleres de Fit i Study | `(tabs)/_layout.tsx` | ❌ Descartat |

- Los 5 comparten **`FormatFields`** (nº preguntes + temps) y **`StartTestButton`**: una sola copia, no cinco. Añadir un 6º = una entrada en `testPurposes.ts` + un `case` en la pantalla.
- **Solo el Test clàssic lleva el toggle "Ets de sucre"** (es el único que da nota); los otros muestran *"No dona nota per a la mitjana"* para que el hueco no quede mudo.
- 🚧 El selector de **Vocabulari** y **Fórmules** está **por definir** (Pau lo estaba pensando): NO es el selector de temes. `SelectorPlaceholder` ocupa su sitio con borde discontinuo.
- ⚠️ Las 5 filas van en **un solo hijo** de `SectionCard` y con `marginVertical: -14`: si fueran hijos sueltos, el `gap: 10` y el `padding: 14` de la card descuadrarían el centrado (el 1º y el último medirían 14px más).

### Study — Fer un test (`app/test-run.tsx`)
La pantalla que faltaba. Vive en la **raíz** (sin tab bar), como `/focus`: haciendo un test no debe haber una barra invitando a irse. Entra por `?n=<nº preguntes>`.

- **Corrección INMEDIATA.** Al marcar se corrige y se explica; una respuesta por pregunta, sin rectificar después de ver la solución. Es el core loop aplicado a los tests, y coloca la valoración en el único momento en que el usuario tiene opinión formada.
- **El resultado NO es otra ruta**, es una fase de la misma pantalla (`done`). El usuario no ha navegado: ha acabado.
- 🔄 **Estil A + full C (01/12/2026, Pau)** — substitueix «sense ✓/✗, només color»:
  - Pregunta dins d'una caixa (`surface`) amb el tema en pastilla i «Pregunta N»; progrés **per trams** (un per pregunta, fins a 30; més → barra contínua) amb el comptador al costat.
  - Opcions: en corregir, vora + fons de color (verd la correcta, vermell la teva); les altres passen a `dim` (sense fons, vora, 60 %). **Sense etiquetes de text ni ✓/✗** (Pau: amb els colors ja s'entén).
  - **Full de correcció** a baix (només test, mai simulacre): capçalera 📖 **«Temari»** + tema · cita (no «Era la X»: ja es veu), explicació amb scroll propi (88 px si la pantalla fa < 700) i botons **Llegir §x** + **Següent**. Substitueix el bloc d'explicació i el «Veure més al temari».
  - Maquetes de les opcions (Ara · A · B · C): artifact «Estils de la pantalla de test».
- **Sin nivel de dificultad en pantalla** (leer "avançat" predispone a fallar), pero el dato sigue en `QuizQuestion` para poder **componer** tests equilibrados.
- **La barra de progreso avanza al pulsar `Següent`**, no al responder: responder ya tiene su recompensa en la corrección. Contador `3/10` pegado a la barra, alineado a la derecha.
- **Salir va a un destino EXPLÍCITO** (`router.replace('/study/test')`), nunca `router.back()`: en web se entra por URL directa y `back()` se queda muerto. `replace` porque un test terminado no debe quedar en el historial.
- ⚠️ **Nada de `Alert.alert`** — en react-native-web es una **función vacía**. El "¿vols deixar el test?" es un `Modal` propio.
- Al acabar: `appendHours(h, 'test')` + celebración por tramos.
- ⏱️ **Temps ACTIU (29/11/2026, Pau)**: abans es gravava tot el temps de paret (mòbil encès sense fer res, app en segon pla). Ara `activeNow()` només compta amb activitat: **3,5 min** sense tocar res → modal «Encara hi ets?»; **1 min** més → «Temps aturat» (es compta fins a l'avís; cal «Continuar el test»). Si es tarda **més de 30 s** a contestar l'avís (o no es contesta), els 3,5 min quiets **tampoc** compten (`closeQuiet`). Sortir **espera** a desar hores i resultat (abans el comptador no pujava: la pantalla llegia abans d'escriure). Els dos avisos tenen també **«Deixar-ho per més tard»**: surt del test com «Deixar-lo» (hores + contestades desades, el temps quiet no compta). Tornar de segon pla després d'estona = el mateix. El ritme per pregunta (`msSpent`) també va en temps actiu. El límit de temps (`startedAt`) segueix sent de paret, com a l'examen. **Deixar el test a mitges també grava les hores** i desa les contestades amb `partial: true`: sumen al comptador i als pendents, però `scoring` les deixa fora de tota nota/mitjana. **Celebració de test acabat**: kicker «TEST ACABAT», tram de nota, **+N preguntes en gran** i el tema (o «T3 · T12»), files Nota · Encerts · En total (`CelebrationOverlay` té `kicker` i `hero`). Resultat: «+N preguntes · X en total» (`questionsStats`).
- **Respeta la configuración entera**: `?n` (nº o `all`) · `?temes` (CSV) · `?temps` (minutos, o Lliure) · `?sucre`. El cronómetro vive en la cabecera (`mm:ss`, rojo el último minuto) y al llegar a 0 cierra el test con lo que haya.
- **Dos estados que NO son del mock** aunque hoy solo los dispare él:
  - *Pocas preguntas* — pediste 20 y hay 8: se dice en voz alta (solo en la 1ª pregunta), no se recorta en silencio. Con `Totes` no aplica.
  - *Ninguna pregunta* — pantalla vacía con salida al configurador. 🔴 Antes de existir, un tema sin preguntas **reventaba** la app (`q.tema` de `undefined`). Pasará con Vocabulari/Fórmules y cuando la validación descarte las últimas de un filtro.
- ✅ **Preguntas reales desde Supabase** (`questionsService.ts`): las **2.090** del vault, `status = validating`. Sin `.env` no hay preguntas (el mock se eliminó el 01/12/2026).
- 🔴 **Y hay CACHÉ en el dispositivo** (`cache.ts`), que no es una optimización sino lo que mantiene la app usable: el plan Free de Supabase **se pausa a los 7 días sin actividad** y al pausarse retira el DNS. Pasó dos veces (06/09→19/09 y 19/09→18/11) y mientras duró la app no servía NI UNA pregunta, porque el fallback a las mock solo entraba si Supabase no estaba *configurado* — con `.env` puesto y el host muerto, lanzaba.
  - Siempre **red primero**: el vault es la fuente de verdad y una explicación corregida tiene que llegar. La caché es el plan B.
  - **Una clave por tema** (`cache:questions:t9`), no por combinación de temes pedidos: así "T9+T14" aprovecha lo que ya bajó "T9".
  - Si se sirve de caché, **se dice** en la 1ª pregunta con la fecha: *"Sense connexió: preguntes desades al dispositiu (12/11/2026)"*. Un test con preguntas viejas sin avisar es peor que uno que no arranca.
  - ⚠️ En web AsyncStorage es `localStorage`: ~5 MB. El banco entero (~1 MB) más el temario (~2,3 MB) caben justos. Si la cuota salta, `writeCache` **vacía ese grupo y sigue sin caché** en vez de propagar el error.
  - De regalo: funciona en el metro, sin cobertura.

**Valoración de preguntas** (`QuestionFeedback`) — la materia prima de la validación con amigos:
- 🔕 **Amagada des del 01/12/2026** (`SHOW_QUESTION_FEEDBACK = false` a `src/core/config.ts`, Pau: «de moment la traiem»). El codi es manté.
- Escala de **valencia 👎 😐 👍** (ese orden, de peor a mejor), no lista de motivos: recoger solo quejas nunca te dice qué preguntas **funcionan**.
- **Se guarda al tocar el icono**, sin botón de enviar. Tocar el mismo icono lo desmarca.
- **Comentario libre siempre visible** e independiente de la valoración: se puede comentar sin puntuar.

**Repàs de falladas** — se guarda SIEMPRE, sin preguntar: *"¿quieres guardar tus fallos?"* tiene una sola respuesta sensata.
- Una pregunta está pendiente si su **última** respuesta fue un fallo. Acertarla la saca del saco; volver a fallarla la devuelve. Guardar todo el histórico haría que la lista solo creciera y acabaras repitiendo lo que ya sabes.
- Los tests **"de sucre" también cuentan**: no dan nota, pero fallar es fallar.
- Dos entradas, dos momentos: **botón al acabar el test** (`onRetryFailed`, momento de máxima intención) y el **6º propósito `repas`** del menú, con todo lo acumulado. El propósito **se ve siempre** (01/12/2026, Pau): con 0 pendientes explica qué es y no hay botón.
- Se sirve con `?only=fallades`; `pendingCodis()` en `resultsLog.ts` es quien decide.
- **Filtre per tema** (01/12/2026, Pau): pastilles `Tots · N` + `T8 · 5`… només dels temes amb pendents (si n'hi ha més d'un); selecció múltiple, cap = tots → `?temes=`. El tema surt de `TestResult.temaOf` (codi → tema, des del 01/12) o, als resultats antics, del codi `P08-…` (`pendingByTema`).
- **«Començar de nou»** (01/12/2026, Pau): dentro del propósito Repàs, a dos toques. No borra nada: guarda `study:repasResetAt` (sincronizada al compte) y `pendingCodis(log, resetAt)` ignora los tests anteriores. Notas y estadísticas intactas.

**Premios por tramo** (`rewards.ts`) — escala académica española (5 / 7 / 9):

| Nota | Tramo | Icono · color | Duración |
|---|---|---|---|
| <5 | Suspès | `IconRefresh` · azul | 2,0s |
| 5–6,9 | Aprovat | `IconCheck` · teal | 2,2s |
| 7–8,9 | Notable | `IconStar` · ámbar | 2,6s |
| ≥9 | Excel·lent | `IconMedal` · oro | 3,2s |

**"Totes" eliminada** (23/11/2026, Pau) — el desplegable de nº de preguntes va de 5 a 30 y el test arranca en **10**. `n=all` sigue existiendo solo para el Repàs (todas las pendientes).

- **El suspenso va en azul y mirando hacia delante**, no en rojo: el rojo ya lo ha visto en cada fallo, y quien suspende es justo quien tiene que volver.
- El salto se nota en **tres canales** (color, icono y duración) porque ámbar y oro se parecen demasiado para cargar solos con la diferencia.
- El tramo **también tiñe la nota en el resultado**: la celebración se va en 2-3s y el número se queda.

**Dónde acaban los resultados** — en DOS sitios, y por razones distintas:
- **`study:resultsLog`** (dispositivo) — lo que ve el USUARIO. De aquí se derivan la media de
  la home, las notas por bloc/tema, los KPIs y el progreso de los tiles. Guarda el **desglose
  por tema**: un test de varios temas da una nota a cada uno con sus propias preguntas, o un
  tema flojo quedaría tapado por otro bueno.
- **Supabase** (`sessionService`) — telemetría para Pau. El usuario **no puede leerla de
  vuelta**: exigiría dar SELECT a `anon` y sin login eso deja leer los datos de los demás.

### Lector de temari — `app/tema.tsx?tema=9&cita=2.5`

El destino del **"Veure més al temari"** de una explicación. Falla una pregunta,
la cita (`T9 · Física · §2.5`) deja de ser una referencia muerta: abre el tema
**entero**, posicionado en esa sección y con ella marcada.

- El texto viene de **Supabase** (`temari_seccions` vía `temariService.ts`), no
  del bundle: así se corrige una errata o se sube la V2 de un tema sin volver a
  desplegar la web. Se descartó servir el PDF oficial — no se puede anclar a un
  `§`, no refluye en un móvil y es obra ajena.
- **Un tema leído se cachea** (`cache:temari:t9`, ~69 KB) por la misma razón que
  las preguntas: con Supabase pausado, el "Veure més al temari" moría con el host.
- **`resolveCita` cae al PADRE** si la cita es más fina que la nota (el T8 cita
  `§13.2.1` y el temario baja solo a `§13.2`). Sin eso, 29 citas tendrían un
  botón que no lleva a ningún sitio.
- **`Markdown.tsx` es propio, no una librería**: lo que más hay en el temario son
  tablas (305 líneas solo en el T9) y las librerías de RN las pintan mal. Las
  tablas scrollean en horizontal dentro de su caja, con columnas de ancho fijo
  — en RN no hay `table-layout`, y repartir a ojo parte los textos letra a letra.
- **Frase clau marcada** (01/12/2026, Pau): `test-run` passa `clau` (resposta correcta) i `expl`; `findKeySpot` (`src/features/study/keyPhrase.ts`) tria dins la secció citada la frase / ítem / fila de taula que comparteix més paraules amb la resposta (pes 3) i l'explicació (pes 1), mínim 4 — si no, no es marca res. Es pinta amb fons de retolador **ÀMBAR** (la secció ja és teal) i s'hi fa scroll. Calibrat amb les 2.247 preguntes amb cita: marca el 92 %. El parser és pur a `markdownBlocks.ts` (també arregla els punts de llista partits en 2 línies, 205 al temari).
- També s'obre sense cita des de la fitxa del bloc (`/study/bloc`): pel principi del tema.

### Simulacre — el MISMO `test-run.tsx` con `?mode=simulacre`

🔴 **Es otro juego, no otra pantalla** (regla 5). Con `mode=simulacre`:

| | Test clàssic | **Simulacre** |
|---|---|---|
| Corrección | inmediata, al responder | **al entregar**, nunca antes |
| Cambiar respuesta | no (ya viste la solución) | **sí**, hasta entregar |
| Pasar sin contestar | imposible | **sí** — y las en blanco no penalizan |
| Navegación | solo hacia delante | **libre** + `QuestionMap` (rejilla con dos colores) |
| Acabar | pasar de la última | **botón explícito** + aviso si quedan blancos |
| `total` de la nota (la N) | solo las contestadas | **todas**, blancos incluidos |
| Barra de progreso | preguntas dejadas atrás | **preguntas contestadas** |

Ese último par no es un detalle: con navegación libre, "por dónde vas" ya no es
una línea recta — puedes estar en la 70 con 40 sin contestar, y una barra llena
sería mentira. Y dividir entre las contestadas convertiría dejar 6 en blanco en
una ventaja.

**Una sola bolsa de PENDENTS** (`pendingCodis`): fallada y en blanco pesan igual
en el `Repàs`, porque no haber contestado no es haber resuelto. El param es
`?only=pendents` (se sigue aceptando `fallades`, el nombre viejo).

**Resultado** (`QuizResults`) — nota + tramo · encerts · ritmo por pregunta **contra los 1,04 min que da el examen** (80 min / 77, reserva incluida — 23/11/2026) · **proyección a las 77 preguntas** frente al límite de 80 min · **los puntos que ha descontado fallar** (¼ por error). ⚠️ El tiempo total no se enseña: "has tardado 3 min" no significa nada; "a este ritmo no llegarías" sí.

- 🔴 **Pendiente de confirmar: ¿el examen penaliza los errores?** Si resta (típico 3 fallos = 1 acierto), `nota = encerts/total*10` está **inflada** y entrena a contestar todo en vez de dejar en blanco. No está en el vault: vive en las bases de la convocatoria.

### Study — Estadísticas (`app/(tabs)/study/stats.tsx`)
🔄 **Sense pestanyes (01/12/2026, Pau)**: només les teves notes. ❌ **«Exàmens passats» tret de moment** (Pau: massa informació i incongruències; `ExamFreqModal` + `ConvocatoriaPicker` esborrats, recuperables del commit `04656ab`). ❌ **Cap estadística d'exàmens passats a la app** (Pau, 01/12/2026): `examStats.ts` i els seus tipus esborrats (recuperables del commit `a32321e`).
- 🔄 **Nota d'un TEMA = mitjana dels seus últims 3 tests** (`temaNote`) — a tot arreu: rajoles del Temari, fitxa del bloc i Estadístiques. **Nota d'un BLOC** = mitjana de les notes dels seus temes fets (sense ponderar; un tema sense test no és un 0).
- 🔄 **NOTA GLOBAL DE TESTS = mitjana per tema** (`testAverage`, Pau 01/12/2026): `mitjana(temes amb test) de mitjana(últims 3 tests del tema)` — un tema que fa setmanes que no toques segueix comptant. Amb <3 tests d'un tema, els que hi hagi. Simulacres fora (mitjana pròpia: últims 3 simulacres). La fan servir Progrés, Inici, Estadístiques i el casc (`rank.ts`).
- Explicacions amb **ⓘ plegat** (`InfoTip`, com el de Fit), text curt; res de paràgrafs ni notes al peu. El filtre de VISIÓ GLOBAL va a dalt centrat, sense ratlla; el text de l'ⓘ, a l'esquerra.
- Filtre **«Mitjana · Últim»** (`AvgMode`/`ScoreMode` = `'mean' | 'latest'`, estil «Millor · Mitjana» de Fit, `IconSeg`) a VISIÓ GLOBAL i a VISIÓ DETALLADA. Mitjana = últims 3; Últim = l'últim test de cada tema (`latest`) / l'últim simulacre. Fletxa de tendència: a Mitjana, últims 3 − tots; a Últim, l'últim − la mitjana (també a les dues notes grans de VISIÓ GLOBAL). Les barres de les últimes 10 notes, fora: en el seu lloc, la definició de «Mitjana» i «Últim» (VISIÓ DETALLADA ja no la repeteix). Baixar = gris també a `StatBar`. **Filtres sempre DINS la caixa**; a la línia del títol només l'ordre (Millor/Pitjor nota).
- RENDIMENT = **últimes 10 proves** (`RENDIMENT_WINDOW`, Pau 01/12/2026: amb 3 saltava massa): encerts amb fletxa (les 10 últimes vs les 10 d'abans, gris si baixa) · temes vistos · **Per pregunta** (`timePerQuestion`: temps actiu ÷ contestades) amb «Examen ≈X/80 min» DINS la mateixa casella (Pau: res a sota). «Aprovats» descartat (no deia res).
- Filtres (`Filters.tsx`: `FilterTabs`, `IconSeg`): caixa d'alçada FIXA 30 (com Fit; amb minHeight el text no quedava centrat) i **alineats a l'esquerra**.
- 🔄 **Nota de TEMA = només TESTS** (Pau, 01/12/2026): els simulacres van a part (la seva mitjana). `historyByTema`, `temaTotals` i `weakestTema` usen `temaScoring` (sense simulacres); «Temes vistos» també. El simulacre segueix comptant per a encerts, aprovats, preguntes i repàs.
- 🐞 **Validació 01/12/2026**: el simulacre guarda `perTema[t].blanks` (abans una en blanc restava ¼ a la nota del tema) i `temaOf` de les en blanc; el rellotge del límit arrenca quan arriben les preguntes; les mitjanes de bloc es fan amb `temaNoteRaw` (sense doble arrodoniment).
- ❌ **Temes dominats, fora** (Pau: massa subjectiu) — d'Estadístiques, de la fitxa del bloc i de la barra «X/34» de l'Inici.
- **Escalas distintas a propósito**: las barras personales se llenan sobre 10 (un 5,0 siempre es media barra); las oficiales se normalizan contra el bloc más preguntado (los % reales van de 3% a 16% y en escala absoluta serían invisibles). Los números mostrados son siempre los reales.
- Sin nota → `—` y **al final en ambos sentidos de orden**: un bloc sin test no es un 0.

### Study — Sesión de estudio (`session.ts` + `SessionProvider.tsx` + `app/focus.tsx`)

⚠️ **La sesión NO es la pantalla.** El estado vive en `StudySessionProvider` (layout raíz) y `focus.tsx` solo lo pinta. El usuario minimiza el foco, sigue navegando por la app o **se sale de ella** (buscar algo, preguntarle a la IA) y el cronómetro sigue corriendo — eso también es tiempo de estudio.

- **El tiempo se deriva de timestamps (`Date.now()`), nunca acumulando ticks.** Los timers de JS se congelan en background: contar ticks perdería justo el rato que el usuario pasa fuera consultando cosas. El `setInterval` del provider **solo repinta**; la medida sale de `segStart` / `workedMs`. Consecuencia: el tiempo corre aunque la app esté suspendida **o la maten** (`study:activeSession` se rehidrata y `advance()` la pone al día — verificado: 00:04 → matar app 10s → 00:14).
- `advance(session, now)` es un **bucle**: tras media hora suspendida pueden haber caducado varias fases de golpe (treball → descans → treball…) y hay que consumirlas todas.
- **`SessionPill`** — cronómetro minimizado sobre el tab bar, visible en **todas** las tabs: una sesión en curso no puede desaparecer porque te vayas a Fit. Tap → vuelve a `/focus`; lleva su propio play/pausa.
- **Ausencia larga** (`AWAY_ASK_MS` = 15 min): al volver, `AwayModal` pregunta *"Has estat fora N min. Ho comptem com a temps d'estudi?"*. La app **no juzga** — pero un cronómetro olvidado no puede colarse como 6h buenas: las estadísticas son el corazón del producto. Por debajo de 15 min ni pregunta. `dropAway` descuenta las horas acreditadas, pero **no rebobina el reloj de fase** (el pomodoro avanzó de verdad).
- La **✕ pasó a ser un chevron `⌄` = MINIMIZAR** (antes: guardar y salir; ya no hace falta, la sesión no muere al salir).
- **Terminar = `Aturar`** (`IconPlayerStop`, **círculo gemelo del play**, a su lado — mismo tamaño y rango; también en la `SessionPill`). **Aturar no decide: pregunta.** Abre `EndSessionModal` con el tiempo hecho delante y las dos salidas juntas — *Guardar el temps* / *Descartar la sessió* (+ *Continuar estudiant*). Mientras el diálogo está abierto **la sesión queda en pausa**: el reloj no puede seguir corriendo detrás de una pregunta. Antes eran dos botones separados (guardar verde + papelera): había que acertar el icono a la primera y la papelera no decía lo que hacía.
- El modal lo renderiza el **layout raíz** (como `AwayModal`), no la pantalla: se dispara igual desde `/focus` que desde la píldora minimizada.
- ❌ **Se quitó `Fer un test` del foco**: la sesión se minimiza y sigue corriendo sola, así que el test se lanza desde Study como cualquier otro. Un botón menos que mantener y una dependencia menos con la pantalla de test.
- ⚠️ **Las horas se guardan EXACTAS** (`hoursOf` no redondea). Antes se redondeaban a 0,1h *al guardarlas*, así que una sesión de menos de ~3 min se convertía en `0` y se descartaba en silencio: le dabas a "Guardar temps" y no pasaba nada. Ahora se registra **cualquier sesión ≥ 1 min** (`MIN_LOGGABLE_HOURS`) y el redondeo es cosa de la pantalla. Una duración suelta se muestra con `fmtDuration` (**"12 min"** por debajo de la hora, "1,6h" por encima); los agregados (semana, medias, objetivo) van siempre en horas.
- **ESTUDI** (`IconBrain`, teal) ↔ **RELAX** (`IconCoffee`, azul + fondo `#04121C`). El descanso **no suma horas**.
- ⚠️ **Pausar ES relax** (`resting = isBreak || !running`): en pausa tampoco sumas horas, así que la pantalla dice lo mismo — café + RELAX + azul. Vale para los tres modos, aunque crono y temporizador no tengan fases. **La `SessionPill` sigue la misma regla.**
- **Pomodoro**: barras de ciclos que se rellenan en vivo (la del ciclo en curso avanza con el tramo).
- Bajo el reloj, **frase motivadora** (`phrases.ts`, rotan cada 45s) en vez del texto técnico — el ciclo ya lo dicen las barras. La frase tiene **altura fija**: si no, el reloj daría un salto vertical al cambiar de frase.
- Al acabar: horas a `study:hoursLog` (**una sola vez por sesión** — guard por `id` en el provider) + haptic + **`SessionCelebration`**: la MISMA celebración que Fit al guardar marcas (`CelebrationOverlay` compartido, cambia el acento a teal). Salta igual si el pomodoro/temporizador se agota solo que si el usuario le da a *Guardar el temps*, y **vive en el layout raíz**: la sesión puede acabar con el foco minimizado, así que la recompensa no puede depender de qué pantalla se esté mirando.
- **Tema opcional** (`TemaField` + `TemaPickerModal`, compartidos por `TimerModal` y `AddHoursModal`): decir qué tema estudias enriquece el registro, pero **nunca frena**. Discreto (borde discontinuo, texto atenuado, "Sense tema" siempre a mano) — la sesión arranca igual sin tocarlo. El log guarda solo el **número** de tema; el nombre lo resuelve `temaLabel` (`TEMA_INDEX` en `mock.ts`).

### Botigues — Google Play i App Store (04/12/2026)

- **Expo SDK 54** (RN 0.81, expo-router 6, Reanimated 4 + `react-native-worklets`): Google Play
  exigeix target **API 36** des del 31/08/2026 i SDK 53 apuntava a 35. Android 16 és sempre
  **de vora a vora**: tot el que va enganxat a baix ha de sumar `useSafeAreaInsets().bottom`
  (tab bar, `SessionPill`, fulls de `QuestionMap` i `SubjectSelectorModal`).
- **Esborrar el compte** dins l'app (Perfil → Esborrar el compte, cal escriure ESBORRAR):
  `deleteAccount()` → RPC `esborrar_compte()` (`26_botigues.sql`) i `AsyncStorage.clear()`.
- **Recuperar la contrasenya** amb CODI, no amb enllaç (login → «Has oblidat la contrasenya?»):
  la plantilla «Reset Password» de Supabase ha de portar `{{ .Token }}`.
- **Noms d'usuari** (App Store 1.2): filtre de noms ofensius `isAliasOffensive()`. Denunciar i
  bloquejar es va fer i es va TREURE el 04/12 (Pau: només es veuen noms i marques). Si una
  revisió ho demana, és recuperable de l'historial del git (ReportModal + moderation.ts).
- Treta la fila «Notificacions» de Perfil: era un interruptor que no feia res (Apple ho rebutja).
- `app.json`: `ITSAppUsesNonExemptEncryption: false`, `privacyManifests` d'iOS i
  `blockedPermissions` d'Android. `eas.json`: perfil `production` amb claus i `autoIncrement`.

### 🔔 Notificacions (10/12/2026, Pau)
Totes **locals** (sense servidor), totes configurables a **Perfil → NOTIFICACIONS** (interruptor + hora). Codi a `src/features/notifications/`.
- **Feina del dia** (8:00) «Avui tens N tasques» · **Et queda** (21:00) amb el botó **«Passar a demà»** · **Data de l'examen** (10:00) quan falten 30 / 7 / 1 dies (teòric i prova física) · **Crono a la barra** (només Android).
- `schedule.ts` → `rescheduleAll()`: esborra i torna a programar els pròxims 7 dies. El contingut és fix en programar-lo: per això es reprograma en obrir l'app, en sortir-ne, en desar el Planning (`onPlanSaved`) i en canviar les preferències. Preferències a `notif:settings` (del dispositiu: NO viatgen al compte, com el permís).
- **Passar a demà** (`postponeToTomorrow` a `planner.ts`): mou les pendents a l'endemà amb `postponed: true`. **Com a molt 1 cop per tasca** (`canPostpone`), contra la procrastinació. També a la caixa AVUI de l'Inici a partir de les 18:00 (2 tocs). Les ajornades porten «ajornada» a AVUI i «· AJORNADA» al Planning. «Copiar passada» no copia la marca.
- `NotificationsRoot` (layout arrel) respon als tocs: «Passar a demà» → mou i obre el Planning; tocar el recordatori → l'Inici. Recorda l'última resposta tractada (`notif:handled`) per no ajornar dos cops.
- **Crono a la barra (Android)**: mòdul natiu propi **`modules/timer-notification`** (Kotlin, autolinking d'Expo). En SORTIR de l'app amb una sessió d'estudi viva, notificació fixa amb el temps (el compta Android: `setUsesChronometer`, compte enrere al temporitzador i al pomodoro), el tema i els botons **Pausa/Continua · Atura**, que obren `oponex://focus?act=toggle|stop`. En tornar a l'app, marxa. Si l'usuari la tanca, la sessió continua (el temps surt dels timestamps). iOS (Live Activity): més endavant.
- Icona: `assets/images/notification-icon.png` (V blanca, la genera el plugin com `notification_icon`). 🔴 **Només es pot provar a l'APK** (a web els interruptors surten desactivats).

### Marca — Opovers (03/12/2026)
- 🧹 19/12/2026: ja no hi ha interruptor `BRAND` (OpoNex/OpoDelta eliminats, commit `551db30`). `BRAND_NAME = 'Opovers'` a `src/core/config.ts` per als textos.
- Símbol = **V** (la X partida): `\` teal = Study · `/` taronja = Fit (`BRAND_MARK` a `OpoNexLogo.tsx`; també `ModuleMark`).
- Logotip «opo·V·ers» en minúscules: **un sol SVG** amb els contorns de Barlow SemiBold (`components/wordmark.ts`, generat amb fontTools; amb `<Text>`+`<Svg>` la V quedava baixa a Android). V de traç 136. `alignOnV` centra la V sota el símbol (splash).
- 🔄 **Símbol amb traç 20** (abans 14; Pau, 10/12/2026 — mostres a `App/.design/v_propostes.html` i `v_gruix.html`). Al `ModuleMark` el braç encès es pinta l'últim. Les icones PNG s'han tornat a generar amb el traç 20, a la mateixa mida (la V d'Android queda dins el cercle segur: 328 de 338 px). El logotip «opoVers» manté la seva V.
- Icones PNG (`assets/images`) generades amb la V. `app.json`: `name` = Opovers; slug/package/scheme segueixen `oponex` (canviar-los = app nova a Android).

### Iconos de módulo — `ModuleMark` (`ServiceIcons.tsx`)
El **símbolo de la marca** (hoy la V; antes la X de OpoNex) con un brazo encendido: `/` naranja = Fit · `\` teal = Study. El otro brazo queda al 20%. Usa colores de **UI** (`Colors.orange/teal`), no los de marca. Es el icono de cabecera de Fit y Study (42px, **sin fondo**: el chip de color codificaba el módulo dos veces).
Constantes: `LIVE_ALPHA = 0.85` · `DIM_ALPHA = 0.2`.

---

### Gestos compartidos — `src/shared/components/`
**`CelebrationOverlay`** — la recompensa del **core loop** (regla nº2: registrar progreso NUNCA es silencioso): confeti radial + icono + filas de detalle. Nació en `fit/add-score` y hoy lo comparte Study (`SessionCelebration`), así que guardar unas marcas y guardar una sesión de estudio **se sienten igual**. Único parámetro de identidad: el acento (naranja en Fit, teal en Study). Todo registro nuevo de progreso debería celebrarse con él.

**`DeleteButton`** — el borrado a **dos toques** de toda la app: el primero arma (papelera roja sobre fondo rojo tenue), el segundo confirma, y se desarma sola a los 2,5s. Nació en `fit/score-history` y hoy lo comparten el registro de horas (`/study/hours`), la sesión de foco y la `SessionPill`. **Todo borrado nuevo debe usarlo** — el mismo gesto tiene que verse igual en toda la app o el usuario no lo reconoce. No inventar variantes (p. ej. cambiar el icono por un texto "Esborrar" / "Descartar?").

---

## Convenciones de código

- **Idioma de la INTERFAZ: catalán.** Todo texto que ve el usuario va en català — pantallas, botones, labels, placeholders, modales, mensajes de error, retos, temario, tabs. **No queda castellano en la UI** (barrido hecho: dashboard, Fit, Study, planner, onboarding, perfil, rànquing, login).
  - Las fechas usan locale **`'ca-ES'`** (`toLocaleDateString`) y los días son `Dl · Dt · Dc · Dj · Dv · Ds · Dg`.
  - ⚠️ Los **apóstrofes** catalanes en texto JSX hay que escaparlos: `TEMPS D&apos;ESTUDI` (si no, ESLint falla con `react/no-unescaped-entities`). En literales de string, usar comillas dobles: `"Circuit d'agilitat"`.
  - 🔜 **i18n pendiente**: la app es monolingüe a propósito hasta que esté acabada. Después se añade el selector Català / Español / English y las cadenas se extraen a ficheros de traducción. **Mientras tanto, todo texto nuevo en català.**
- **Idioma del CÓDIGO**: código en inglés, comentarios en español (esto NO cambia — los comentarios son para el equipo, no para el usuario)
- **Superficies**: `surface` (tarjeta con borde) · **`surfaceRaised`** (caja SIN borde — el relieve lo da el tono, no una línea: opciones de test) · **`surfaceSunken`** (hueco DENTRO de una elevada: chip de letra, botones de valoración, campo de comentario)
- 🔴 **Menús flotantes: `Modal`, nunca posición absoluta.** En react-native-web **cada `View` lleva `zIndex: 0` por defecto**, así que es un contexto de apilamiento y un hijo NO puede salir de su padre por mucho zIndex que se le ponga. El `Dropdown` renderiza su menú en un `Modal` anclado con `measureInWindow` justo por eso: antes quedaba tapado por lo que viniera debajo (el `SucreToggle` y el botón de empezar). Encadenar zIndex hacia arriba funciona hasta que alguien añade un componente más abajo.
- **Colores**: siempre importar desde `@/core/theme/colors` — nunca hardcodeados (excepción: literales en StyleSheet que no admiten variable, como `backgroundColor: '#00D4A8'`)
- **StyleSheet**: nombrar siempre `s`, nunca `styles` — `const s = StyleSheet.create(...)`
- **Iconos**: `@tabler/icons-react-native` exclusivamente (salvo FitIcon/StudyIcon/ConnectIcon de `ServiceIcons.tsx`)
- **Brand components**: importar `OponexLogo` / `OponexMark` desde `@/features/onboarding/components/OpoNexLogo`
- **Naranja de marca**: `OPONEX_COLORS.orange = '#ff6a2b'` (logo) ≠ `Colors.orange = '#E8651A'` (UI). Son intencionalmente distintos; no intercambiar
- **SafeAreaView**: de `react-native-safe-area-context`; `edges={['top']}` en tabs, `edges={['top','bottom']}` en modales/stack
- **Tab con subcarpeta**: cuando la carpeta tiene su propio `_layout.tsx` (Stack), usar `name="fit"` / `name="study"` en el `_layout.tsx` de tabs (NO `name="study/index"`); expo-router v5 resuelve a `index.tsx`. `ranking/` y `perfil/` siguen sin stack (`name="ranking/index"`)
- **Reset de tab al pulsar**: los tabs Fit y Study llevan un `listeners={resetToRootOnPress(...)}` (en `(tabs)/_layout.tsx`) que hace `preventDefault` + `navigation.navigate(target, { screen: 'index' })` — al tocar el icono el usuario vuelve siempre a la sección principal del módulo aunque estuviera en una subpantalla (temari/test/add-score…)
- **Rutas stack sobre tabs**: pantallas sin tab bar (ej. planner) van en `app/` raíz y se registran en `app/_layout.tsx` como `<Stack.Screen name="planner" />`
- **useRef con TypeScript strict**: siempre `useRef<T | undefined>(undefined)` — `useRef<T>()` sin valor inicial falla en strict mode

### Tema oscuro y escala de elevación
Toda la app usa fondo oscuro `Colors.bgDark` `#03101C` — incluido **Study** (Fit y Study comparten el dark). `StudyColors` (fondo claro `#F7F5F0`) existe en `colors.ts` pero **no se usa**; las pantallas Study importan `Colors`/`Colors.teal`, no `StudyColors`.

🔴 **Las superficies son PETROLI (198°), no el azul del fondo (215°)** — cambio del 06/09/2026.
Motivo medido: la caja estaba a **1,07** de contraste con el fondo, y **por debajo de 1,2 el ojo
no separa dos superficies**: con el móvil a poco brillo las cajas no se veían. Ahora:

| Capa | Hex | Separación del fondo |
|---|---|---|
| `bgDark` | `#03101C` | — |
| `surfaceSunken` | `#0B1F28` | 1,17 — hueco DENTRO de una caja |
| `surface` | `#133544` | **1,52** |
| `surfaceRaised` | `#1A4456` | 1,89 |
| `divider` / `border` | `#1F4D61` / `#25596F` | 2,16 / 2,57 |

Se eligió el petroli entre seis azules: es el que más separa del fondo y el que queda a solo
**30° del teal**, así que la familia se lee unida en vez de como dos azules distintos.
Los tres grises apagados subieron con él (`textMuted` pasó de **2,4 a 4,7** de contraste):
mantener los de antes sobre una caja más clara los habría dejado aún menos legibles.

⚠️ **No escribas azules a mano.** Al cambiar la paleta aparecieron cuatro sitios que se
quedaron descolgados: el borde y la pestaña inactiva del tab bar, la card del configurador y
`temariTheme.ts` entero — que era una "paleta de prueba" con su propio azul y ahora **deriva
de `colors.ts`**.

### Fuentes
Cargadas en `app/_layout.tsx`. Solo 4 variantes: `BarlowCondensed-Bold`, `Barlow-Regular`, `Barlow-Medium`, `Barlow-SemiBold`.

---

## Estado actual

### Completado ✅
- **Onboarding + comptes reals** (20/11/2026) — `app/(onboarding)/welcome.tsx` (ruta **`/welcome`**; abans era `index.tsx` i compartia `/` amb `app/index.tsx` → **bucle de redirecció** que congelava el navegador). Un únic component amb `useState(step)`; els passos no són rutes.
  - **0 Splash** → **1 Oposició** (només Bombers; Mossos bloquejat) → **2 Perfil** (nom d'usuari 2–24 · gènere **obligatori**, decideix el barem · edat opcional 16–70) → **3 Objectius** (hores entreno 1–20 · estudi 1–40 · oposicions fetes 0/1-2/>2) → **4 Registre** (correu + contrasenya ≥ 6) → **5 Construint perfil** → `/(tabs)`
  - 🔴 **El registre va AL FINAL**: demanar correu abans d'ensenyar res és on més gent abandona
  - ❌ **Fora: alçada i pes** (dades de salut, RGPD; decisió de Pau) i el **pas de convocatòria** (la data ja se sap)
  - ❌ **Google / Apple tret** de moment: només correu. Es tornaran a posar quan es configurin els proveïdors
  - Les respostes viuen al **wizard**, no a cada pas (anar enrere no les esborra). Camps reals amb `TextField` (`src/features/onboarding/components/`): vora blava amb focus, vermella amb error; errors en sortir del camp
  - Estils `styles` (no `s`) — excepció històrica en aquest fitxer
- **Auth** — `src/features/auth/services/authService.ts` (Supabase Auth, correu + contrasenya). **Una sola BD**: cada fila porta de qui és i la RLS (`supabase/06_auth_perfil.sql`) fa que cadascú només vegi el seu. Convenció: amb compte, **`profiles.id = auth.uid()`** (les sessions de test ja apunten a `profiles.id`)
  - El que diu l'onboarding es desa PRIMER al dispositiu (`user:onboarding`) i després es puja amb `syncProfile`: així funciona sense xarxa i amb la confirmació de correu activada (sense sessió fins al 1r login). `app/index.tsx` reintenta la pujada a cada arrencada amb sessió
  - En desar: escriu `fit:barem`, `study:goalHours` i `user:profile` (→ Estudi ja no mostra la benvinguda d'àlies). Iniciar sessió en un mòbil nou baixa el perfil i fa el mateix
  - `app/(auth)/login.tsx` = **`/login`** (enllaç "Inicia sessió" del splash). Perfil → **Tancar sessió** (`signOut`: esborra la identitat del dispositiu, NO les hores ni les marques — encara només viuen aquí)
  - `app/index.tsx`: amb sessió → `/(tabs)`, sense → `/welcome`
  - El client (`core/supabase/client.ts`) persisteix la sessió a AsyncStorage, excepte en el pre-render estàtic de la web (Node, sense `window`). `react-native-url-polyfill` instal·lat per a natiu
  - El build d'àlies de Netlify (`anon`) segueix funcionant: `ensureProfile` no fa res si hi ha sessió
  - 📊 **Perfil, totals des de sempre** (27/11/2026, Pau): la fila de dalt = **sessions** d'entrenament (`useFitSummary().totalSessions`, mateixa regla que les setmanals, 104 setm.) · **preguntes** respostes (`questionsStats().total`) · **hores d'estudi** (suma de `study:hoursLog`). Fora ratxa/tests/hores de la setmana. **Experiència editable** (`ExperienceModal`)
  - 🪪 **Nickname + nom i cognoms** (27/11/2026, Pau — `supabase/18_nom_cognoms.sql`): al pas de Perfil, **Nom · Cognoms** (obligatoris, «Privat: no el veu ningú més») i **Nickname** (`alias`, l'únic que veuen els altres: rànquing, Guàrdia, marques). `profiles.nom/cognoms` només els llegeix el mateix usuari (RLS de 06); cap funció de Guàrdia/rànquing els retorna. Es poden editar a Perfil → Editar perfil; els comptes d'abans hi veuen «Afegeix el teu nom i cognoms». ⚠️ Sense executar el 18, `syncProfile` falla (columnes que no existeixen)
  - **Nom d'usuari ÚNIC** (20/11/2026, Pau) — entre comptes, sense distingir majúscules (`supabase/08_alias_unic.sql`: índex únic + funció `alias_disponible`, que només respon sí/no). Es comprova en directe al pas de Perfil (400 ms després d'escriure: *Comprovant… / Disponible / ja està agafat*) i un altre cop just abans de crear el compte. Sense resposta (sense xarxa) no bloqueja: l'índex té l'última paraula. Els àlies antics de Netlify en queden fora
  - **Login personalitzat**: "Hola de nou, futur Bomber / futura Bombera / futur Mosso / futura Mossa d'Esquadra" (`futurLabel`), segons qui va entrar l'últim cop al dispositiu
- 🔴 **Sense dades inventades per a un usuari nou** (20/11/2026, Pau): l'Inici treu el % de temari de `study:resultsLog` (temes amb algun test / 34), la caixa de Fit compta **entrenaments de la setmana** (= dies amb alguna marca, `useFitSummary`; decisió de Pau: a dalt va l'esforç, la nota ja és a la targeta de sota) — i **l'anell de la targeta d'Entrenament també compta entrenaments** sobre l'objectiu setmanal. 🔴 `objectiuFit` / `profiles.objectiu_fit` són **ENTRENAMENTS per setmana (1–7)**, no hores, des del 20/11/2026 (`fitGoalOf` retalla els perfils antics; `supabase/09_objectiu_fit_sessions.sql`). L'onboarding pregunta "Entrenaments / setmana"; el Planning el fa servir com a objectiu de sessions, la nota d'Estudi és la **mitjana de tests** i la de Fit la **nota de la prova física** (`useFitMark`); els deltes a 0 no s'ensenyen. El **Perfil** surt de `user:info` + hores + tests. El **Rànquing** mostra un estat buit (`RANKING_LIVE = false`; el disseny amb usuaris inventats queda darrere). El Planning fa servir l'objectiu d'estudi real
  - 🔜 Pendent: recuperar contrasenya · pantalles de Termes i Privacitat (el text ja hi enllaça) · Google/Apple · pujar hores i marques al compte · el Perfil encara mostra dades inventades
- **Dashboard** (`app/(tabs)/index.tsx`) — sin scroll, `flex:1`, estilo `s` (no `styles`):
  - **HeroBlock** — cuenta atrás al examen (meses + días separados por `:`). La fecha sale de **Perfil** (`study:examDate`, por defecto **30/01/2027**; `src/shared/utils/examDates.ts`). Perfil también guarda la de la **prova física** (`fit:physicalExamDate`, opcional). Ambas solo en el dispositivo (23/11/2026). Barra de temario + stat boxes Study/Fit
    - 🔴 **La rampa ya NO acaba en rojo** (18/11/2026, decisión de Pau). Iba ámbar → naranja → **rojo `#FF5A3C`**, y lo paró: quien mira ese número ya sabe que el examen se le echa encima, pintárselo de rojo solo añade ansiedad — y es lo primero que ve al abrir la app, cada día, durante meses. Un acento de alarma que no se puede apagar deja de ser señal y pasa a ser ruido.
    - La escala **empieza cálida y GIRA A FRÍO** en la recta final: `amber #F5B833` (>30 d) → `#F09729` (<30 d) → `teal #00D4A8` (<10 d). Es el movimiento contrario al habitual y es a propósito: cuanto más cerca, más cabeza fría y menos adrenalina. El último tramo es el color del propio módulo de Estudi.
    - `#F09729` es la **mezcla 60/40 de `amber` y `orange`**, no un naranja inventado: el de Fit (`#E8651A`) está demasiado encendido para esto. Contrastes sobre `surface`: 7,00 · 5,45 · 6,53.
    - El accent pinta también la barra del temari, así que la tarjeta entera se mueve a la vez.
  - **AhoraCard** — siguiente tarea del plan de hoy + racha `GOLDEN_COLOR` (#F0B429) con llama
    - 🔄 23/11/2026 (Pau): ara és **AVUI = una línia per tasca pendent** (la feta desapareix; caixa compacta de 2 files, amb més fa scroll intern i la capçalera diu «N tasques») amb botons d'icona a la dreta que la **llancen**: Estudi → `📋 IconClipboardCheck` test ràpid (`/test-run?n=10&temes=T`) + `▶ IconPlayerPlay` ple (sessió global `timer` amb les hores planificades i el tema; `crono` si no n'hi ha; continua la sessió si ja n'hi ha). Entrenament → `⏱ IconStopwatch` (`/stopwatch?ex=`) NOMÉS si inclou una prova física; un entreno només de Cardio/Força no surt a AVUI (no hi ha res a gravar). Simulacre → `IconTargetArrow` `/study/test` (o cronòmetre si és físic). Tocar la caixa → Planificació
  - **Desmarcar costa 2 tocs** (`usePlanTicks.armedId`): el 1r posa ↺ 3 s («Toca per desmarcar» a la Planificació), el 2n desmarca. Feta = ratllada i al 50 %
  - 🔄 **PlanOverviewCard** (23/11/2026, Pau — `src/features/fit/components/PlanOverviewCard.tsx`) sustituye a la PlanCard de abajo: toggle **Setmana | Mes**. *Setmana*: columnas de días (2 visibles, sin ojo) con scroll horizontal, arranca en AVUI. *Mes*: matriz dl–dg × semanas (−12…+16), cada cuadrado pintado con los colores de lo planificado (estudi · entrenament · simulacre), scroll vertical. Tocar un día → `/planner?day=N`.
  - **Planner 23/11/2026 (Pau)**: abre SIEMPRE en hoy (sin `?day`); Estudi = dos rodetes (tema `Estudi general`/T1–T34 a la izquierda · hores `No especificar`/0,5–8 h); Entrenament = **selección múltiple** en una sesión (`PlanEntry.subs: FitSubKey[]`, etiqueta `I. Vegetació + Força`; `fitSubsOf` reconoce también las etiquetas viejas). Icono por tipo en `fit/components/FitSubIcons.tsx`: las 3 proves = las de Fit, Cardio = `IconLungs`, Força = `BicepsIcon` (SVG propio). **Días de examen en GROC** (`GOLDEN_COLOR`, de Perfil vía `src/shared/hooks/useExamDates.ts`) en planner, semana, mes y línea; por eso estudio+entreno ya es **split** naranja/teal en todas partes (el dorado queda para examen y la medalla).
  - ✅ **Tasques FETES (23/11/2026, Pau)**: cercle de tick a cada tasca d'avui i dies passats (no futur, no Relax). `PlanEntry.done` · `doneHours` · `hoursEntryId`. Estudi → `StudyDoneModal` (rodeta amb el planificat; avisa si el dia ja té hores al registre i deixa marcar «sense sumar») → `appendHoursOn(date, h, 'plan')`; desmarcar treu aquesta entrada. Tick = `StarBurst` + haptic; **dia complet** = `CelebrationOverlay` daurat + medalla (la medalla ja NO es dona per planificar). Resum: barra plena = fet (estudi = `study:hoursLog` de la setmana), tram clar = planificat; punts plens = fet, anella = pendent. `useFitSummary` compta les sessions fetes del Planning (1 entrada = 1 sessió; un dia amb marca sense res marcat compta 1). «Copiar →» copia sense els fets.
    - Tick **a la DRETA** (després de la ✕). Lògica única a `fit/hooks/usePlanTicks.tsx` (Planning + caixa de l'Inici): `toggle`, `confirmDay`, `ui` (diàlegs + celebració). Vista **Setmana** de l'Inici: tick a les tasques d'avui i passades (`TickButton`). Vista **Mes**: dia passat amb tasques sense confirmar → tick a la cantonada (els colors es veuen igual, sense atenuar) que obre `DayConfirmModal` («Què vas fer?»). Marcar des de l'Inici refresca els anells (`reload` a `useStudyHours` i `useFitSummary`).
  - **Planner** (`app/planner.tsx`): ya no es una semana con selector, es una **lista continua de días** que abre en hoy (o `?day=N`) y carga semanas por tramos al acercarse a un borde; resumen y acciones son de la semana visible.
  - 🔴 **Claves**: todas las semanas van a `fit:weeklyPlan:YYYY-MM-DD` (lunes). La clave sin fecha (`fit:weeklyPlan`) era la "semana actual" y al cambiar de semana el plan viejo se quedaba como el nuevo; `loadWeeks` la migra una vez.
  - ~~PlanCard~~ (histórico) — crece para absorber espacio restante:
    - Carga desde AsyncStorage `fit:weeklyPlan` vía `useFocusEffect` + `useEffect` (doble patrón para web)
    - Header "PLANNING" (10px, letterSpacing 1.5) + chevron
    - Vista colapsada: dos columnas HOY/MAÑANA con `planActivityTag` chips (icono + color, 22×22)
    - Vista expandida: `planEntryBar` con franja izquierda de color por tipo
    - Week strip al fondo: 7 días con letra + dot codificado (naranja=fit, teal=study, split=ambos, dorado=golden day)
  - **Módulos** (row, sin flex — se ajusta al contenido):
    - Izquierda: **ESTUDIO** (teal `#00D4A8`)
    - Derecha: **ENTRENO** (naranja `#E8651A`)
    - Layout de cada card (gap:7): título coloreado (10px) → ring 84px (`marginTop:4`) → trend (`textDim`, centrado) → divider → row SIMULACRO izquierda + nota+▲ derecha
- **Fit page** (`fit/index.tsx`) — secciones: PROGRÉS (card PROVA FÍSICA) · REPTES
  - Nota de la prova (suma/3) a dalt + **3 quadrats en línia**, un per prova, amb un **tint sutil** (`FitColors.vegetacio` verd · `estructural` brasa · `aquatic` blau, al 10 % de fons): icona · nom · nota · temps (+ penalitzacions) · "−N s → següent mig punt" (19/11/2026, disseny de Pau)
  - **Sense selector de barem**: el barem surt del **gènere de l'onboarding** (`PerfilStep` escriu `fit:barem`: M → dones, H → resta). `add-score` només el pregunta si falta (p. ex. amb `DEV_START = 'dashboard'`, que se salta l'onboarding)
  - **PROVES** (19/11/2026, idea de Pau): una secció per prova (`ExerciseSection` a `src/features/fit/components/`) amb **evolució** — la MILLOR nota de cada període (`bestByPeriod`; abans `weeklyBest`, només setmanes), escala fixa 0–10 i línia al 5; les setmanes buides surten com a punt buit a terra — i peu Última · Millor · Sessions. Sense marques: botó "Registra la primera marca"
  - ❌ **S'ha eliminat `fit/charts.tsx`**: les gràfiques per prova ja viuen a la home (regla 5). La capçalera de PROVA FÍSICA porta **historial** (`IconHistory` → `score-history`: totes les marques en blocs per data, on s'esborren) + **`+`** (→ `add-score`). També s'hi entra tocant **Sessions** a la secció de cada prova
  - ❌ **Sense repte actiu** (19/11/2026, decisió de Pau: "de moment"). ⚠️ Contradiu la regla 3 a consciència; `fit/challenges.tsx` **esborrat el 26/11/2026** (Pau: no hi veu sentit de moment)
  - Gràfic de cada prova amb **eix temporal canviable**: pestanyes de text petites **Dies · Setm. · Mesos** a la dreta del títol (per defecte setmanes), amb el tint de la prova a l'activa. `bestByPeriod` (`types.ts`) dona la millor nota de cada període: 14 dies · 8 setmanes · 6 mesos (`PERIOD_COUNT`). Etiquetes X: primer període i "Avui / Aquesta setm. / Aquest mes"
- **add-score** ("NOVA MARCA", redissenyat 19/11/2026) — selector Entrenament/Simulacre **neutre** (carril `surfaceSunken`, opció activa `surfaceRaised` + text blanc; el taronja només a la icona activa `IconBarbell`/`IconTarget` — el fons taronja translúcid sobre petroli feia un marró apagat) · **una targeta per prova** (fons `surface`, vora amb el tint de la prova, més intensa quan l'omples) · Sessió (data + lloc en una caixa) · `GUARDAR N MARQUES`
  - 🔄 **Temps = xips + UNA rodeta** (24/11/2026, Pau): sobre la rodeta, xips **TOTAL · 1 · 2 …** (un per parcial, segons els talls); la rodeta (`TimeWheel`, MIN · SEG) edita el xip triat. Sempre visible: la prova **compta quan en toques el temps** (moure-la o tocar una fila — `WheelPicker.onTap`); abans la rodeta ja surt **normal, no atenuada** (atenuada semblava desactivada — Pau) on arrencaria (la teva última marca o el temps del 5), i el xip i la nota diuen «—». Un parcial buit arrenca a l'**ÚLTIM temps registrat d'aquell tram o bloc** (`lastSplitFor`: val qualsevol marca on les fronteres coincideixin — el bloc 1–2 surt de 1 + 2 si es van fer per separat); si no s'ha fet mai, amb el que queda del total repartit entre els buits. **Tots els parcials omplerts → total = suma** (sol). 🔴 Amb només ALGUNS parcials el total NO s'omple (abans s'hi posava la darrera marca: semblava que 1 + 2 fos el total); es queda buit o el que hagis posat tu, i un avís diu «Omple tots els parcials (o el total)». **Triar tots els parcials = triar el TOTAL** (`nextSel`). Avís si els parcials sumen més que el total. Ja no hi ha «Afegir temps» ni el bloc plegat de parcials (`TimeField` ja no es fa servir aquí)
  - **Trams amb selecció MÚLTIPLE, només consecutius** (24/11/2026, Pau): `Draft.parts` = parcials de la marca (`from`–`to`, `sec`) que cobreixen tots els trams; arrenquen amb l'agrupació del cronòmetre (`cuts`). Tocar el xip del costat l'afegeix a la tria (`nextSel`); tocar una punta la treu; un no consecutiu comença una tria nova. En posar temps a la rodeta, el bloc triat **s'ajunta** en un parcial («1–2»); un botó de **RESET** (`IconRotate`, neutre, sense vermell) **al costat de la rodeta** (només si hi ha temps; el lloc hi és sempre perquè la rodeta no salti) l'esborra — al TOTAL buida la prova; a un bloc, el torna a separar en trams buits. Xips amb amplada proporcional als trams que ajunten.
  - **Es pot desar NOMÉS AMB PARCIALS** (25/11/2026, Pau): sense total, l'entrada porta `partial: true` i `timeSec` = suma dels anotats. No té nota: `countsForMark` la descarta (nota, gràfic, millor) i «Última» / l'arrencada de la rodeta busquen la darrera SENCERA (`isComplete`). A l'historial la fila porta **vora discontínua teal** i «Trams 1–2» (en teal) sota el nom de la prova; les dades del centre, iguals que una marca sencera. Sí que compta com a sessió feta al Planning.
  - **Màxim de les rodetes** = temps límit de la prova (el més llarg dels dos barems) + 1 min (`maxWheelSec`)
  - ❌ (19/12/2026: component eliminat; helpers a `fit/timeDraft.ts`) **`TimeField`**: el temps en **dues caselles MIN : SEG**, teclat numèric, sense escriure ":". Escrit el minut **salta sol als segons** (escriure "433" seguit = 4:33); esborrar amb els segons buits torna als minuts; un sol dígit de segons es llegeix com `0X` en sortir. Segons ≥ 60 → vora vermella
  - Disseny de la targeta (19/11, Pau): capçalera amb la prova a l'esquerra i una **píndola "Nota X"** en directe a la dreta · **el temps CENTRAT**, protagonista · penalitzacions sota un divisor amb **toc de vermell** (`Colors.error`: botons, número quan > 0 i "Temps total: 2:30 (+10 s)") — és temps que se suma. Excepció conscient a [no alarmar]: és una pantalla de registre, no la que es mira cada dia
  - **Gimnàs** en comptes de lloc lliure (`GymSelect`, modal): llista base `BASE_GYMS` (de moment només *Crossfit La Guarida* — Pau completarà la llista) + **"Afegir"** (es guarden a `fit:gyms`); recorda l'últim triat (`fit:lastGym`). Es desa al camp `place` de la marca. Llavor del marketplace de Connect
  - 🗺️ **Gimnasos compartits ✅ FET (26/11/2026)** — `supabase/11_gyms.sql` (⚠️ **Pau l'ha d'executar**; fins llavors els nous es queden només al mòbil), `features/fit/gyms.ts` (Supabase + còpia `fit:gymsCache`, locals a `fit:gyms` amb format antic acceptat, ubicació amb `expo-location`, Nominatim per adreça/poble), `gymSearch.ts` (lògica pura: normalitzar, semblança, distància, duplicats), `components/AddGym.tsx` + `components/gymMap/` (Leaflet + OSM dins WebView natiu / iframe web, agulla fixa al centre, cua d'ordres fins a `ready`). Es desa el NOM a `place` (sense `gymId` encara: arribarà amb els rànquings per gimnàs). Disseny original: base de dades compartida que fan créixer els usuaris. Llista base de Pau (20–30 gyms) + cerca tolerant (sense accents/majúscules ni «gym/crossfit/box») amb els **més propers a dalt** (GPS). **Mapa només a «Afegir gimnàs»**: agulla on hi ha les icones dels ja registrats; si n'hi ha un a < 100 m amb nom semblant → «És aquest?». Cada gym amb coordenades i poble; els nous entren com a «pendent» i Pau fusiona duplicats. Google Places, més endavant (marketplace). Pau ha de passar la llista base (nom + poble)
  - **Parcials** (19/11/2026): sota el temps, bloc **plegat** "Parcials · opcional" (`SplitsBlock`). Obert: un `TimeField compact` per fase + "Suma dels parcials". Es desen a `ScoreEntry.splits` (segons per fase, **no acumulats**; `null` = fase sense anotar) només si n'hi ha algun. 🔄 24/11: ara són grups de TRAMS (vegeu «Parcials = TRAMS oficials + TALLS»). Encara **no es mostren** enlloc fora del registre
  - 🔴 `TimeField.onChange` rep un **patch** i qui guarda l'estat fa el merge sobre el valor MÉS RECENT (`update(fn)`). I el camp dels segons **no** porta `selectTextOnFocus`: en web la selecció arribava després del salt automàtic i la 2a xifra trepitjava la 1a (4:33 → 4:03). Verificat teclejant a 0 ms
  - El barem només es pregunta si falta. En desar, `router.navigate('/fit')` (destí explícit, no `back()`)
- **Cronòmetre de prova** (`app/stopwatch.tsx`, 19/11/2026) — pantalla a la **raíz** (sense tab bar, com `/focus`). S'hi entra per una **caixa petita "Cronòmetre de prova" entre PROGRÉS i PROVES** (disseny de Pau; ja no hi ha botó a cada targeta). És el pas previ a una app de rellotge (Garmin/Suunto/Apple Watch, encara per decidir): el mateix flux, des del mòbil
  - **Triar prova → En marxa → Resultat**. Pantalla inicial: 3 targetes (Vegetació · Estructural · Aquàtic) i a sota **els parcials** d'aquella prova, agrupables (`SplitGroupsEditor`) + COMENÇA. `?ex=` només preselecciona
  - En marxa: rellotge gran `m:ss,d` · barres de fases + fase en curs · parcials tancats · **Penalització** en vermell amb el **"−" DINS del botó** (franja inferior) · **Parcial** (tanca la fase; a l'última es desactiva) · botó gran vermell **ATURA** al mateix lloc que COMENÇA (start/stop)
  - **Només total**: COMENÇA → ATURA sense cap Parcial = marca sense `splits` (no s'apunta tot a la fase 1)
  - El temps es **deriva de timestamps**, mai de ticks (l'interval només repinta): el bloqueig de pantalla o el segon pla no el falsegen. **Pantalla encesa** mentre corre amb `expo-keep-awake` (instal·lat per a això)
  - Segons: **s'arrodoneix l'acumulat i es resta**, no cada fase per separat — així la suma dels parcials és exactament el temps total (abans fallava ±1 s)
  - Correccions abans de desar (20/11, Pau): **−/+ 1 s** al temps total (màx ±15 s, "desfer") — l'ajust va a l'últim parcial perquè la suma quadri · cada parcial es pot **eliminar** (✕, ratllat, ↶ per recuperar) i es desa com `null`
  - Resultat: temps total (+ desglossament) · nota · parcials · tipus · gimnàs · i **només dues sortides: Descartar | GUARDAR MARCA**. Descartar és a dos tocs ("Toca per confirmar") i torna a la pantalla inicial. Guardar → `CelebrationOverlay` → `/fit`
  - Sortir amb el crono en marxa obre un `Modal` (no `Alert.alert`): *Continuar* / *Sortir sense desar*
  - ⚠️ El crono NO es persisteix: si l'app es mata a mitja prova, l'intent es perd (una prova dura < 10 min). Si cal, el patró és el de `study:activeSession`
- 🔴 **Validació automàtica de temps impossibles** (`isPlausible` / `minPlausibleSec` a `types.ts`): per sota d'un **mínim fixat per Pau** (23/11/2026; abans era la meitat del 10 Resta) no es pot desar — Vegetació **2:30** · Estructural **1:00** · Aquàtic **1:45**. Es mira el temps de crono **sense** penalitzacions. Aplica igual al cronòmetre (avís vermell, botó desactivat, nota "—") i a `add-score` (avís sota el temps de la prova + botó desactivat)
- **Desar marques**: tot passa per `appendEntries` (`src/features/fit/scores.ts`), tant des de `add-score` com des del cronòmetre
- **Consulta de barems** — `BaremModal` (modal, no pantalla — regla 5). S'obre amb el botó **"Barem"** de la capçalera de cada prova (es consulta on sorgeix el dubte). S'obre amb el barem propi (sense etiqueta "el teu", decisió de Pau), però es pot mirar l'altre; xips per canviar de prova; taula Nota · Temps (10 → 0) amb la línia del 5 i la fila de la **teva última marca** marcada amb "tu"
- Als quadrats de la home, sense marca només surt "—" (es va treure "Sense marca")
  - CelebrationOverlay con confetti (Reanimated) + haptics al guardar
  - Calendario nativo en web via `<input type="date">` invisible
- **score-history** — agrupado por fecha, columnas alineadas, delete de dos toques con auto-reset
- **planner** (`app/planner.tsx`) — 7 cards de día, picker 3 pasos, entries como barras de color con franja izquierda, accesible solo desde Dashboard
  - Move mode (toggle "Mover"): toca entry origen → toca día destino. Drop zone muestra header del día + pill "MOVER AQUÍ"
  - Quick actions (23/11/2026, Pau): `[Avui] [🗑 Buidar setmana] [Copiar passada]`. Avui = scroll a avui · Buidar = SEMPRE la setmana actual sencera, dos tocs (auto-reset 3s) · Copiar = setmana passada → actual, només dies d'avui endavant i sense duplicar (tipus+label), sense els fets. **Moure no té botó**: mantenir premuda una tasca (o la seva icona plegada) → «MOURE AQUÍ» als altres dies. Amb `ALLOW_PAST_PLANNING = false` els dies passats no tenen + ni són destí de moure. `DayConfirmModal` es tanca amb la ✕ de dalt a la dreta
  - Selector de semanas con swipe horizontal; semana actual destacada con bg azul (`weekLabelPillActive`)
  - Persistencia multi-semana: clave `fit:weeklyPlan:YYYY-MM-DD` por semana, `fit:weeklyPlan` para semana actual
- **Study home** (`app/(tabs)/study/index.tsx`) — dark, estilo `s`, composición de cards modulares (`src/features/study/components/`). Orden: **PROGRESO → EINES → TEMARIO**. Cabecera: `ModuleMark` (la X, brazo Study encendido), 42px, sin fondo. **Sin chip de racha** (se quitó de Fit y Study; sigue vivo en Dashboard y Perfil):
  - **PROGRÉS** (`ProgresoCard`) — **cabecera calcada de la card MARQUES ACTUALS de Fit**: icono + label a la izquierda, dos botones-icono a la derecha (**historial 🕘 `IconHistory`, com Fit → `/study/hours`** · **`+` → `AddHoursModal`**). Mismo `iconBtn` (28px, radio 8, acento al 12%) y misma card (`padding: 14, gap: 10`); solo cambia el acento naranja → teal. Debajo: KPI de horas + **`%` en la misma línea, alineado donde acaba la barra**, y la barra hacia el objetivo. Al pie, **dos medias partidas por línea vertical**: `MITJANA TESTS` (portapapeles) y `MITJANA SIMULACRES` (diana), sobre los últimos 3 — **los iconos son los mismos que en `testPurposes.ts`**.
    - ⚠️ El acceso a `/study/hours` **no es un chevron**: se probó pegado al `%` y competía con él (uno es dato, el otro acción). El botón-icono lo despega y además **anuncia el destino** (un gráfico dice *qué* hay ahí; un chevron solo dice "hay algo").
  - **EINES** (`EinesCard`) — caja partida por línea vertical en dos columnas (regla de tercios):
    - *1/3 "POSA'T A PROVA"* — botón verde alto → `/study/test?mode=entreno` (sin acordeón abierto). Dentro, **graella 2×2**: 3 iconos reales de `testPurposes.ts` (test · simulacre · fórmules) + un **`+2` derivado de `TEST_PURPOSES.length - 3`** (añadir un 6º propósito lo actualiza solo). El portapapeles a secas era la icona del **Test** —uno de los cinco— y el botón promete más que eso.
    - *2/3 "TEMPS D'ESTUDI"* (`TiempoEstudioContent`) — **un solo botón: `Temps`** (abre `TimerModal` → `/focus`); divider; pie `Avui: Xh`. ⚠️ **El alta manual ya NO vive aquí**: su `+` está en la cabecera de PROGRÉS, junto al número que modifica (mismo sitio que en la card de marcas de Fit). Tenerlo en los dos lados era decir lo mismo dos veces. **Sin selector "Método"** (ver modelo de datos)
  - **TEMARIO** (`TemarioCard`) — filtro de orden (azul) **fuera de la card**, en la línea del label; dentro, matriz 4-col de `BlocTile` (8 visibles + "+N blocs més", muy atenuado). Al pie, **`Estadístiques ›`** en teal (el «Test ràpid» es va treure el 01/12/2026). Tocar un bloc → fitxa del bloc
- **Study Test** (`app/(tabs)/study/test.tsx`) — "CREA EL TEU..." con 5 propósitos en acordeón. Ver "Study — Test"
- **Study Estadísticas** (`app/(tabs)/study/stats.tsx`) — personal / oficial. Ver "Study — Estadísticas"
- **Study Foco** (`app/focus.tsx`) — sesión a pantalla completa. Ver "Study — Sesión de foco"
- **Study Temps d'estudi** (`app/(tabs)/study/hours.tsx`) — objectiu editable · volum (dies/setmanes/mesos, scroll lateral) · mitjanes · registre amb esborrat. Ver "Study — Tiempo de estudio"
- **Study Fitxa del bloc** (`app/(tabs)/study/bloc.tsx`, 01/12/2026, Pau) — s'hi entra tocant un bloc o un tema del Temari. Filtre **Mitjana · Últim** a dalt (centrat, com VISIÓ GLOBAL) + ⓘ. Capçalera: nom del bloc i a sota «N temes» (sense «BLOC C»). KPI: nota del bloc · temes amb test · **% d'encerts del bloc**. Per tema: nota + fletxa (com a Estadístiques; teal puja, gris baixa) · barra 0–10 · «**N preguntes** · X % encerts» (preguntes, no tests: un test pot tenir-ne 3 o 50). Res d'exàmens passats ni del repàs. Botó verd «Fer un test d'aquest bloc» → `/study/test?bloc=`.
- **Temari (targeta) · Blocs | Temes** (01/12/2026, Pau): filtre `[▤ Blocs · Temes]` a l'esquerra i botó-icona 📈 (mateix `iconBtn` que Progrés) → Estadístiques a la dreta. Sense filtre de lletres. Rajola de tema: fletxa de tendència al costat de «T8» (l'últim test vs la mitjana dels últims 3, amb 2+ tests; baixar = apagat). Ordre: **Millor nota · Pitjor nota · Menys fets** (menys preguntes contestades; `TemaScore.questions`). Temes = rajoles (5 columnes, 15 + «+N temes més»), nota dels últims 3; tocar → fitxa del bloc.

### Constantes locales en `app/(tabs)/index.tsx`
```ts
const EXAM_AMBER = '#F5B833'   // ámbar base para cronómetro y barra de temario
// urgency ramp (no en colors.ts — exclusivas del dashboard)
'#FF9E2C'   // <30 días
'#FF5A3C'   // <10 días
// dark accent para deltas
darkAccentColor estudio: '#008F6D'
darkAccentColor entreno: '#B84E14'
```

### Pendiente 🔜
- 🔴 **El Simulacre está hecho pero NO se puede lanzar** — `test-run.tsx?mode=simulacre` funciona entero (modo examen, mapa de preguntas, KPI, repaso de pendents), pero en el selector de `/study` sigue saliendo como **AVIAT** y no abre nada. Es el pendiente más barato que hay: el trabajo ya está pagado
- 🚧 **Conectar el resto de lanzamientos** — examen oficial, vocabulari, fórmules y el llançament ràpid del Temari siguen en `console.log`
- 🚧 **Persistir nota y valoraciones** — hoy se pierden al salir del test
- 🔴 **Selector de Vocabulari y Fórmules** — por definir (Pau lo estaba pensando; NO es el selector de temes). Hoy: `SelectorPlaceholder`
- **Mode estricte** (opcional, sin implementar): el opuesto voluntario del modelo actual — quien lo active, que salir de la app le rompa la sesión. Descartado bloquear el dispositivo (iOS lo prohíbe sin el entitlement FamilyControls; Android rechaza Accessibility) y parar por movimiento (falsos positivos)
- Datos reales: `personalStats.ts` lleva semilla provisional; `phrases.ts` es una lista corta de muestra
- Pantallas Ranking, Perfil (placeholders)
- Study: conectar mock → datos reales; persistencia (horas ✅ vía `study:hoursLog`; pendiente simulacros, temes); bottom-sheet de "Veure tots"
- Backend Node.js + PostgreSQL
- Autenticación real (Google/Apple/Email)
- Lógica de tracking real (conectar UI con backend)
- Integración Stripe para OpoNex Connect
- Notificaciones push — ✅ locals fetes el 10/12/2026 (vegeu § Notificacions); push des del servidor, no cal de moment

---

## To Do — Prototipo en curso

| # | Tarea | Pantalla / Módulo | Estado |
|---|-------|-------------------|--------|
| 1 | Validación de add-score antes de enviar (formato numérico por disciplina, fecha válida) | `fit/add-score` | ✅ Hecho (temps impossibles, segons, data real i no futura) |
| 2 | Comportamiento si el usuario introduce varias marcas para la misma disciplina el mismo día (¿reemplazar, acumular, pedir confirmación?) | `fit/add-score` + `fit/score-history` | ✅ Resolt: s'acumulen; compta la millor (nota global = millor dels últims 15 dies, gràfic = millor del període) |
| 3 | Sistema de puntuación de engagement: score acumulado por interacción que desbloquea envío de retos a otros usuarios — modelo de puntos, umbrales, flujo social | Cross-feature | ⬜ Pendiente |
| 4 | Conectar datos reales del dashboard: días al examen desde AsyncStorage, horas semanales reales desde historial, delta real vs semana anterior | `app/(tabs)/index.tsx` | 🟡 Parcial — plan, **horas de estudio, delta y racha ya reales**; faltan fecha de examen, % de temario y **horas de Fit** (no hay log de entreno) |
| 5 | Sustituir los iconos de tab Study y Fit por el icono OpoNex (la "X"), resaltando solo la barra/trazo de la X correspondiente a cada disciplina | `(tabs)/_layout.tsx` + `ServiceIcons.tsx` | 🟡 Parcial — `ModuleMark` hecho y puesto en las **cabeceras** de Fit y Study; **falta el tab bar** (sigue con la mancuerna y el libro) |
| 6 | Revisar/mejorar los colores de fondo (`Colors.bgDark`) y de las cards (`Colors.surface`) — explorar mejor contraste/jerarquía | `src/core/theme/colors.ts` (cross-app) | ⬜ Pendiente |
| 7 | Sistema de **rangos** por rendimiento — 🪖 **idea de Pau (23/11/2026): el nivel = el COLOR del casco** del avatar de Perfil (`HelmetIcon`, color como parámetro), según **constancia + marcas**. Por definir con él: según la nota media de Study y Fit el usuario sube de categoría con la jerarquía real de bomberos (Bomber/a → Caporal → Sergent → Oficial → …). Definir umbrales por rango, cómo combina media Study + Fit (¿media global, mínimo de ambos, dos rangos separados?), badge visible en Perfil/Dashboard y recompensa al ascender (core loop) | Cross-feature (Study + Fit + Perfil) | ⬜ Pendiente |
| 8 | **Pantalla para hacer un test** — corrección inmediata + valoración de la pregunta + resultado con proyección al examen oficial. Registra su tiempo con `appendHours(h, 'test')` | `app/test-run.tsx` | ✅ Hecho (05/09/2026) — 🚧 preguntas aún mock |
| 9 | **Vocabulari i Fórmules** — ✅ Vocabulari ja és test (`?mode=vocabulari`); Fórmules es queda com a **xuleta** (`/xuleta`), sense test (Pau, 10/12/2026) | `study/` | ✅ Tancat |
| 10 | **Modo foco anti-distracciones** — resuelto al revés de como estaba diseñado: salir de la app **no** rompe la sesión (consultar apuntes o preguntarle a la IA también es estudiar); el cronómetro corre siempre y solo se pregunta al volver de una ausencia >15 min (`AwayModal`) | `SessionProvider.tsx` | ✅ Hecho |
| 11 | **"Mode estricte"** — opción para quien SÍ quiera que salir de la app le rompa la sesión (el opuesto voluntario del modelo actual). Decidir: ¿rompe la sesión o solo la pausa? ¿se guardan las horas hechas hasta ese momento? ¿dónde se activa — no hay pantalla de ajustes todavía? ¿por sesión (en el `TimerModal`) o preferencia global? | `SessionProvider.tsx` + `TimerModal` | ⬜ Pendiente — decisión de producto |
| 12 | **Sesión visible fuera de Study**: la `SessionPill` ya flota sobre el tab bar. Falta decidir si el **Dashboard** debe mostrar la sesión en curso de forma más rica (p. ej. dentro de `AhoraCard`) | `app/(tabs)/index.tsx` | ⬜ Pendiente |
| 13 | **Idioma** — monolingüe en català (Bombers de la Generalitat). **Sense selector** (Pau, 10/12/2026): cada oposició en l'idioma que demana la seva convocatòria. En obrir la 2a oposició, extreure les cadenes | Cross-app | ⏸ Quan hi hagi una 2a oposició |
| 14 | **Horas de Fit** — el hero del Inici ya cuenta **entrenamientos** (no horas inventadas). La **racha (flama) se ha quitado** el 10/12/2026: en su lugar, los **punts d'avui** (ver § Sistema de PUNTS). Horas de verdad, cuando llegue Strava | `src/features/fit/` + Inici | ✅ Hecho 10/12/2026 |
| 16 | **Estadístiques de parcials** (Pau, 24/11/2026) — mostrar on es perd temps a cada prova a partir de `splits` (`partsOf`). Comparar a les fronteres comunes entre agrupacions diferents | `fit/` (secció de cada prova) | ✅ 1a versió 25/11 — barres de trams (vegeu «Gràfics de cada prova») |
| 15b | 🎨 **Refinar el cian de las superficies** — la escala petroli (198°) está aplicada y la dirección convence, pero el tono concreto queda por afinar. Los datos para iterar están en `App/.design/_*.json` (fuentes incrustadas + candidatos ya medidos) | `src/core/theme/colors.ts` | 🟡 Siguiente sesión |
| 15 | **Saltar de la pregunta al temario** — ✅ ja fet: en corregir surt «Llegir §X», que obre la secció del temari amb la frase clau marcada (01/12/2026) | `app/test-run.tsx` | ✅ Hecho |

## Responsive (20/11/2026)
- **Columna màxima de 520 px** a `app/_layout.tsx`: en tauleta/ordinador l'app no s'estira, queda centrada.
- **Inici amb scroll i espai repartit**: ja no hi ha caixa que s'ho mengi tot. L'espai sobrant va 2 parts a Estudi/Entrenament i 1 a Planificació (`flexGrow`); els anells creixen amb l'alçada (84→124 px). En un mòbil petit, scroll.
- Noms de bloc/tema i resum de proves de Fit fins a 2 línies.
- Auditoria: Playwright al scratchpad, 320/375/390/430 px + 1280 px, buscant desbordaments horitzontals (cap) i text tallat.
- **Planificació al dia (20/11/2026)**: Entrenament = les 3 proves (Vegetació · Estructural · Aquàtic, desades com `Prova · X`) + Cardio (general, sense sub-opcions) + Força; fora Circuit i fora el Simulacre de dins d'Entrenament (el simulacre és la categoria de primer nivell). Els temes d'Estudi surten de `TEMA_INDEX` (34 oficials), no de la llista antiga de 32.

## Executable Android (APK) — EAS Build (20/11/2026)
- `eas.json`: perfil `preview` = **APK** per instal·lar directament (amics); `production` = AAB per a Play Store.
- El projecte **no és un repo git** → cal `EAS_NO_VCS=1`. `.easignore` evita pujar `node_modules`; el `.env` SÍ es puja (claus públiques de Supabase).
- Icones generades del logo (`assets/images/`: icon, adaptive-icon, splash, favicon) — abans no existien i el build petava.
- `@react-native-community/slider` baixat a **4.5.6** (la que demana l'SDK 53; la 5.x podia petar en natiu).
- Comandes (des d'`App/`, en un Terminal normal perquè pregunten coses):
  `npx eas-cli@latest login` → `EAS_NO_VCS=1 npx eas-cli@latest build -p android --profile preview`
- Abans de cada build: `DEV_START = 'onboarding'` , `TIME_SCALE = 1` (vegeu dalt) i `ALLOW_PAST_PLANNING = false` (`src/core/config.ts`: ara deixa planificar en el passat per fer debug).
- 🔴 1r build (20/11) va petar: `drawable/splashscreen_logo not found`. A l'SDK 53 el plugin `expo-splash-screen` necessita `image` dins la SEVA config (app.json → plugins), no només al `splash` de dalt. Comprovació local sense gastar build: `npx expo prebuild -p android --no-install --clean` i mirar `android/app/src/main/res/drawable*/splashscreen_logo.png` (després `rm -rf android`).
- 🔴 1r APK (20/11) obria en NEGRE: a Android `useFonts` fallava amb `ExpoAsset.downloadAsync … 'expo.modules.interfaces.filesystem.AppDirectories' not found` → faltava **`expo-file-system`** (a web no cal, per això no es veia). Instal·lat, i `app/_layout.tsx` ara arrenca encara que fallin les fonts (`loaded || fontError`).
- Depurar un APK sense rebuild: `npx expo export -p android`, substituir `assets/index.android.bundle` dins l'APK, `zipalign` + `apksigner` (build-tools 31, JDK 11 d'Android Studio) i `adb logcat | grep ReactNativeJS`. L'AVD `Pixel_3a_API_31` té només 775 MB de /data: un APK universal de 84 MB amb prou feines hi cap.

### AVUI marca sola la tasca (24/11/2026, Pau)
- Llançada des d'AVUI, la tasca es marca **feta en acabar**: crono/timer d'estudi (`StudySession.planId` → `markTodayDone` a `SessionProvider` en desar hores), test ràpid (`/test-run?plan=<id>` → a `finish`) i entrenament.
- `doneHours: 0`: les hores ja les ha posat la sessió o el test; desmarcar no les treu.
- **Entrenament amb varies proves**: feta només quan **cada prova** (`provesOf`; simulacre físic planificat = les 3) té marca d'aquell dia. El botó ⏱ d'AVUI obre la primera prova que encara no té marca.
- **Les marques deixen constància al Planning** (24/11/2026, Pau) — `recordMarksInPlan` (planner.ts), cridat des d'`appendEntries` (cronòmetre i `add-score`), al **dia de la marca** (no només avui): marca fetes les sessions planificades completes i, si la prova no la cobreix cap sessió planificada, crea una entrada **`auto: true`** ja feta («I. Vegetació»; simulacre → «Simulacre · Físic»). Una 2a prova el mateix dia **se suma** a l'entrada auto (un dia = una sessió). Esborrar la marca NO treu l'entrada. «Copiar passada» no les copia (són fetes).
- Sessions de la setmana (`useFitSummary`): una marca sola compta com a sessió només si el dia **no tenia cap entreno planificat**; si n'hi havia, compta quan està feta.
- Dates de marca en **hora local** (`isoDate`), abans UTC: entre 00:00 i 01:00 desava el dia d'ahir.

### Color de la nota GLOBAL per trams, com medalles (25/11/2026, Pau)
`src/features/fit/markColor.ts` → `markColor(mark)`: **< 7 blanc (sense medalla) · 7–7,99 bronze · 8–8,99 plata · ≥ 9 or**. NOMÉS a la nota global del box de PROGRÉS (mitjana de les 3); les notes de cada prova es queden amb el color de sempre. Amb medalla (≥ 7), una icona `IconMedal` del color del tram surt **a la dreta de la marca** (després del «/10»); per sota del 7, cap símbol.

### Box de PROGRÉS: una BARRA per prova (25/11/2026, Pau — opció A)
Substitueix els tres quadrats. Cada fila: icona · nom · temps (+ penalitzacions) · nota en el tint de la prova; a sota una barra 0–10 amb la nota plena, el **mig punt següent** com un tros més clar i discontinu, i una ratlla vertical al **5**. Sota la barra, a la dreta, «−X s → nota» (o «Sense marca encara»). Mockups comparats (A barra 0–10 / B barra del mig punt): Pau va triar la A.

### Celebració de MEDALLA NOVA (25/11/2026, Pau)
`src/features/fit/components/MedalAward.tsx`: quan la nota global PUJA de medalla (`medalRank`: 0 cap · 1 bronze · 2 plata · 3 or), la pantalla Fit s'enfosqueix, la medalla surt gran al centre amb rebot + «Medalla de plata!» + vibració d'èxit; als 2 s (o en tocar) **vola i s'enganxa** al seu lloc al costat de la nota (on la petita està amagada fins que hi arriba). L'última medalla celebrada es guarda a `fit:medalSeen`: només celebra en PUJAR; baixar només s'apunta (i tornar a pujar es torna a celebrar).

### Parcials = TRAMS oficials + TALLS de l'usuari (24/11/2026, Pau)
- `EXERCISE_TRAMS` (`fit/types.ts`, substitueix `EXERCISE_PHASES`): les fases de l'annex 3 de les bases són la unitat mínima — Vegetació 3 · **Estructural 6** (el trineu estirar + empènyer és UN tram, «tercera i quarta fase») · Aquàtic 6. Cap parcial parteix un tram.
- L'usuari només tria on TALLA: `cuts[k][i]` = parcial nou després del tram i (`fit:splitCuts`, `useSplitCuts`). `groupsOf(k, cuts)` dona els parcials. Per defecte: Vegetació 3 · Estructural 5 (… · Maniquí + Sprint) · Aquàtic 5 (Entrada + Apnea · …).
- On es tria: pantalla inicial del cronòmetre, `SplitGroupsEditor` — cada **caixa** és un parcial; «🔗 ajuntar» entre caixes, ✂ dins d'una caixa per partir-la. `add-score` fa servir la mateixa agrupació (no s'hi edita).
- Es desa `splits: { to, sec }[]` (fins a quin tram arriba cada parcial) → sempre sumen el total i es poden comparar a les fronteres comunes encara que canviï l'agrupació. 🔴 Les marques velles tenen un array per posició (i l'Estructural amb 7): llegir-les SEMPRE amb `partsOf(k, e)`, que les converteix (trineu sumat).
- **Armilla de 10 kg** (`ScoreEntry.vest`, només Estructural, per defecte marcada): `VestToggle` al resultat del cronòmetre i a la targeta d'`add-score`. A l'historial surt «sense armilla». 🔴 **No compta per a la nota oficial** (Pau, 24/11): `countsForMark` / `latestOfficial` — fora de la nota de la prova, de la millor, del gràfic i dels quadrats; a l'historial i al resultat surt «—».

### Temps d'estudi partit (24/11/2026, Pau)
- `Bucket.testHours` (`bucketHours`): cada barra de VOLUM = tros de tests (clar, a dalt) + estudi (ple, a baix), amb llegenda. El periode actual ja no es marca pel color, només pel valor i l'etiqueta.
- 🔴 El tros de tests és translúcid: s'han de pintar **dos trossos separats**; si el poses damunt la barra sòlida no es veu.
- OBJECTIU SETMANAL: barra partida + línia «📖 Xh Estudi · 📋 Yh Test», com PROGRÉS.
- ⚠️ En aquest entorn el Metro **no detecta els canvis de fitxer** (sense watchman): cal reiniciar-lo per veure'ls.

### Estudi = 2 blocs + preguntes (23/11/2026, Pau)
- `buildHoursStats` dona `weekTestHours` (`source: 'test'`) i `weekStudyOnly` (la resta: crono, manual, planificació…). El global (`weekHours`) és el que compta per a l'objectiu.
- `ProgresoCard`: barra partida (estudi ple + tests clar) i línia «📖 Xh Estudi · 📋 Yh Test»; a sota, **PREGUNTES RESPOSTES** (total + «+N aquesta setmana») de `questionsStats(results)` a `resultsLog.ts` (`answeredOf` = encertades + fallades; blancs no; sucre sí).

- ❌ (01/12/2026: tret, Pau) **«X/34 temes dominats»** (Inici, hero): `dominatedTemes(results)` a `resultsLog.ts`. Dominat = nota amb penalització ≥ 6 (`DOMINI_NOTA`) sobre les ~20 preguntes més recents del tema (tests sencers), mínim 10 (`DOMINI_MIN_Q`), sense sucre. El % vist comptava un tema amb UNA pregunta.
- **Estil net de diàlegs (23/11/2026, Pau)**: `AddHoursModal` = mateixes 2 rodetes que la Planificació (TEMA esquerra · HORES dreta, `STUDY_HOURS`), sense stepper ni xips. Títols de diàleg en `Barlow-SemiBold` 15 (abans `BarlowCondensed-Bold` 20–22) a AddHours / StudyDone / DayConfirm. `WheelPicker`: l'element triat en `Barlow-SemiBold` 16 (abans condensada 20) — afecta totes les rodetes.

### Gràfics de cada prova (25/11/2026, Pau)
- **Simulacre ≠ entrenament** al gràfic d'evolució: si la millor marca del període és un simulacre (`PeriodPoint.sim`), el punt és una **diana** (anella + punt); entrenament = punt ple. Llegenda «◎ Simulacre» sota el gràfic només si n'hi ha cap.
- **PARCIALS · ÚLTIMES 3** sota el gràfic (`SplitBars`, dades de `splitStats` a `types.ts`): una barra per marca sencera amb tots els parcials (sense armilla fora), partida pels blocs de trams; llargada = temps (la més lenta, la més llarga). Els blocs són les **fronteres comunes** a les 3 marques (si una va fer Maniquí i Sprint separats i l'altra junts, surten junts). Tint ple → clar en l'ordre de la prova + llegenda amb els noms.
- A sota: **«Trineu: +6 s vs el teu millor temps»** — el bloc on l'última perd més respecte al millor que has fet mai en aquell bloc (`splitSum`; compten també les marques de només parcials, no les sense armilla). Si no perd enlloc, no surt res.
- Sense parcials (o només el total) la secció no surt.
- Descartat de moment (Pau): tocar un punt per veure el detall · canviar Nota ↔ Temps · punts fantasma per a les marques sense nota.

### Parcials a Nova marca i a l'historial (25/11/2026, Pau)
- **Tocar un xip tria NOMÉS aquell** (s'ha tret la selecció múltiple: costava anotar parcials seguits). **Mantenir premut un parcial** obre l'editor de trams (`SplitGroupsEditor`, el del cronòmetre) dins la targeta: 🔗 ajuntar (suma els temps si n'hi ha als dos) · ✂ separar (els trams queden buits) · «Fet». El reset d'un parcial ja només en buida el temps.
- 🔴 **El TOTAL és només per a la prova sencera**: els parcials ja NO l'omplen sols. A sota de la rodeta, «Σ parcials 3:45» (+ «· incompleta») i, si hi són tots, el botó «Era una prova sencera → total». Sense total, la marca es desa com a parcials (`partial`, sense nota).
- **Historial**: cada marca amb parcials en mostra la línia («1 1:10 · 2 1:15 · 3 1:20»); les de només parcials porten **Σ** teal davant del temps (és una suma, no un total).
- 🔄 **Seguits | Amb descans** (25/11/2026, Pau) — substitueix el botó «Era una prova sencera → total». Selector sota «Σ parcials» (si la prova té ≥ 2 parcials). **Seguits** + tots els trams → la suma ÉS el temps de la prova (`effectiveSec`), amb nota. **Amb descans** → `partial` + **`rested: true`**, sense nota; a l'historial «amb descans», i `splitStats` no les fa servir per al «millor temps» d'un tram (descansat es va més ràpid). Per defecte, l'última tria (`fit:splitsTogether`; el 1r cop Seguits). El cronòmetre sempre és seguit. **Amb un TOTAL escrit el selector s'amaga** (un total vol dir prova seguida; Pau, 26/11/2026).

### Noms curts de les proves (25/11/2026, Pau)
**I. Vegetació · I. Estructural · R. Aquàtic** (I. = incendi, R. = rescat) a tota l'app: surten d'`EXERCISE_META[k].label`, que ara també fa servir el Planning (`FIT_SUBS`; abans tenia la seva pròpia taula). Els títols llargs («Incendi de vegetació»…) es queden on hi eren.

### Historial redissenyat + editar marques (25/11/2026, Pau)
- **Fila en 3 línies** a l'esquerra: prova + tipus (Simulacre en taronja) · **temps gran i, al costat, els parcials entre parèntesis** (`2:08 (0:20 · 0:22 · …)`, +Np si hi ha penalitzacions) · context petit (trams / amb descans / gimnàs / sense armilla). A la dreta: nota · ✏️ editar · paperera.
- **Amb descans i tots els trams** (`isRestedFull`): temps amb **≈** davant (`≈3:45`, s'hi acosta però no és una prova) i nota també amb **≈** i en **gris apagat** (`≈9,0`), sense el taronja d'aprovat — orienten però no compten (Pau, 25/11: res de cometes). **Σ** queda per a les marques a mitges. També a Nova marca (píndola i «Σ parcials ≈3:45»).
- **Penalitzacions**: el temps gran és el **TOTAL** (penalitzacions incloses, el que dona la nota) i al final de la línia, petit i en vermell, només «(+30 s)» (Pau). Abans «+1p» (no s'entenia) i després el temps de crono «3:50 + 10 s» (poc intuïtiu, Pau).
- **Editar** (`IconPencil`, a l'esquerra de la paperera) → `/fit/add-score?edit=<id>&ex=<prova>`: la mateixa pantalla, «EDITAR MARCA», només amb aquella prova, carregada (temps, parcials, penalitzacions, armilla, seguits/descans, tipus, data, gimnàs). «GUARDAR CANVIS» → `replaceEntry` (`scores.ts`, manté l'id i reordena per data; actualitza el Planning) i torna a l'historial, sense celebració (no és progrés nou).
- **Color de la nota a l'historial**: taronja per a TOTA marca real, també per sota del 5 (abans només ≥ 5, i un 4,5 semblava «de mentida»). El gris apagat queda només per a la ≈ d'amb descans.

### Nova marca: proves PLEGADES (25/11/2026, Pau)
Les 3 targetes surten plegades (capçalera + nota + chevron); tocar la capçalera la desplega (se'n poden obrir diverses). Plegada amb dades, mostra un resum (`4:35 · 3 parcials · +10 s`) i compta igual en desar. Motiu: baixant cap a GUARDAR es movia sense voler la rodeta d'una altra prova. `?ex=<prova>` l'obre d'entrada (ho fa «Registra la primera marca» de cada secció); en editar, sempre oberta i sense plegar.

### Gràfic de cada prova = BARRES (25/11/2026, Pau)
Substitueix la línia (`BarChart` a `ExerciseSection.tsx`). Una barra per període amb la millor nota (escala 0–10, línia del 5); període sense marca = traç a terra; l'etiqueta del període actual en blanc.
- **Simulacre**: el mateix color, **més clar** (`lighten`, barreja amb blanc) + llegenda. Ja no hi ha la diana.
- **Barra partida pels parcials**: si la millor marca del període té tots els parcials (`PeriodPoint.segs`), la barra es divideix en trams de baix a dalt, cadascun d'alçada proporcional al seu temps (to ple → apagat).
- **Filtre Tot · 1 · 2 · 3…** (segona fila de pestanyes, mateix estil que Dies·Setm.·Mesos; només si hi ha marques amb parcials). Els grups són els talls de l'usuari (`useSplitCuts`). Triar un parcial → «FASE 2 · MILLOR TEMPS»: el millor temps d'aquell bloc per període (`bestSplitByPeriod`; compten també les de només parcials i les fetes amb descans, no les sense armilla), escala 0–màxim en m:ss.
- ❌ **Fora la secció «PARCIALS · ÚLTIMES 3»** (25/11/2026, Pau): el gràfic de barres partides i el filtre per tram ja la cobreixen. Se'n queda només la frase **«Fase 2: +6 s vs el teu millor temps»** sota el gràfic (`splitStats(...).lag`); tocar el nom del tram activa el filtre d'aquell tram (si coincideix amb els talls de l'usuari).
- **Filtres del gràfic (25/11/2026, Pau)** — dues files de text petit: ① **Nota · Temps** (esquerra) / Dies · Setm. · Mesos (dreta) · ② **Tot · 1 · 2 · 3** / **Millor · Mitjana**. A sota, una línia diu què s'està mirant («Fase 2 · mitjana de temps · menys és millor»). Temps de la prova sencera = total amb penalitzacions, i la línia discontínua és el temps que dona un 5 (`BAREMS[k][barem][10]`). Amb un tram triat, «Nota» queda apagada (un parcial no té nota). **Mitjana** = mitjana de les notes / dels temps del període (`PeriodAgg`); la barra partida pels parcials només surt amb «Millor» (és d'una marca concreta). Simulacre en mitjana = només si totes les del període ho són.
- 🔄 **Gràfic v3 (25/11/2026, Pau)**:
  - **Sempre més alt = millor**: en TEMPS l'escala està invertida i els ticks són els temps del barem del **0 · 5 · 10** (5 discontinu), la mateixa forma que la nota 0–10. Un tram no té barem: del més lent (+10 %) al més ràpid (−15 %), amb un tick al mig.
  - **Data sota cada barra** (dia o inici de setmana; mes en «Mesos») i **avui sempre a la dreta**: el gràfic és un `ScrollView` horitzontal que arrenca al final; cap a l'esquerra, fins a la primera marca (`periodsSince`). L'eix dels ticks és fix, a part.
  - **Llegenda** sempre: ▮ Entrenament · ▮ Simulacre (més clar) i, si hi ha barres partides, «Parcials, de baix a dalt: Fase 1 · Fase 2 · …». Els trams de la barra es calculen amb els talls de l'usuari (`bestByPeriod(..., { groups })`) perquè els colors quadrin amb la llegenda.
  - ❌ Fora la frase «Fase 2: +6 s vs el teu millor temps» (no aportava).
- 🔄 **Filtres v4 (25/11/2026, Pau)**: tots agrupats en una caixa (`surfaceSunken`) amb icona: 📅 `IconCalendar` Dies·Setm.·Mesos · 🏆 `IconTrophy` / `IconMathAvg` Millor/Mitjana (segmentat d'icones; l'actiu mostra el text) · `IconStack2` Tot·1·2·3. **Nota · Temps** (`IconStar` / `IconClock`) va fora, enganxat a dalt de l'eix Y: és l'escala del gràfic. Fora la línia «millor temps / mitjana de nota» (els filtres ja ho diuen).
- **Paraules**: els parcials són **TRAMS** a tota l'app. Vegetació: `short` = «Tram 1/2/3» (el nom oficial «Fase 1 · 8 rectes…» queda a `name`). Llegenda: «Trams, de baix a dalt».
- 🔄 **Gràfic v5 (25/11/2026, Pau)**:
  - **Trams en selecció MÚLTIPLE** (`sel: number[]`, [] = Tot): triar-ne uns quants suma els seus temps i la barra es parteix amb el color de cada tram; triar-los tots torna a Tot. `bestSplitByPeriod(k, entries, period, groups[], opts)` torna `segs` per tram.
  - **El color va lligat al tram** (`tramColor(i)`), no a la posició: veient només el 2, la barra té el color del Tram 2 de la llegenda. Els xips 1·2·3 actius s'omplen amb el seu color.
  - **Simulacre = RATLLAT en diagonal** (`Pattern` de react-native-svg sobre qualsevol color); fora el `lighten`. Llegenda: Entrenament (llis) · Simulacre (ratllat) en gris neutre + els trams, sense el text «Trams, de baix a dalt».
  - **Filtres v5**: a dalt dues caixes, `[📅 Dies·Setm.·Mesos]` i `[▤ Tot·1·2·3]` (què es mira). Enganxat al gràfic, una fila: esquerra ⭐ Nota · 🕐 Temps (escala de l'eix Y), dreta 🏆 Millor · ⌀ Mitjana (com es llegeix).
- 🔄 **Gràfic v6 (25/11/2026, Pau)**: ordre de dalt a baix → `[▤ Tot·1·2·3]` centrat · Nota/Temps ↔ Millor/Mitjana · gràfic · `[📅 Dies·Setm.·Mesos]` centrat just sota l'eix X · llegenda centrada. Entrenament torna a ser el verd de la prova i Simulacre, verd + ratllat.
- **Per defecte, Dies** a l'eix X del gràfic (25/11/2026, Pau).
- 🔄 **Gràfic v7 (25/11/2026, Pau)**:
  - **Tocar una barra** → `PickCard` al lloc de la fila Nota/Temps: període (dl. 23/11 · setm. del 23/11 · novembre 2026) · tipus · nota; temps total + trams entre parèntesis (els triats en blanc) + penalització en vermell + lloc. Amb «Mitjana»: «mitjana de N marques». La resta de barres s'apaguen (opacity 0.35); tornar a tocar, la ✕ o canviar un filtre la tanca. Zones tàctils = `TouchableOpacity` absoluts sobre cada barra (més fiable que `onPress` de l'SVG a web).
  - **Última / Millor segueixen el filtre de trams**: amb trams triats, són la suma d'aquests trams (sense nota).
  - **Llegenda de trams = mini barra amb el número dins** (`tramPill`), separada d'Entrenament/Simulacre per una ratlla: el verd del Tram 1 ja no es confon amb el d'Entrenament.
  - **Rang mínim més llarg** (`PERIOD_COUNT`): 30 dies · 16 setmanes · 12 mesos, encara que no hi hagi marques tan antigues; la resta fins a la primera marca (`periodsSince`). `periodKey(date, period)` exportat.
- 🔄 **Títols de Fit (25/11/2026, Pau)**: secció de dalt **PROVES** amb la targeta **NOTA GLOBAL** (abans PROGRÉS / PROVA FÍSICA); secció dels gràfics **PROGRÉS** (abans PROVES). Fora «Per sobre del 5 de mínim»: si aprova, sota la nota no hi ha text.
- 🔄 **Barem mogut a NOTA GLOBAL (25/11/2026, Pau)**: botó «▦ Barem» amb text a la capçalera de la targeta (al costat d'historial i +), i **cada fila de prova es pot tocar** → obre el `BaremModal` ja en aquella prova, amb «tu» marcat. Sense pista «Barem» sota les barres (Pau la va treure): només el botó de dalt; les files es poden tocar igualment. Fora el botó Barem de les targetes de gràfic (`ExerciseSection` ja no té `onBarem`). Motiu: el barem es consulta mirant la nota, no l'evolució; el botó amb text és perquè la gent el trobi.
- 🔍 **Validació exhaustiva de Fit (25/11/2026)** — arreglat:
  1. **Ordre per data** a `appendEntries`: una marca d'un dia passat desada avui passava per «l'última» (nota global, barres). Ara la llista s'ordena per data (estable).
  2. **Cronòmetre aturat abans de l'últim parcial**: l'últim tros es desava com el tram següent (un «2» que era 2+3). Ara cobreix tots els trams restants (`segGroups`).
  3. **Data a Nova marca**: al mòbil és text lliure i no es validava → ara format AAAA-MM-DD real (31/02 no) i mai futura (web: `max`).
  4. **Avís** si tots els parcials + total escrit no quadren (>1 s). No bloqueja.
  5. **«Registra N exercicis més»** comptava proves amb marques de només parcials o sense armilla → sortia «Mínim per passar» amb «—». Ara compta les que no tenen marca oficial.
  6. Targeta NOTA GLOBAL: «· 3p» → «(+30 s)» en vermell, com l'historial.
  7. `useSplitCuts` compartit entre pantalles (abans la pantalla Fit no veia el canvi de talls fet al cronòmetre fins a recarregar).
  8. Cronòmetre: «Fase N/M» / «→ fase N» → «Tram».
  - Verificat: barems (6 taules, patró 16/11/6 s ✓), nota global (vest false fora ✓), edició, historial, data futura, cronòmetre. Pendent/decidit: esborrar o canviar la data d'una marca **no** treu l'entrada automàtica del Planning (per disseny); `splitStats` (codi mort) eliminat.
- 🔄 **Nota global = MILLOR marca oficial dels últims 15 dies** per prova (Pau, 25/11/2026; abans, la de data més recent; primer 30 dies, després 15). ⓘ sota la nota, plegat, ho explica. `currentOfficial(k, list)` alimenta nota global (també la de l'Inici), barres de progrés i el «tu» del barem. Sense cap marca a la finestra → la més recent. «Última» dels gràfics continua sent l'última.
- **Eix de temps per sobre del 10**: si hi ha marques més ràpides que el 10 del barem, l'eix puja fins a la millor (−4 s, arrodonit a 5) i el 10 queda com a tick intermedi.
- 🔄 **Cronòmetre en 2 passos (25/11/2026, Pau)**: triar prova i trams → **CONTINUA** → vista del crono a **0:00,0** (stage `armed`) amb **COMENÇA**; corrent, el mateix lloc fa **ATURA**. Botó **Reset** al costat: torna a 0:00 sense sortir (corrent, a dos tocs: «Segur?»). Penalització i Parcial desactivats fins que comença. Enrere des de la vista a zero torna a triar prova; «Descartar» al resultat torna al crono a zero.
- **Armilla al cronòmetre (25/11/2026, Pau)**: a I. Estructural, «Amb armilla de 10 kg» es tria a la configuració (abans de CONTINUA) i es manté entre repeticions (Reset/Descartar no la reinicien). Al resultat encara es pot corregir.
- **Penalitzacions al resum del cronòmetre (25/11/2026, Pau)**: fila «Penalitzacions · +N s  − n +» dins la targeta del resultat, per corregir-les abans de desar (com l'armilla). El temps total i la nota s'actualitzen al moment.
- 🔄 **Guàrdia → TORN a la UI (27/11/2026, Pau)**: tot el text visible diu **Torn** («Crea el teu Torn», «Rànquing del Torn»…); el codi, les rutes (`/fit/guardia`) i la BD continuen dient *guardia* (els errors del servidor es tradueixen a `errMsg`). Barem al Rànquing: **Dones · Resta**. 🔜 **Parc** = el GIMNÀS on entrenes, amb diversos Torns dins (estadístiques per Parc); s'ha de dir explícitament a la UI («Parc · el gimnàs on entrenes»). Rànquing d'estudi: descartat de moment (Pau: poc interès)
- 🏟️ **Torn → PARC (27/11/2026, Pau — `supabase/19_torn_parc.sql`)**: `guardies.gym_id` (null = **Lliure**). En crear un Torn es tria «A QUIN PARC ENTRENEU?» (obligatori: un gimnàs compartit o Lliure; un gimnàs només local no val). A la pantalla del Torn surt el **PARC** (un admin el canvia, `guardia_parc`) i a Fit «N membres · Parc X». `GymSelect`: textos **«Gimnàs (Parc)»**, opció **Lliure** a dalt (es desa `place = 'Lliure'`; substitueix «Cap gimnàs»), props `onPickGym` / `remember` / `placeholder`. 🔜 estadístiques i rànquing per Parc. **Parc > Torn DINS del Torn** (Pau, 27/11; a la home de Fit es queda la fila del Torn com abans, «N membres · Parc X»): a dalt la **cerca** (`TornSearch`), després la caixa del **PARC** (`ParcBox`: vermell de bombers suau `Colors.parc` #E0675A, icona + «PARC», nom a sota, **«+ Torn»** per crear-ne un en aquell Parc, «Canviar» per als admins via `GymSelect.renderTrigger`) i a sota la caixa del **TORN**. En crear: **1 · Parc** primer, **2 · Nom**. **Cerca + sol·licituds** (`supabase/20_torns_cercar.sql`): `torns_cercar(q)` busca per Parc (nom/poble) o per Torn, sense accents; dels Torns aliens només es veu el **nombre de membres**. «Sol·licitar» → `guardia_requests`; «Pendent» la desfà; els admins veuen «N SOL·LICITUDS PER ENTRAR» dins el Torn (✓ / ✕). **Rànquing amb icona** 🏆 (28 px, com el + de NOTA GLOBAL) a dalt a la dreta de la caixa del TORN (`/ranking?guardia=`) i del PARC (`/ranking?parc=&parcName=`, `supabase/21_ranking_parc.sql`: tothom dels Torns d'aquell Parc); fora el botó gran «Rànquing del Torn». Al Rànquing, pastilles: **Parcs** (rosa) → Torns → Comunitat. Cerca amb fons = fons de pantalla. `Colors.parc` = **#F2A1A8** (icona/text); caixa amb fons **SÒLID** `parcSurface` #3A1F2C + `parcBorder` #6E3A4B (Pau: res d'alpha). Caixa del Parc: fons **rosa CLAR sòlid** `parcSurface` #F2C4CB, vora `parcBorder` #E29AA6, textos i icones en **vermell fosc** (`parcInk` #7A1626 el nom/icones, `parcInkSoft` #9E2B3B «PARC» i el poble). **Finestres (27/11)**: nota de Fit = millor dels últims **30 dies** (`CURRENT_WINDOW_DAYS`); Rànquing = **«N mesos», d'1 a 6, ARROSSEGANT el mateix botó** (6 puntets; per defecte 2): cada usuari publica `monthly` (millor temps de cada tram de 30 dies per prova, `monthlyBest`) i l'app calcula la finestra (`windowSlice`); sense `monthly`, les columnes de 2 mesos (`RANKING_WINDOW_DAYS = 60`) **o «Rècord»** (millor de sempre; columnes `rec_*`, `supabase/23_ranking_record.sql`). **Crono · estil (27/11)**: el rellotge dins d'un anell (`ClockRing`, SVG) que fa la volta cada minut amb el color de la prova, xip A PUNT / EN MARXA, parcials tancats en targetes, i al resultat «NOTA» amb el color de la nota (o «SENSE NOTA»). **Crono · «Un parcial» (27/11)**: a la pantalla inicial, «Prova sencera | Un parcial»; es tria el parcial (els grups de l'usuari) i només es cronometra aquell tros. Es desa `partial` + `rested` (amb descans), sense nota, i **sense el mínim de temps** de la prova. **29/11 → «Parcials»**: se'n poden triar DIVERSOS (caselles); cada un es cronometra sol: el botó **Parcial** (actiu, «→ descans») o ATURA el tanca i el crono torna a 0 amb xip **DESCANS** i «Següent · Parcial N»; **SEGÜENT** arrenca el proper, «Acabar» desa els fets. Total = suma dels desats. **Gràfic amb parcials ajuntats (29/11)**: `spansOf(k, e, blocs)` expressa una marca en els blocs d'ara; si la marca tenia blocs seguits ajuntats (p. ex. 1+2), surten com UN tros pintat amb **franges verticals** dels seus colors (llegenda «Ajuntats»). Vista Tot: la barra es parteix pels talls de la marca (abans quedava d'un sol color). Filtre: triant 1 i 2 la marca 1+2 hi compta (abans quedava fora); triant només 1, no (no se sap). Detall de la barra: «(1–2 2:35 · 0:58)». **INICI v2 (29/11, Pau)**: les caixes d'abaix ja no repeteixen hores/sessions (són al hero). Hero: sota cada xifra, **barra contra el Planning** (total = planificat la setmana, rateta = planificat fins avui; sense res planificat, l'objectiu del Perfil; arribar-hi = ✓). `HomeStudyCard` (🔄 01/12/2026): **Tests · Simulacres** (les mitjanes de VISIÓ GLOBAL) + «N preguntes contestades» i a sota «+N aquesta setmana» (Pau: «+32 setm.» semblava setmanes) + **tema més fluix** (`weakestTema`: la nota de tema més baixa, com les rajoles, entre els temes amb ≥ `WEAK_MIN_Q` = 10 preguntes) amb Test ràpid. Minigràfica treta (notes soltes, incoherent amb la mitjana). `HomeFitCard`: nota física (color de medalla) + nota de cada prova + **posició a CADA Torn teu** (01/12/2026; abans només el primer) i a la Comunitat (`myRankSpots`, 2 mesos; `/ranking?scope=comunitat`). Fora `ModuleCard`/anells. **AVISOS a l'Inici** (`NoticesCard`, `loadNotices`): marques per acceptar (→ Fit) i sol·licituds per entrar als Torns on ets admin (→ el Torn, obert); només surt si n'hi ha, en blau neutre. Rànquing: «Comunitat» amb el **símbol d'OpoNex**; **🔍 a la fila de pastilles** per buscar un Parc o un Torn (Parc → el seu rànquing; un Torn on no ets → 🔒 i porta al seu Parc, perquè el rànquing d'un Torn només el veuen els membres). SQL 23 ✅ executat. Rànquing v3 (27/11): filtres en una caixa (barem + període en una fila, proves com 4 botons amb icona); **per prova, el TEMPS en gran** i la nota petita; **al Torn i al Parc surt tothom** (barem «Tots» per defecte; qui no té nota, a una caixa «SENSE NOTA»; el 23 fa que `parc_ranking` torni tots els membres), «Mostrar menys» torna a la llista curta, el Rècord fa servir la nota de 2 mesos si encara no n'hi ha de rècord. Barra de Torns de Fit: tocar-la → vista de Torns plegats; tocar un Torn → aquell obert i sense tallar la llista; a Parc/Comunitat, «··· Veure'n N més» desplega tota la llista. 🧪 **100 usuaris inventats** (`fakeNNN@oponex.test`) + 2 Parcs inventats (CrossFit Montjuïc, Box Garrotxa) amb 4 Torns de prova: `python3 supabase/fake_users.py esborrar` ho treu tot (`crear` els torna a posar, mateixes notes). **Un Torn dins d'un Parc NO canvia de Parc** (`supabase/22_parc_admins.sql`: només un Torn Lliure pot triar-ne un — «Triar el Parc» —, o un **admin de Parc**, `gym_admins` + `es_admin_parc`, preparat per al futur, de moment buit; el 22 també recrea `parc_ranking`, el 21 ja no cal). **Rànquing**: el detall del podi surt en **tocar el podi**; la llista mostra del 4 al 10 i, si quedes més avall, «···» + **la teva posició i les 2 següents**, i «··· N més» al final. Dins del Torn, **la teva fila en blau** (fons blau suau, avatar blau, nom blau). **Pàgina del Torn = TOTS els teus Torns**, agrupats per Parc (cada Parc un cop); amb més d'un, **plegats** (nom + membres + chevron) i es despleguen tocant-los; el de `?id=` surt obert. «Canviar el Parc» (admins) és dins de cada Torn. A Fit, **tots els Torns en UNA barra** (trossos separats per una ratlla, scroll lateral si no hi caben, + al final). Torn de prova **«Tardes»** a La Guarida: Nil (admin), Clara, Pol (test5–7@oponex.test)
- 🛡️ **Guàrdia (27/11/2026, idea de Pau)** — grups d'opositors que entrenen junts; amb un sol mòbil es cronometren les marques dels companys. `supabase/13_guardies.sql` (⚠️ **Pau l'ha d'executar**): `guardies`, `guardia_members`, `mark_inbox` + funcions `guardia_crear/unir/sortir/membres`, `marca_enviar/resoldre`, `marques_pendents` (tot comprova que compartiu Guàrdia; màx. 5 Guàrdies per usuari, 30 membres, 100 marques enviades/dia). **Ningú escriu a les dades d'un altre**: la marca va a la SAFATA del company i ell l'accepta (entra amb id `inbox:<id>` → no es duplica; camp `by` = qui l'ha cronometrat, a l'historial «crono: Joan»). UI: `app/(tabs)/fit/guardia.tsx` (`?id=` una Guàrdia; `?add=1` crear/entrar amb codi; codi de 6 per convidar, membres, sortir amb 2 tocs), a Fit **«Crea la teva Guàrdia»** si no en tens i, si en tens, **una fila per Guàrdia amb el seu nom i membres + botó + per una altra** (icona `IconUsersGroup`; Pau 27/11), avís + finestra `PendingMarks.tsx`, selector «Marca de» (`MemberSelect.tsx`) al resultat del cronòmetre → ENVIAR MARCA. Servei: `features/fit/services/guardia.ts`. **Barem del company** (`supabase/14_guardia_barem.sql`): `guardia_membres` retorna `barem` (Dones/Resta, del gènere del perfil; només el barem i només a la Guàrdia) → el crono calcula la nota d'un company amb el SEU barem. **El barem NO es mostra enlloc** (Pau: dada interna). **Rànquing de la Guàrdia** (`supabase/15_ranking_guardia.sql`): cada usuari publica NOMÉS el resum de notes a `fit_summary` (global + cada prova, la millor oficial dels últims 15 dies, amb el seu barem; `publishSummary()` en obrir Fit i el Rànquing); `guardia_ranking(id)` només per a membres. La pestanya Rànquing ja és real: pastilla per Guàrdia, posició, nota global (color de medalla) i nota de cada prova; sense nota a part. Botó «Rànquing de la Guàrdia» dins la Guàrdia → `/ranking?guardia=<id>`. «Marca de» amb **diverses Guàrdies: primer es tria la Guàrdia** (pastilles) i després el company; amb una sola, directe; per defecte sempre «Tu». **Codi amagat** (••••••) fins que es toca l'ull. **Admins** (`supabase/16_guardia_admin.sql`, Pau 27/11): n'hi pot haver diversos; un admin canvia el nom (llapis), genera un codi nou (2 tocs), i tocant un membre el fa/treu admin o l'expulsa (2 tocs). Sempre en queda almenys un. **Rànquing v2** (`supabase/17_ranking_comunitat.sql`, Pau 27/11): filtres **Guàrdia o Comunitat** (`comunitat_ranking(barem)`: top 200 + tu) · **Dones / Resta de torn** (per defecte el teu barem; `fit_summary.barem`) · **Totes / cada prova**; a dalt **podi 2·1·3**; es veu la **nota i el temps** (`*_sec`, total amb penalitzacions). Només el **nom d'usuari** (àlies), mai dades personals. 🔜 **Casc de la categoria** al costat de cada membre (quan Pau defineixi les categories amb el seu pare). Pendent: també a Nova marca, cronometrar diversos alhora, acceptar sempre automàticament
- ☁️ **Dades al COMPTE (26/11/2026)** — Pau va entrar amb el seu compte en un altre lloc i no tenia res: marques, Planning, hores i resultats vivien només a AsyncStorage. Ara `src/core/sync/userData.ts` (instal·lat a `app/_layout.tsx`) vigila les escriptures d'AsyncStorage de les claus de l'usuari (`fit:physical`, `fit:barem`, `fit:splitCuts`, `fit:medalSeen`, `fit:splitsTogether`, `fit:physicalExamDate`, `fit:lastGym`, `fit:gyms`, `fit:weeklyPlan*`, `study:hoursLog`, `study:goalHours`, `study:resultsLog`, `study:examDate`) i les puja a `user_data` (`supabase/12_user_data.sql`, ⚠️ **Pau l'ha d'executar**) amb `user_data_put` (guanya la més nova). En entrar (`app/index.tsx`, `signIn`, `signUp`) baixa les del compte (espera màx. 4–6 s). També amb `onAuthStateChange` (INITIAL_SESSION/SIGNED_IN): en web es pot recarregar a /fit sense passar per index. **Verificat amb Supabase real el 26/11: les dades de Pau ja hi són.** **Fusió (27/11)**: si dos llocs canvien la mateixa clau, `fit:physical`, `study:hoursLog`, `study:resultsLog` i `fit:gyms` s'AJUNTEN per `id` amb fusió a 3 bandes (`src/core/sync/merge.ts`, base a `sync:base:<clau>`): no es perd cap marca i les esborrades no tornen; un dispositiu vell amb marques mai pujades les ajunta amb les del compte. La resta de claus: guanya la més nova. Abans de pujar es mira el núvol (si ha canviat, primer s'ajunta). 29 proves amb 2–3 dispositius simulats. Dades d'abans sense amo → les adopta el 1r compte. **Sortir esborra les dades del dispositiu**; si no s'han pogut pujar, queden a `sync:stash:<uid>` i tornen quan aquell compte torna a entrar. 🔴 **Clau nova de l'usuari = afegir-la a `KEYS`/`PREFIXES`**, o no viatjarà. Proves: 21 casos amb Supabase simulat i 2 dispositius
- 🔍 **Validació de TANCAMENT de Fit (26/11/2026)** — 120/120 xifres dels barems contra el PDF (i 0 punts contigu), penalitzacions 10/5/10 s i nota = suma/3 amb mínim 5 confirmades a les bases; 299 comprovacions de lògica (`types.ts`, Planning) i proves al navegador de cronòmetre, Nova marca, edició, historial, barem, gràfics i 320 px. Arreglat:
  1. Cronòmetre: la fletxa enrere des del **resultat** sortia sense avisar i es perdia la marca → ara pregunta («La marca no està desada»).
  2. Cronòmetre: el **botó enrere d'Android** tancava la pantalla fins i tot corrent → `BackHandler`; a iOS no es pot lliscar enrere corrent o amb resultat (`gestureEnabled`).
  3. **Doble toc a GUARDAR** (cronòmetre i Nova marca) desava dues marques → guard `saving`.
  4. Historial: dates en castellà (`formatDate` amb 'es-ES': «5 ene») → 'ca-ES'; i la data es llegia en UTC.
  5. Historial i Nova marca: enrere amb `router.back()` mort si s'hi entra per URL → torna a `/fit`.
  6. Cronòmetre aturat abans d'hora: el nom de l'últim parcial barrejava nom llarg i curts → només curts («Trineu + Tanques + Maniquí + Sprint»).

### 📖 Vocabulari i XULETA de fórmules (30/11/2026, Pau)
- **Vocabulari = surt NOMÉS la paraula, tries la definició.** Les preguntes es GENEREN de les taules `## Vocabulari` del temari amb `supabase/gen_vocabulari.py` → `04_Preguntas_IA/PV/PV<nn>_*.md` (1.144; distractors del mateix `###` i de llargada semblant; fora ⚠️ Annex, comparatives «vs» i les que la definició delata). L'ETL (`etl_preguntes.py`) ja les llegeix (`tipus='vocabulari'`, `origen='glossari'`, `grup`). Es corregeixen AL TEMARI i es tornen a generar.
- `questionsService` filtra SEMPRE per `tipus` (test per defecte; caché pròpia `questions:vocabulari:tN`). `test-run?mode=vocabulari`: corregeix al moment com el test, però **NO es desa a `study:resultsLog`** (ni nota, ni temes dominats, ni repàs, ni punts del casc). Les hores sí.
- 🔴 **Pujar el vocabulari a Supabase NOMÉS després de desplegar aquesta app**: la de Netlify no filtra per `tipus` i barrejaria termes amb els tests.
- **Xuleta v2** (`app/xuleta.tsx`): font PRÒPIA `OPOVAULT/Bombers_GENE/01_Temario/_Xuleta.md` (Pau, 30/11: fórmules en **LaTeX** i valors en **taules**, res en línia). `npm run xuleta` (`scripts/build-xuleta.mjs`) valida el LaTeX amb KaTeX (un error atura el build amb la línia) i genera `src/features/study/xuletaData.ts` amb l'HTML i les fórmules ja en **MathML** → l'app no porta KaTeX ni fonts, va sense xarxa. Pintat: `components/xuleta/XuletaDoc.web.tsx` (div) · `XuletaDoc.tsx` (UN WebView, postMessage per a les cites). 3 tipus: Fórmules · Propietats físiques · Unitats i valors (les xifres legals ja no hi són: són als tests). Files `⚑` = no surten al manual 2026 (Annex o el full de Pau), marcades i atenuades. Format del .md explicat a dalt del fitxer.

### 🏛️ Examen oficial (30/11/2026, Pau)
- Les **536** preguntes reals del Banc 2026 (6 convocatòries) són a `questions` amb `origen = 'oficial'`, `tipus = 'test'` i `examen_origen` (ETL: `parse_oficials` a `etl_preguntes.py`, llegeix `02_Examenes/Banc_2026/banc_2026.json`). Fora: les 74 del temari antic (`EXCLOSES.md`), 16 anul·lades pel tribunal i 4 de norma derogada. L'examen 2025 ja NO està reservat (Pau).
- 🔴 El test normal les **exclou** (`.neq('origen','oficial')` a `questionsService`): només surten a l'Examen oficial (`fetchExamQuestions`, ordre original, caché `questions:oficial:<id>`).
- Es juga i **puntua com un simulacre** (`isSim`, es desa `simulacre: true`: mitjana de simulacres i casc). Temps = ritme oficial (1,04 min/pregunta). Avís a la 1a pregunta i al selector: adaptat al temari 2026, N de 105, què s'ha tret.
- **Si una resposta ha canviat amb el manual 2026, compta la d'ara** (Pau). 🔜 Falta revisar les 536 claus contra el temari 2026 (revisades de moment: torniquet, hemorràgies, BLEVE).
- Sense explicació (les oficials no en tenen).

### 🪖 Sistema de PUNTS i CASCOS (30/11/2026, Pau)
Lògica pura a `src/features/rank/rank.ts` (`evaluate`, `ritmeNeeded`), lectura a `useRank.ts`, UI a `rank/components/` (`RankButton` a l'Inici, `RankModal`). Estat a **`rank:state`** (`{ start, level, seen, lastChange }`, a `KEYS` de la sync).
- **Casc GLOBAL**, 5 categories: 🟡 Bomber · 🔴 Caporal · 🔵 Sergent · ⚪ gris Oficial · ⚪ blanc Inspector (`HelmetColors` a `colors.ts`). Tothom comença **Bomber**: només compten els punts des de `start` (el 1r cop que s'obre), no l'historial.
- **PUJAR = NOTA + RITME, sempre els dos**: nota > 6 / 7 / 8 / 9 (estricte) i ritme (mitjana de punts/setm. de les últimes 4) ≥ 100 / 200 / 300 / 400 **rebaixat per la nota**: −12 % per punt per sobre del 6 (`ritmeNeeded`; amb un 10, −48 %). Com menys nota, més pesa el ritme. Nota = (estudi + físic) / 2; estudi = mitjana dels últims 3 simulacres (o 3 tests); físic = `computeGlobalMark`. Sense alguna de les dues → no hi ha nota → Bomber.
- **Punts**: hora d'estudi +4 (sense `source: 'test'`) · tasca del Planning +5 (no `auto` ni Relax) · dia actiu (≥ 30 min, tasca o marca) +5 · test ≥ 10 preguntes +nota (sense sucre ni a mitges) · simulacre +nota×6 · marca oficial +nota×2 (millor de cada prova i dia).
- **Màxims per setmana (dl–dg)** `WEEK_CAP`: 30 h d'estudi · 14 tasques · 30 tests · 3 simulacres · 15 marques. A partir d'aquí no suma.
- **BAIXAR**: nota per sota del mínim del teu casc → baixes **directament** fins al casc que la nota permet (sense marge; igual al mínim es manté). Ritme: només si cau per sota del 60 % del que et cal (`ritmeToKeep`), i com a molt **un casc per SETMANA** (`DOWN_EVERY_DAYS`; Pau: una baixada lenta fa tornar, una de cop fa abandonar). Si el ritme s'hi acosta (< 125 % del mínim), el modal ho diu en NEUTRE: «Per mantenir el casc… et cal un ritme de X».
- Traducció (setmana tipus): fluix 6 h + 5 tests ≈ 95 · normal 15 h + 10 tests + 3 entrenos ≈ 230 · fort 30 h + 25 tests + simulacre + 5 entrenos ≈ 520.
- UI: icona del casc a la cantonada del hero de l'Inici → `RankModal` (on ets, nota i ritme que et cal amb la teva nota, punts per tipus, com funciona, cascos). Ascens → `CelebrationOverlay` «NOU CASC» un cop (`seen`). Perfil: casc del color + rang en petit sota el nom.
- **Sync**: `rank:state` té fusió pròpia (`mergeRank` a `core/sync/merge.ts`): guanya el `start` més antic. Sense això, un dispositiu nou creava «Bomber des d'avui» abans de baixar el compte i, per ser el més nou, trepitjava el casc real.
- La celebració d'ascens va dins un `Modal` (dins la fila del hero quedava retallada) + vibració d'èxit en natiu.
- 💡 **PROPOSTA APARCADA — llindars de ritme DINÀMICS** (Pau, 30/11/2026: «quan l'app ja estigui en funcionament»). Amb **< 100 opositors actius**, llindars fixos (els d'ara). A partir de **100**, el ritme BASE de cada casc = percentil del ritme de la comunitat de les últimes 4 setmanes: **Caporal p40 · Sergent p65 · Oficial p85 · Inspector p95**. La nota mínima NO canvia mai (6/7/8/9) i el descompte per nota s'aplica igual. Cal: publicar el ritme de cada usuari a Supabase (p. ex. columna a `fit_summary`) + una funció SQL que torni els percentils; `evaluate` ja rep els llindars de `RANKS` (passar-los com a paràmetre).
- **PUNTS D'AVUI a la caixa AVUI de l'Inici** (10/12/2026, Pau — substitueix la flama de la ratxa: massa KPI): «11 / 33 pts» + barra daurada. Reals = `RankView.todayPoints` (els mateixos `pointEvents`, data = avui). Possibles = `planPotential` (Planning d'avui sencer): dia actiu +5 · cada tasca +5 · estudi h×4 · entreno = nota actual de cada prova ×2 (sense marca, 5) · simulacre teòric = mitjana de simulacres ×6. Els tests dins d'una tasca d'estudi no sumen al possible. Es pot passar del possible. Sense res planificat, només els reals. Tocar → `RankModal`. Color daurat (no el del casc: el Caporal és vermell i la regla de no alarmar ho prohibeix).
- **RankModal (10/12/2026, Pau)**: a dalt, casc actual (petit) → **PRÒXIM casc** (gran); la taula de cascos i «com es guanyen punts» van darrere el botó **«Cascos i punts»** de la capçalera (vista dins el mateix modal, ‹ per tornar).
- **Enhorabona per tasca (10/12/2026, Pau)**: marcar QUALSEVOL tasca del Planning (`usePlanTicks.markDone`) treu `TaskDoneToast` (1,4 s, centre): tick del color de la tasca + «Ben fet!» + «+N pts» (tasca +5, estudi + h×4). Si la tasca tanca el dia, surt només «DIA COMPLET!».
- **Caixes Estudi / Entrenament de l'Inici** (10/12/2026, Pau, provisional «de moment»): opció **G** = caixa normal + **franja del títol** del color del mòdul (títol centrat, en fosc). Colors a `src/core/theme/moduleTint.ts` (`cardTheme`, `HOME_CARD_TINT` = D · F · G; mostres A–F a `App/.design/caixes_mostres.html`). `homeCardStyles` ara és una funció del tema.
- 🔜 Casc al costat de cada membre al Rànquing.
