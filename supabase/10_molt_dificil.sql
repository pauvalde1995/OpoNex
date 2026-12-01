-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 10 · Nova dificultat ⚫ «Molt difícil» (21/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- 170 preguntes ⚫ (5 per tema) al vault. Fins que no s'executi aquesta
-- migració, l'ETL les puja amb dificultat = NULL.
-- Després d'executar-la: `python3 etl_preguntes.py` per posar-los 'molt_dificil'.
-- Executar al SQL Editor. Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

-- El check de 01 no tenia nom explícit: Postgres l'anomena questions_dificultat_check.
alter table questions drop constraint if exists questions_dificultat_check;
alter table questions add  constraint questions_dificultat_check
  check (dificultat in ('basic', 'mitja', 'avancat', 'molt_dificil'));
