-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 16 · Admins de la Guàrdia (27/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Decisió de Pau: hi ha admins i n'hi pot haver més d'un. Qui crea la Guàrdia
-- n'és admin. Un admin pot:
--   · fer admin un altre membre (o treure-li)      guardia_admin(g, user, true/false)
--   · expulsar un membre (no a si mateix: sortir)  guardia_expulsar(g, user)
--   · canviar el nom                               guardia_reanomenar(g, nom)
--   · generar un codi nou (l'antic deixa de valer) guardia_nou_codi(g)
-- Sempre hi queda almenys un admin (si l'últim surt, ho passa a ser el més antic:
-- ja ho fa `guardia_sortir`, 13). Executar DESPRÉS de 13. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

create or replace function es_admin(g uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from guardia_members where guardia_id = g and user_id = auth.uid() and role = 'admin');
$$;

create or replace function guardia_admin(p_guardia uuid, p_user uuid, p_admin boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not es_admin(p_guardia) then raise exception 'Només un admin pot fer-ho' using errcode = '42501'; end if;
  if not p_admin and (select count(*) from guardia_members where guardia_id = p_guardia and role = 'admin' and user_id <> p_user) = 0 then
    raise exception 'Hi ha d''haver almenys un admin' using errcode = 'P0001';
  end if;
  update guardia_members set role = case when p_admin then 'admin' else 'member' end
   where guardia_id = p_guardia and user_id = p_user;
end $$;

create or replace function guardia_expulsar(p_guardia uuid, p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not es_admin(p_guardia) then raise exception 'Només un admin pot fer-ho' using errcode = '42501'; end if;
  if p_user = auth.uid() then raise exception 'Per marxar tu, surt de la Guàrdia' using errcode = 'P0001'; end if;
  delete from guardia_members where guardia_id = p_guardia and user_id = p_user;
end $$;

create or replace function guardia_reanomenar(p_guardia uuid, p_name text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not es_admin(p_guardia) then raise exception 'Només un admin pot fer-ho' using errcode = '42501'; end if;
  update guardies set name = btrim(p_name) where id = p_guardia;
end $$;

create or replace function guardia_nou_codi(p_guardia uuid) returns text
language plpgsql security definer set search_path = public as $$
declare c text; abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if not es_admin(p_guardia) then raise exception 'Només un admin pot fer-ho' using errcode = '42501'; end if;
  loop
    c := '';
    for i in 1..6 loop c := c || substr(abc, 1 + floor(random() * length(abc))::int, 1); end loop;
    exit when not exists (select 1 from guardies where code = c);
  end loop;
  update guardies set code = c where id = p_guardia;
  return c;
end $$;

revoke all on function es_admin(uuid), guardia_admin(uuid, uuid, boolean), guardia_expulsar(uuid, uuid),
  guardia_reanomenar(uuid, text), guardia_nou_codi(uuid) from public, anon;
grant execute on function es_admin(uuid), guardia_admin(uuid, uuid, boolean), guardia_expulsar(uuid, uuid),
  guardia_reanomenar(uuid, text), guardia_nou_codi(uuid) to authenticated;
