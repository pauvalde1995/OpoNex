-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · Row Level Security
-- ════════════════════════════════════════════════════════════════════════════
-- 🔴 LEER ESTO ANTES DE TOCAR NADA.
--
-- La app se reparte por WEB, así que la clave `anon` va dentro del bundle:
-- cualquiera que abra el inspector la tiene. No es un fallo, es cómo funciona
-- Supabase — pero significa que **RLS es la única frontera que existe**. Si una
-- tabla se queda sin política, queda abierta a internet.
--
-- Modelo: los amigos pueden LEER preguntas servibles y ESCRIBIR sus respuestas
-- y reportes. No pueden leer las respuestas de los demás, ni tocar el banco.
--
-- ⚠️ Límite asumido a propósito: sin login de verdad, no se puede demostrar que
-- una fila la escribió quien dice. Alguien con la clave podría inyectar
-- respuestas falsas. Para una prueba entre amigos es aceptable; antes de abrir
-- esto al público hay que pasar a Supabase Auth.
--
-- Ejecutar DESPUÉS de 01_schema.sql y 02_feedback_views.sql.
-- ════════════════════════════════════════════════════════════════════════════

alter table questions     enable row level security;
alter table profiles      enable row level security;
alter table test_sessions enable row level security;
alter table answers       enable row level security;

-- Partimos de cero: nada heredado de los grants por defecto.
revoke all on questions, profiles, test_sessions, answers from anon;

-- ── questions · SOLO LECTURA, y solo lo servible ────────────────────────────
-- El filtro va en la POLÍTICA, no solo en la vista: así una consulta directa a
-- la tabla tampoco puede sacar las rejected ni las anuladas.
grant select on questions to anon;

drop policy if exists q_select_servibles on questions;
create policy q_select_servibles on questions
  for select to anon
  using (
    estat_contingut = 'valida'
    and status in ('validating', 'approved')
  );

-- Sin políticas de insert/update/delete ⇒ el banco es intocable desde la app.
-- Pau lo edita desde el Table Editor, que usa la service_role y salta RLS.

-- ── profiles · solo crear ───────────────────────────────────────────────────
-- El alias no se lee de vuelta: la app se lo guarda en AsyncStorage. Así nadie
-- puede listar quién está probando la app.
--
-- ⚠️ Consecuencia para el cliente: al no haber SELECT, un `.insert().select()`
-- FALLA. La app tiene que generar el uuid ella (`crypto.randomUUID()`),
-- insertarlo explícitamente y guardárselo — no esperar a que se lo devuelva
-- Postgres. Está previsto así en `core/supabase/types.ts` (el `id` es opcional
-- en el Insert justo para poder mandarlo).
grant insert on profiles to anon;

drop policy if exists p_insert on profiles;
create policy p_insert on profiles
  for insert to anon
  with check (char_length(trim(alias)) between 2 and 24);

-- ── test_sessions · crear y cerrar la propia ────────────────────────────────
grant insert, update on test_sessions to anon;

drop policy if exists s_insert on test_sessions;
create policy s_insert on test_sessions
  for insert to anon
  with check (true);

-- Solo se puede CERRAR una sesión abierta. No se puede reabrir ni reescribir
-- una ya cerrada, que es por donde se falsearían los tiempos.
drop policy if exists s_update_tancar on test_sessions;
create policy s_update_tancar on test_sessions
  for update to anon
  using (finished_at is null)
  with check (finished_at is not null);

-- ── answers · solo escribir ─────────────────────────────────────────────────
-- Aquí van también la valoración (👎😐👍) y el comentario: el feedback vive en
-- la misma fila que la respuesta, no en una tabla aparte (ver 01_schema.sql).
--
-- Nadie LEE las respuestas desde la app: los agregados los mira Pau en las
-- vistas, con la service_role. Un usuario no puede ver cómo le fue a otro.
--
-- ⚠️ Solo INSERT, sin UPDATE. La app manda el lote entero al acabar el test (o
-- al abandonarlo), con la valoración ya incluida — no fila a fila según se
-- responde. Sin política de UPDATE nadie puede reescribir una respuesta ya
-- enviada, que es por donde se falsearían los aciertos.
grant insert on answers to anon;

drop policy if exists a_insert on answers;
create policy a_insert on answers
  for insert to anon
  with check (feedback_status = 'open');

-- ── Vistas ──────────────────────────────────────────────────────────────────
-- `questions_servibles` la usa la app ⇒ con security_invoker para que respete
-- la política de arriba en vez de saltársela por ser vista.
alter view questions_servibles set (security_invoker = on);
grant select on questions_servibles to anon;

-- Las vistas de feedback agregan datos de TODOS los usuarios: son de Pau, no
-- de la app. Fuera del alcance de anon.
revoke all on question_health, comentaris, tema_health, activitat from anon;
