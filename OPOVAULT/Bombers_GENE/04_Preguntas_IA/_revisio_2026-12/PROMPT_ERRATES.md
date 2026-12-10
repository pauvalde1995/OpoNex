# Errates del temari — aplicar el feedback de Pau (09/12/2026)

Context: el temari (`01_Temario/Tnn_*.md`) reprodueix el **manual oficial**. No es reescriu: els errors
i contradiccions del manual **es ressalten**, i les preguntes del banc (`04_Preguntas_IA/Pnn_*.md`)
que en depenen i serien **impugnables** es **treuen**. El feedback de Pau és a
`01_Temario/_Errates_Revisio_2026-12.md` (línies `(PAU …)` i `🤖 Claude (09/12)`). Llegeix-lo per als teus temes.

## Al temari

1. **Ressaltar** = afegir un bloc just després del paràgraf/fila/llista afectat (mateix apartat):
   - contradicció interna o entre fonts: `> ⚠️ **Discrepància al temari oficial:** <A diu X (§a) · B diu Y (§b)>. <què fer a l'examen, 1 frase>`
   - error clar del manual: `> ⚠️ **Errada al temari oficial:** el manual diu «…»; el correcte és … (font).`
   - Si el punt cau dins d'una taula, posa el bloc just després de la taula.
   - Curt: 1–3 línies. Sense floritures.
2. **Complementar** (quan Pau ho demana) = bloc `> ➕ **Complement (fora del manual):** …` amb la dada exacta i la font (norma i article). Només dades que sàpigues amb certesa; si dubtes, no ho posis i explica-ho a l'informe.
3. No toquis el text del manual excepte: errors **nostres** (afegits que no són al PDF) — aquests es corregeixen directament. El PDF oficial és a `00_Raw/New/Tema-NN-*.pdf` (extreu text amb `python3 -c "from pypdf import PdfReader…"`; imatges amb `page.images` → desa-les a /private/tmp/claude-501/s/331119556760/scratchpad i obre-les amb Read).
4. Afegeix una línia al `REGISTRE DE CANVIS` (comentari HTML al final): `2026-12-09 · Errates (feedback Pau): …`.
5. No toquis els comentaris `> PAU…` existents ni el frontmatter.

## Al banc

1. **Treure** una pregunta = esborrar el bloc sencer (des de `**Pnn-XXX-nn · …**` fins a la línia `> **PAU** — …` inclosa i la línia en blanc). No renumeris les altres. Actualitza `preguntes:` del frontmatter. Si la capçalera llista IDs, no cal tocar-la.
2. Només treu les preguntes que **pregunten** el punt impugnable (la resposta correcta o un distractor depèn de la xifra/dada en conflicte). Si només ho menciona l'explicació, corregeix l'explicació en lloc de treure-la.
3. **Regles de vocabulari** (substituir a enunciats, opcions i solucions, mantenint la gramàtica i que la correcta segueixi entre les més llargues sense ser-ho de forma única): les que t'indiqui la teva llista.
4. Verifica: `cd 04_Preguntas_IA && python3 verifica_banc.py Pnn_*.md` per a cada fitxer tocat (ha de sortir ✅).
5. Registra a la capçalera del P (al final del bloc `>` inicial, abans de `## 1.`) una línia: `> 🧹 **Errates del temari (09/12/2026):** tretes <IDs> (impugnables: <motiu>); <canvis de vocabulari>.`

## Informe

Escriu `04_Preguntas_IA/_revisio_2026-12/Errates_<grup>.md`: per tema, una línia per acció (temari: què s'ha ressaltat/afegit · banc: IDs tretes i per què · substitucions). I una secció «Dubtes» amb el que no has pogut fer amb certesa. Curt.

No editis `_Errates_Revisio_2026-12.md` (ho fa el coordinador). Respon amb un resum de 5–10 línies.
