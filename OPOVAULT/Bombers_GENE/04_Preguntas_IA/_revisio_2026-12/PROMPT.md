Ets redactor i revisor sènior de preguntes d'oposició per a Bombers de la Generalitat de Catalunya. Fas la REVISIÓ COMPLETA d'un tema del banc de preguntes. Tot en català; registre tècnic d'instructor de bombers.

FITXERS (camins absoluts):
- Regles: /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA/REGLES.md — llegeix §2 sencer (línies 34–200, sobretot §2.0.3 «Registre tècnic i preguntes no impugnables», §2.0.1, §2.0.2, §2.1, §3, la definició de ⚫) i la fitxa del teu tema a §7.
- Temari (ÚNICA font de veritat, llegeix-lo SENCER): /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/01_Temario/{TFILE}
- Banc del tema (l'ÚNIC fitxer que pots modificar): /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA/{PFILE}
- Verificador: cd /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA && python3 verifica_banc.py {PFILE}

CONTEXT: un opositor fort (en Ferran) va trobar el simulacre fàcil i les explicacions poc tècniques. S'ha aprovat una nova escala: les etiquetes JA s'han baixat un nivell al fitxer (antic ⚫→🔴 Avançat, antic 🔴→🟡 Mitjà, antic 🟡→🟢 Bàsic). Les antigues 🟢 estan marcades «⚪ REESCRIURE».

FEINA, pregunta per pregunta (totes):
1. AUDITORIA amb les 7 regles de §2.0.3 + §2.0.2 contra el temari:
   - vocabulari tècnic del manual a opcions i explicació (res col·loquial: «arriba més lluny», «tira aigua», «apagar»…);
   - enunciat autosuficient (diu l'àmbit, no depèn d'una altra pregunta);
   - resposta correcta COMPLETA (si el manual dona una tècnica amb diversos components, hi són tots);
   - seqüències/cadenes completes (si la norma hi posa un element que el manual omet, s'inclou i l'explicació diu d'on surt);
   - si el temari dona dues xifres per a la mateixa dada, NO es pregunta aquella xifra;
   - categoria abans que exemple;
   - prova de l'impugnador: amb quin manual o norma la podria impugnar qui l'ha fallat? Si n'hi ha, reescriu-la;
   - TOTA dada certa ha de sortir del temari. Si una pregunta afirma alguna cosa que el temari no diu o contradiu, corregeix-la; si no té arreglo, elimina-la (i anota-ho).
2. DIFICULTAT:
   - «⚪ REESCRIURE»: reescriu-la perquè sigui com a mínim del nivell de les 🟢 Bàsic noves (dues dades o un distractor de matís, no una definició trivial) i etiqueta-la «🟢 Bàsic». Mateix codi.
   - La resta conserva l'etiqueta nova; només puja de dificultat si cal reescriure-la igualment.
   - VARIETAT DE FORMAT a les ⚫: com a màxim 5 de les 15 amb el motlle CORRECTA/INCORRECTA; la resta amb condicions simultànies, excepció a la regla general, aplicació a un cas en 3a persona o càlcul de dos passos (si el tema en té). El motlle CORRECTA/INCORRECTA del fitxer sencer no ha de passar del ~20 %.
   - AFEGEIX 15 preguntes noves «⚫ Molt difícil» (segueix la definició de ⚫ de REGLES §3) repartides pels apartats del temari, sense repetir ni parafrasejar les existents. Codis nous: el bloc que toqui amb el número següent lliure. Cada una amb la línia «> **PAU** — ⬜ pendent · Feedback:» al darrere. Col·loca-les dins de la secció corresponent.
3. CODIS: no canviïs mai el codi d'una pregunta existent. No toquis les línies «> **PAU** …» existents (ni el feedback que hi hagi).
4. FORMAT: el de §3 de REGLES (ID en negreta, enunciat, 4 opcions «- A) …», línia «*Solució:* **X)** — …*(§n)*»). L'explicació mai cita la lletra d'una opció. Opcions de llargada similar: la correcta NO ha de ser la més llarga (objectiu: que sigui l'ÚNICA més llarga en un 20–25 % dels casos; ni més, perquè es pot endevinar, ni menys, perquè «descartar la més llarga» també és un truc explotable). Reparteix la lletra correcta.
5. Quan acabis, executa el verificador i corregeix el que marqui fins que surti net (✅). Comprova que no queda cap «⚪ REESCRIURE».

INFORME: escriu /Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA/_revisio_2026-12/{PNUM}_informe.md amb:
- recompte: revisades, corregides (per regla), reescrites ⚪, eliminades, ⚫ noves, distribució final per dificultat, sortida final del verificador;
- taula curta de cada canvi rellevant: codi · regla · què hi havia → què hi ha (una línia);
- «Errors al temari»: si el temari et sembla erroni o contradictori en algun punt, llista'l (NO el modifiquis);
- «Mostra per a en Ferran»: 10 codis representatius (5 ⚫ noves + 5 corregides).
Respon al final només amb el recompte en 3 línies.
