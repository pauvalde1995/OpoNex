-- ════════════════════════════════════════════════════════════════════════════
-- 05 · TEMARI — el texto de los 34 temas, en secciones
-- ════════════════════════════════════════════════════════════════════════════
--
-- Para qué: cuando el usuario falla una pregunta, la explicación cita la
-- sección de donde sale (`§2.5`). Con esto, ese "§2.5" deja de ser una
-- referencia muerta y se convierte en un botón que abre el temario justo ahí,
-- con el resto del tema alrededor para poder repasarlo.
--
-- 🔴 POR SECCIONES y no un texto por tema. Tres razones:
--   1. La cita apunta a una sección, así que anclar exige que la sección sea
--      una fila con su número (`2.5`), no una posición dentro de un blob.
--   2. Un tema son ~50 KB de markdown; pedirlo entero para leer una sección es
--      tirar red a la basura en el móvil de alguien.
--   3. Corregir una errata toca UNA fila, y el resto del tema no se mueve.
--
-- El `cos` se guarda en MARKDOWN CRUDO, tal cual está en el vault. La app lo
-- pinta con su propio renderizador: convertir a HTML o a texto plano aquí
-- perdería las tablas, que es la mitad del temario (305 líneas de tabla solo
-- en el T9).

create table if not exists temari_seccions (
  id      uuid primary key default gen_random_uuid(),

  tema    smallint not null check (tema between 1 and 34),

  -- Orden dentro del tema, tal como aparece en el .md. Es lo único que define
  -- la secuencia de lectura: los números de sección no sirven (las secciones
  -- sin numerar — Fórmules, Vocabulari, Annex — van al final y no tienen).
  ordre   smallint not null,

  -- Profundidad del encabezado: 2 = `## 2.`, 3 = `### 2.5.`, 4 = `#### 2.5.1.`
  nivell  smallint not null check (nivell between 2 and 4),

  -- El número de la sección ('2', '2.5', '2.5.1'), que es la CLAVE DE ANCLAJE:
  -- una pregunta que cita `§2.5` busca por aquí. null = sección sin numerar
  -- (Fórmules i xifres clau · Vocabulari · Annex).
  numero  text check (numero is null or numero ~ '^[0-9]+(\.[0-9]+){0,2}$'),

  titol   text not null check (length(btrim(titol)) > 0),

  -- Markdown del cuerpo, sin el encabezado. Puede estar vacío: un `## 2.` que
  -- solo contiene subsecciones no tiene texto propio, y sigue haciendo falta
  -- como fila porque `§2` es una cita válida (36 preguntas citan así).
  cos     text not null default '',

  actualitzat timestamptz not null default now(),

  -- El ETL hace upsert por aquí: reejecutarlo actualiza en vez de duplicar.
  unique (tema, ordre)
);

-- Un tema se lee siempre entero y en orden: este índice es el que sirve la
-- pantalla lectora de una sola pasada.
create index if not exists temari_seccions_tema_ordre_idx
  on temari_seccions (tema, ordre);

-- Búsqueda por cita: `tema = 9 and numero = '2.5'`.
create index if not exists temari_seccions_cita_idx
  on temari_seccions (tema, numero) where numero is not null;

-- ── RLS ─────────────────────────────────────────────────────────────────────
-- El temario es contenido público de la app: `anon` LEE y nada más. Escribe
-- solo el ETL, que usa la service_role y salta la RLS.
--
-- ⚠️ Nada de política de UPDATE/DELETE ni para `anon`: un usuario no puede
-- tocar el temario, igual que no puede tocar el banco de preguntas.
alter table temari_seccions enable row level security;

drop policy if exists "temari llegible per tothom" on temari_seccions;
create policy "temari llegible per tothom"
  on temari_seccions for select
  to anon, authenticated
  using (true);
