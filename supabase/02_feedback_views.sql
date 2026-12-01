-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · Vistas de FEEDBACK — lo que Pau lee en el Table Editor
-- ════════════════════════════════════════════════════════════════════════════
-- El objetivo de la validación no es guardar datos, es SACAR conclusiones.
-- Estas vistas convierten miles de respuestas sueltas en una lista ordenada de
-- "qué pregunta hay que arreglar primero", sin escribir SQL.
--
-- Se leen abriendo la vista en el Table Editor y ordenando por la columna que
-- interese. Ejecutar DESPUÉS de 01_schema.sql.
--
-- ⚠️ Hay DOS señales y no se mezclan:
--   · La EXPLÍCITA — 👎😐👍 y el comentario. Poca, pero deliberada.
--   · La IMPLÍCITA — el % de acierto. Masiva e involuntaria, y por eso a menudo
--     más honesta: casi nadie valora, pero todo el mundo contesta.
-- Una pregunta puede estar rota sin un solo 👎 y delatarse solo por el acierto.
-- ════════════════════════════════════════════════════════════════════════════

-- ── question_health · LA VISTA PRINCIPAL ────────────────────────────────────
-- Una fila por pregunta servida, con su diagnóstico, ordenada por prioridad.
--
-- ⚠️ El % de acierto NO se interpreta solo. Una pregunta difícil y bien hecha
-- también se falla mucho; lo que delata a una rota es fallarse MÁS de lo que el
-- azar explicaría (25 % con 4 opciones). Por eso el umbral está por debajo del
-- azar: si se acierta menos que tirando un dado, la marcada como correcta
-- probablemente no lo es.

create or replace view question_health as
with resp as (
  select
    question_id,
    count(*)                                          as n_respostes,
    count(*) filter (where is_correct)                as n_encerts,
    count(*) filter (where chosen is null)            as n_en_blanc,
    round(avg(ms_spent) / 1000.0, 1)                  as segons_mitjana,
    count(*) filter (where valoracio = 'bona')        as n_bona,
    count(*) filter (where valoracio = 'neutral')     as n_neutral,
    count(*) filter (where valoracio = 'dolenta')     as n_dolenta,
    count(*) filter (where
      coalesce(trim(comentari), '') <> ''
      and feedback_status = 'open')                   as n_comentaris
  from answers
  group by question_id
)
select
  q.codi,
  q.tema_numero,
  q.bloc,
  q.status,
  q.origen,
  left(q.enunciat, 90) || case when length(q.enunciat) > 90 then '…' else '' end as enunciat,

  coalesce(r.n_respostes, 0)  as respostes,
  case when coalesce(r.n_respostes, 0) = 0 then null
       else round(100.0 * r.n_encerts / r.n_respostes, 1)
  end                         as pct_encert,
  coalesce(r.n_en_blanc, 0)   as en_blanc,
  r.segons_mitjana,

  coalesce(r.n_dolenta, 0)    as dolenta,
  coalesce(r.n_neutral, 0)    as neutral,
  coalesce(r.n_bona, 0)       as bona,
  coalesce(r.n_comentaris, 0) as comentaris,

  -- Valoración neta: (👍 − 👎) sobre las valoraciones recibidas. −100 = todos la
  -- odian, +100 = todos la aprueban. Es lo que hay que ordenar para ver el
  -- fondo del banco; el recuento suelto de 👎 premia a las más CONTESTADAS,
  -- no a las peores.
  case when coalesce(r.n_bona, 0) + coalesce(r.n_neutral, 0) + coalesce(r.n_dolenta, 0) = 0 then null
       else round(100.0 * (r.n_bona - r.n_dolenta)
                  / (r.n_bona + r.n_neutral + r.n_dolenta), 0)
  end as valoracio_neta,

  -- Diagnóstico. El orden de los CASE importa: lo explícito manda sobre
  -- cualquier estadística, porque alguien se molestó en decirlo.
  case
    when coalesce(r.n_comentaris, 0) > 0                            then '💬 amb comentari'
    when coalesce(r.n_dolenta, 0) > 0                               then '👎 valorada malament'
    when coalesce(r.n_respostes, 0) < 5                             then '· poques dades'
    when r.n_encerts::numeric / r.n_respostes < 0.25                then '🔴 molt fallada'
    when r.n_encerts::numeric / r.n_respostes < 0.40                then '🟠 difícil'
    when r.n_respostes >= 10 and r.n_encerts = r.n_respostes        then '🎁 regalada'
    else                                                                 '🟢 ok'
  end as veredicte,

  q.id
from questions q
left join resp r on r.question_id = q.id
where q.status in ('validating', 'approved')
order by
  case
    when coalesce(r.n_comentaris, 0) > 0                            then 1
    when coalesce(r.n_dolenta, 0) > 0                               then 2
    when coalesce(r.n_respostes, 0) < 5                             then 6
    when r.n_encerts::numeric / r.n_respostes < 0.25                then 3
    when r.n_encerts::numeric / r.n_respostes < 0.40                then 4
    when r.n_respostes >= 10 and r.n_encerts = r.n_respostes        then 5
    else 7
  end,
  coalesce(r.n_dolenta, 0) desc,
  coalesce(r.n_respostes, 0) desc;

-- ── comentaris · lo que la gente ESCRIBIÓ, con su pregunta al lado ──────────
-- Un comentario sin ver la pregunta no se puede juzgar, así que van juntos.
-- Incluye si quien lo escribió acertó: no pesa igual "no s'entén" de alguien
-- que la acertó que de alguien que la falló.

create or replace view comentaris as
select
  a.answered_at,
  coalesce(p.alias, '(anònim)')  as qui,
  a.valoracio,
  a.comentari,
  a.is_correct                   as va_encertar,
  q.codi,
  q.tema_numero,
  q.enunciat,
  q.opcions,
  a.id  as answer_id,
  q.id  as question_id
from answers a
join questions q            on q.id = a.question_id
left join test_sessions s   on s.id = a.session_id
left join profiles p        on p.id = s.profile_id
where coalesce(trim(a.comentari), '') <> ''
  and a.feedback_status = 'open'
order by a.answered_at desc;

-- ── tema_health · resumen por tema ──────────────────────────────────────────
-- Para ver de un vistazo qué TEMA está flojo, no qué pregunta. Un tema con
-- acierto muy bajo suele ser temario mal explicado o preguntas generadas de un
-- apartado que la nota resume de más.
--
-- ⚠️ Los agregados van en subconsulta y no en joins encadenados: unir dos
-- tablas hijas a la vez multiplica filas y los recuentos salen inflados sin
-- que se note.

create or replace view tema_health as
with q as (
  select id, tema_numero, bloc, status
  from questions
  where status in ('validating', 'approved')
),
resp as (
  select q.tema_numero,
         count(*)                                    as respostes,
         count(*) filter (where a.is_correct)        as encerts,
         count(*) filter (where a.valoracio = 'dolenta') as dolentes
  from answers a
  join q on q.id = a.question_id
  group by q.tema_numero
)
select
  q.tema_numero,
  q.bloc,
  count(*)                                        as preguntes,
  count(*) filter (where q.status = 'approved')   as aprovades,
  coalesce(resp.respostes, 0)                     as respostes,
  case when coalesce(resp.respostes, 0) = 0 then null
       else round(100.0 * resp.encerts / resp.respostes, 1)
  end                                             as pct_encert,
  coalesce(resp.dolentes, 0)                      as valoracions_dolentes
from q
left join resp on resp.tema_numero = q.tema_numero
group by q.tema_numero, q.bloc, resp.respostes, resp.encerts, resp.dolentes
order by pct_encert nulls last;

-- ── activitat · quién está probando y cuánto ────────────────────────────────
-- Para saber a quién preguntarle en persona, y si la muestra da para fiarse.

create or replace view activitat as
with sess as (
  select profile_id,
         count(*)                                    as sessions,
         count(*) filter (where finished_at is null) as abandonades,
         max(started_at)                             as ultima_sessio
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
