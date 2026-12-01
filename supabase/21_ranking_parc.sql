-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 21 · Rànquing d'un PARC (27/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Pau: icona de rànquing a cada Torn i a cada Parc. El del Parc = tothom que és
-- en algun Torn d'aquell Parc (gimnàs). Mateixes columnes que `comunitat_ranking`
-- (17): només el nickname i el resum de notes/temps — el que ja és públic al
-- rànquing de la comunitat. Qualsevol usuari amb compte el pot mirar.
-- Executar DESPRÉS de 17 i 19. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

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
  limit 500;
$$;

revoke all on function parc_ranking(uuid) from public, anon;
grant execute on function parc_ranking(uuid) to authenticated;
