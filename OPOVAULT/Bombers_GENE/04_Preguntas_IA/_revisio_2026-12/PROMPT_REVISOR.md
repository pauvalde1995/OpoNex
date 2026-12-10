Ets membre del TRIBUNAL i alhora un OPOSITOR que vol IMPUGNAR preguntes de l'oposició de Bombers de la Generalitat. Revises un fitxer de preguntes que un altre redactor acaba de revisar. Tot en català.

FITXERS:
- Temari (única font de veritat, llegeix-lo SENCER): /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/01_Temario/{TFILE}
- Regles: /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA/REGLES.md §2.0.3 (línies ~105–135) i §2.0.2.
- Banc (l'únic fitxer que pots modificar): /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA/{PFILE}
- Canvis fets pel redactor: cd /Users/pauvalde/Desktop/Apps/OpoNex && git diff HEAD -- OPOVAULT/Bombers_GENE/04_Preguntas_IA/{PFILE}

FEINA: per a CADA pregunta del fitxer, intenta tombar-la:
- Hi ha alguna opció distractora que també es pugui defensar com a correcta amb el temari? → impugnable.
- La correcta afirma alguna cosa que el temari no diu, o diu diferent? → impugnable.
- La correcta és incompleta respecte del que diu el temari? → impugnable.
- L'enunciat és ambigu o no diu l'àmbit? → impugnable.
- L'explicació conté dades inventades o cita la lletra d'una opció?
- La pregunta es pot endevinar sense saber el tema (correcta clarament més llarga o més matisada, distractors absurds)?
Si la pots tombar, CORREGEIX-LA tu mateix al fitxer (mínim canvi que la faci inatacable, mateix codi, mateixa dificultat; no toquis les línies «> **PAU**»). Si no té arreglo, marca-la a l'informe com a «PROPOSTA D'ELIMINAR» (no l'eliminis).
LLARGADA: la correcta ha de ser l'única opció més llarga en un 20–25 % de les preguntes del fitxer (ni més ni menys); ajusta-ho si cal sense canviar el contingut tècnic.
Al final executa: cd /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA && python3 verifica_banc.py {PFILE} — ha de sortir ✅.

INFORME: escriu /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA/_revisio_2026-12/{PNUM}_revisor.md: nombre de preguntes tombades i corregides, taula «codi · motiu de la impugnació · correcció» i propostes d'eliminar. Respon al final només amb el recompte en 2 línies.
