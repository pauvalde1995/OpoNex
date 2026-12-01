-- ════════════════════════════════════════════════════════════════════════════
-- 04 · La sesión se INSERTA al final, ya cerrada — nunca se actualiza
-- ════════════════════════════════════════════════════════════════════════════
-- Ejecutar DESPUÉS de 01–03. Idempotente.
--
-- 🔴 POR QUÉ. El diseño anterior abría la sesión al empezar y la cerraba con un
-- UPDATE al acabar. Pero un `UPDATE … WHERE id = X` necesita permiso de SELECT
-- para localizar la fila, y dárselo a `anon` le dejaría **leer las sesiones de
-- todos los demás**. Sin login no hay forma de decir "solo las tuyas".
--
-- Así que se le da la vuelta: la app manda la sesión **al terminar o al
-- abandonar**, con todo ya sabido, en el mismo momento que las respuestas.
-- Resultado: `anon` no necesita UPDATE en ninguna tabla, y no puede leer nada
-- de lo que escribe.
--
-- Lo que se pierde: las sesiones que se abren y nunca se cierran (cerrar el
-- navegador a media prueba). Ya estaba asumido — era el precio de no permitir
-- UPDATE en `answers`, y ahora vale igual para `test_sessions`.

-- `completed` sustituye a "finished_at is null" como marca de abandono: ahora
-- finished_at SIEMPRE viene puesto, así que ya no distinguía nada.
alter table test_sessions
  add column if not exists completed boolean not null default false;

comment on column test_sessions.completed is
  'true = llegó a la última pregunta. false = la dejó a medias (pero pulsó salir: '
  'las que se pierden al cerrar el navegador no llegan nunca).';

-- Se retira el UPDATE: ya no hace falta y era la única política que obligaba a
-- plantearse dar SELECT.
drop policy if exists s_update_tancar on test_sessions;
revoke update on test_sessions from anon;

-- ── `activitat` al día ──────────────────────────────────────────────────────
create or replace view activitat as
with sess as (
  select profile_id,
         count(*)                                as sessions,
         count(*) filter (where not completed)   as abandonades,
         max(started_at)                         as ultima_sessio
  from test_sessions
  group by profile_id
),
ans as (
  select s.profile_id,
         count(*)                                        as respostes,
         count(*) filter (where a.is_correct)            as encerts,
         count(*) filter (where a.valoracio is not null) as valoracions,
         count(*) filter (where coalesce(trim(a.comentari), '') <> '') as comentaris
  from answers a
  join test_sessions s on s.id = a.session_id
  group by s.profile_id
)
select
  p.alias                        as qui,
  coalesce(sess.sessions, 0)     as sessions,
  coalesce(ans.respostes, 0)     as respostes,
  case when coalesce(ans.respostes, 0) = 0 then null
       else round(100.0 * ans.encerts / ans.respostes, 1)
  end                            as pct_encert,
  coalesce(ans.valoracions, 0)   as valoracions,
  coalesce(ans.comentaris, 0)    as comentaris,
  coalesce(sess.abandonades, 0)  as abandonades,
  sess.ultima_sessio
from profiles p
left join sess on sess.profile_id = p.id
left join ans  on ans.profile_id  = p.id
order by respostes desc;

revoke all on activitat from anon;
