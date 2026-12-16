-- ════════════════════════════════════════════════════════════════════════════
-- Opovers · 27 · Llista d'espera de la web (16/12/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Mentre l'app no és a les botigues, els botons de descàrrega d'opovers.com
-- demanen un correu per avisar del llançament (i trobar testers de la prova
-- tancada de Google Play).
--
-- Ningú pot llegir la taula des de fora: només s'hi escriu amb la funció de
-- sota, que no diu si el correu ja hi era. Es consulta des del SQL Editor:
--   select * from llista_espera order by created_at desc;
-- Executar al SQL Editor. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists llista_espera (
  email      text primary key,
  plataforma text not null default 'android',
  created_at timestamptz not null default now()
);
alter table llista_espera enable row level security;
revoke all on llista_espera from anon, authenticated;

create or replace function apuntar_llista_espera(correu text, plataforma text default 'android')
returns void language plpgsql security definer set search_path = public as $$
declare e text := lower(trim(correu));
begin
  if e is null or char_length(e) > 254 or e !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Correu no vàlid';
  end if;
  insert into llista_espera (email, plataforma)
  values (e, case when plataforma in ('android', 'ios') then plataforma else 'android' end)
  on conflict (email) do nothing;
end $$;
revoke all on function apuntar_llista_espera(text, text) from public;
grant execute on function apuntar_llista_espera(text, text) to anon, authenticated;
