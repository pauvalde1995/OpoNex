# Enunciats legals autosuficients: afegir la norma (09/12/2026)

Problema: als simulacres les preguntes de temes diferents surten barrejades, i un enunciat com «Quin és el primer principi de l'acció preventiva (art. 15.1.a)?» no diu de QUINA norma és l'article. L'examen oficial sempre ho diu.

Tasca, per a cada fitxer P que et diguin (`/Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA/`):
1. Troba els enunciats (la línia just després de `**Pnn-XXX-nn · …**`) que citen un article («art. N», «article N», «lletra x de l'article N») **sense** dir la norma.
2. Afegeix-hi la norma amb la forma curta que fa servir el temari `01_Temario/Tnn_*.md` (mira la cita `(§x.y)` de la solució per saber de quina llei és: els temes legals tenen una secció de primer nivell per norma). Exemples: «(art. 15.1.a de la LPRL)», «segons l'article 18 de la Llei 1/1998», «(art. 11.2 del Decret 276/2016)», «de la Constitució», «de l'Estatut». La primera vegada pot anar amb el nom curt reconegut (LPRL, TREBEP, Llei 17/2015, LO 3/2007, Llei 1/1998, Decret 276/2016, Decret …/… d'estructura del Departament d'Interior, etc.); fes-ho com ho diu el temari.
3. Toca NOMÉS l'enunciat. Ha de continuar acabant en `?` o `:`. No toquis opcions, solucions, IDs, dificultat ni línies `> **PAU**`.
4. Si l'enunciat ja diu la norma en una altra forma («segons la Llei…», «la Constitució…»), no el toquis.
5. `python3 verifica_banc.py Pnn_*.md` ha de sortir ✅.
6. Afegeix al final del bloc `>` de capçalera (abans de `## 1.`): `> 🧾 **Norma a l'enunciat (09/12/2026):** N enunciats completats amb la norma de l'article citat.`

Respon amb: fitxer · N enunciats tocats · dubtes (màx. 5 línies).
