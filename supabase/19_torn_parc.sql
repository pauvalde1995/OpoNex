-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 19 · Cada Torn penja d'un PARC (27/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Pau: a la UI la Guàrdia es diu TORN, i el PARC és el GIMNÀS on entrenes
-- (taula `gyms`, 11). Un Parc té diversos Torns. En crear un Torn es tria el
-- Parc, o «Lliure» (gent que no entrena en cap gimnàs) → gym_id null.
-- Un admin del Torn el pot canviar (`guardia_parc`).
-- Executar DESPRÉS de 13 i 16. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

alter table guardies add column if not exists gym_id uuid references gyms(id) on delete set null;
create index if not exists guardies_gym_idx on guardies (gym_id);

-- Crear amb Parc (substitueix la versió d'un sol argument)
drop function if exists guardia_crear(text);
create or replace function guardia_crear(p_name text, p_gym uuid default null) returns guardies
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); g guardies; c text; abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if uid is null then raise exception 'Cal iniciar sessió'; end if;
  if (select count(*) from guardia_members where user_id = uid) >= 5 then
    raise exception 'Com a molt pots ser a 5 Guàrdies' using errcode = 'P0001';
  end if;
  if p_gym is not null and not exists (select 1 from gyms where id = p_gym and status <> 'merged') then
    raise exception 'Parc no trobat' using errcode = 'P0002';
  end if;
  loop
    c := '';
    for i in 1..6 loop c := c || substr(abc, 1 + floor(random() * length(abc))::int, 1); end loop;
    exit when not exists (select 1 from guardies where code = c);
  end loop;
  insert into guardies (name, code, created_by, gym_id) values (btrim(p_name), c, uid, p_gym) returning * into g;
  insert into guardia_members (guardia_id, user_id, role) values (g.id, uid, 'admin');
  return g;
end $$;

-- Canviar el Parc (només admins). null = Lliure
create or replace function guardia_parc(p_guardia uuid, p_gym uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not es_admin(p_guardia) then raise exception 'Només un admin pot fer-ho' using errcode = '42501'; end if;
  if p_gym is not null and not exists (select 1 from gyms where id = p_gym and status <> 'merged') then
    raise exception 'Parc no trobat' using errcode = 'P0002';
  end if;
  update guardies set gym_id = p_gym where id = p_guardia;
end $$;

revoke all on function guardia_crear(text, uuid), guardia_parc(uuid, uuid) from public, anon;
grant execute on function guardia_crear(text, uuid), guardia_parc(uuid, uuid) to authenticated;
