# OPONEX — Banco de preguntas: documento de diseño

Diseño cerrado del banco de preguntas de test para Bombers Generalitat de
Catalunya. Este documento recoge las decisiones acordadas y los artefactos
listos para entregar a Claude Code. **El diseño se cierra aquí; la
ejecución (montar el script) la hace Claude Code a partir de este
documento.**

Estado: en progreso. Pendiente de cerrar: prompt de generación y encargo
final a Claude Code.

---

## 1. Decisiones cerradas

1. **Fuentes.** Las preguntas de exámenes oficiales provienen del portal
   abierto de la Generalitat (dataset de datos abiertos de enunciados de
   exámenes). Pueden usarse como contenido en el banco **y** como
   referencia de estilo/dificultad para el generador.
   - Pendiente al ejecutar: comprobar la licencia exacta del dataset e
     incluir la atribución que exija en la app.
   - No es asesoramiento legal; para un producto comercial, conviene una
     consulta a un profesional sobre la licencia concreta.
   - Los simulacros de academias privadas quedan **fuera** del banco.

2. **Formato de examen.** Tipo test de opción única (una sola respuesta
   correcta). Es preparación central para esta oposición, no periférica.

3. **Almacenamiento.** Postgres vía Supabase desde el inicio. La revisión
   manual de preguntas se hace en el Table Editor de Supabase.

4. **Modelo de datos.** Una sola tabla `questions`, una fila por pregunta.
   Las opciones van inline en una columna JSONB como array de objetos. El
   ciclo de vida (pendiente → aprobada → rechazada) se gestiona con una
   columna `status`, no con tablas separadas.

5. **Anclaje al temario.** Cada pregunta se ancla por `tema_numero` (tema
   oficial 1–32, ancla canónica) y arrastra `bloc` (1–13, agrupación
   interna de OPONEX, derivada del tema).

6. **Identificación de convocatoria.** `examen_origen` guarda el código
   completo (p. ej. `81/19.1` = primera convocatoria de 2019). `anio`
   guarda el año como entero, derivado, solo para filtrar y ordenar por
   recencia. *(La columna se llamaba `convocatoria`; se eliminó del JSON el
   08/07 por ser 100% idéntica a `examen_origen`.)*

7. **Cita obligatoria para IA.** Toda pregunta generada por IA debe citar
   su fuente del temario y traer explicación. Se fuerza en la base de datos
   con un CHECK, además de validarse en el pipeline.

8. **Reportes de usuarios.** Los usuarios reportan problemas en preguntas
   desde la app; los reportes se guardan en una tabla `reports` ligada a
   `questions`, revisable en el Table Editor. (Email como añadido opcional
   más adelante, no como mecanismo principal.)

---

## 2. Schema SQL

### Tabla `questions`

```sql
create table questions (
  id             uuid primary key default gen_random_uuid(),
  origen         text not null check (origen in ('oficial', 'ia')),
  tema_numero    int  not null check (tema_numero between 1 and 32),
  bloc           int  not null check (bloc between 1 and 13),
  enunciado      text not null,
  opciones       jsonb not null,
  explicacion    text,
  cita_fuente    text,
  anio           int,
  status         text not null default 'pending'
                   check (status in ('pending', 'approved', 'rejected')),

  -- Estado del CONTENIDO (≠ status, que es el ciclo de vida de revisión).
  -- Decisión del usuario 09/07/2026 (V-08): una pregunta oficial puede ser
  -- válida el día del examen y obsoleta hoy.
  --   valida         → se puede generar en tests
  --   anulada        → anulada por el tribunal (sin respuesta correcta)
  --   norma_derogada → cita una norma ya derogada; la respuesta puede no ser vigente
  -- Las dos últimas SE EXCLUYEN de la generación pero SÍ cuentan para las
  -- estadísticas de clasificación (nº preg./tema, tema más preguntado…).
  estado_contenido text not null default 'valida'
                   check (estado_contenido in ('valida', 'anulada', 'norma_derogada')),

  validez_legal  date,
  created_at     timestamptz not null default now(),

  constraint ia_requiere_cita_y_explicacion check (
    origen <> 'ia' or (
      cita_fuente is not null and cita_fuente <> '' and
      explicacion is not null and explicacion <> ''
    )
  ),
  -- Sin respuesta correcta ⇒ no puede estar marcada como válida
  constraint anulada_sin_correcta check (
    estado_contenido <> 'valida' or opciones @> '[{"correcta": true}]'::jsonb
  )
);

create index idx_questions_tema   on questions (tema_numero);
create index idx_questions_status on questions (status);
create index idx_questions_origen on questions (origen);
create index idx_questions_anio   on questions (anio);
create index idx_questions_estado on questions (estado_contenido);

-- Fuente ÚNICA de preguntas generables. Usar siempre esta vista, nunca `questions`
-- directamente, para no servir preguntas anuladas ni de norma derogada.
create view questions_generables as
  select * from questions
  where estado_contenido = 'valida'
    and status = 'approved';
```

⚠️ **Deriva schema ↔ datos (a reconciliar en la migración):**
- El JSON/CSV tiene `anulada` (bool) **y** `estat`. En SQL sobra el bool: `anulada` es
  exactamente `estado_contenido = 'anulada'` (invariante verificada el 09/07 sobre las
  525 filas). **No portar `anulada` a Supabase.**
- `convocatoria` se **eliminó** del JSON el 08/07 (era 100% idéntico a `examen_origen`).
  Se quita también del schema; usar `examen_origen`.
- El JSON usa `estat` (catalán) y el schema `estado_contenido` (castellano, para no
  colisionar con `status`). Mapear en el ETL.
- ⚠️ `estado_contenido` es **monovalente**: hoy ninguna pregunta es a la vez `anulada` y
  de norma derogada. Si algún día lo fuera, habría que pasar a flags separados.

### Formato de la columna `opciones` (JSONB)

Array de objetos. Cada objeto: `texto`, `correcta` (bool), `explicacion`
(por qué esa opción es correcta o por qué es un distractor incorrecto).

```json
[
  { "texto": "Pascal",     "correcta": false, "explicacion": "Trata la transmisión de presión, no la salida por un orificio." },
  { "texto": "Arquímedes", "correcta": false, "explicacion": "Describe la flotación, no la velocidad de salida." },
  { "texto": "Bernoulli",  "correcta": false, "explicacion": "Relaciona presión y velocidad, pero el caso es Torricelli." },
  { "texto": "Torricelli", "correcta": true,  "explicacion": "Da la velocidad de salida de un fluido por un orificio." }
]
```

Reglas que el CHECK de SQL **no** puede vigilar y que recaen en el pipeline
(comprobaciones automáticas del script):
- Exactamente una opción con `"correcta": true`.
- Cada opción de una pregunta de IA trae su `explicacion`.

### Tabla `reports`

```sql
create table reports (
  id           uuid primary key default gen_random_uuid(),
  question_id  uuid not null references questions(id),
  motivo       text not null,
  comentario   text,
  user_id      uuid,
  status       text not null default 'open'
                 check (status in ('open', 'reviewed', 'dismissed')),
  created_at   timestamptz not null default now()
);

create index idx_reports_question on reports (question_id);
create index idx_reports_status   on reports (status);
```

Decisiones abiertas sobre reportes (a resolver al construir la lógica de la
app, no ahora):
- **Auto-retiro por umbral**: ¿una pregunta muy reportada pasa sola a
  `pending`/cuarentena hasta revisarla, o se queda viva hasta decidir?
  Término medio: umbral alto.
- **Lista cerrada de motivos**: definir el conjunto (p. ej. respuesta
  incorrecta / enunciado confuso / ley desactualizada / otro).

---

## 3. Diccionario de columnas (`questions`)

| Columna | Tipo | Para qué |
|---|---|---|
| `id` | uuid | Identificador único. |
| `origen` | text | `'oficial'` o `'ia'`. |
| `tema_numero` | int | Tema oficial 1–32. Ancla canónica al temario. |
| `bloc` | int | Bloc OPONEX 1–13. Derivado del tema, interno. |
| `enunciado` | text | Texto de la pregunta. |
| `opciones` | jsonb | Array de objetos (texto · correcta · explicacion). |
| `explicacion` | text | Por qué la correcta es correcta (global). |
| `cita_fuente` | text | Tema/artículo del temario que justifica la respuesta. |
| `anio` | int · null | Solo oficiales. Año derivado, para filtrar. |
| `examen_origen` | text · null | Solo oficiales. Código completo (p. ej. `81/19.1`). Sustituye a `convocatoria`. |
| `status` | text | **Ciclo de vida de revisión**: `'pending'` / `'approved'` / `'rejected'`. |
| `estado_contenido` | text | **Validez del contenido**: `'valida'` / `'anulada'` / `'norma_derogada'`. Solo `valida` se genera en tests; las otras dos cuentan para estadísticas. Hoy: 507 / 14 / 4. |
| `validez_legal` | date · null | Fecha de la norma citada. Complementa `estado_contenido`: permite **detectar** que una norma ha caducado; `estado_contenido` **registra la decisión** de retirarla. |
| `created_at` | timestamptz | Cuándo se creó la fila. |

> ⚠️ **`status` ≠ `estado_contenido`.** El primero dice si *nosotros* hemos revisado la
> pregunta; el segundo, si el *contenido* sigue siendo válido en el mundo real. Una
> pregunta oficial puede estar `approved` y a la vez `norma_derogada`.
> Vigencia de cada norma citada: [[NORMATIVA]].

---

## 4. Guion de validación previa (modelo sobre el temario)

Validación **previa a generar en volumen**, para comprobar que el modelo
razona con fiabilidad sobre este temario antes de fiarse de las respuestas
que asignará a sus propias preguntas.

Importante: hacer que el modelo "acierte su propia pregunta" no valida nada
(se autocorrige por definición). La validación real usa un examen oficial
del que **tú** conservas la plantilla correcta.

Pasos:
1. Reservar 1 examen oficial completo (de los 7). **No** entra en la BD ni
   como contenido ni como ejemplo de estilo: queda apartado e intacto.
2. Pasar al modelo cada pregunta con sus opciones, **sin** la respuesta
   correcta. El modelo responde anclándose solo en el temario.
3. Comparar sus respuestas con la plantilla oficial (que tú conservas
   oculta).
4. Calcular el % de acierto. Umbral a decidir (p. ej. > 90%):
   - Si pasa → luz verde para generar en volumen.
   - Si no → parar y revisar antes de generar.

Notas:
- Pedir al modelo, además de la letra elegida, su razonamiento y la cita
  del temario en cada respuesta. Convierte el % en diagnóstico (¿falló por
  no entender la pregunta, por temario insuficiente, o por errata en la
  plantilla oficial?).
- Esta validación **no sustituye** al vetado manual de las candidatas
  generadas; lo complementa. Es un filtro de "¿puedo fiarme del modelo
  aquí?" antes de empezar.
- El examen reservado se "gasta" al usarlo así. Con 7 exámenes: 1 para
  validar, 6 como contenido/estilo es un reparto sensato.

---

## 5. Reparto de trabajo

- **Aquí (diseño, en conversación):** schema SQL, tabla `reports`, prompt
  de generación, guion de validación, y el encargo final a Claude Code.
  Todo son artefactos de texto.
- **Claude Code (ejecución):** monta el script de generación, crea las
  tablas con este SQL, implementa las llamadas a la API, el parseo del
  JSON, las comprobaciones automáticas y la inserción en estado `pending`.
  Siempre mostrando el diff antes de editar.
- **Tú (operación):** corres la generación real con tu clave de API, y
  vetas las candidatas a mano en el Table Editor (apruebas → pasan a
  `approved` → la app las lee). Eres siempre la puerta de revisión antes de
  que algo llegue a la app.

Regla del proyecto: el diseño se cierra aquí; a Claude Code se le entrega un
encargo ya cerrado, no se usa Claude Code para resolver decisiones de
diseño abiertas. Todo prompt para Claude Code incluye la instrucción
"muéstrame el diff antes de editar".

---

## 6. Pendiente de cerrar

- [ ] **Prompt de generación** — texto que instruye al modelo: temario
  como única fuente de verdad, exámenes oficiales solo como referencia de
  estilo/dificultad, salida en JSON con la estructura de `opciones`,
  generar menos preguntas antes que inventar, cita obligatoria.
- [ ] **Encargo a Claude Code** — prompt preciso para andamiar el script de
  generación, con la regla del diff incluida.
- [ ] (Opcional, abierto antes) Pase de verificación de citas legales del
  temario antes de usarlo como ground-truth de generación. Solo el Tema 5
  está verificado hasta ahora.
