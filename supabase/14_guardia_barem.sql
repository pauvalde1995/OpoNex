-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 14 · El barem de cada membre de la Guàrdia (27/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Pau: quan cronometres un company, la nota s'ha de calcular amb el SEU barem
-- (Dones o Resta, bases 81/26), que depèn del gènere del perfil.
-- Només es dona el barem (no el gènere ni res més del perfil) i només a qui
-- comparteix Guàrdia. Canvia el que retorna `guardia_membres`, per això es
-- torna a crear. Executar DESPRÉS de 13. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

drop function if exists guardia_membres();

create function guardia_membres()
returns table (guardia_id uuid, user_id uuid, alias text, role text, joined_at timestamptz, barem text)
language sql stable security definer set search_path = public as $$
  select m.guardia_id, m.user_id, p.alias, m.role, m.joined_at,
         case p.genere when 'M' then 'dones' when 'H' then 'resta' end
  from guardia_members m
  left join profiles p on p.id = m.user_id
  where m.guardia_id in (select guardia_id from guardia_members where user_id = auth.uid())
  order by m.joined_at;
$$;

revoke all on function guardia_membres() from public, anon;
grant execute on function guardia_membres() to authenticated;
