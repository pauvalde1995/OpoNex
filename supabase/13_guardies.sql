-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 13 · Guàrdies: grups d'opositors que entrenen junts (27/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Idea de Pau: a la pista un fa la prova i un altre cronometra. Amb un sol mòbil
-- s'han de poder registrar marques dels COMPANYS de la Guàrdia (que han de tenir
-- compte a l'app).
--
-- Ningú escriu a les dades d'un altre: la marca va a una SAFATA (`mark_inbox`) i
-- el company l'accepta (o la rebutja). Així ningú pot omplir el perfil d'un altre.
--
--   guardies          id, nom, codi d'invitació (6 caràcters)
--   guardia_members   qui hi és (admin = qui la va crear)
--   mark_inbox        marques enviades a un company, pendents d'acceptar
--
-- Tot es fa amb funcions (security definer) que comproven que ets membre:
--   guardia_crear(nom) · guardia_unir(codi) · guardia_sortir(id)
--   guardia_membres()  · marca_enviar(...)  · marca_resoldre(id, acceptar)
--
-- Executar al SQL Editor, DESPRÉS de 06. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists guardies (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  code       text not null unique,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
alter table guardies drop constraint if exists guardies_name_chk;
alter table guardies add  constraint guardies_name_chk check (char_length(btrim(name)) between 2 and 40);

create table if not exists guardia_members (
  guardia_id uuid not null references guardies(id) on delete cascade,
  user_id    uuid not null references auth.users(id) on delete cascade,
  role       text not null default 'member',
  joined_at  timestamptz not null default now(),
  primary key (guardia_id, user_id)
);
alter table guardia_members drop constraint if exists guardia_members_role_chk;
alter table guardia_members add  constraint guardia_members_role_chk check (role in ('admin', 'member'));
create index if not exists guardia_members_user_idx on guardia_members (user_id);

create table if not exists mark_inbox (
  id          uuid primary key default gen_random_uuid(),
  from_user   uuid not null references auth.users(id) on delete cascade,
  to_user     uuid not null references auth.users(id) on delete cascade,
  guardia_id  uuid references guardies(id) on delete set null,
  exercise    text not null,
  entry       jsonb not null,            -- la marca tal com la desa l'app (ScoreEntry)
  status      text not null default 'pending',
  created_at  timestamptz not null default now(),
  resolved_at timestamptz
);
alter table mark_inbox drop constraint if exists mark_inbox_ex_chk;
alter table mark_inbox add  constraint mark_inbox_ex_chk     check (exercise in ('vegetacio', 'estructural', 'aquatic'));
alter table mark_inbox drop constraint if exists mark_inbox_status_chk;
alter table mark_inbox add  constraint mark_inbox_status_chk check (status in ('pending', 'accepted', 'rejected'));
alter table mark_inbox drop constraint if exists mark_inbox_size_chk;
alter table mark_inbox add  constraint mark_inbox_size_chk   check (octet_length(entry::text) <= 4000);
create index if not exists mark_inbox_to_idx on mark_inbox (to_user, status);

-- ── RLS: llegir el propi; escriure, només amb les funcions ──────────────────
alter table guardies        enable row level security;
alter table guardia_members enable row level security;
alter table mark_inbox      enable row level security;
revoke all on guardies, guardia_members, mark_inbox from anon;
revoke insert, update, delete on guardies, guardia_members, mark_inbox from authenticated;
grant select on guardies, guardia_members, mark_inbox to authenticated;

create or replace function es_membre(g uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from guardia_members where guardia_id = g and user_id = auth.uid());
$$;

drop policy if exists guardies_select on guardies;
create policy guardies_select on guardies for select to authenticated using (es_membre(id));
drop policy if exists guardia_members_select on guardia_members;
create policy guardia_members_select on guardia_members for select to authenticated using (es_membre(guardia_id));
drop policy if exists mark_inbox_select on mark_inbox;
create policy mark_inbox_select on mark_inbox for select to authenticated
  using (to_user = auth.uid() or from_user = auth.uid());

-- ── Funcions ────────────────────────────────────────────────────────────────

-- Crear: qui la crea n'és admin. Codi de 6 caràcters sense confusions (ni 0/O ni 1/I)
create or replace function guardia_crear(p_name text) returns guardies
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); g guardies; c text; abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if uid is null then raise exception 'Cal iniciar sessió'; end if;
  if (select count(*) from guardia_members where user_id = uid) >= 5 then
    raise exception 'Com a molt pots ser a 5 Guàrdies' using errcode = 'P0001';
  end if;
  loop
    c := '';
    for i in 1..6 loop c := c || substr(abc, 1 + floor(random() * length(abc))::int, 1); end loop;
    exit when not exists (select 1 from guardies where code = c);
  end loop;
  insert into guardies (name, code, created_by) values (btrim(p_name), c, uid) returning * into g;
  insert into guardia_members (guardia_id, user_id, role) values (g.id, uid, 'admin');
  return g;
end $$;

-- Entrar amb el codi. Com a molt 30 membres per Guàrdia
create or replace function guardia_unir(p_code text) returns guardies
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); g guardies;
begin
  if uid is null then raise exception 'Cal iniciar sessió'; end if;
  select * into g from guardies where code = upper(btrim(p_code));
  if g.id is null then raise exception 'Codi no trobat' using errcode = 'P0002'; end if;
  if exists (select 1 from guardia_members where guardia_id = g.id and user_id = uid) then return g; end if;
  if (select count(*) from guardia_members where user_id = uid) >= 5 then
    raise exception 'Com a molt pots ser a 5 Guàrdies' using errcode = 'P0001';
  end if;
  if (select count(*) from guardia_members where guardia_id = g.id) >= 30 then
    raise exception 'Aquesta Guàrdia ja és plena (30)' using errcode = 'P0001';
  end if;
  insert into guardia_members (guardia_id, user_id) values (g.id, uid);
  return g;
end $$;

-- Sortir. Si era l'últim, la Guàrdia s'esborra; si era l'admin, ho passa a ser el més antic
create or replace function guardia_sortir(p_guardia uuid) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); was_admin boolean;
begin
  delete from guardia_members where guardia_id = p_guardia and user_id = uid
    returning role = 'admin' into was_admin;
  if not exists (select 1 from guardia_members where guardia_id = p_guardia) then
    delete from guardies where id = p_guardia;
  elsif was_admin and not exists (select 1 from guardia_members where guardia_id = p_guardia and role = 'admin') then
    update guardia_members set role = 'admin'
     where (guardia_id, user_id) = (select guardia_id, user_id from guardia_members
                                     where guardia_id = p_guardia order by joined_at limit 1);
  end if;
end $$;

-- Els companys de TOTES les meves Guàrdies, amb el nom d'usuari (els perfils són privats:
-- només surt l'àlies, i només a qui comparteix Guàrdia)
create or replace function guardia_membres()
returns table (guardia_id uuid, user_id uuid, alias text, role text, joined_at timestamptz)
language sql stable security definer set search_path = public as $$
  select m.guardia_id, m.user_id, p.alias, m.role, m.joined_at
  from guardia_members m
  left join profiles p on p.id = m.user_id
  where m.guardia_id in (select guardia_id from guardia_members where user_id = auth.uid())
  order by m.joined_at;
$$;

-- Enviar una marca a un company: només si compartiu aquesta Guàrdia. Màx. 100 al dia
create or replace function marca_enviar(p_to uuid, p_guardia uuid, p_exercise text, p_entry jsonb)
returns uuid
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); new_id uuid;
begin
  if uid is null then raise exception 'Cal iniciar sessió'; end if;
  if p_to = uid then raise exception 'Les teves marques no passen per la safata'; end if;
  if not (es_membre(p_guardia) and exists (
        select 1 from guardia_members where guardia_id = p_guardia and user_id = p_to)) then
    raise exception 'No compartiu aquesta Guàrdia' using errcode = '42501';
  end if;
  if (select count(*) from mark_inbox where from_user = uid and created_at > now() - interval '1 day') >= 100 then
    raise exception 'Massa marques enviades avui' using errcode = 'P0001';
  end if;
  insert into mark_inbox (from_user, to_user, guardia_id, exercise, entry)
  values (uid, p_to, p_guardia, p_exercise, p_entry) returning id into new_id;
  return new_id;
end $$;

-- Acceptar o rebutjar una marca que m'han enviat
create or replace function marca_resoldre(p_id uuid, p_accept boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  update mark_inbox
     set status = case when p_accept then 'accepted' else 'rejected' end, resolved_at = now()
   where id = p_id and to_user = auth.uid() and status = 'pending';
end $$;

-- Les marques pendents que m'han enviat, amb el nom de qui les envia
create or replace function marques_pendents()
returns table (id uuid, from_alias text, guardia_name text, exercise text, entry jsonb, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select i.id, p.alias, g.name, i.exercise, i.entry, i.created_at
  from mark_inbox i
  left join profiles p on p.id = i.from_user
  left join guardies g on g.id = i.guardia_id
  where i.to_user = auth.uid() and i.status = 'pending'
  order by i.created_at;
$$;

revoke all on function es_membre(uuid), guardia_crear(text), guardia_unir(text), guardia_sortir(uuid),
  guardia_membres(), marca_enviar(uuid, uuid, text, jsonb), marca_resoldre(uuid, boolean), marques_pendents()
  from public, anon;
grant execute on function es_membre(uuid), guardia_crear(text), guardia_unir(text), guardia_sortir(uuid),
  guardia_membres(), marca_enviar(uuid, uuid, text, jsonb), marca_resoldre(uuid, boolean), marques_pendents()
  to authenticated;
