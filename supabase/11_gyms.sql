-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 11 · Gimnasos compartits (26/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Decisió de Pau: la llista de gimnasos la fan créixer els usuaris, però l'app
-- empeny a triar-ne un d'existent abans de crear-ne un de nou (cerca tolerant +
-- mapa amb els ja registrats + avís «És aquest?» si n'hi ha un a < 100 m amb nom
-- semblant). Cada gimnàs té poble i coordenades.
--
-- Estats:  approved = revisat per Pau (o de la llista base)
--          pending  = creat per un usuari, encara sense revisar (ja es veu i es pot triar)
--          merged   = duplicat: `merged_into` diu quin és el bo. L'app no el mostra
--
-- Llegir: tothom (anon i authenticated) — és el que fa que no es repeteixin.
-- Crear: només amb compte, sempre com a `pending`, i com a molt 10 al dia.
-- Revisar i fusionar: Pau, al SQL Editor (vegeu README → Gimnasos).
--
-- Executar al SQL Editor, DESPRÉS de 01…10. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists gyms (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  town        text,                       -- null només a la llista base fins que Pau l'ompli
  lat         double precision,
  lng         double precision,
  status      text not null default 'pending',
  merged_into uuid references gyms(id),
  created_by  uuid references auth.users(id) on delete set null default auth.uid(),
  created_at  timestamptz not null default now()
);

alter table gyms drop constraint if exists gyms_name_chk;
alter table gyms add  constraint gyms_name_chk   check (char_length(btrim(name)) between 2 and 60);
alter table gyms drop constraint if exists gyms_town_chk;
alter table gyms add  constraint gyms_town_chk   check (town is null or char_length(btrim(town)) between 2 and 60);
alter table gyms drop constraint if exists gyms_coords_chk;
alter table gyms add  constraint gyms_coords_chk check (
  (lat is null and lng is null) or (lat between -90 and 90 and lng between -180 and 180));
alter table gyms drop constraint if exists gyms_status_chk;
alter table gyms add  constraint gyms_status_chk check (status in ('approved', 'pending', 'merged'));
alter table gyms drop constraint if exists gyms_merged_chk;
alter table gyms add  constraint gyms_merged_chk check ((status = 'merged') = (merged_into is not null));

create index if not exists gyms_status_idx on gyms (status);

-- ── RLS ─────────────────────────────────────────────────────────────────────
alter table gyms enable row level security;

grant select on gyms to anon, authenticated;
grant insert (name, town, lat, lng) on gyms to authenticated;

drop policy if exists gyms_select on gyms;
create policy gyms_select on gyms for select to anon, authenticated using (true);

-- Un usuari només pot crear gimnasos pendents, amb poble i coordenades, a nom seu
drop policy if exists gyms_insert on gyms;
create policy gyms_insert on gyms for insert to authenticated
  with check (
    created_by = auth.uid() and status = 'pending' and merged_into is null
    and town is not null and lat is not null and lng is not null
  );

-- Fre contra l'spam: màxim 10 gimnasos nous per usuari i dia
create or replace function gyms_rate_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from gyms
       where created_by = new.created_by and created_at > now() - interval '1 day') >= 10 then
    raise exception 'Massa gimnasos nous avui' using errcode = 'P0001';
  end if;
  return new;
end $$;

drop trigger if exists gyms_rate_limit on gyms;
create trigger gyms_rate_limit before insert on gyms
  for each row when (new.created_by is not null) execute function gyms_rate_limit();

-- ── Llista base ─────────────────────────────────────────────────────────────
-- Cap gimnàs de mostra (26/11/2026): Pau els crea des de l'app, amb poble i mapa,
-- i després els aprova (README → Gimnasos).

-- ── Vista per a Pau: pendents amb el gimnàs més proper ──────────────────────
create or replace view gyms_revisio as
select g.id, g.name, g.town, g.created_at,
       near.id   as proper_id,
       near.name as proper_nom,
       round(near.dist_m) as proper_m
from gyms g
left join lateral (
  select o.id, o.name,
         6371000 * 2 * asin(sqrt(
           power(sin(radians(o.lat - g.lat) / 2), 2) +
           cos(radians(g.lat)) * cos(radians(o.lat)) * power(sin(radians(o.lng - g.lng) / 2), 2)
         )) as dist_m
  from gyms o
  where o.id <> g.id and o.status <> 'merged' and o.lat is not null and g.lat is not null
  order by dist_m
  limit 1
) near on true
where g.status = 'pending'
order by g.created_at;

revoke all on gyms_revisio from anon, authenticated;
