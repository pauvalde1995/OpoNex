-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 12 · Dades de l'usuari al compte (26/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Fins ara les marques del Fit, el Planning, les hores d'estudi i els resultats
-- dels tests vivien NOMÉS al dispositiu (AsyncStorage / localStorage). Pau va
-- iniciar sessió en un altre lloc i no hi tenia res. Ara cada clau de l'app es
-- guarda també aquí, lligada al compte.
--
-- Model: una fila per (usuari, clau), amb el text tal com el guarda l'app.
-- `value = null` vol dir esborrada (perquè l'esborrat també viatgi).
-- Guanya l'escriptura més nova (`updated_at`, l'hora del dispositiu que la va fer).
--
-- RLS: cadascú només llegeix i escriu les seves files.
-- Executar al SQL Editor, DESPRÉS de 06. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists user_data (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key        text not null,
  value      text,
  updated_at timestamptz not null,
  primary key (user_id, key)
);

alter table user_data drop constraint if exists user_data_key_chk;
alter table user_data add  constraint user_data_key_chk  check (char_length(key) between 1 and 100);
alter table user_data drop constraint if exists user_data_size_chk;
alter table user_data add  constraint user_data_size_chk check (value is null or octet_length(value) <= 2000000);

alter table user_data enable row level security;
grant select on user_data to authenticated;

drop policy if exists user_data_select on user_data;
create policy user_data_select on user_data for select to authenticated using (user_id = auth.uid());

-- Escriure només per la funció de sota (guanya la més nova), mai directament
create or replace function user_data_put(rows jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Cal iniciar sessió'; end if;
  insert into user_data (user_id, key, value, updated_at)
  select uid, r->>'key', r->>'value', (r->>'updated_at')::timestamptz
  from jsonb_array_elements(rows) r
  on conflict (user_id, key) do update
    set value = excluded.value, updated_at = excluded.updated_at
    where user_data.updated_at < excluded.updated_at;
end $$;

revoke all on function user_data_put(jsonb) from public, anon;
grant execute on function user_data_put(jsonb) to authenticated;
