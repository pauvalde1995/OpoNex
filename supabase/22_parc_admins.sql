-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 22 · Parcs: el Torn ja no canvia de Parc + admins de Parc (preparat)
--              + rànquing del Parc (substitueix el 21; no cal executar-lo)
-- ════════════════════════════════════════════════════════════════════════════
-- Pau (27/11/2026):
--   · Un Torn creat dins d'un Parc NO pot canviar de Parc. Només un Torn «Lliure»
--     (sense gimnàs) pot triar-ne un, un cop, pel seu admin.
--   · Més endavant els Parcs tindran ADMINS (p. ex. el gimnàs). Queda preparat:
--     `gym_admins` + `es_admin_parc(gym)`. Un admin de Parc sí que pot moure Torns.
--     De moment no n'hi ha cap (s'afegeixen a mà al SQL Editor).
--   · Rànquing d'un Parc: tothom que és en algun Torn d'aquell Parc.
-- Executar DESPRÉS de 19 i 20. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists gym_admins (
  gym_id     uuid not null references gyms(id) on delete cascade,
  user_id    uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (gym_id, user_id)
);
alter table gym_admins enable row level security;
revoke all on gym_admins from anon, authenticated;

create or replace function es_admin_parc(p_gym uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select p_gym is not null and exists (select 1 from gym_admins where gym_id = p_gym and user_id = auth.uid());
$$;

-- Canviar el Parc d'un Torn: només si el Torn és Lliure (i ets admin del Torn),
-- o si ets admin del Parc on és ara
create or replace function guardia_parc(p_guardia uuid, p_gym uuid) returns void
language plpgsql security definer set search_path = public as $$
declare cur uuid;
begin
  select gym_id into cur from guardies where id = p_guardia;
  if not ((cur is null and es_admin(p_guardia)) or es_admin_parc(cur)) then
    raise exception 'Un Torn no pot canviar de Parc' using errcode = '42501';
  end if;
  if p_gym is not null and not exists (select 1 from gyms where id = p_gym and status <> 'merged') then
    raise exception 'Parc no trobat' using errcode = 'P0002';
  end if;
  update guardies set gym_id = p_gym where id = p_guardia;
end $$;

create or replace function parc_ranking(p_gym uuid)
returns table (user_id uuid, alias text, barem text, nota numeric,
               vegetacio numeric, estructural numeric, aquatic numeric,
               vegetacio_sec integer, estructural_sec integer, aquatic_sec integer)
language sql stable security definer set search_path = public as $$
  select distinct on (f.user_id) f.user_id, p.alias, f.barem, f.nota, f.vegetacio, f.estructural, f.aquatic,
         f.vegetacio_sec, f.estructural_sec, f.aquatic_sec
  from guardies g
  join guardia_members m on m.guardia_id = g.id
  join fit_summary f on f.user_id = m.user_id
  join profiles p on p.id = m.user_id
  where auth.uid() is not null and g.gym_id = p_gym
    and (f.vegetacio is not null or f.estructural is not null or f.aquatic is not null)
  order by f.user_id
  limit 500;
$$;

revoke all on function es_admin_parc(uuid), guardia_parc(uuid, uuid), parc_ranking(uuid) from public, anon;
grant execute on function es_admin_parc(uuid), guardia_parc(uuid, uuid), parc_ranking(uuid) to authenticated;
