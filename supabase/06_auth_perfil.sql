-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 06 · Comptes reals (Supabase Auth) + perfil de l'onboarding
-- ════════════════════════════════════════════════════════════════════════════
-- 20/11/2026. Fins ara la identitat era un ÀLIES guardat al dispositiu, sense
-- contrasenya (decisió 05/09 per a la validació amb amics). Per repartir l'app
-- com a executable cal un compte de debò: canviar de mòbil o esborrar el
-- navegador no pot fer perdre tot el que has fet.
--
-- Model: UNA sola base de dades. Cada fila porta de qui és, i la RLS fa que
-- cadascú només vegi i toqui el seu (rol `authenticated`).
--
-- 🔴 El build de Netlify (àlies, rol `anon`) SEGUEIX FUNCIONANT: aquí no es
-- treu cap política d'`anon`, només se n'afegeixen per a `authenticated`.
--
-- Convenció: per a un usuari amb compte, `profiles.id = auth.uid()`. Així les
-- sessions de test (que ja apunten a `profiles.id`) queden lligades al compte
-- sense tocar ni el codi ni l'esquema de `test_sessions`.
--
-- ❌ Pes i alçada NO es guarden (decisió de Pau, 20/11): són dades de salut
-- segons el RGPD i l'app no les necessita.
--
-- Executar al SQL Editor de Supabase, DESPRÉS de 01…05. És idempotent.
-- ════════════════════════════════════════════════════════════════════════════

-- ── 1 · Perfil: el que pregunta l'onboarding ────────────────────────────────
alter table profiles
  add column if not exists user_id          uuid unique references auth.users(id) on delete cascade,
  add column if not exists oposicio         text,
  add column if not exists genere           char(1),
  add column if not exists edat             smallint,
  add column if not exists objectiu_estudi  smallint,
  add column if not exists objectiu_fit     smallint,
  add column if not exists oposicions_fetes smallint,
  add column if not exists updated_at       timestamptz not null default now();

-- Els CHECK a part, amb nom: així reexecutar el fitxer no peta.
alter table profiles drop constraint if exists profiles_genere_chk;
alter table profiles add  constraint profiles_genere_chk   check (genere in ('H', 'M'));
alter table profiles drop constraint if exists profiles_edat_chk;
alter table profiles add  constraint profiles_edat_chk     check (edat between 16 and 70);
alter table profiles drop constraint if exists profiles_estudi_chk;
alter table profiles add  constraint profiles_estudi_chk   check (objectiu_estudi between 1 and 60);
alter table profiles drop constraint if exists profiles_fit_chk;
alter table profiles add  constraint profiles_fit_chk      check (objectiu_fit between 1 and 30);
alter table profiles drop constraint if exists profiles_fetes_chk;
alter table profiles add  constraint profiles_fetes_chk    check (oposicions_fetes between 0 and 2);
-- Un perfil amb compte té sempre id = user_id (vegeu la convenció de dalt).
alter table profiles drop constraint if exists profiles_id_user_chk;
alter table profiles add  constraint profiles_id_user_chk  check (user_id is null or user_id = id);

comment on column profiles.user_id is
  'null = perfil d''àlies antic (build de Netlify). Amb valor = compte real, i llavors id = user_id.';
comment on column profiles.oposicions_fetes is '0 = cap · 1 = una o dues · 2 = més de dues';

-- ── 2 · RLS per a `authenticated` ───────────────────────────────────────────
grant select, insert, update on profiles to authenticated;

drop policy if exists p_auth_select on profiles;
create policy p_auth_select on profiles
  for select to authenticated
  using (user_id = auth.uid());

drop policy if exists p_auth_insert on profiles;
create policy p_auth_insert on profiles
  for insert to authenticated
  with check (user_id = auth.uid() and id = auth.uid()
              and char_length(trim(alias)) between 2 and 24);

drop policy if exists p_auth_update on profiles;
create policy p_auth_update on profiles
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and id = auth.uid()
              and char_length(trim(alias)) between 2 and 24);

-- Les preguntes i el temari: el mateix que veu `anon`.
grant select on questions, questions_servibles, temari_seccions to authenticated;

drop policy if exists q_select_servibles_auth on questions;
create policy q_select_servibles_auth on questions
  for select to authenticated
  using (estat_contingut = 'valida' and status in ('validating', 'approved'));

-- (temari_seccions ja té la política "temari llegible per tothom" per a
-- `anon, authenticated` a 05_temari.sql: aquí només faltava el GRANT.)

-- Sessions i respostes: només les pròpies. Amb compte ja es poden LLEGIR de
-- tornada (el que a `anon` no es podia donar), base per sincronitzar l'historial.
grant select, insert on test_sessions to authenticated;

drop policy if exists s_auth_insert on test_sessions;
create policy s_auth_insert on test_sessions
  for insert to authenticated
  with check (profile_id = auth.uid());

drop policy if exists s_auth_select on test_sessions;
create policy s_auth_select on test_sessions
  for select to authenticated
  using (profile_id = auth.uid());

grant select, insert on answers to authenticated;

drop policy if exists a_auth_insert on answers;
create policy a_auth_insert on answers
  for insert to authenticated
  with check (
    feedback_status = 'open'
    and exists (select 1 from test_sessions s
                where s.id = session_id and s.profile_id = auth.uid())
  );

drop policy if exists a_auth_select on answers;
create policy a_auth_select on answers
  for select to authenticated
  using (exists (select 1 from test_sessions s
                 where s.id = session_id and s.profile_id = auth.uid()));

-- Les vistes de feedback continuen sent només de Pau.
revoke all on question_health, comentaris, tema_health, activitat from authenticated;
