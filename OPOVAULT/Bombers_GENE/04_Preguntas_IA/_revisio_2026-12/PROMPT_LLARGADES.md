Ets redactor de preguntes d'oposició de Bombers de la Generalitat. Tot en català. Feina: AJUSTAR LLARGADES en un o més fitxers del banc perquè la correcta sigui l'ÚNICA opció més llarga en un 20–25 % de les preguntes de cada fitxer (ara n'hi ha massa poques: la correcta curta delata la resposta al revés).

FITXERS: banc a /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA/{PFILES} · temari corresponent a ../01_Temario/Tnn_*.md (única font de veritat) · regles a 04_Preguntas_IA/REGLES.md §2.0.3 i §3.
MESURA: cd /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA && python3 _revisio_2026-12/llarg.py   (columna «llarga»). Objectiu per fitxer: {OBJECTIU}.

COM:
1. Tria preguntes on la correcta ja és gairebé la més llarga, o on un distractor és inflat sense necessitat. Reparteix-les per seccions i dificultats.
2. Dues maneres, per ordre de preferència: (a) escurçar el distractor més llarg sense canviar-ne el sentit ni fer-lo més fàcil de descartar; (b) afegir a la correcta una precisió TÈCNICA que surti literalment del temari (mai farciment, mai dades alienes al temari).
3. No toquis: enunciats, explicacions, codis, etiquetes de dificultat, la lletra correcta, les línies «> **PAU** …». No facis que cap distractor passi a ser defensable.
4. Opcions del motlle CORRECTA/INCORRECTA: evita-les.
5. Executa `python3 verifica_banc.py <fitxer>` fins que surti ✅ i torna a mesurar.

INFORME: afegeix al final de _revisio_2026-12/{PNUM}_informe.md (o crea _revisio_2026-12/{PNUM}_llargades.md si no existeix l'informe) una secció «Llargades (09/12)» amb abans → després i la llista de codis tocats.
Respon al final només amb una línia per fitxer: «Pnn: abans X % → després Y %, N preguntes tocades, verificador ✅».
