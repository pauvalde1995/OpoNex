-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · Schema Supabase — Fase 1
-- ════════════════════════════════════════════════════════════════════════════
-- Base: OPOVAULT/_Meta/Diseno-BD.md (diseño cerrado el 09/07/2026), con los
-- cambios acordados el 05/09/2026 para la validación con amigos:
--   · tema_numero pasa de 1–32 a 1–34 (temari oficial 2026)
--   · bloc pasa de int 1–13 a letra A–I (blocs oficials de la Resolució)
--   · status gana el estado 'validating' — servir preguntas que Pau NO ha
--     aprobado todavía es justamente el objetivo de esta fase
--   · nuevas: profiles (alias), test_sessions, answers
--
-- Pegar entero en el SQL Editor de Supabase. Es idempotente: se puede
-- reejecutar sin romper nada.
-- ════════════════════════════════════════════════════════════════════════════

-- ── 1 · PREGUNTAS ───────────────────────────────────────────────────────────

create table if not exists questions (
  id             uuid primary key default gen_random_uuid(),

  -- `codi` es el ID humano del vault (ej. "P09-CONV-01" o "81/19.1#89").
  -- Es la clave de reconciliación con los .md: el ETL hace upsert por aquí,
  -- así que reimportar NO duplica ni pierde el historial de respuestas.
  codi           text not null unique,

  -- De dónde sale el CONTENIDO
  origen         text not null check (origen in ('oficial', 'ia', 'glossari')),
  -- Qué tipo de prueba la sirve. Todo vive en esta tabla a propósito: un solo
  -- ETL, una sola revisión, un solo feedback y la misma pantalla de test.
  tipus          text not null default 'test'
                   check (tipus in ('test', 'vocabulari', 'formula')),
  tema_numero    int  not null check (tema_numero between 1 and 34),
  bloc           char(1) not null check (bloc between 'A' and 'I'),

  -- Subgrupo del temari (el encabezado `###` de la sección Vocabulari/Fórmules,
  -- p. ej. "Magnituds i vectors"). ⚠️ NO es taxonomía decorativa: es el POOL DE
  -- DISTRACTORES. Los otros términos del mismo grupo son los que de verdad
  -- confunden; sacarlos del tema entero daría opciones absurdas y preguntas
  -- regaladas. Null en las de tipus 'test'.
  grup           text,

  enunciat       text not null,
  opcions        jsonb not null,   -- [{ text, correcta, explicacio }] en orden A,B,C,D
  explicacio     text,
  cita_font      text,             -- apartado del temari que justifica la respuesta
  dificultat     text check (dificultat in ('basic', 'mitja', 'avancat')),

  -- Solo oficiales
  anio           int,
  examen_origen  text,             -- ej. "81/19.1"

  -- Ciclo de vida de NUESTRA revisión
  --   pending    → generada, nadie la ha mirado
  --   validating → EN VALIDACIÓN con usuarios reales (se sirve en la app)
  --   approved   → Pau le ha dado el ✅
  --   rejected   → descartada, no se sirve nunca
  status         text not null default 'pending'
                   check (status in ('pending', 'validating', 'approved', 'rejected')),

  -- Validez del CONTENIDO (≠ status). Una oficial puede estar approved y a la
  -- vez citar una norma derogada.
  estat_contingut text not null default 'valida'
                   check (estat_contingut in ('valida', 'anulada', 'norma_derogada')),

  validesa_legal date,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),

  -- Las de IA no entran sin cita ni explicación: es lo que permite defender la
  -- respuesta ante un amigo que la discuta.
  constraint ia_requereix_cita_i_explicacio check (
    origen not in ('ia', 'glossari') or (
      cita_font is not null and cita_font <> '' and
      explicacio is not null and explicacio <> ''
    )
  ),
  -- Vocabulari y fórmules SIEMPRE traen su grupo: sin él no hay de dónde sacar
  -- distractores plausibles.
  constraint glossari_requereix_grup check (
    tipus = 'test' or (grup is not null and grup <> '')
  ),
  -- Sin respuesta correcta ⇒ no puede estar marcada como válida
  constraint anulada_sense_correcta check (
    estat_contingut <> 'valida' or opcions @> '[{"correcta": true}]'::jsonb
  )
);

create index if not exists idx_questions_tema   on questions (tema_numero);
create index if not exists idx_questions_bloc   on questions (bloc);
create index if not exists idx_questions_status on questions (status);
create index if not exists idx_questions_origen on questions (origen);
create index if not exists idx_questions_estat  on questions (estat_contingut);
create index if not exists idx_questions_tipus  on questions (tipus);
-- Sacar 3 distractores del mismo grupo es LA consulta de vocabulari/fórmules.
create index if not exists idx_questions_grup   on questions (tipus, tema_numero, grup)
  where grup is not null;

-- ⚠️ FUENTE ÚNICA para servir tests. Usar SIEMPRE esta vista, nunca `questions`
-- directamente: es lo que impide que una anulada o una de norma derogada llegue
-- al usuario. Incluye `validating` — ese es el cambio de esta fase.
create or replace view questions_servibles as
  select * from questions
  where estat_contingut = 'valida'
    and status in ('validating', 'approved');

-- ── 2 · PERFILES (alias, sin contraseña) ────────────────────────────────────
-- Decisión 05/09: los amigos NO se registran. Escriben un alias y a jugar.
-- El `id` lo genera el cliente y vive en AsyncStorage: es su identidad mientras
-- no borre el navegador. Suficiente para saber quién reportó qué y para
-- preguntarle en persona; insuficiente para nada sensible, que es lo correcto
-- porque la clave anon viaja en el bundle web.

create table if not exists profiles (
  id          uuid primary key default gen_random_uuid(),
  alias       text not null check (char_length(trim(alias)) between 2 and 24),
  created_at  timestamptz not null default now()
);

-- ── 3 · SESIONES DE TEST y RESPUESTAS ───────────────────────────────────────
-- El feedback IMPLÍCITO, y el más valioso: la gente reporta poco, pero contesta
-- siempre. Una pregunta que casi todos fallan es sospechosa aunque nadie la
-- haya reportado; una que todos aciertan no está midiendo nada.

create table if not exists test_sessions (
  id           uuid primary key default gen_random_uuid(),
  profile_id   uuid references profiles(id) on delete set null,
  purpose      text not null default 'test'
                 check (purpose in ('test','simulacre','oficial','vocabulari','formules')),
  scope        jsonb,               -- qué pidió: { temes:[…] } | { bloc:'C' } | { convocatories:[…] }
  is_sucre     boolean not null default false,   -- true = no cuenta para la media
  started_at   timestamptz not null default now(),
  finished_at  timestamptz,         -- null = abandonada (dato útil: ¿dónde se caen?)
  seconds_spent int
);

create index if not exists idx_sessions_profile on test_sessions (profile_id);
create index if not exists idx_sessions_started on test_sessions (started_at desc);

-- El feedback explícito (👎😐👍 + comentario) vive AQUÍ, en la misma fila que la
-- respuesta, y no en una tabla `reports` aparte como en el diseño de julio.
-- Razón: en la app la valoración solo aparece DESPUÉS de contestar, así que
-- todo feedback tiene por fuerza una respuesta detrás. Separarlo obligaría a
-- reconstruir por join una relación que ya es 1:1, y permitiría estados
-- imposibles (una valoración sin respuesta). Además así se lee de un vistazo
-- si quien puntuó mal la pregunta la había acertado o fallado — que cambia
-- mucho cómo pesa su opinión.
create table if not exists answers (
  id           uuid primary key default gen_random_uuid(),
  session_id   uuid not null references test_sessions(id) on delete cascade,
  question_id  uuid not null references questions(id),
  -- Letra elegida. null = la dejó en blanco (también es señal).
  chosen       char(1) check (chosen in ('A','B','C','D')),
  is_correct   boolean not null,
  ms_spent     int,                 -- cuánto tardó: un pico enorme delata enunciado confuso
  answered_at  timestamptz not null default now(),

  -- ── Feedback del usuario sobre la PREGUNTA (opcional, los dos campos) ──
  -- Escala de valencia, no lista de problemas: recoger solo quejas dice qué
  -- preguntas chirrían pero nunca cuáles funcionan, y para decidir qué banco
  -- sobrevive hace falta lo segundo.
  valoracio    text check (valoracio in ('bona', 'neutral', 'dolenta')),
  -- Independiente de la valoración: en la app se puede comentar sin puntuar.
  comentari    text,
  -- Ciclo de vida de la REVISIÓN de Pau, solo para lo que pide atención.
  feedback_status text not null default 'open'
                    check (feedback_status in ('open', 'reviewed', 'dismissed')),

  -- Una respuesta por pregunta y sesión: si no, un bug de doble envío
  -- falsearía los porcentajes de acierto.
  unique (session_id, question_id)
);

create index if not exists idx_answers_question on answers (question_id);
create index if not exists idx_answers_session  on answers (session_id);
-- Índice parcial: las filas CON feedback son una minoría y son las únicas que
-- Pau abre. Indexar solo esas mantiene su consulta rápida aunque la tabla
-- crezca con decenas de miles de respuestas sin valorar.
create index if not exists idx_answers_feedback on answers (question_id)
  where valoracio is not null or comentari is not null;

-- ── 5 · updated_at automático en questions ──────────────────────────────────

create or replace function touch_updated_at() returns trigger
  language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists trg_questions_touch on questions;
create trigger trg_questions_touch before update on questions
  for each row execute function touch_updated_at();
