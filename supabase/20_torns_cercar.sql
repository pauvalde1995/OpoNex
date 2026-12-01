-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 20 · Buscar Parcs i Torns + SOL·LICITUDS per entrar (27/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Pau: qualsevol (amb compte) pot buscar un Parc (gimnàs) i veure'n els Torns,
-- o buscar directament un Torn. NOMÉS es veu el nom i el NOMBRE de membres,
-- mai qui hi ha. Des del resultat s'envia una sol·licitud i un admin l'accepta.
-- (El codi d'invitació continua funcionant com sempre.)
--
--   torns_cercar(q)               resultats (Parc + Torn + nº membres + el meu estat)
--   torn_sollicitar(guardia)      demanar entrar
--   torn_retirar(guardia)         desfer la meva sol·licitud
--   torn_sollicituds(guardia)     admins: les pendents, amb l'àlies (nickname)
--   torn_resoldre(id, acceptar)   admins: acceptar / rebutjar
-- Executar DESPRÉS de 13, 16 i 19. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists guardia_requests (
  id          uuid primary key default gen_random_uuid(),
  guardia_id  uuid not null references guardies(id) on delete cascade,
  user_id     uuid not null references auth.users(id) on delete cascade,
  status      text not null default 'pending',
  created_at  timestamptz not null default now(),
  resolved_at timestamptz
);
alter table guardia_requests drop constraint if exists guardia_requests_status_chk;
alter table guardia_requests add  constraint guardia_requests_status_chk check (status in ('pending', 'accepted', 'rejected'));
create unique index if not exists guardia_requests_one_pending on guardia_requests (guardia_id, user_id) where status = 'pending';

alter table guardia_requests enable row level security;
revoke all on guardia_requests from anon, authenticated;   -- només per les funcions

-- Text per comparar: minúscules i sense accents
create or replace function _pla(t text) returns text language sql immutable as $$
  select translate(lower(coalesce(t, '')), 'àáâäèéêëìíîïòóôöùúûüçñ·', 'aaaaeeeeiiiioooouuuucn.');
$$;

drop function if exists torns_cercar(text);
create function torns_cercar(p_q text)
returns table (guardia_id uuid, guardia_name text, gym_id uuid, gym_name text, gym_town text,
               members integer, is_member boolean, pending boolean)
language sql stable security definer set search_path = public as $$
  select g.id, g.name, y.id, y.name, y.town,
         (select count(*)::int from guardia_members m where m.guardia_id = g.id),
         exists (select 1 from guardia_members m where m.guardia_id = g.id and m.user_id = auth.uid()),
         exists (select 1 from guardia_requests r where r.guardia_id = g.id and r.user_id = auth.uid() and r.status = 'pending')
  from guardies g
  left join gyms y on y.id = g.gym_id
  where auth.uid() is not null
    and char_length(btrim(coalesce(p_q, ''))) >= 2
    and (_pla(g.name) like '%' || _pla(btrim(p_q)) || '%'
      or _pla(y.name) like '%' || _pla(btrim(p_q)) || '%'
      or _pla(y.town) like '%' || _pla(btrim(p_q)) || '%')
  order by y.name nulls last, g.name
  limit 60;
$$;

create or replace function torn_sollicitar(p_guardia uuid) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Cal iniciar sessió'; end if;
  if not exists (select 1 from guardies where id = p_guardia) then raise exception 'Torn no trobat' using errcode = 'P0002'; end if;
  if exists (select 1 from guardia_members where guardia_id = p_guardia and user_id = uid) then return; end if;
  if exists (select 1 from guardia_requests where guardia_id = p_guardia and user_id = uid and status = 'pending') then return; end if;
  if (select count(*) from guardia_members where user_id = uid) >= 5 then
    raise exception 'Com a molt pots ser a 5 Guàrdies' using errcode = 'P0001';
  end if;
  if (select count(*) from guardia_requests where user_id = uid and status = 'pending') >= 10 then
    raise exception 'Massa sol·licituds pendents' using errcode = 'P0001';
  end if;
  insert into guardia_requests (guardia_id, user_id) values (p_guardia, uid);
end $$;

create or replace function torn_retirar(p_guardia uuid) returns void
language sql security definer set search_path = public as $$
  delete from guardia_requests where guardia_id = p_guardia and user_id = auth.uid() and status = 'pending';
$$;

drop function if exists torn_sollicituds(uuid);
create function torn_sollicituds(p_guardia uuid)
returns table (id uuid, user_id uuid, alias text, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select r.id, r.user_id, p.alias, r.created_at
  from guardia_requests r left join profiles p on p.id = r.user_id
  where r.guardia_id = p_guardia and r.status = 'pending' and es_admin(p_guardia)
  order by r.created_at;
$$;

create or replace function torn_resoldre(p_req uuid, p_accept boolean) returns void
language plpgsql security definer set search_path = public as $$
declare r guardia_requests;
begin
  select * into r from guardia_requests where id = p_req and status = 'pending';
  if r.id is null then raise exception 'Sol·licitud no trobada' using errcode = 'P0002'; end if;
  if not es_admin(r.guardia_id) then raise exception 'Només un admin pot fer-ho' using errcode = '42501'; end if;
  if p_accept then
    if (select count(*) from guardia_members where guardia_id = r.guardia_id) >= 30 then
      raise exception 'Aquesta Guàrdia ja és plena (30)' using errcode = 'P0001';
    end if;
    insert into guardia_members (guardia_id, user_id, role) values (r.guardia_id, r.user_id, 'member')
      on conflict do nothing;
  end if;
  update guardia_requests set status = case when p_accept then 'accepted' else 'rejected' end, resolved_at = now()
   where id = r.id;
end $$;

revoke all on function _pla(text), torns_cercar(text), torn_sollicitar(uuid), torn_retirar(uuid),
  torn_sollicituds(uuid), torn_resoldre(uuid, boolean) from public, anon;
grant execute on function torns_cercar(text), torn_sollicitar(uuid), torn_retirar(uuid),
  torn_sollicituds(uuid), torn_resoldre(uuid, boolean) to authenticated;
grant execute on function _pla(text) to authenticated;
