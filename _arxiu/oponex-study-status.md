# Oponex — Study section: status

> ⚠️ **PARCIALMENTE DESFASADO (25/06/2026).**
> Sigue siendo la fuente de la **paleta e iconos de los blocs** (tabla *"Bloc colour palette"*),
> que `App/src/features/study/mock.ts` referencia. Todo lo demás está superado:
> los blocs pasaron de **13 propios a los 9 oficiales A–I** y los temas de **32 a 34**
> (Resolució ISP/2428/2026). Estructura viva: `OPOVAULT/.../01_Temario/_Index_Temari.md`.
> Estado del proyecto: `ESTADO_PROYECTO.md`.

---

Drop this in as a project knowledge file, or paste as a first message in a
new chat to catch Claude up. Update this file (or just mention changes in
chat) as work progresses — this is meant to go stale and be edited, unlike
the custom instructions.

---

## Classification (objective 1)

**Status: done for the first oposición**, pending a possible deeper
accuracy pass.

- Bombers Generalitat de Catalunya temari corrected and recategorized —
  see `OPONEX_STUDY_v2.md`.
- v2 changes (already in `OPONEX_STUDY_v2.md`): split `BLOC DE LLEIS` into
  `BLOC LLEIS GENERALS` (Tema 1-2, generic public-admin law) and
  `BLOC LLEIS SECTORIALS` (Tema 3-7, firefighter-specific law); split
  `BLOC D'OFICIS` to pull out `BLOC SANITARI` (Tema 15, 23 — medical
  content); fixed a typo (TERRIOTRI → TERRITORI); fixed a factual error in
  Tema 5 (law year 17/2025 → 17/2015, confirmed against BOE).
- Finer regrouping agreed (criterion: thematic affinity / "same mental
  mode", more and smaller blocs). Supersedes the v2 bloc layout. **Now 13
  blocs** — all 32 temes still present, none lost:
    - LLEIS GENERALS — 1, 2
    - LLEIS SECTORIALS — 3, 4, 5, 6, 7
    - CIÈNCIES BÀSIQUES — 8, 11, 17 (Tema 17 Mecànica/màquines simples moved
      here from D'OFICIS — it's basic physics, not vehicle mechanics)
    - FOC I EXTINCIÓ — 9, 10
    - HIDRÀULICA I FLUIDS — 12, 19
    - RISC QUÍMIC I PREVENCIÓ — 21, 22
    - ELECTRICITAT — 13, 26 (theory + components)
    - INSTAL·LACIONS — 27, 28 (electrical installations + gas)
    - MOTORS I VEHICLES — 18, 20
    - CONSTRUCCIÓ — 24, 25
    - SANITARI — 15, 23
    - MEDI I CARTOGRAFIA — 14, 16, 29
    - TERRITORI — 30, 31, 32
- Key structural moves vs v2: old `BLOC D'OFICIS` dissolved into
  ELECTRICITAT / INSTAL·LACIONS / MOTORS I VEHICLES / CONSTRUCCIÓ; old
  `BLOC BOMBERIL` split into FOC I EXTINCIÓ / HIDRÀULICA I FLUIDS / RISC
  QUÍMIC I PREVENCIÓ; old `BLOC NATURALESA I TERRITORI` split into MEDI I
  CARTOGRAFIA and TERRITORI.
- Done: 13-bloc layout propagated into the temari file — see
  `OPONEX_STUDY_v3.md` (supersedes v2; same tema content, new bloc tags and
  order).

### Bloc colour palette

Each bloc has an assigned colour (for the Study UI / temari views). Palette
built by thematic family — related blocs share a hue, so the colour alone
signals which "world" a tema belongs to: legals → purples, electric/gas
technical → ambers, mechanical/structural → grays, natural/territory →
greens. Foc = red, hidràulica = blue (water), risc químic = coral (alert),
sanitari = pink.

| # | Bloc | Colour | Hex | Flutter |
|---|------|--------|-----|---------|
| 1 | Lleis generals | Purple | `#7F77DD` | `Color(0xFF7F77DD)` |
| 2 | Lleis sectorials | Purple dark | `#534AB7` | `Color(0xFF534AB7)` |
| 3 | Ciències bàsiques | Teal | `#1D9E75` | `Color(0xFF1D9E75)` |
| 4 | Foc i extinció | Red | `#E24B4A` | `Color(0xFFE24B4A)` |
| 5 | Hidràulica i fluids | Blue | `#378ADD` | `Color(0xFF378ADD)` |
| 6 | Risc químic i prevenció | Coral | `#D85A30` | `Color(0xFFD85A30)` |
| 7 | Electricitat | Amber | `#EF9F27` | `Color(0xFFEF9F27)` |
| 8 | Instal·lacions | Amber dark | `#BA7517` | `Color(0xFFBA7517)` |
| 9 | Motors i vehicles | Gray | `#888780` | `Color(0xFF888780)` |
| 10 | Construcció | Gray dark | `#5F5E5A` | `Color(0xFF5F5E5A)` |
| 11 | Sanitari | Pink | `#D4537E` | `Color(0xFFD4537E)` |
| 12 | Medi i cartografia | Green | `#639922` | `Color(0xFF639922)` |
| 13 | Territori | Green dark | `#3B6D11` | `Color(0xFF3B6D11)` |

Note: blocs 3 and 5 swapped colours vs the first draft (teal ↔ blue) — 3
Ciències is teal, 5 Hidràulica is blue (water).
- Not yet done: a full citation-accuracy pass on every tema's law/decret
  numbers and dates (only Tema 5 has been verified so far). This is the
  natural next step before this temari becomes generation ground-truth.
- Not yet started: classification for any other oposición beyond Bombers
  Generalitat de Catalunya.

## Question generation pipeline (objective 2)

**Status: architecture and decisions settled, no schema or code yet.**

Decided so far (full detail in `oponex-test-generation-pipeline.md`):
- Build tests as a trackable study activity, not a content-publisher
  question bank.
- Past-exam questions ground an AI generator's style/difficulty; study
  content is the only source of truth for generated answers.
- Generation runs offline/backend only, never inside the app. Suggested
  stack: Supabase (Postgres) + a manually-triggered Node/Python script.
- Pipeline: source content + style examples → prompt → LLM call →
  candidate questions (pending review) → automated checks + manual vetting
  → promoted to live questions table → served to app, selection logic
  (weak topics, spaced repetition) lives client-side or in a light endpoint.

Not yet done:
- Postgres schema draft (`source_questions`, `candidate_questions`,
  `questions` tables).
- Claude Code prompt to scaffold the generation script.
- Resolved: where past-exam questions will actually be sourced from
  (official exams vs. any other source) — flagged as an open IP question,
  not yet answered.
- Resolved: whether/when to add a "generate from my own notes" per-user
  feature.

## Next concrete step

Draft the Postgres schema for `source_questions`, `candidate_questions`,
and `questions`, then write the Claude Code prompt to scaffold the
generation script — following the diff-review rule in custom instructions.
(Optional earlier step still open: full citation-accuracy pass on every
tema's law/decret numbers and dates.)
