-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 23 · Rànquing: «Últims 2 mesos» + «Rècord» (27/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- + slider de 1 a 6 mesos (columna `monthly`).
-- Pau: el rànquing compta la millor marca dels ÚLTIMS 2 MESOS (abans 15 dies, com
-- la nota de Fit, que ara és de 30), i a més un RÈCORD: la millor marca de sempre.
--
-- `fit_summary` guanya les columnes rec_* (les publica l'app de cada usuari).
-- Les columnes de sempre (nota, vegetacio…) passen a ser les dels últims 2 mesos.
-- Les 3 funcions de rànquing tornen també les rec_* (cal DROP: canvia el retorn).
-- Executar DESPRÉS de 22. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

alter table fit_summary
  add column if not exists rec_nota            numeric(4,2),
  add column if not exists rec_vegetacio       numeric(4,2),
  add column if not exists rec_estructural     numeric(4,2),
  add column if not exists rec_aquatic         numeric(4,2),
  add column if not exists rec_vegetacio_sec   integer,
  add column if not exists rec_estructural_sec integer,
  add column if not exists rec_aquatic_sec     integer,
  -- Slider 1–6 mesos: millor temps (s) de cada tram de 30 dies, per prova:
  -- {"vegetacio":[últim mes, l'anterior…], "estructural":[…], "aquatic":[…]}
  add column if not exists monthly             jsonb;

alter table fit_summary drop constraint if exists fit_summary_rec_chk;
alter table fit_summary add  constraint fit_summary_rec_chk check (
  (rec_nota is null or rec_nota between 0 and 10) and (rec_vegetacio is null or rec_vegetacio between 0 and 10)
  and (rec_estructural is null or rec_estructural between 0 and 10) and (rec_aquatic is null or rec_aquatic between 0 and 10)
  and (rec_vegetacio_sec is null or rec_vegetacio_sec between 1 and 3600)
  and (rec_estructural_sec is null or rec_estructural_sec between 1 and 3600)
  and (rec_aquatic_sec is null or rec_aquatic_sec between 1 and 3600));

drop function if exists guardia_ranking(uuid);
drop function if exists comunitat_ranking(text);
drop function if exists parc_ranking(uuid);

create function guardia_ranking(p_guardia uuid)
returns table (user_id uuid, alias text, barem text, nota numeric,
               vegetacio numeric, estructural numeric, aquatic numeric,
               vegetacio_sec integer, estructural_sec integer, aquatic_sec integer,
               rec_nota numeric, rec_vegetacio numeric, rec_estructural numeric, rec_aquatic numeric,
               rec_vegetacio_sec integer, rec_estructural_sec integer, rec_aquatic_sec integer, monthly jsonb)
language sql stable security definer set search_path = public as $$
  select m.user_id, p.alias, f.barem, f.nota, f.vegetacio, f.estructural, f.aquatic,
         f.vegetacio_sec, f.estructural_sec, f.aquatic_sec,
         f.rec_nota, f.rec_vegetacio, f.rec_estructural, f.rec_aquatic,
         f.rec_vegetacio_sec, f.rec_estructural_sec, f.rec_aquatic_sec, f.monthly
  from guardia_members m
  left join profiles p on p.id = m.user_id
  left join fit_summary f on f.user_id = m.user_id
  where m.guardia_id = p_guardia and es_membre(p_guardia)
  order by f.nota desc nulls last, p.alias;
$$;

-- Tota la comunitat d'un barem: els 500 millors (per la millor de les dues notes), i sempre tu
create function comunitat_ranking(p_barem text)
returns table (user_id uuid, alias text, barem text, nota numeric,
               vegetacio numeric, estructural numeric, aquatic numeric,
               vegetacio_sec integer, estructural_sec integer, aquatic_sec integer,
               rec_nota numeric, rec_vegetacio numeric, rec_estructural numeric, rec_aquatic numeric,
               rec_vegetacio_sec integer, rec_estructural_sec integer, rec_aquatic_sec integer, monthly jsonb)
language sql stable security definer set search_path = public as $$
  (select f.user_id, p.alias, f.barem, f.nota, f.vegetacio, f.estructural, f.aquatic,
          f.vegetacio_sec, f.estructural_sec, f.aquatic_sec,
          f.rec_nota, f.rec_vegetacio, f.rec_estructural, f.rec_aquatic,
          f.rec_vegetacio_sec, f.rec_estructural_sec, f.rec_aquatic_sec, f.monthly
   from fit_summary f join profiles p on p.id = f.user_id
   where auth.uid() is not null and f.barem = p_barem
     and coalesce(f.vegetacio, f.estructural, f.aquatic, f.rec_vegetacio, f.rec_estructural, f.rec_aquatic) is not null
   order by greatest(coalesce(f.nota, 0), coalesce(f.rec_nota, 0)) desc
   limit 500)
  union
  (select f.user_id, p.alias, f.barem, f.nota, f.vegetacio, f.estructural, f.aquatic,
          f.vegetacio_sec, f.estructural_sec, f.aquatic_sec,
          f.rec_nota, f.rec_vegetacio, f.rec_estructural, f.rec_aquatic,
          f.rec_vegetacio_sec, f.rec_estructural_sec, f.rec_aquatic_sec, f.monthly
   from fit_summary f join profiles p on p.id = f.user_id
   where f.user_id = auth.uid() and f.barem = p_barem);
$$;

create function parc_ranking(p_gym uuid)
returns table (user_id uuid, alias text, barem text, nota numeric,
               vegetacio numeric, estructural numeric, aquatic numeric,
               vegetacio_sec integer, estructural_sec integer, aquatic_sec integer,
               rec_nota numeric, rec_vegetacio numeric, rec_estructural numeric, rec_aquatic numeric,
               rec_vegetacio_sec integer, rec_estructural_sec integer, rec_aquatic_sec integer, monthly jsonb)
language sql stable security definer set search_path = public as $$
  select distinct on (m.user_id) m.user_id, p.alias, f.barem, f.nota, f.vegetacio, f.estructural, f.aquatic,
         f.vegetacio_sec, f.estructural_sec, f.aquatic_sec,
         f.rec_nota, f.rec_vegetacio, f.rec_estructural, f.rec_aquatic,
         f.rec_vegetacio_sec, f.rec_estructural_sec, f.rec_aquatic_sec, f.monthly
  -- TOTS els membres dels Torns del Parc (cada persona un cop), amb nota o sense
  from guardies g
  join guardia_members m on m.guardia_id = g.id
  left join fit_summary f on f.user_id = m.user_id
  left join profiles p on p.id = m.user_id
  where auth.uid() is not null and g.gym_id = p_gym
  order by m.user_id
  limit 500;
$$;

revoke all on function guardia_ranking(uuid), comunitat_ranking(text), parc_ranking(uuid) from public, anon;
grant execute on function guardia_ranking(uuid), comunitat_ranking(text), parc_ranking(uuid) to authenticated;
