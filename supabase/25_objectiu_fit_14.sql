-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 25 · `objectiu_fit` fins a 14 entrenaments per setmana (03/12/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Pau: en un dia es pot entrenar més d'un cop (matí i tarda), així que el límit
-- de 7 (un per dia) es queda curt. Les sessions ja es compten per entrada del
-- Planning, no per dia. Executar al SQL Editor, DESPRÉS de 09. Idempotent.
-- ⚠️ Sense aquesta migració, un objectiu > 7 fa fallar `syncProfile`.
-- ════════════════════════════════════════════════════════════════════════════

alter table profiles drop constraint if exists profiles_fit_chk;
alter table profiles add  constraint profiles_fit_chk check (objectiu_fit between 1 and 14);

comment on column profiles.objectiu_fit is
  'Entrenaments per setmana (1–14). Se''n pot fer més d''un al dia. Abans del 20/11/2026 eren hores.';
