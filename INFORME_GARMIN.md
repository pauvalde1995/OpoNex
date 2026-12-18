# Opovers — Informe del cronómetro para Garmin

Fecha: 18/12/2026 · Autor: Pau (dueño de la app)

## 1. Resumen

Se busca una **app de reloj Garmin (Connect IQ)** que cronometre las tres pruebas físicas de Bombers de la Generalitat de Catalunya, **tramo a tramo**, y entregue cada marca a la app móvil **Opovers** en el mismo formato que ya usa su cronómetro (`ScoreEntry`, sección 5). Así la marca entra en el historial, la nota y los gráficos sin cambiar nada más.

Opovers (antes OpoNex) es una app Android para opositores a Bombers. Tiene dos partes:
- **Estudi**: tests y temario del examen teórico (30/01/2027).
- **Fit**: registro de la prueba física, nota según el baremo oficial, gráficos, rankings y grupos de entrenamiento ("Torn") donde un compañero te cronometra.

La interfaz está en **catalán**; el código, en inglés; los comentarios, en español/catalán.

El cronómetro del móvil ya existe y se diseñó como "paso previo a una app de reloj": el reloj debe reproducir el mismo flujo y producir el mismo objeto de datos.

## 2. La app en grande

| Pieza | Detalle |
| --- | --- |
| Frontend | React Native + Expo SDK 54 (expo-router v6, RN 0.81), TypeScript |
| Plataforma | Android (target API 36). Solo se distribuye como APK (EAS, perfil `preview`) |
| Backend | Supabase: Postgres + Auth + RLS, plan Free |
| Datos locales | AsyncStorage; funciona sin red |
| Sincronización | Tabla `user_data` (una fila por usuario y clave, valor JSON en texto) |

Ficheros relevantes (repo, carpeta `App/`):
- `App/app/stopwatch.tsx` — la pantalla del cronómetro (~870 líneas).
- `App/src/features/fit/types.ts` — pruebas, tramos, baremos, penalizaciones, tipo `ScoreEntry`.
- `App/src/features/fit/scores.ts` — `appendEntries()`, guarda una marca.
- `App/src/features/fit/services/guardia.ts` — `sendMark()`, envía una marca a un compañero.
- `App/src/core/sync/userData.ts` — sincronización AsyncStorage ↔ Supabase.
- `supabase/12_user_data.sql`, `supabase/13_guardies.sql` — tablas `user_data` y `mark_inbox`.
- `App/modules/timer-notification` — módulo nativo propio en Kotlin (ejemplo de que la app ya admite código nativo).

## 3. Las pruebas físicas y sus tramos

Bases 81/26, anexo 3. Tres simulaciones cronometradas, siempre en este orden. Cada una registra **tiempo total + número de penalizaciones**.

| Clave (`ExerciseKey`) | Prueba | Penalización | Nº tramos | Mínimo creíble |
| --- | --- | --- | --- | --- |
| `vegetacio` | Incendi de vegetació | +10 s | 3 | 2:30 |
| `estructural` | Incendi estructural (chaleco de 10 kg) | +5 s | 6 | 1:00 |
| `aquatic` | Rescat aquàtic | +10 s | 6 | 1:45 |

El **mínimo creíble** impide guardar una prueba entera con un tiempo imposible (crono parado por error). Se compara con el tiempo de crono **sin** penalizaciones.

### Tramos oficiales (`EXERCISE_TRAMS`)

Son la unidad mínima: **ningún parcial parte un tramo**. Se guarda el **índice** (0, 1, 2…).

| Prueba | Índice | Tramo (nombre oficial) | Nombre corto (UI) |
| --- | --- | --- | --- |
| vegetacio | 0 | Fase 1 · 8 rectes + 16 llançaments (pilota 6 kg) | Tram 1 |
| vegetacio | 1 | Fase 2 · 10 rectes + 20 llançaments | Tram 2 |
| vegetacio | 2 | Fase 3 · 12 rectes + 24 llançaments | Tram 3 |
| estructural | 0 | Discos + barra + calaix | Discos |
| estructural | 1 | Pesos russos + barra + calaix | Pesos russos |
| estructural | 2 | Trineu · estirar i empènyer 10 m (anada i tornada) | Trineu |
| estructural | 3 | Tanques en C | Tanques |
| estructural | 4 | Maniquí 18 m | Maniquí |
| estructural | 5 | Sprint 9 m | Sprint |
| aquatic | 0 | Entrada segura | Entrada |
| aquatic | 1 | Apnea 15 m | Apnea |
| aquatic | 2 | Flotació 30 s | Flotació |
| aquatic | 3 | Estil lliure · 2 trams | Estil lliure |
| aquatic | 4 | Crol de salvament 25 m | Crol |
| aquatic | 5 | Remolc del maniquí 25 m | Remolc |

### Agrupación del usuario ("cortes")

Cada usuario decide **entre qué tramos pulsa "Parcial"**. Se guarda en la clave `fit:splitCuts`:

```ts
type Cuts = Record<ExerciseKey, boolean[]>;
// cuts[k][i] === true  →  hay parcial nuevo DESPUÉS del tramo i
// longitud = nº de tramos − 1
const DEFAULT_CUTS = {
  vegetacio:   [true, true],                     // 3 parciales
  estructural: [true, true, true, true, false],  // 5 parciales: Maniquí + Sprint juntos
  aquatic:     [false, true, true, true, true],  // 5 parciales: Entrada + Apnea juntos
};
```

Los parciales resultantes se calculan con `groupsOf(k, cuts)` → `{ from, to, label }[]`. Etiqueta de un grupo de varios tramos = nombres cortos unidos con " + " (ej. "Maniquí + Sprint").

### Nota (no la necesita el reloj, pero puede mostrarla)

- La nota **no se guarda**: se deriva de `timeSec + penalties × penaltySec` contra el baremo.
- Dos baremos: `dones` (mujeres) y `resta` (resto de personas). Clave `fit:barem`.
- Cada valor = tiempo **máximo (incluido)** para esa nota. Índice 0 → 10 puntos, 1 → 9,5 … 19 → 0,5. Por encima del último, 0.
- Nota de la prueba física = media de las tres pruebas, mínimo 5 para aprobar.
- En Estructural, sin chaleco (`vest: false`) no hay nota oficial.

```ts
const BAREM_TABLES = {
  vegetacio: {
    dones: ["3'56","4'12","4'23","4'29","4'35","4'41","4'47","4'53","4'59","5'05",
            "5'11","5'17","5'23","5'29","5'35","5'41","5'47","5'53","5'59","6'05"],
    resta: ["3'20","3'36","3'47","3'53","3'59","4'05","4'11","4'17","4'23","4'29",
            "4'35","4'41","4'47","4'53","4'59","5'05","5'11","5'17","5'23","5'29"],
  },
  estructural: {
    dones: ["2'08","2'24","2'35","2'41","2'47","2'53","2'59","3'05","3'11","3'17",
            "3'23","3'29","3'35","3'41","3'47","3'53","3'59","4'05","4'11","4'17"],
    resta: ["1'26","1'42","1'53","1'59","2'05","2'11","2'17","2'23","2'29","2'35",
            "2'41","2'47","2'53","2'59","3'05","3'11","3'17","3'23","3'29","3'35"],
  },
  aquatic: {
    dones: ["2'32","2'48","2'59","3'05","3'11","3'17","3'23","3'29","3'35","3'41",
            "3'47","3'53","3'59","4'05","4'11","4'17","4'23","4'29","4'35","4'41"],
    resta: ["2'08","2'24","2'35","2'41","2'47","2'53","2'59","3'05","3'11","3'17",
            "3'23","3'29","3'35","3'41","3'47","3'53","3'59","4'05","4'11","4'17"],
  },
};
// notas por índice: 10, 9.5, 9, 8.5, … 0.5
```

## 4. Cómo funciona hoy el cronómetro del móvil

Estados de la pantalla: `ready → armed → running → done`.

1. **ready**: elegir prueba (Vegetació / Estructural / Aquàtic), ver y editar la agrupación de parciales (juntar/separar tramos), elegir modo: **prueba entera** o **solo algunos parciales**. En Estructural, marcar chaleco sí/no.
2. **armed**: reloj a 0:00 esperando COMENÇA.
3. **running**: reloj grande `m:ss,d`, barras de fases con la fase en curso y parciales cerrados. Botones:
   - **Parcial**: cierra la fase en curso y pasa a la siguiente (en la última fase se desactiva).
   - **Penalització +1 / −1**.
   - **ATURA**: para (cierra la última fase).
   - **Reset**: vuelve a 0:00; corriendo, pide dos toques.
4. **done**: resultado con tiempo total, desglose, parciales, nota, tipo (entreno / simulacro) y gimnasio. Solo dos salidas: **Descartar** (dos toques) o **GUARDAR MARCA**.

### Reglas que el reloj debe respetar

- **Tiempo por timestamps, nunca contando ticks.** Se guarda el instante de inicio y el de cada Parcial; el intervalo (100 ms) solo repinta. Correcto aunque la pantalla se bloquee.
- **Redondeo al segundo del ACUMULADO, y luego se resta.** El tribunal registra minutos y segundos. `parcial_i = round(acumulado_i) − round(acumulado_{i−1})`. Así la suma de parciales es exactamente el total (redondear cada fase por separado daba ±1 s).
- **Solo total**: COMENÇA → ATURA sin pulsar Parcial = marca **sin** `splits` (no se asigna todo a la fase 1).
- **Parar antes del último Parcial**: el último trozo cubre **todos** los tramos que faltaban (ej. "2 + 3"), no solo el siguiente.
- **Penalizaciones** en cualquier momento; se guardan como número, no como segundos.
- **Correcciones antes de guardar**: ±1 s al total (máx. ±15 s, para un toque tardío); el ajuste va al **último parcial** para que la suma cuadre. Cualquier parcial se puede eliminar → se guarda con `sec: null`.
- **Modo "solo parciales" (con descanso)**: se eligen uno o varios parciales; cada uno se cronometra por separado y el reloj vuelve a 0:00 entre ellos. Se guarda con `partial: true, rested: true`, sin nota. `timeSec` = suma de los parciales hechos.
- **Validación**: prueba entera por debajo del mínimo creíble → no se deja guardar.
- **Cronometrar a un compañero**: se elige a alguien del grupo ("Torn") y la marca va a su bandeja (`mark_inbox`) en vez de a tu historial; la nota usa el baremo del compañero.
- **El estado no se persiste a mitad de prueba** en el móvil (si la app muere, se pierde). En el reloj **convendría** guardarlo.
- Pantalla siempre encendida mientras corre; vibración en cada acción.

## 5. Modelo de datos de una marca

```ts
type ScoreEntry = {
  id: string;          // único; hoy Date.now().toString()
  timeSec: number;     // tiempo de crono en segundos ENTEROS, SIN penalizaciones
  penalties: number;   // número de penalizaciones
  date: string;        // 'YYYY-MM-DD'
  place: string;       // gimnasio (texto libre)
  type: 'training' | 'simulacro';
  splits?: { to: number; sec: number | null }[];  // parciales (ver abajo); ausente si no hay
  vest?: boolean;      // solo estructural: con chaleco de 10 kg (ausente = sí)
  partial?: boolean;   // solo parciales, sin prueba entera: no tiene nota
  rested?: boolean;    // parciales hechos con descanso entre ellos (solo con partial)
  by?: string;         // alias del compañero que cronometró
};
```

**Parciales**: cada uno dice **hasta qué tramo llega** (`to`, índice de la tabla de tramos) y cuántos segundos duró **él solo** (`sec`, no acumulado). Siempre suman `timeSec`. Como guardan `to` y no la posición, se comparan marcas con agrupaciones distintas en sus fronteras comunes. Un parcial eliminado o no medido = `sec: null`. Solo se incluye `splits` si hay al menos un `sec` no nulo.

Ejemplo (valores inventados): Estructural, agrupación por defecto, 2:05 de crono y una penalización.

```json
{
  "id": "1766050000000",
  "timeSec": 125,
  "penalties": 1,
  "date": "2026-12-18",
  "place": "Parc de Bombers de Sabadell",
  "type": "training",
  "vest": true,
  "splits": [
    { "to": 0, "sec": 22 },
    { "to": 1, "sec": 24 },
    { "to": 2, "sec": 31 },
    { "to": 3, "sec": 19 },
    { "to": 5, "sec": 29 }
  ]
}
```

El último parcial (`to: 5`) junta Maniquí (4) y Sprint (5). Tiempo final = 125 + 1 × 5 = 130 s (2:10).

### Dónde se guarda

- **Móvil**: AsyncStorage, clave `fit:physical` → `{ vegetacio: ScoreEntry[], estructural: ScoreEntry[], aquatic: ScoreEntry[] }`, de la más nueva a la más vieja.
- **Nube**: Supabase, tabla `user_data`, fila `(user_id, 'fit:physical')`, mismo JSON como texto. Si dos dispositivos cambian la lista, se juntan por `id`.

```sql
create table user_data (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key        text not null,
  value      text,               -- JSON, máx. 2 MB
  updated_at timestamptz not null,
  primary key (user_id, key)
);  -- RLS: cada usuario solo ve lo suyo
```

- **Marcas para un compañero**: tabla `mark_inbox`; el destinatario acepta o rechaza desde la app.

```sql
create table mark_inbox (
  id          uuid primary key default gen_random_uuid(),
  from_user   uuid not null references auth.users(id),
  to_user     uuid not null references auth.users(id),
  guardia_id  uuid references guardies(id),
  exercise    text not null,   -- 'vegetacio' | 'estructural' | 'aquatic'
  entry       jsonb not null,  -- ScoreEntry, máx. 4000 bytes
  status      text not null default 'pending',  -- pending | accepted | rejected
  created_at  timestamptz not null default now(),
  resolved_at timestamptz
);
```

- **Otras claves útiles para el reloj**: `fit:splitCuts` (cortes), `fit:barem` (`'dones' | 'resta'`), `fit:lastGym` (último gimnasio).

## 6. Propuesta de integración con Garmin

Propuesta abierta: el desarrollador decide los detalles.

```
[Reloj Garmin: app Connect IQ, crono por tramos]
        │  makeWebRequest (vía Bluetooth)
        ▼
[Garmin Connect en el móvil: puente]
        │  HTTPS
        ▼
[Supabase: tabla nueva watch_inbox, marca pendiente]
        │  al abrir la app
        ▼
[App Opovers: valida + appendEntries → historial y nota]

Opción B (alternativa): Reloj ⇄ App Opovers directamente con el Connect IQ Mobile SDK (módulo nativo).
```

### En el reloj
- Pantalla 1: elegir prueba (3 opciones) y, en Estructural, chaleco sí/no.
- Pantalla 2: crono `m:ss,d`, nombre corto del parcial en curso, número de parcial ("2/5"), penalizaciones.
- Botones (según modelo): START = empezar/parar · LAP = Parcial · otro botón = +1 penalización · menú para −1.
- Al parar: resumen (total, parciales, penalizaciones, tiempo final) y Guardar / Descartar.
- Vibración en cada Parcial y al parar (durante la prueba no se mira la pantalla).
- Guardar el estado durante la prueba por si la app se cierra.
- Necesita del usuario: sus **cortes** (`fit:splitCuts`) para saber cuántos parciales hay y cómo se llaman. Opcional: baremo (para mostrar nota) y gimnasio habitual.

### Cómo llega la marca a la app

| Opción | Cómo | A favor | En contra |
| --- | --- | --- | --- |
| **A. Bandeja en Supabase (recomendada)** | El reloj hace `makeWebRequest` a una tabla nueva tipo `watch_inbox`; la app la importa al abrirse | Sin código nativo en la app; funciona con Opovers cerrada | Hay que vincular reloj y cuenta (código de emparejamiento o token) |
| B. Mensajería directa | Connect IQ Mobile SDK para Android como módulo nativo de Expo | Sin servidor; puede enviar los cortes al reloj | Módulo nativo que mantener; la app tiene que estar disponible |
| C. Actividad FIT en Garmin Connect | Guardar la prueba como actividad con laps | El usuario la ve con pulso en Garmin Connect | Leerla desde Opovers exige la API de empresas de Garmin: mejor como extra |

A y C se pueden combinar.

### Lo que haría Pau en la app
- Migración SQL con la tabla de bandeja (patrón de `mark_inbox`: `exercise`, `entry` jsonb, límite de tamaño, RLS) y la vinculación reloj ↔ cuenta.
- Importar al abrir: validar con las mismas reglas (mínimo creíble, parciales que suman el total) y añadir con `appendEntries`.
- Pantalla para vincular el reloj.

## 7. Preguntas abiertas

1. ¿Qué modelos de Garmin se soportan primero? (botones, táctil, versión mínima de Connect IQ)
2. ¿Vía A (bandeja en Supabase) o B (mensajería directa)? ¿Se añade C (actividad FIT con pulso)?
3. ¿Cómo se vincula el reloj con la cuenta: código de 6 dígitos en la app, QR o ajustes de la app en Garmin Connect?
4. ¿La v1 incluye el modo "solo parciales con descanso" y cronometrar a un compañero, o solo la prueba entera?
5. ¿Aquàtic en el reloj? En el agua la pantalla táctil no sirve y los botones cuestan; quizá la cronometra un compañero desde fuera.

**Siguiente paso**: el desarrollador revisa este documento y `App/app/stopwatch.tsx` + `App/src/features/fit/types.ts`; se acuerdan las respuestas y Pau prepara la tabla en Supabase.
