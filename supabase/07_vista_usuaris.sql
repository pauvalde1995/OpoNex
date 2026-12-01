-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 07 · Vista `usuaris` — qui s'ha registrat (20/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- `profiles` no té el correu: viu a `auth.users`, que el Table Editor amaga.
-- Aquesta vista ho ajunta tot en una taula llegible per a Pau.
--
-- 🔴 La vista llegeix `auth.users` amb els permisos del propietari: per això es
-- REVOCA a `anon` i `authenticated`. Si no, qualsevol amb la clau del bundle
-- podria llistar els correus de tothom. Només es mira des del dashboard.
--
-- Executar al SQL Editor. Després: Table Editor → `usuaris`.
-- ════════════════════════════════════════════════════════════════════════════

create or replace view usuaris as
select
  p.alias                                   as nom,
  u.email                                   as correu,
  case p.genere when 'H' then 'Home' when 'M' then 'Dona' end as genere,
  p.edat,
  p.oposicio,
  p.objectiu_estudi                         as h_estudi_setm,
  p.objectiu_fit                            as h_fit_setm,
  case p.oposicions_fetes when 0 then 'Primera' when 1 then '1-2' when 2 then '>2' end as oposicions_fetes,
  u.email_confirmed_at is not null          as correu_confirmat,
  u.created_at                              as registrat,
  u.last_sign_in_at                         as ultim_acces,
  (select count(*) from test_sessions s where s.profile_id = u.id) as tests
from auth.users u
left join profiles p on p.user_id = u.id
order by u.created_at desc;

revoke all on usuaris from anon, authenticated;
