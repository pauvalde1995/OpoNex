# Passada «tribunal impugnador» d'un fitxer P (09–10/12/2026)

Origen: la revisió del Simulacre 5 (`Simulacres/2026-12-09/S5_revisio.md`) va trobar problemes a 8 de 77 preguntes (~10 %). Mira-la com a exemple del nivell que es busca.

Fitxer: `/Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA/Pnn_*.md`. Temari: `01_Temario/Tnn_*.md` (font de veritat; els blocs `> ⚠️` marquen punts en discrepància).

Per a CADA pregunta, llegeix-la com un opositor que vol impugnar-la, contra el temari:
1. **Correcta discutible**: la correcta diu més o menys del que diu el temari (p. ex. «domini» on diu «coneixement adequat i suficient»).
2. **Distractor defensable**: algun distractor també és cert segons el temari (o segons una altra part del temari o un altre tema). En una INCORRECTA: alguna de les «certes» és discutible, o la «falsa» és certa en algun cas.
3. **Enunciat no autosuficient** fora del tema: falta la norma, l'equip, la unitat, el valor de g, «segons el manual de …», o hi ha un referent ambigu («la seva dreta»).
4. **Depèn d'un punt ⚠️** (discrepància/errada marcada al temari) o d'una frontera (≤/<, valor exacte del límit).
5. **Format que delata**: la correcta té una forma diferent de les altres (l'única sense «fase de…», l'única amb parèntesi, l'única que respon les dues parts).
6. **Física/química incorrecta** encara que el temari la simplifiqui (p. ex. 1/d² amb un front de flames): afegir la condició a l'enunciat.

Si NO hi ha problema, no toquis res. Si n'hi ha:
- Arregla-ho amb el canvi mínim (enunciat, una opció o l'explicació). **No canviïs la lletra correcta**, l'ID, la dificultat ni la línia `> **PAU**`.
- Opcions en majúscula i punt final; enunciat acabat en `?` o `:`. La correcta no ha de passar a ser l'única més llarga (regla de llargades: com a molt ~25 % de correctes úniques més llargues al fitxer).
- Si no té arreglo net (depèn d'un ⚠️ o el tema no dona prou base), **treu la pregunta sencera** (bloc des de `**Pnn-…**` fins a la línia `> **PAU**` inclosa) i actualitza `preguntes:` al frontmatter.
- Sigues conservador: només problemes que un tribunal acceptaria o que delaten la resposta. No reescriguis per estil.

Al final:
- `cd 04_Preguntas_IA && python3 verifica_banc.py Pnn_*.md` → ✅ ; `python3 _revisio_2026-12/llarg.py | grep Pnn_` → entre 20 i 25 %.
- Línia a la capçalera (al final del bloc `>`, abans de `## 1.`): `> ⚖️ **Passada impugnador (10/12/2026):** N corregides · M tretes.`
- Informe `04_Preguntas_IA/_revisio_2026-12/Impugnador_Pnn.md`: una línia per pregunta tocada `ID · problema (tipus 1–6) · què s'ha canviat` + «Dubtes per a Pau».
Respon amb: N corregides · M tretes · les 2 més greus (1 línia cadascuna).
