-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 08 · Nom d'usuari ÚNIC (20/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Decisió de Pau: el nom és el que veuran els altres (rànquing, comunitat), així
-- que no es pot repetir. "Toguro" i "toguro" compten com el mateix.
--
-- ⚠️ Només entre COMPTES (`user_id is not null`): els àlies antics del build de
-- Netlify ja tenen repetits i no es toquen.
--
-- Executar al SQL Editor, DESPRÉS de 06. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

create unique index if not exists profiles_alias_unic
  on profiles (lower(trim(alias)))
  where user_id is not null;

-- L'app pregunta "està lliure?" mentre l'usuari escriu, abans de tenir compte
-- (rol `anon`). La funció respon NOMÉS sí/no: no deixa llistar els noms.
-- `security definer` perquè `anon` no té SELECT sobre `profiles`.
-- El nom propi de qui pregunta (si ja té compte) compta com a lliure: així
-- tornar a desar el perfil amb el mateix nom no es bloqueja a si mateix.
create or replace function alias_disponible(p_alias text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select not exists (
    select 1 from profiles
    where user_id is not null
      and lower(trim(alias)) = lower(trim(p_alias))
      and user_id is distinct from auth.uid()
  );
$$;

revoke all on function alias_disponible(text) from public;
grant execute on function alias_disponible(text) to anon, authenticated;
