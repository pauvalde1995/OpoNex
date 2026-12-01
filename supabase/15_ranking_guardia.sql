-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 15 · Rànquing de la Guàrdia (27/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Pau: al Rànquing s'ha de poder filtrar per Guàrdia i veure les notes del grup.
--
-- Les marques de cada usuari són privades (`user_data`). Per al rànquing, cada
-- usuari PUBLICA un resum: la nota global i la de cada prova (la mateixa que veu
-- a Fit: la millor marca oficial dels últims 15 dies). Res més.
-- El resum el calcula l'app de cada usuari amb el SEU barem i el puja ell mateix.
--
-- Llegir-lo: només amb `guardia_ranking(guardia)`, i només si hi ets membre.
-- Executar DESPRÉS de 13. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists fit_summary (
  user_id     uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  nota        numeric(4,2),            -- nota global (suma/3); null = li falta alguna prova
  vegetacio   numeric(4,2),            -- nota de cada prova; null = sense marca
  estructural numeric(4,2),
  aquatic     numeric(4,2),
  updated_at  timestamptz not null default now()
);

alter table fit_summary drop constraint if exists fit_summary_range_chk;
alter table fit_summary add  constraint fit_summary_range_chk check (
  (nota is null or nota between 0 and 10) and (vegetacio is null or vegetacio between 0 and 10)
  and (estructural is null or estructural between 0 and 10) and (aquatic is null or aquatic between 0 and 10));

alter table fit_summary enable row level security;
revoke all on fit_summary from anon;
grant select, insert, update on fit_summary to authenticated;

-- Cadascú només el seu (llegir-lo dels altres, amb la funció de sota)
drop policy if exists fit_summary_own on fit_summary;
create policy fit_summary_own on fit_summary for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Rànquing d'una Guàrdia: tots els membres, amb o sense nota
create or replace function guardia_ranking(p_guardia uuid)
returns table (user_id uuid, alias text, nota numeric, vegetacio numeric, estructural numeric, aquatic numeric, updated_at timestamptz)
language sql stable security definer set search_path = public as $$
  select m.user_id, p.alias, f.nota, f.vegetacio, f.estructural, f.aquatic, f.updated_at
  from guardia_members m
  left join profiles p on p.id = m.user_id
  left join fit_summary f on f.user_id = m.user_id
  where m.guardia_id = p_guardia and es_membre(p_guardia)
  order by f.nota desc nulls last, p.alias;
$$;

revoke all on function guardia_ranking(uuid) from public, anon;
grant execute on function guardia_ranking(uuid) to authenticated;
