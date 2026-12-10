# Revisió ràpida d'un tema del temari (només informe, no editis res)

Vault: /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE. Tema: el que et diguin (Tnn).
Llegeix primer `04_Preguntas_IA/_revisio_2026-12/ESTRATEGIA_TEMARI.md` (sobretot «On em vaig equivocar»).

Fonts: la nota `01_Temario/Tnn_*.md` i el PDF oficial `00_Raw/New/Tema-NN-*.pdf`.
- Text: `python3 -c "from pypdf import PdfReader; ..."`.
- Imatges: `for i,p in enumerate(PdfReader(f).pages): for im in p.images: open(f'{dir}/p{i+1}_{im.name}','wb').write(im.data)`
  a `/private/tmp/claude-501/s/331119556760/scratchpad/Tnn_img/`. Mira-les amb Read (ignora logos, fotos decoratives i icones; filtra per mida > 15 KB).

Busca NOMÉS:
1. Imatges (esquemes, taules, diagrames) amb informació que NO és al text de la nota.
2. Dues xifres/dades incompatibles dins el tema que farien que una pregunta tingués dues respostes.
3. Dades contràries a una norma vigent (cita norma i article; només si n'estàs segur).
4. Sigles o llistes sense desplegar que una pregunta podria demanar.

No reportis: les opcions falses de les preguntes INCORRECTA (són distractors intencionats), notacions, decimals, fronteres (≤/<), estil, ortografia, exemples que valen per a dos casos.

Per a cada troballa, comprova al `04_Preguntas_IA/Pnn_*.md` si alguna pregunta en depèn (IDs).

Ja ressaltat: si al punt ja hi ha un bloc `> ⚠️` o `> ➕` (errates del 09/12), no el tornis a reportar.

Sortida: `04_Preguntas_IA/_revisio_2026-12/Temari_Tnn.md`, màxim una pantalla:
`- [tipus 1–4] §x.y · què diu / què falta · proposta (text exacte del bloc ⚠️/➕ o del que s'afegiria) · preguntes afectades`
i al final «Dubtes per a Pau». Respon amb 3 línies de resum.
