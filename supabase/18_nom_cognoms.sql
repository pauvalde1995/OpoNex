-- ════════════════════════════════════════════════════════════════════════════
-- OpoNex · 18 · Nom i cognoms PRIVATS al perfil (27/11/2026)
-- ════════════════════════════════════════════════════════════════════════════
-- Pau: l'usuari tria un NICKNAME (`alias`, l'únic que veuen els altres:
-- rànquing, Guàrdia, marques enviades) i a més desa el seu NOM i COGNOMS reals.
--
-- Nom i cognoms NO surten mai a ningú més:
--   · la RLS de `profiles` (06) només deixa llegir la TEVA fila
--   · `guardia_membres`, `guardia_ranking`, `comunitat_ranking` i
--     `marques_pendents` només retornen `alias`
-- Nullable: els comptes d'abans no en tenen (el Perfil els deixa afegir).
-- ⚠️ Executar ABANS de fer servir l'app nova (puja aquests camps). Idempotent.
-- ════════════════════════════════════════════════════════════════════════════

alter table profiles
  add column if not exists nom     text,
  add column if not exists cognoms text;

alter table profiles drop constraint if exists profiles_nom_chk;
alter table profiles add  constraint profiles_nom_chk check (
  (nom is null or char_length(btrim(nom)) between 1 and 40) and
  (cognoms is null or char_length(btrim(cognoms)) between 1 and 60));

comment on column profiles.nom     is 'Nom real. PRIVAT: només el veu el mateix usuari (RLS). Als altres, només alias.';
comment on column profiles.cognoms is 'Cognoms reals. PRIVAT, com nom.';
