-- 24 · Seguretat (validació 02/12/2026) — idempotent, enganxar al SQL Editor
--
-- 1. `anon` ja no escriu res: el build d'àlies de Netlify ja no existeix i la
--    app sempre té sessió. Abans qualsevol amb la clau del bundle podia omplir
--    profiles / test_sessions / answers sense compte.
-- 2. `user_data_put`: només claus de l'app, com a molt 400 claus i 5 MB per usuari.
-- 3. `torns_cercar`: escapa % i _ (abans «%%» llistava tots els Torns).
-- 4. `gyms.created_by` (uuid de l'usuari) ja no es veu des de la clau pública.
-- 5. `guardia_unir`: entrar amb codi tanca la sol·licitud pendent d'aquell Torn.

-- ── 1 · anon només llegeix ─────────────────────────────────────────────────
drop policy if exists p_insert        on profiles;
drop policy if exists s_insert        on test_sessions;
drop policy if exists s_update_tancar on test_sessions;
drop policy if exists a_insert        on answers;
revoke insert, update on profiles, test_sessions, answers from anon;

-- ── 2 · user_data_put amb límits ──────────────────────────────────────────
create or replace function user_data_put(rows jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Cal iniciar sessió'; end if;
  if jsonb_typeof(rows) <> 'array' or jsonb_array_length(rows) > 100 then
    raise exception 'Massa claus' using errcode = 'P0001';
  end if;
  if exists (select 1 from jsonb_array_elements(rows) r
              where coalesce(r->>'key', '') !~ '^(fit|study|rank):[A-Za-z0-9:_-]{1,60}$') then
    raise exception 'Clau no permesa' using errcode = 'P0001';
  end if;

  insert into user_data (user_id, key, value, updated_at)
  select uid, r->>'key', r->>'value', (r->>'updated_at')::timestamptz
  from jsonb_array_elements(rows) r
  on conflict (user_id, key) do update
    set value = excluded.value, updated_at = excluded.updated_at
    where user_data.updated_at < excluded.updated_at;

  -- Límits totals (després d'escriure: si se'n passa, es desfà tot)
  if (select count(*) from user_data where user_id = uid) > 400
     or (select coalesce(sum(octet_length(value)), 0) from user_data where user_id = uid) > 5000000 then
    raise exception 'Has superat l''espai del compte' using errcode = 'P0001';
  end if;
end $$;

revoke all on function user_data_put(jsonb) from public, anon;
grant execute on function user_data_put(jsonb) to authenticated;

-- ── 3 · torns_cercar sense comodins ───────────────────────────────────────
create or replace function _like_esc(t text) returns text language sql immutable as $$
  select replace(replace(replace(coalesce(t, ''), '\', '\\'), '%', '\%'), '_', '\_');
$$;

create or replace function torns_cercar(p_q text)
returns table (guardia_id uuid, guardia_name text, gym_id uuid, gym_name text, gym_town text,
               members integer, is_member boolean, pending boolean)
language sql stable security definer set search_path = public as $$
  with q as (select '%' || _like_esc(_pla(btrim(coalesce(p_q, '')))) || '%' as pat)
  select g.id, g.name, y.id, y.name, y.town,
         (select count(*)::int from guardia_members m where m.guardia_id = g.id),
         exists (select 1 from guardia_members m where m.guardia_id = g.id and m.user_id = auth.uid()),
         exists (select 1 from guardia_requests r where r.guardia_id = g.id and r.user_id = auth.uid() and r.status = 'pending')
  from guardies g
  left join gyms y on y.id = g.gym_id
  cross join q
  where auth.uid() is not null
    and char_length(btrim(coalesce(p_q, ''))) >= 2
    and (_pla(g.name) like q.pat or _pla(y.name) like q.pat or _pla(y.town) like q.pat)
  order by y.name nulls last, g.name
  limit 60;
$$;

-- ── 4 · gyms: anon sense created_by ───────────────────────────────────────
revoke select on gyms from anon;
grant select (id, name, town, lat, lng, status, created_at) on gyms to anon;

-- ── 5 · guardia_unir tanca la sol·licitud pendent ─────────────────────────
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
  update guardia_requests set status = 'accepted', resolved_at = now()
   where guardia_id = g.id and user_id = uid and status = 'pending';
  return g;
end $$;
