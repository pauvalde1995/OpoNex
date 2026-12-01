-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 17 · Rànquing: temps, barem i tota la comunitat (27/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Pau vol al Rànquing:
--   · Guàrdia o tota la COMUNITAT, i dins de cada un Dones o Resta de torn
--   · Totes les proves (nota global) o cada prova, amb la NOTA i el TEMPS
--   · el nom d'usuari (àlies), mai cap dada personal
--
-- El resum que publica cada usuari (`fit_summary`, 15) guanya:
--   barem                  'dones' | 'resta' (amb el qual s'han calculat les notes)
--   vegetacio_sec, …       temps de la marca que compta (amb penalitzacions), segons
--
-- `guardia_ranking` es torna a crear amb les columnes noves (filtra el barem l'app).
-- `comunitat_ranking(barem)`: tothom amb resum d'aquell barem (màx. 200 + tu).
-- Executar DESPRÉS de 15. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

alter table fit_summary
  add column if not exists barem           text,
  add column if not exists vegetacio_sec   integer,
  add column if not exists estructural_sec integer,
  add column if not exists aquatic_sec     integer;

alter table fit_summary drop constraint if exists fit_summary_barem_chk;
alter table fit_summary add  constraint fit_summary_barem_chk check (barem is null or barem in ('dones', 'resta'));
alter table fit_summary drop constraint if exists fit_summary_sec_chk;
alter table fit_summary add  constraint fit_summary_sec_chk check (
  (vegetacio_sec is null or vegetacio_sec between 1 and 3600) and
  (estructural_sec is null or estructural_sec between 1 and 3600) and
  (aquatic_sec is null or aquatic_sec between 1 and 3600));

drop function if exists guardia_ranking(uuid);
create function guardia_ranking(p_guardia uuid)
returns table (user_id uuid, alias text, barem text, nota numeric,
               vegetacio numeric, estructural numeric, aquatic numeric,
               vegetacio_sec integer, estructural_sec integer, aquatic_sec integer)
language sql stable security definer set search_path = public as $$
  select m.user_id, p.alias, f.barem, f.nota, f.vegetacio, f.estructural, f.aquatic,
         f.vegetacio_sec, f.estructural_sec, f.aquatic_sec
  from guardia_members m
  left join profiles p on p.id = m.user_id
  left join fit_summary f on f.user_id = m.user_id
  where m.guardia_id = p_guardia and es_membre(p_guardia)
  order by f.nota desc nulls last, p.alias;
$$;

-- Tota la comunitat d'un barem: els 200 millors per nota global, i sempre tu
create or replace function comunitat_ranking(p_barem text)
returns table (user_id uuid, alias text, barem text, nota numeric,
               vegetacio numeric, estructural numeric, aquatic numeric,
               vegetacio_sec integer, estructural_sec integer, aquatic_sec integer)
language sql stable security definer set search_path = public as $$
  (select f.user_id, p.alias, f.barem, f.nota, f.vegetacio, f.estructural, f.aquatic,
          f.vegetacio_sec, f.estructural_sec, f.aquatic_sec
   from fit_summary f join profiles p on p.id = f.user_id
   where auth.uid() is not null and f.barem = p_barem
     and (f.vegetacio is not null or f.estructural is not null or f.aquatic is not null)
   order by f.nota desc nulls last
   limit 200)
  union
  (select f.user_id, p.alias, f.barem, f.nota, f.vegetacio, f.estructural, f.aquatic,
          f.vegetacio_sec, f.estructural_sec, f.aquatic_sec
   from fit_summary f join profiles p on p.id = f.user_id
   where f.user_id = auth.uid() and f.barem = p_barem);
$$;

revoke all on function guardia_ranking(uuid), comunitat_ranking(text) from public, anon;
grant execute on function guardia_ranking(uuid), comunitat_ranking(text) to authenticated;
