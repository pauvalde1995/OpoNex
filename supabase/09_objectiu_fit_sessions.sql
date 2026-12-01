-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 09 · `objectiu_fit` passa d'HORES a ENTRENAMENTS per setmana (20/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Decisió de Pau: l'anell d'Entrenament compta SESSIONS (dies amb alguna marca),
-- perquè Fit no registra hores. Un entrenament = un dia → màxim 7 per setmana.
-- Els perfils creats abans guardaven hores (fins a 20): es retallen a 7.
-- Executar al SQL Editor, DESPRÉS de 06. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

update profiles set objectiu_fit = 7 where objectiu_fit > 7;

alter table profiles drop constraint if exists profiles_fit_chk;
alter table profiles add  constraint profiles_fit_chk check (objectiu_fit between 1 and 7);

comment on column profiles.objectiu_fit is
  'Entrenaments per setmana (1–7). Un entrenament = un dia amb alguna marca. Abans del 20/11/2026 eren hores.';
