# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

App móvil para el mundo de la oposición en España. Fase inicial Bomberos para captar opositores, con visión de marketplace de academias y gimnasios.

## Comandos

Todo el código vive en `App/` — hay que `cd App` antes de cualquier comando.

```bash
cd App
npm run web          # Metro + abre Chrome en http://localhost:8081 (macOS: open -a 'Google Chrome')
npm start            # Metro para iOS/Android (expo start)
npm run android      # build nativo local (expo run:android)
npm run ios          # build nativo local (expo run:ios)
npm run lint         # ESLint (expo lint)
npm run type-check   # tsc --noEmit
npm run xuleta       # regenera la xuleta de fórmules (scripts/build-xuleta.mjs)
npx eas build -p android --profile preview   # APK (eas.json; és l'única via de distribució)
```

No hay tests configurados: verificar con `type-check` + `lint`.

## Arquitectura en grande
- **Rutas** (`App/app/`, expo-router con typed routes): grupos `(auth)`, `(onboarding)`, `(tabs)`; pantallas a pantalla completa en la raíz (`test-run.tsx` sirve test **y** simulacre vía `?mode=`, `tema.tsx`, `stopwatch.tsx`, `focus.tsx`, `xuleta.tsx`). `app/index.tsx` decide el arranque.
- **Lógica** en `App/src/features/<x>/` (auth, fit, study, rank, onboarding, legal); infra compartida en `App/src/core/` — `supabase/` (cliente), `sync/` (sincronización AsyncStorage ↔ tabla `user_data`), `theme/`. Alias `@/` → `src/`, `@app/` → `app/`.
- **Datos**: local primero (AsyncStorage + caché offline del banco) y Supabase como backend. Una clave nueva que deba viajar al compte se añade a `KEYS` en `src/core/sync/userData.ts` (y a `MERGERS` si es una lista).
- **Supabase** (`supabase/`): migraciones numeradas `01_…` a `26_…`, idempotentes, que **Pau pega a mano en el SQL Editor** en orden — no hay CLI de migraciones. ETL en Python (`etl_preguntes.py`, `etl_temari.py`, `gen_vocabulari.py`) con `service_role`, solo en local.
- **Interruptores de build** — revisar antes de compilar: `STUDY_ONLY`, `ALLOW_PAST_PLANNING` y `SHOW_OFICIAL` (`src/core/config.ts`; `SHOW_OFICIAL = false` hasta acabar la revisión de claves, ver `OPOVAULT/Bombers_GENE/02_Examenes/Banc_2026/REVISIO_CLAUS.md`), `DEV_START` (`app/index.tsx`), `TIME_SCALE` (`src/features/study/session.ts`). Valores correctos en `App/CLAUDE.md`. **`App/CLAUDE.md` es la guía detallada** de la app (reglas de diseño, toggles de dev que hay que resetear antes de ship, arquitectura, estado). Léelo antes de tocar código.

## Segmentos
OpoNex Fit — tracking físico + rankings tipo Strava (modo oscuro, naranja `#E8651A`)
OpoNex Study — seguimiento de horas y temario (modo oscuro compartido, teal `#00D4A8`)
OpoNex Connect — marketplace (futuro) para integrar academias y gimnasios

## Stack
- Frontend: React Native + Expo SDK 54 (expo-router v6, RN 0.81, Reanimated 4) — Android target API 36
- Backend: **Supabase** (Postgres + Auth + RLS), plan Free — ver `supabase/README.md`
- Pagos (planeado): Stripe

## Convenciones
- **Interfaz en CATALÀ** — toda la app (Bombers de la Generalitat). 🔄 10/12/2026 (Pau): **no habrá selector de idioma**; cada oposición se adapta al idioma que pida su convocatoria (p. ej. una estatal, en castellano). Al abrir la segunda oposición, extraer las cadenas para poder servir otro idioma
- Código en inglés, comentarios en español
- Arquitectura modular desde el inicio

## Estado (01/12/2026)
Fase 1 MVP. **El estado vivo está en `App/CLAUDE.md`**; aquí solo lo que no cambia cada semana.
- 📱 Distribució: **només APK** (EAS, perfil `preview`). Netlify ja no s'usa.
- 🔄 Prioritat: **el FÍSIC** (gir del 18/11/2026). L'Estudi està complet però no és el focus.
- 🔴 Supabase Free es pausa als 7 dies sense activitat → `supabase/ping.sh` cada 2 dies + caché al dispositiu.

## Documentos archivados
`_arxiu/` (raíz) y `OPOVAULT/_Meta/_Arxiu/` guardan documentos de estado/plan superados (sept. 2026 y antes). No usarlos como fuente: si algo contradice a `App/CLAUDE.md`, **manda `App/CLAUDE.md`**.

## Datos del examen oficial
- 🗓️ **Examen: 30 de gener de 2027** — alimenta el compte enrere de l'Inici (`app/(tabs)/index.tsx`).
- 🔴 **Format de les bases 81/26** (`OPOVAULT/bases_81_26.pdf`): **70 preguntes + 7 de reserva en 80 minuts** (1,04 min/pregunta). **Penalitza**: cada error resta ¼; els blancs no puntuen. La app aplica `Q = (A − E/4) × 10 / N` (el 5 de la app = el 4 oficial) → **aprovar exige un 60 % d'encerts**.
- **Temari 2026: 34 temes en 9 blocs (A–I)**, numeració diferent de l'antiga (el T8 era Física, ara és Teoria del foc). Font de veritat: `01_Temario/_Index_Temari.md`. 13 temes sense històric d'examen (5, 16, 17, 18, 20, 21, 22, 25, 26, 29, 30, 31, 33): surten com *"sense històric"*, no 0 %.
- **«Què cau més»** (estadístiques d'exàmens passats) **tret de la app** el 01/12/2026 (Pau). La font era `OPOVAULT/Bombers_GENE/02_Examenes/Banc_2026/banc_2026.json`; el codi (`examStats.ts`) és recuperable del commit `a32321e`.
- **Examen oficial a la app**: el mateix JSON, via `supabase/etl_preguntes.py` (`parse_oficials`). De 630 preguntes en queden 536: fora les que no entren al temari 2026, les anul·lades pel tribunal i les de normes derogades. Si la resposta ha canviat, compta la d'ara.
