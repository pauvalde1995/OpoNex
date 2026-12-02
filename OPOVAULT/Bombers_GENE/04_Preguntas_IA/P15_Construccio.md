---
tema: 15
nom: Construcció
temari: "[[T15_Construccio]]"
estat: esborrany
voltes: 4
preguntes: 85
ultima_volta: "01/12/2026"
---

# P15 · Tests de Construcció

> **Banc de preguntes IA del tema (en revisió).** Preguntes tipus test (4 opcions) generades a partir del temari `T15_Construccio.md` (manual **MAN.GRAL.010**). La resposta correcta i el desenvolupament són a la línia *Solució*. Cada pregunta cita l'apartat del temari.
>
> ✅ **Primer fitxer amb el format d'examen de `REGLES.md` §2.0**: opcions en **majúscula amb punt final** i **7 preguntes del motlle CORRECTA/INCORRECTA** (~15 %, la proporció real del tribunal).
>
> **Dificultat:** 🟢 **Bàsic** · 🟡 **Mitjà** · 🔴 **Avançat** · ⚫ **Molt difícil**. Ordenades de menys a més dins de cada bloc.
>
> **ID:** `P15-<BLOC>-<núm>` (EST · MAT · FON · VER · HOR · SIS).
>
> ⚠️ **Tema sense bloc de càlcul**, com T12. El manual 2026 és **descriptiu i gairebé sense càlcul**: totes les fórmules (σ = F/A, I = b·h³/12, Euler, esveltesa) són de l'`## Annex`.
>
> ⚠️ **1a volta: no s'ha generat res de l'`## Annex`.** ⬜ **Pendent de Pau — cas fort, com a T12:** aquí l'Annex no és un afegit menor sinó **la meitat del tema preguntable**: coeficients del CTE (1,35 / 1,50 / 1,00), el **peu català**, els percentatges de cavitats dels maons, les temperatures crítiques (acer 300–350 °C, fusta 300 °C i 0,7 mm/min, spalling del formigó), el vocabulari de **fonaments i encavallades** (dovella, clau, monjo, tornapunta) i tot el bloc d'**arcs, voltes i cobertes**. Són ~40 preguntes més.
>
> 🔁 **2a volta (10/10/2026): +3 preguntes**, totes **🔴 Avançat**, fins a les **50** del terra de `REGLES.md` §6. La volta tanca el **parany estrella** del tema —el **vinclament només existeix a compressió**—, la **lectura de parets per gruix** amb el peu català, i el **punt feble del porticat**: la unió pilar-forjat.
>
> ⚫ **3a volta — Molt difícil (21/11/2026): +5 preguntes ⚫** (EST-12 · MAT-10 · FON-07 · VER-07 · SIS-12). Nivell per sobre de 🔴, definit a `REGLES.md` §3: creuen apartats, CORRECTA/INCORRECTA amb dues dades per opció, càlculs de més d'un pas o condicions simultànies.
>
> 🆕 **4a volta — Ampliació de difícils (01/12/2026): +20 🔴 · +10 ⚫.** **Propòsit:** endurir els simulacres (nou repartiment de Pau: 0 % 🟢 · 10 % 🟡 · 50 % 🔴 · 40 % ⚫) sense que es repeteixin: les ⚫ passen de 5 a 15 per tema i les 🔴 arriben a un mínim de 30. A les noves, la correcta **no** és l'opció més llarga (la llargada delatava la resposta, Simulacre 3). IDs: EST-13 · EST-14 · EST-15 · EST-16 · EST-17 · MAT-11 · MAT-12 · MAT-13 · MAT-14 · FON-08 · FON-09 · VER-08 · VER-09 · VER-10 · HOR-08 · HOR-09 · HOR-10 · SIS-13 · SIS-14 · SIS-15 · EST-18 · EST-19 · MAT-15 · MAT-16 · FON-10 · VER-11 · HOR-11 · HOR-12 · SIS-16 · SIS-17.
>
> ### 🔁 Historial de voltes
>
> | Volta | Data | Noves | Acumulat |
> |---|---|---|---|
> | **1a** | 01/08/2026 | 47 | 47 |
> | **2a** | 10/10/2026 | +3 | 50 |
> | **3a · ⚫** | 21/11/2026 | +5 | 55 |
> | **4a · 🔴⚫** | 01/12/2026 | +30 | **85** |
>
> *Terra de `REGLES.md` §6: **50 per tema**.* ✅ **Assolit.**
>
> **Revisió (Pau).** A cada pregunta hi ha `> **PAU** — ⬜ pendent · Feedback:`. Canvia `⬜ pendent` per **✅ aprovada** (va al banc oficial) o **❌ descartada**, i escriu-hi el que vulguis. No toco cap pregunta fins que m'avisis.

## 1. Accions, reaccions i esforços *(§2)*

**P15-EST-01 · 🟢 Bàsic**
Com es classifiquen les accions que actuen sobre una edificació?
- A) Internes, externes i mixtes.
- B) Permanents, variables i accidentals.
- C) Verticals, horitzontals i de torsió.
- D) Estructurals i no estructurals.

*Solució:* **B)** — **permanents** (el pes propi de l'edifici), **variables** (ocupació de persones, mobiliari, vent, neu) i **accidentals** (explosions, impactes, sismes). Les accions són les forces **externes**; les internes són els **esforços**. *(§2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-02 · 🟢 Bàsic**
Quins materials resisteixen especialment bé l'esforç de **tracció**?
- A) L'acer i la fusta.
- B) La pedra i la ceràmica.
- C) El formigó en massa i la terra.
- D) El guix i la calç.

*Solució:* **A)** — l'**acer** i la **fusta** són els materials que resisteixen especialment bé la **tracció**, i per això els **tirants, cables i barres** que estabilitzen coberts i estructures lleugeres són d'aquests materials. La **pedra** i la **ceràmica** —i també el **formigó en massa** i la **terra**— resisteixen bé la **compressió**: són fràgils però molt resistents a l'aixafament. ⚠️ En incendi, els elements a tracció poden **allargar-se** per l'escalfament i perdre tensió i estabilitat. *(§2.4.1 · §2.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-03 · 🟢 Bàsic**
En quins elements apareix principalment l'esforç de **compressió**?
- A) En tirants, cables i barres d'estabilització.
- B) En mènsules i unions cargolades.
- C) En pals, mastelers i elements asimètrics.
- D) En pilars, parets de càrrega, arcs, voltes i fonaments.

*Solució:* **D)** — la **compressió** apareix principalment en **pilars, parets de càrrega, arcs, voltes i fonaments**: són elements **molt sensibles a qualsevol pèrdua de secció o degradació per temperatura**, precisament perquè treballen aixafats. Les altres opcions corresponen a tracció, tallant i torsió. *(§2.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-04 · 🟡 Mitjà**
Què és l'esforç de **flexió**?
- A) Un gir que tendeix a retorçar l'element.
- B) La deformació lateral sobtada d'un element esvelt comprimit.
- C) La combinació de compressió i tracció en una peça que es corba.
- D) El lliscament d'una part de l'element respecte de l'altra.

*Solució:* **C)** — la **flexió** és la **combinació de compressió i tracció** en una peça que **es corba**: la cara còncava es comprimeix i la convexa s'estira. S'hi comporten bé l'**acer, la fusta i el formigó armat**, i és l'esforç dominant a **bigues, jàsseres i mènsules (balcons)**. Les altres opcions són torsió, vinclament i tallant. *(§2.4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-05 · 🟡 Mitjà**
Què és el **vinclament** i de què depèn principalment?
- A) De la humitat del material; afecta sobretot la fusta.
- B) És la deformació lateral sobtada d'un element llarg sotmès a compressió, i depèn de la seva esveltesa.
- C) És el gir d'un element sotmès a torsió, i depèn de la seva secció.
- D) És la fissuració d'un element sotmès a tracció, i depèn del recobriment.

*Solució:* **B)** — l'**esveltesa** és la relació llargada-secció. Afecta sobretot **pilars, parets altes, barres de jàssera i elements en gelosia**. 🔴 La calor o qualsevol reducció de secció **augmenta molt el risc de vinclament**: és un mecanisme de fallada típic en incendi. *(§2.4.6)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-06 · 🟡 Mitjà**
On cal vigilar especialment l'esforç **tallant**?
- A) A la zona propera als recolzaments, en mènsules i en unions cargolades o amb perns.
- B) Al centre de la llum de les bigues.
- C) A la part superior dels pilars.
- D) A la clau dels arcs i les voltes.

*Solució:* **A)** — el tallant vol fer **"lliscar"** una part de l'element respecte de l'altra, i és a prop dels suports on aquest efecte és màxim. L'acer i la fusta el suporten relativament bé, però la zona de recolzament és sempre punt d'inspecció. *(§2.4.5)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-07 · 🟡 Mitjà**
Quina característica té la fallada per **torsió**?
- A) Sempre avisa amb deformacions progressives visibles.
- B) Només es produeix en elements de formigó armat.
- C) Es limita als elements horitzontals.
- D) Els elements sotmesos a torsió poden fallar **sobtadament** si perden rigidesa.

*Solució:* **D)** — els elements sotmesos a **torsió** poden fallar **sobtadament** si perden rigidesa, la torsió és un **gir que tendeix a retorçar** l'element. La resisteixen bé l'**acer** i, segons la secció, la fusta. Apareix en pals o mastelers, banderes, cèrcols perimetrals i elements asimètrics — o sigui que tampoc és cosa només d'elements horitzontals. *(§2.4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-08 · 🟡 Mitjà**
Indica la resposta **INCORRECTA** pel que fa als esforços estructurals:
- A) La tracció estira l'element i la compressió l'aixafa.
- B) La flexió combina compressió i tracció en una peça que es corba.
- C) El vinclament afecta els elements esvelts sotmesos a tracció.
- D) El tallant tendeix a fer lliscar una part de l'element respecte de l'altra.

*Solució:* **C)** — el vinclament apareix en elements esvelts sotmesos a **COMPRESSIÓ**, no a tracció. És el canvi d'una sola paraula que converteix una afirmació certa en falsa: un element estirat no vincla mai, perquè la tracció el que fa és **redreçar-lo**. *(§2.4.1 · §2.4.3 · §2.4.5 · §2.4.6)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-09 · 🟡 Mitjà**
Quina diferència hi ha entre **acció**, **reacció** i **esforç**?
- A) Són tres noms per a la mateixa força segons qui la mesura.
- B) L'acció és la força externa, la reacció és la resposta als punts de recolzament i l'esforç és la reacció interna dins del material.
- C) L'acció és interna, la reacció és externa i l'esforç és la suma de les dues.
- D) L'acció actua en repòs i la reacció i l'esforç només en moviment.

*Solució:* **B)** — la cadena és aquesta: una **acció** externa (pes, vent, impacte) genera **reaccions** als recolzaments i unions, i dins del material apareixen **esforços** que hi resisteixen. Les reaccions depenen del **tipus d'unió** (recolzada, articulada, encastada). *(§2.2 · §2.3 · §2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-10 · 🔴 Avançat**
Segons el principi de l'estabilitat, quina és la seqüència correcta quan una estructura es va degradant?
- A) Els esforços generen deformacions; si superen certs límits apareixen **lesions**, indicador d'una **patologia estructural**; i si la deformació arriba al límit de resistència, es produeix el **col·lapse**.
- B) Primer apareix el col·lapse local, després la lesió i finalment la deformació.
- C) La patologia apareix abans que cap deformació sigui mesurable.
- D) Qualsevol deformació és ja per definició una lesió estructural.

*Solució:* **A)** — la seqüència de degradació és: els **esforços generen deformacions**; si aquestes **superen certs límits** apareixen les **lesions**, que són l'indicador d'una **patologia estructural**; i si la deformació arriba al **límit de resistència**, es produeix el **col·lapse**. El matís clau és que **en condicions normals les deformacions són previstes i acceptables**: una biga que flecta dins del seu marge **no té cap patologia**, i per tant deformació i lesió no són el mateix. Confondre-les porta a alarmar-se davant d'una estructura sana —o, pitjor, a normalitzar-ne una de malalta. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-11 · 🔴 Avançat**
Indica la resposta **INCORRECTA** pel que fa al **vinclament**:
- A) Afecta els elements **esvelts** sotmesos a **compressió**.
- B) Un element sotmès a **tracció** també pot vinclar si és prou esvelt.
- C) Depèn principalment de l'esveltesa de l'element.
- D) És una fallada per inestabilitat, no per esgotament de la resistència del material.

*Solució:* **B)** — el **vinclament només existeix a COMPRESSIÓ**. Un element sotmès a **tracció** no pot vinclar: la força el **redreça**, no el fa pandejar. És el parany estrella del tema, perquè l'opció sona plausible si només es recorda que «depèn de l'esveltesa». *(§2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-12 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre els esforços:
- A) El vinclament és la deformació lateral sobtada d'un element llarg sotmès a tracció, i depèn sobretot de la seva esveltesa.
- B) La flexió és la combinació de compressió i tracció en una peça que es corba, i les mènsules (balcons) hi treballen bàsicament.
- C) L'esforç tallant apareix sobretot en unions cargolades o perns i en bigues a prop del suport.
- D) Els tirants i els cables treballen sobretot a tracció, i en un incendi es poden allargar per l'escalfament i perdre tensió.

*Solució:* **A)** — la falsa és la de l'esforç: el **vinclament** sí que és una deformació lateral sobtada d'un element llarg i sí que depèn de l'**esveltesa**, però es produeix sota **compressió**, no sota tracció; per això afecta **pilars, parets altes** i barres de gelosia. Les altres són certes: la **flexió** combina **compressió i tracció**, i bigues, jàsseres i **mènsules** hi treballen; el **tallant** apareix en **unions cargolades** i a prop dels **recolzaments**; i els **tirants** treballen a **tracció** i el foc els pot fer **allargar**. *(§2.4.1 · §2.4.3 · §2.4.5 · §2.4.6)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-13 · 🔴 Avançat**
Segons la classificació del manual, quin tipus d'acció és un sisme?
- A) Permanent, perquè forma part del terreny on s'assenta l'edifici.
- B) Variable, igual que el vent o la neu que suporta la coberta.
- C) Una acció accidental.
- D) Interna, perquè genera esforços de torsió a l'estructura.

*Solució:* **C)** — les accions poden ser **permanents** (pes propi), **variables** (ocupació, mobiliari, vent, neu) o **accidentals** (**explosions, impactes o sismes**). *(§2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-14 · 🔴 Avançat**
Quan les deformacions d'un element superen els límits previstos, què hi apareix i què indica?
- A) Lesions, indicador d'una patologia estructural.
- B) Reaccions, que tornen l'element a l'equilibri inicial sense danys.
- C) Un col·lapse immediat, sense cap senyal previ visible a l'element.
- D) Tensions de ruptura, que són el valor normal de treball del material.

*Solució:* **A)** — en condicions normals les deformacions són previstes i acceptables; **quan superen certs límits apareixen lesions**, **indicador d'una patologia estructural**. El col·lapse arriba si la deformació assoleix el límit de resistència de l'element. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-15 · 🔴 Avançat**
De què depèn la naturalesa i la direcció d'una reacció en un element estructural?
- A) Només del material de l'element, sigui fusta, acer o formigó.
- B) Del color i del gruix del revestiment que el recobreix.
- C) De la temperatura de l'element en el moment de la càrrega.
- D) Del tipus d'unió i de les càrregues.

*Solució:* **D)** — la naturalesa i la direcció de les **reaccions** depenen del **tipus d'unió (recolzada, articulada, encastada…)** i de les **càrregues**. Són especialment visibles als extrems de bigues, pilars o murs de càrrega. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-16 · 🔴 Avançat**
En quins elements apareix sobretot l'esforç de torsió?
- A) Als fonaments i a les parets de càrrega de pedra o de formigó.
- B) Als pals o mastelers, banderes i elements asimètrics.
- C) A les bigues properes al suport i a les unions cargolades.
- D) Als tirants i cables que estabilitzen els coberts lleugers.

*Solució:* **B)** — la **torsió** apareix en **pals o mastelers, banderes, cercles perimetrals i elements asimètrics**, i la resisteix bé l'acer. Les bigues prop del suport i les unions cargolades són pròpies del **tallant**; els tirants, de la **tracció**; i els fonaments, de la **compressió**. *(§2.4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-17 · 🔴 Avançat**
Què passa amb els tirants i cables que treballen a tracció durant un incendi?
- A) Es contrauen amb la calor i augmenten la seva tensió.
- B) Passen a treballar a compressió i pateixen vinclament.
- C) Poden allargar-se i perdre tensió i estabilitat.
- D) No es veuen afectats, perquè l'acer no perd resistència.

*Solució:* **C)** — els **tirants, cables o barres** que treballen a **tracció** poden **allargar-se per l'escalfament**, perdent tensió i estabilitat. *(§2.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-18 · ⚫ Molt difícil**
Quina parella d'esforç i elements on apareix sobretot és correcta?
- A) Tallant: als tirants i cables dels coberts lleugers.
- B) Compressió: a les bigues, jàsseres i mènsules dels balcons.
- C) Flexió: a les bigues, les jàsseres i les mènsules.
- D) Vinclament: a les unions cargolades i als perns.

*Solució:* **C)** — la **flexió** (compressió + tracció en una peça que es corba) és la de la major part de les **bigues, jàsseres i mènsules (balcons)**. Els tirants treballen a **tracció**; la **compressió** és de pilars, parets, arcs, voltes i fonaments; i les unions cargolades són del **tallant**. *(§2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-EST-19 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre el vinclament:
- A) És una deformació lateral sobtada d'un element llarg sotmès a compressió.
- B) Depèn molt de l'esveltesa, és a dir, de la relació entre llargada i secció.
- C) Afecta sobretot les bigues a flexió i les mènsules dels balcons.
- D) La calor o una reducció de secció n'augmenten molt el risc.

*Solució:* **C)** — és falsa perquè el vinclament afecta sobretot **pilars, parets altes, barres de jàssera o elements en gelosia**, que treballen a **compressió**; les bigues i mènsules treballen a **flexió**. La resta és literal: **deformació lateral sobtada**, depèn de l'**esveltesa** i **la calor o la pèrdua de secció** n'augmenten el risc. *(§2.4.6)*

> **PAU** — ⬜ pendent · Feedback:

## 2. Materials *(§3)*

**P15-MAT-01 · 🟢 Bàsic**
Com es diferencien una **pasta**, un **morter** i un **formigó**?
- A) Pasta = conglomerant + àrids · morter = conglomerant + aigua · formigó = conglomerant + sorra.
- B) Es diferencien només pel tipus de conglomerant emprat.
- C) Pasta = conglomerant + aigua · morter = conglomerant + aigua + sorra · formigó = conglomerant + aigua + àrids.
- D) Pasta = calç · morter = guix · formigó = ciment.

*Solució:* **C)** — la progressió és afegir càrrega: només aigua (**pasta**), aigua i **sorra** (**morter**), aigua i **àrids** (**formigó**). El conglomerant pot ser ciment, calç o guix en qualsevol dels tres casos, per això «Pasta = calç · morter = guix · formigó = ciment» és fals. *(§3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-02 · 🟢 Bàsic**
Què és un **carreu**?
- A) Un maó calat de gran format.
- B) Una peça ceràmica de complement dels forjats.
- C) Un tipus de perfil laminat d'acer.
- D) Una pedra tallada en peces regulars.

*Solució:* **D)** — la pedra es pot trobar **sense treballar**, tallada en peces regulars (**carreus**) o en **lloses**. S'usa en parets estructurals de càrrega, sostres en volta i cúpules, revestiments i paviments. *(§3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-03 · 🟡 Mitjà**
Quina diferència hi ha entre un maó **gero** i una **totxana**?
- A) El gero és massís i la totxana és calada.
- B) El gero és el maó calat i la totxana és el maó foradat.
- C) El gero és ceràmic i la totxana és de formigó.
- D) El gero s'usa en envans i la totxana en murs estructurals.

*Solució:* **B)** — les tres famílies del manual són **massís**, **calat (gero)** i **foradat (totxana)**. La distinció importa en intervenció: el grau de perforació de la peça condiciona la seva capacitat portant, i la **totxana** és de tancament, no d'estructura — per això «El gero s'usa en envans i la totxana en murs estructurals» està al revés. *(§3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-04 · 🟡 Mitjà**
En quins formats habituals trobem l'acer a la construcció?
- A) Perfils laminats (I, H, L, U, T), tubs, barres corrugades i xapes.
- B) Només en barres corrugades per a l'armat del formigó.
- C) En carreus, lloses i peces tallades.
- D) En rotllos i plaques d'aïllament.

*Solució:* **A)** — l'acer es troba a l'obra en **perfils laminats (I, H, L, U, T)**, **tubs**, **barres corrugades** i **xapes**. Les **barres corrugades** són només un d'aquests formats: les que fan de complement del formigó (**formigó armat**). Els **perfils laminats** són els de les estructures metàl·liques, i val la pena saber-ne les lletres perquè **identifiquen la secció d'un cop d'ull**. Els **carreus i lloses** són de pedra, i els **rotllos i plaques** d'aïllament, una altra família de materials. *(§3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-05 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** respecte a la fusta com a material de construcció:
- A) Té una mala relació resistència-pes, cosa que en limita l'ús estructural.
- B) Només es fa servir en construccions tradicionals, no en modernes.
- C) Destaca per la seva bona relació resistència-pes i es fa servir en jàsseres, bigues, pilars i parets.
- D) Resisteix malament la tracció i la flexió.

*Solució:* **C)** — la fusta té una **bona relació resistència-pes** i és present tant en construcció tradicional com moderna (fusta **laminada** per a grans llums). Resisteix bé **tracció, flexió, torsió i tallant**, per això «Resisteix malament la tracció i la flexió» és fals. Formats: serrada, laminada i taulers. *(§3.4 · §2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-06 · 🟡 Mitjà**
Quina és la funció dels materials d'**aïllament** i en quins formats es presenten?
- A) Impedir el pas de l'aigua; es presenten en rotllos de PVC i làmines bituminoses.
- B) Aportar resistència mecànica als tancaments; es presenten en plaques rígides.
- C) Segellar les juntes entre peces ceràmiques; es presenten en pols.
- D) Reduir la transmissió de calor o so; en rotllos i plaques, grànuls a granel o en sacs, i líquids projectats.

*Solució:* **D)** — la funció dels **aïllaments** és **reduir la transmissió de calor o de so**, i es presenten en **rotllos i plaques**, **grànuls a granel o en sacs** i **líquids projectats**. Poden ser minerals (llana de roca o de vidre), sintètics (escumes PU, plaques XPS i EPS), naturals (cotó, llana), a granel (cel·lulosa, arlita) o projectats (perlita, vermiculita). Impedir el pas de l'**aigua** amb rotllos de PVC i làmines bituminoses és feina de les **làmines impermeabilitzants**, que són una família diferent. *(§3.6 · §3.7)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-07 · 🟡 Mitjà**
Per què és útil saber "llegir" una paret des de l'exterior?
- A) Perquè permet saber l'any exacte de construcció de l'edifici.
- B) Perquè el gruix indica si és un envà lleuger, una paret de 15 cm o un mur de 30 cm o més, i això informa de la seva capacitat portant.
- C) Perquè el color de l'arrebossat indica el tipus de conglomerant.
- D) Perquè permet saber si l'edifici té fonaments superficials o profunds.

*Solució:* **B)** — el **gruix** indica si és un **envà lleuger**, una **paret de 15 cm** o un **mur de 30 cm o més**, i això informa directament de la **capacitat portant** i de la resistència: les dimensions de les peces ceràmiques determinen el **gruix final** del mur i, amb ell, la seva **funció**. És informació essencial abans de fer una obertura o valorar un sanejament: distingir un envà d'un mur portant canvia completament la maniobra. *(§3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-08 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre la relació entre materials i esforços:
- A) La pedra i la ceràmica són fràgils però resisteixen molt bé la compressió.
- B) El formigó armat es comporta bé a flexió gràcies a la combinació de formigó i acer.
- C) L'acer resisteix bé la tracció, la flexió i la torsió.
- D) El formigó en massa, sense armar, resisteix la tracció tan bé com la compressió.

*Solució:* **D)** — el formigó és **excel·lent a compressió però dolent a tracció**: precisament per això s'hi afegeix **acer** (formigó **armat**), que assumeix els esforços de tracció. Si el formigó resistís igual a tracció, l'armat no tindria sentit. *(§2.4.1 · §2.4.2 · §2.4.3 · §3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-09 · 🔴 Avançat**
Quins gruixos permet distingir la **lectura d'una paret** des de l'exterior?
- A) Només dues categories: envà no portant i mur de càrrega.
- B) Un **envà lleuger**, una paret de **15 cm** i un mur robust de **30 cm o més**.
- C) Parets de 10, 20 i 40 cm, segons el format del maó emprat.
- D) Qualsevol gruix entre 20 i 60 cm, sense graons intermedis identificables.

*Solució:* **B)** — les dimensions de les peces determinen el gruix final, i llegir-lo des de fora permet distingir un **envà lleuger**, una paret de **15 cm** i un **mur de 30 cm o més**, cosa essencial per valorar-ne la resistència i la **capacitat portant**. Els graons encaixen amb el **peu català** (**2 peus = 3 pams**, 1 peu ≈ **29–30 cm**): **mig peu ≈ 15 cm**, **peu ≈ 30**, **peu i mig ≈ 45** i **dos peus ≈ 60**. El **gruix mínim** d'un mur de càrrega de maó és de **15 cm**. *(§3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-10 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre els materials:
- A) El morter és conglomerant, aigua i àrids, mentre que el formigó és conglomerant, aigua i sorra.
- B) El maó calat s'anomena totxana, i el foradat, gero.
- C) La pasta és conglomerant i sorra, sense aigua, i el morter hi afegeix l'aigua.
- D) El formigó és conglomerant, aigua i àrids, i el maó calat s'anomena gero.

*Solució:* **D)** — el **formigó** és **conglomerant + aigua + àrids**, i els maons **calats** són el **gero** (els **foradats** són la **totxana**). Els paranys: intercanviar la sorra i els àrids entre el morter (**conglomerant + aigua + sorra**) i el formigó; intercanviar gero i totxana; i la pasta, que és **conglomerant + aigua**, sense sorra. *(§3.1 · §3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-11 · 🔴 Avançat**
Quin conglomerant NO s'esmenta al manual com a base de les mescles de pastes, morters i formigons?
- A) El guix.
- B) La calç.
- C) El ciment.
- D) El betum.

*Solució:* **D)** — les mescles s'obtenen amb un **conglomerant: ciment, calç o guix**, barrejat amb aigua i, segons el cas, sorra o àrids. El **betum** apareix a les **làmines impermeabilitzants bituminoses**, no com a conglomerant. *(§3.1 · §3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-12 · 🔴 Avançat**
Què són els revoltons i els cassetons?
- A) Peces ceràmiques que complementen els forjats.
- B) Perfils laminats d'acer en forma d'I i d'H.
- C) Plaques d'aïllament sintètic de tipus XPS o EPS col·locades entre biguetes.
- D) Pedres tallades en peces regulars per a parets de càrrega.

*Solució:* **A)** — els **revoltons i cassetons** són **complements de forjats** de **ceràmica**. Les pedres tallades en peces regulars són els **carreus**, i els perfils I i H, formats de l'**acer**. *(§3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-13 · 🔴 Avançat**
Quins d'aquests són formats habituals de la fusta com a material de construcció?
- A) Perfils laminats, barres corrugades i xapa grecada.
- B) Fusta serrada, fusta laminada i taulers.
- C) Rotllos de PVC i de làmina bituminosa multicapa.
- D) Grànuls a granel de tipus arlita i projectats de perlita.

*Solució:* **B)** — la **fusta** es presenta en **fusta serrada** (bigues, pilars), **fusta laminada** (bigues, parets) i **taulers** (aglomerat, DM, tricapa, multicapa). Perfils i barres corrugades són d'**acer**; els rotllos, de **làmines impermeabilitzants**; i els grànuls i projectats, d'**aïllaments**. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-14 · 🔴 Avançat**
Quin d'aquests és un aïllament projectat segons el manual?
- A) La cel·lulosa a granel.
- B) La llana de roca en rotlle.
- C) La vermiculita.
- D) Les plaques sintètiques d'XPS.

*Solució:* **C)** — els aïllaments **projectats** són de **tipus perlita o vermiculita**. La cel·lulosa i l'arlita són **a granel**, la llana de roca o de vidre va en rotllos o plaques, i l'XPS/EPS són **plaques sintètiques**. *(§3.7)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-15 · ⚫ Molt difícil**
Assenyala la resposta CORRECTA sobre les mescles de conglomerants:
- A) El morter és conglomerant i aigua; la pasta hi afegeix sorra.
- B) La pasta és conglomerant i aigua; el formigó hi afegeix àrids.
- C) El formigó és conglomerant i sorra, sense aigua; el morter hi afegeix àrids.
- D) La pasta és conglomerant i sorra; el morter hi afegeix aigua i àrids.

*Solució:* **B)** — **pasta** = conglomerant + aigua; **morter** = conglomerant + aigua + **sorra**; **formigó** = conglomerant + aigua + **àrids**. Cada distractor intercanvia un dels components. *(§3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-MAT-16 · ⚫ Molt difícil**
Observes una paret des de l'exterior i en llegeixes el gruix. Quina interpretació és coherent amb el manual?
- A) Si fa uns 15 cm, és un mur de càrrega tradicional de pedra o de tàpia.
- B) Si fa 30 cm o més, és un mur robust, amb més capacitat portant.
- C) Si és un envà lleuger, pot ser una pantalla de formigó armat.
- D) Si fa més de 30 cm, segur que és un tancament sense funció.

*Solució:* **B)** — llegir la paret permet distingir **un envà lleuger, una paret de 15 cm o un mur més robust de 30 cm o més**, informació essencial per valorar-ne la **resistència i la capacitat portant**. Els murs de càrrega tradicionals fan de 30 a 60 cm (no 15), i un gruix gran no indica un tancament sense funció. *(§3.3 · §5.4.1)*

> **PAU** — ⬜ pendent · Feedback:

## 3. Fonaments *(§4.1)*

**P15-FON-01 · 🟢 Bàsic**
Quina és la funció dels **fonaments**?
- A) Aportar rigidesa horitzontal davant el vent i els sismes.
- B) Suportar les càrregues d'ús de cada planta.
- C) Transmetre totes les càrregues de l'edifici al terreny, evitant assentaments diferencials, esquerdes o col·lapses.
- D) Compartimentar l'edifici davant la propagació del foc.

*Solució:* **C)** — la seva tipologia depèn de **tres factors**: el terreny, el pes de l'edifici i el sistema estructural. Els **assentaments diferencials** (que una part de l'edifici baixi més que una altra) són el que genera les esquerdes característiques. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-FON-02 · 🟢 Bàsic**
Quan es fa servir una **sabata correguda** en comptes d'una **sabata aïllada**?
- A) Quan el terreny és molt poc resistent i cal repartir el pes per tota la superfície.
- B) Quan les càrregues es distribueixen al llarg d'un mur, en comptes de concentrar-se en punts.
- C) Quan cal transmetre les càrregues a capes profundes del subsòl.
- D) Quan cal retenir terres o sostenir un soterrani.

*Solució:* **B)** — la **sabata correguda** es fa servir quan les càrregues **es distribueixen al llarg d'un mur**, en comptes de concentrar-se en punts. La **correguda** és un fonament **lineal**, típic dels **murs de càrrega** del sistema tradicional; l'**aïllada** és per a **pilars aïllats**, on cada pilar descansa sobre la seva. Les altres opcions descriuen la **llosa**, els **pilots** i el **mur de contenció**. *(§4.1.1 · §4.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-FON-03 · 🟡 Mitjà**
Quan s'utilitza una **llosa de fonamentació**?
- A) Quan l'edifici té pilars molt separats entre si.
- B) Quan cal unir diverses sabates entre elles.
- C) Sempre que es construeixi en pendent.
- D) Quan el terreny és poc resistent o cal repartir molt bé les càrregues.

*Solució:* **D)** — la **llosa de fonamentació** s'utilitza quan el terreny és **poc resistent** o cal **repartir molt bé les càrregues**: és una gran **placa de formigó armat** que ocupa **tota la superfície** de l'edifici i proporciona una base **rígida i contínua**. Unir diverses sabates o pilots entre si és feina dels **encepats i les bigues de lligam**, que no aporten superfície de recolzament nova. *(§4.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-FON-04 · 🟡 Mitjà**
Què són els **pilots** o **micropilots** i quan es fan servir?
- A) Elements cilíndrics clavats o perforats al subsòl, per transmetre les càrregues a capes més profundes i resistents quan el terreny superficial és feble.
- B) Barres d'acer que armen l'interior de les sabates.
- C) Puntals provisionals que sostenen l'estructura durant l'obra.
- D) Peces prefabricades que uneixen el fonament amb el pilar.

*Solució:* **A)** — poden ser de **formigó, acer o fusta**. La idea és **saltar-se** la capa superficial inestable i buscar terreny competent en profunditat. *(§4.1.5)*

> **PAU** — ⬜ pendent · Feedback:

**P15-FON-05 · 🟡 Mitjà**
Quina funció fan els **encepats** i les **bigues de lligam**?
- A) Impermeabilitzar el fonament contra la humitat del terreny.
- B) Substituir els pilars a la planta soterrani.
- C) Unir diverses sabates o pilots entre si, millorant la rigidesa global i compensant moviments del terreny i esforços horitzontals.
- D) Repartir les càrregues de la coberta cap a les façanes.

*Solució:* **C)** — **uneixen diverses sabates o pilots entre si**, millorant la **rigidesa global** i compensant moviments del terreny i esforços horitzontals: són elements de **lligat**: no aporten superfície de recolzament nova, sinó que fan treballar el conjunt de fonaments **solidàriament**. *(§4.1.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-FON-06 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** sobre els murs de contenció i les pantalles:
- A) Són fonaments verticals per retenir terres o sostenir soterranis, i les pantalles contínues també poden actuar com a elements portants.
- B) Són sempre elements no estructurals, sense capacitat portant.
- C) Només es poden fer servir en terrenys horitzontals.
- D) Es classifiquen com a fonaments superficials, igual que les sabates.

*Solució:* **A)** — el matís que cal retenir és el **doble paper**: contenen terres **i**, en el cas de les pantalles contínues, poden **portar càrrega vertical**. Per això «Són sempre elements no estructurals, sense capacitat portant» és fals. S'empren precisament quan cal retenir terres, sostenir soterranis o treballar en **terrenys inclinats**, cosa que desmenteix «Només es poden fer servir en terrenys horitzontals». *(§4.1.6)*

> **PAU** — ⬜ pendent · Feedback:

**P15-FON-07 · ⚫ Molt difícil**
Quin tipus de fonamentació correspon a cadascun d'aquests dos casos? **(1)** Un edifici tradicional amb les càrregues repartides al llarg dels murs de càrrega. **(2)** Un edifici en un terreny superficial feble, amb una capa resistent a força fondària.
- A) (1) Sabatilles aïllades; (2) llosa de fonamentació.
- B) (1) Llosa de fonamentació; (2) encepats i bigues de lligam.
- C) (1) Sabates corregudes; (2) pilots o micropilots.
- D) (1) Sabates corregudes; (2) mur de contenció o pantalles.

*Solució:* **C)** — quan la càrrega es reparteix al llarg d'un **mur**, el fonament és **lineal**: la **sabata correguda**, típica dels murs de càrrega. Quan el terreny de dalt és feble i cal portar les càrregues a **capes més profundes i resistents**, es fan servir **pilots o micropilots**. Els paranys: les **sabatilles aïllades** són per a càrregues **puntuals** (pilars); la **llosa** reparteix les càrregues sobre tota la superfície quan el terreny és poc resistent, però no les porta a fondària; els **encepats** només **uneixen** sabates o pilots; i les **pantalles** serveixen per **retenir terres**. *(§4.1.1 · §4.1.2 · §4.1.3 · §4.1.4 · §4.1.5 · §4.1.6)*

> **PAU** — ⬜ pendent · Feedback:

**P15-FON-08 · 🔴 Avançat**
Quina fonamentació s'usa quan el terreny és poc resistent i cal repartir molt bé les càrregues de tot l'edifici?
- A) Les sabates aïllades sota cada pilar, que concentren la càrrega en un punt.
- B) Les sabates corregudes, sota els murs de càrrega del sistema tradicional.
- C) Una llosa de fonamentació.
- D) Les bigues de lligam soles, sense cap altre element de fonamentació.

*Solució:* **C)** — la **llosa de fonamentació** és una gran **placa de formigó armat que ocupa tota la superfície** de l'edifici: es fa servir quan el **terreny és poc resistent** o cal **repartir molt bé les càrregues**. Si el terreny superficial és feble, també s'usen **pilots** per arribar a capes profundes. *(§4.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-FON-09 · 🔴 Avançat**
De quins materials poden ser els pilots o micropilots?
- A) Només de formigó armat in situ, perquè han de suportar compressió.
- B) De formigó, acer o fusta.
- C) De maó massís o de pedra, com els murs tradicionals.
- D) Només d'acer, perquè han de ser clavats al subsòl a cops.

*Solució:* **B)** — els **pilots o micropilots** són elements **cilíndrics clavats o perforats** al subsòl per transmetre les càrregues a capes més profundes i resistents, i **poden ser de formigó, acer o fusta**. *(§4.1.5)*

> **PAU** — ⬜ pendent · Feedback:

**P15-FON-10 · ⚫ Molt difícil**
Quina parella de cas i fonamentació és correcta?
- A) Pilars aïllats d'un porticat: sabata correguda sota cada pilar.
- B) Mur de càrrega tradicional: sabata aïllada sota el mur.
- C) Soterrani que ha de retenir terres: mur de contenció o pantalla.
- D) Terreny superficial feble: bigues de lligam soles, sense pilots.

*Solució:* **C)** — per **retenir terres i sostenir soterranis** s'usen **murs de contenció o pantalles** (fonaments verticals, que també poden ser portants). Els **pilars aïllats** van sobre **sabates aïllades**, els **murs** sobre **sabates corregudes**, i amb terreny superficial feble calen **pilots**. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

## 4. Elements verticals *(§4.2)*

**P15-VER-01 · 🟢 Bàsic**
Quin gruix tenen habitualment els **murs de càrrega**?
- A) De 5 a 10 cm.
- B) De 10 a 15 cm.
- C) Sempre menys de 20 cm.
- D) De 20 a 60 cm.

*Solució:* **D)** — són **grans gruixos**, fets de maó massís, pedra, tapial o formigó antic, i donen estabilitat **a través de la seva massa** i de la **trava** amb altres murs. En el sistema tradicional el rang habitual és encara més estret: **30–60 cm**. *(§4.2.1 · §5.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-VER-02 · 🟡 Mitjà**
Per què el **pilar** es considera l'element més crític d'una estructura porticada?
- A) Perquè la fallada d'un sol pilar compromet diversos nivells alhora.
- B) Perquè és l'element més car de construir.
- C) Perquè és el que primer es veu afectat per la humitat.
- D) Perquè és l'únic element que treballa a tracció.

*Solució:* **A)** — el pilar **concentra** les càrregues de diversos forjats i les baixa fins als fonaments; si en falla un, se'n van totes les plantes que hi descansaven. En incendi, tant el formigó com l'acer perden capacitat portant i el col·lapse pot ser **ràpid**. Les **unions pilar-forjat** són igualment essencials. *(§4.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-VER-03 · 🟡 Mitjà**
Quina és la funció principal d'una **pantalla estructural**?
- A) Compartimentar l'espai interior de cada planta.
- B) Substituir els fonaments en terrenys rocosos.
- C) Donar rigidesa i resistir els esforços horitzontals (vent i sismes).
- D) Suportar exclusivament el pes propi de la façana.

*Solució:* **C)** — la **pantalla estructural** dona **rigidesa** i **resisteix els esforços horitzontals** —vent i sismes. Són **murs de formigó armat molt més esvelts** que els murs de càrrega tradicionals. Fan d'anti-descavalcament i anti-balanceig, i sovint formen part de soterranis i murs de contenció. ⚠️ Les **esquerdes** hi poden indicar problemes de tracció o flexió. *(§4.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-VER-04 · 🟡 Mitjà**
Quin risc específic presenten les **pilastres**?
- A) Que concentren tota la càrrega de la coberta.
- B) Que poden estar degradades o desenganxades del mur, i confiar en la seva funció pot donar una **falsa sensació de seguretat**.
- C) Que sempre són l'element portant principal de la façana.
- D) Que no es poden reforçar mai.

*Solució:* **B)** — el risc és que poden estar **degradades o desenganxades del mur**, de manera que confiar en la seva funció dona una **falsa sensació de seguretat**: són petits elements verticals sovint **encastats en murs o integrats en façanes**, habituals en edificació antiga i reformes, i **no sempre formen part del sistema estructural original**. Semblen estructura sense ser-ho: aquest és exactament el perill. *(§4.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-VER-05 · 🟡 Mitjà**
Indica la resposta **INCORRECTA** sobre els murs de càrrega:
- A) Suporten directament els sostres i la coberta.
- B) Donen estabilitat a través de la seva massa i de la trava amb altres murs.
- C) Les humitats i la corrosió de biguetes metàl·liques encastades els degraden.
- D) En ser molt gruixuts, toleren bé que s'hi obrin buits grans sense reforç.

*Solució:* **D)** — és justament al revés: hi ha **alt risc en reformes que han eliminat parts del mur**, i **fallada sobtada** en zones amb obertures grans o llindes febles. El sistema de murs de càrrega **no tolera bé l'eliminació o degradació de cap element portador**: el gruix no compensa un buit mal resolt. *(§4.2.1 · §5.5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-VER-06 · 🔴 Avançat**
Per què la fallada d'un element vertical és més greu que la d'un element horitzontal?
- A) Perquè els elements verticals condueixen les càrregues fins als fonaments i la seva fallada pot comprometre de manera **immediata** l'estabilitat de tota l'estructura.
- B) Perquè els elements verticals són sempre de formigó armat.
- C) Perquè els elements horitzontals no suporten cap càrrega.
- D) Perquè els elements verticals no es poden apuntalar.

*Solució:* **A)** — perquè els elements verticals **condueixen les càrregues fins als fonaments** i la seva fallada pot comprometre de manera **immediata** diversos nivells. Els verticals recullen les càrregues dels forjats, jàsseres i cobertes i les **baixen**. Un forjat que cedeix afecta una planta; un pilar o mur que cedeix se'n pot endur diverses. Enllaça amb el **principi de jerarquia estructural**: com més avall és un element, més càrrega acumula. *(§4.2 · §5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-VER-07 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre els elements estructurals:
- A) Els murs de càrrega tenen gruixos de 20 a 60 cm, i en el sistema porticat les parets exteriors continuen sent portants.
- B) Com més avall se situa un element en la jerarquia estructural, més càrrega acumula, i les jàsseres agrupen les càrregues de les bigues secundàries.
- C) Les pantalles estructurals són murs de formigó armat més gruixuts que els murs de càrrega tradicionals, i resisteixen sobretot esforços verticals.
- D) Les lloses de formigó tenen biguetes diferenciades, i esquerdes visibles hi poden indicar sobrecàrrega.

*Solució:* **B)** — les càrregues baixen **de dalt a baix**, i **com més avall** és l'element, **més càrrega acumula** i més greu pot ser el seu col·lapse; les **jàsseres** són les bigues principals que **agrupen les bigues secundàries**. Els paranys: els murs de càrrega sí que fan **20–60 cm**, però en el **sistema porticat** les parets **ja no tenen funció estructural**; les **pantalles** són **més esveltes** que els murs tradicionals i resisteixen sobretot **esforços horitzontals** (vent, sismes); i les **lloses** són plaques contínues **sense biguetes diferenciades**, encara que és cert que les esquerdes poden indicar sobrecàrrega. *(§4.2.1 · §4.2.3 · §4.3.3 · §4.3.4 · §5.3 · §5.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-VER-08 · 🔴 Avançat**
Quines funcions tenen les pantalles estructurals en un edifici modern?
- A) Repartir les càrregues verticals dels pilars al terreny com una llosa.
- B) Tancar l'edifici i aïllar-lo tèrmicament, sense cap funció estructural.
- C) Donar rigidesa i resistir el vent i els sismes.
- D) Reforçar puntualment els murs antics, encastades a la façana.

*Solució:* **C)** — les **pantalles estructurals** són murs de formigó armat esvelts que **donen rigidesa** (anti-descavalcament i anti-balanceig), **resisteixen càrregues de vent i sismes** i formen part de soterranis i murs de contenció. El reforç puntual encastat en murs és la **pilastra**. *(§4.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-VER-09 · 🔴 Avançat**
Quin d'aquests NO és un risc dels murs de càrrega que recull el manual?
- A) Les reformes que n'han eliminat parts.
- B) La corrosió de les biguetes metàl·liques encastades.
- C) La fallada sobtada en obertures grans o llindes febles.
- D) Que no tenen cap funció portant i poden caure sols.

*Solució:* **D)** — els **murs de càrrega** sí que són portants (suporten directament sostres i coberta). Els riscos del manual són les **reformes que n'han eliminat parts**, la degradació per humitats o **corrosió de biguetes encastades** i la **fallada sobtada en obertures grans o llindes febles**. *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-VER-10 · 🔴 Avançat**
Per què les pilastres poden donar una falsa sensació de seguretat?
- A) Perquè poden estar degradades o desenganxades del mur.
- B) Perquè sempre són de formigó armat, encara que semblin de pedra.
- C) Perquè formen sempre part de l'estructura original de l'edifici.
- D) Perquè resisteixen el foc millor que qualsevol pilar de formigó.

*Solució:* **A)** — les **pilastres** són petits reforços verticals encastats en murs o façanes; **no sempre formen part del sistema estructural original** i **poden estar degradades o desenganxades del mur**: falsejar-ne la funció pot donar una falsa sensació de seguretat. *(§4.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-VER-11 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre els pilars:
- A) Formen part del sistema porticat, el més habitual en edificacions modernes.
- B) El formigó armat és el material més comú, i l'acer apareix en naus industrials.
- C) Són l'element més crític d'un porticat: la seva fallada afecta diversos nivells.
- D) Són elements verticals continus que suporten directament sostres i coberta.

*Solució:* **D)** — és falsa perquè els **pilars** són elements verticals **puntuals** que concentren les càrregues dels forjats; els elements **continus** que suporten directament sostres i coberta són els **murs de càrrega**. La resta és literal: **sistema porticat**, **formigó armat** com a més comú i **element més crític**. *(§4.2.1 · §4.2.2)*

> **PAU** — ⬜ pendent · Feedback:

## 5. Elements horitzontals i no estructurals *(§4.3 · §4.4)*

**P15-HOR-01 · 🟢 Bàsic**
Quins són els tres grans tipus de **forjat** segons el material?
- A) De maó, de pedra i de tapial.
- B) Unidireccionals, bidireccionals i reticulars.
- C) De fusta, de metall i de formigó armat.
- D) Massissos, alleugerits i prefabricats.

*Solució:* **C)** — i cadascun es correspon amb una època: **fusta** (edificació antiga), **metall** amb revoltons ceràmics (segles XIX i XX) i **formigó armat** (el més estès avui). Identificar-ne el tipus permet anticipar com respondrà al foc. *(§4.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-02 · 🟡 Mitjà**
Quin comportament té un **forjat de fusta** davant d'un incendi?
- A) Es comporta millor que el metall perquè no es dilata.
- B) Té una vulnerabilitat **alta**, amb deformació i fallada ràpida si el foc avança pel sostre o pels envans.
- C) No es veu afectat mentre no s'assoleixin els 600 °C.
- D) Es comporta com el formigó armat si té prou secció.

*Solució:* **B)** — el **forjat de fusta** té una vulnerabilitat **alta**, amb **deformació i fallada ràpida** si el foc avança pel sostre o pels envans. El sostre i els envans són el camí pel qual el foc arriba a l'estructura de fusta sense que es vegi des de dins de l'estança. És el forjat de l'edificació antiga i el que dona menys marge. *(§4.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-03 · 🟡 Mitjà**
Quin és el risc característic d'un **forjat metàl·lic** en un incendi?
- A) Que perd tota la seva resistència a tracció però manté la compressió.
- B) Que absorbeix l'aigua d'extinció i augmenta de pes.
- C) Que es carbonitza a raó d'uns mil·límetres per minut.
- D) Que el metall es **dilata** amb la calor i pot provocar **despreniments de sostres**.

*Solució:* **D)** — el risc característic del **forjat metàl·lic** és que l'acer **es dilata** amb la calor i pot provocar **despreniments de sostres**. Les bigues d'acer amb **revoltons ceràmics** són habituals als edificis dels segles XIX i XX: en dilatar-se, l'acer **empeny i desencaixa els revoltons**, de manera que el perill immediat no és tant el col·lapse global com la **caiguda de sostre** sobre els intervinents. La **carbonització** a raó de mil·límetres per minut és cosa de la **fusta**. *(§4.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-04 · 🟡 Mitjà**
Com es comporta al foc un **forjat de formigó armat**?
- A) Té bon comportament si el recobriment del ferro és suficient, però pot fallar per pèrdua de capacitat de l'armadura interna.
- B) És totalment immune al foc en qualsevol circumstància.
- C) Es comporta pitjor que el forjat de fusta.
- D) Falla sempre per dilatació dels revoltons ceràmics.

*Solució:* **A)** — la clau és el **recobriment**: el formigó protegeix l'acer interior de la temperatura. Si el recobriment és insuficient o ha saltat, l'armadura s'escalfa, perd capacitat i el forjat cedeix. La mateixa lògica val per a les **lloses de formigó**. *(§4.3.1 · §4.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-05 · 🟡 Mitjà**
Quina diferència hi ha entre una **biga** i una **jàssera**?
- A) La biga és de formigó i la jàssera sempre d'acer.
- B) La jàssera és horitzontal i la biga inclinada.
- C) La **jàssera** és una biga principal, de **major cantell i capacitat**, que agrupa les càrregues de diverses bigues secundàries.
- D) Són sinònims: dos noms per al mateix element.

*Solució:* **C)** — la jerarquia és: biguetes → **bigues** → **jàsseres** → pilars o murs → fonaments. ⚠️ Si falla una jàssera pot provocar un **col·lapse progressiu de diversos trams de forjat**; el risc és especialment alt en incendi quan són **metàl·liques no protegides**. *(§4.3.2 · §4.3.3 · §5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-06 · 🟡 Mitjà**
Què caracteritza una **llosa de formigó** enfront d'un forjat de biguetes?
- A) Que és més lleugera i flexible.
- B) Que és plana i contínua, **sense biguetes diferenciades**, amb gran rigidesa i capacitat portant.
- C) Que no necessita armadura d'acer.
- D) Que només es fa servir en cobertes.

*Solució:* **B)** — la **llosa de formigó** és **plana i contínua, sense biguetes diferenciades**, amb **gran rigidesa i capacitat portant**. En ser contínua reparteix les càrregues en totes direccions. Té **bona resistència al foc si el recobriment del ferro és adequat**, i les **esquerdes visibles** hi poden indicar sobrecàrrega o deformació excessiva. *(§4.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-07 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** sobre els elements **no estructurals**:
- A) Com que no aporten estabilitat, la seva caiguda no representa cap perill per als intervinents.
- B) Els envans i els falsos sostres es consideren elements estructurals de segon ordre.
- C) Poden col·lapsar sense afectar l'estructura principal, però suposen un perill per a intervinents i víctimes i poden **ocultar patologies estructurals**.
- D) Les façanes són sempre elements estructurals.

*Solució:* **C)** — els elements **no estructurals** poden **col·lapsar sense afectar l'estructura principal**, però suposen un **perill per a intervinents i víctimes** i poden **ocultar patologies**. El doble matís és el que cau: **no** sostenen càrregues, però **sí** que maten, i a més **amaguen** el que passa a darrere. Els tancaments (façanes sense funció portadora, cobertes, soleres), les divisions interiors (envans, falsos sostres) i els revestiments hi entren tots. Distingir-los dels estructurals és el primer que ha de fer un bomber en arribar. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-08 · 🔴 Avançat**
Per què un forjat de formigó armat pot fallar en un incendi tot i el seu bon comportament al foc?
- A) Perquè les biguetes de fusta del seu interior es carbonitzen.
- B) Per la pèrdua de capacitat del ferro intern.
- C) Perquè el formigó es dilata més que l'acer i esclata sempre.
- D) Perquè els revoltons ceràmics es fonen per sobre dels 300 °C.

*Solució:* **B)** — el forjat de **formigó armat** té **bon comportament al foc si té recobriment suficient**, però **pot fallar per pèrdua de capacitat del ferro intern**. La dilatació del metall que provoca despreniments és el risc dels forjats **metàl·lics**. *(§4.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-09 · 🔴 Avançat**
Quins punts d'inspecció clau assenyala el manual a les bigues?
- A) Les unions biga-pilar i biga-mur.
- B) El centre de la llum, on el moment flector és màxim sempre.
- C) Els revestiments de guix, que amaguen les esquerdes.
- D) Els falsos sostres, perquè sostenen part del forjat.

*Solució:* **A)** — les bigues suporten càrrega concentrada (la fallada d'una afecta tota una zona del forjat) i les **unions biga-pilar i biga-mur** són **punts d'inspecció clau**. Els falsos sostres són elements **no estructurals**. *(§4.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-10 · 🔴 Avançat**
Quins d'aquests són elements no estructurals?
- A) Les jàsseres i les lloses de formigó.
- B) Els pilars i les pantalles de soterrani.
- C) Els murs de trava i els encepats dels pilots.
- D) Els envans i els falsos sostres.

*Solució:* **D)** — són **no estructurals** els **tancaments** (façanes, cobertes, soleres i parets exteriors sense funció portadora), les **divisions interiors** (envans i falsos sostres) i els auxiliars (revestiments, aïllaments…). Jàsseres, lloses, pilars, pantalles, murs de trava i encepats sí que són estructurals. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-11 · ⚫ Molt difícil**
Quina combinació de forjat i comportament al foc és correcta?
- A) Fusta: vulnerabilitat baixa, perquè es carbonitza i fa de protecció.
- B) Metall: el metall es dilata i pot provocar despreniments de sostres.
- C) Formigó armat: vulnerabilitat alta, encara que tingui recobriment suficient.
- D) Metall: bon comportament si té recobriment suficient del ferro.

*Solució:* **B)** — als forjats **de metall** (bigues d'acer amb revoltons ceràmics), **el metall es dilata amb la calor i pot provocar despreniments de sostres**. Els de **fusta** tenen vulnerabilitat **alta**, i el **bon comportament amb recobriment suficient** és el del **formigó armat**. *(§4.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-HOR-12 · ⚫ Molt difícil**
Segons el principi de jerarquia estructural, quin element és més greu que falli en un porticat?
- A) Una biga secundària d'una planta alta.
- B) Un envà de la planta baixa.
- C) Una jàssera de la coberta, que recull només bigues de coberta.
- D) Un pilar de planta baixa.

*Solució:* **D)** — les càrregues es transmeten **de dalt a baix** (bigues → jàsseres → pilars o murs → fonaments) i **com més avall és un element en la jerarquia, més càrrega acumula i més greu és el seu col·lapse**: un **pilar de planta baixa** compromet diversos nivells. L'envà no és estructural. *(§5.3)*

> **PAU** — ⬜ pendent · Feedback:

## 6. Sistemes constructius *(§5)*

**P15-SIS-01 · 🟢 Bàsic**
En quins tres grans blocs es pot agrupar tot edifici?
- A) L'estructura, els tancaments i les divisions internes.
- B) Els fonaments, els pilars i la coberta.
- C) L'obra gruixuda, els acabats i les instal·lacions.
- D) La façana, el nucli i el badalot.

*Solució:* **A)** — l'**estructura** manté l'edifici dret (fonaments, pilars, murs de càrrega, bigues i forjats), els **tancaments** aïllen i protegeixen de l'exterior (façanes, cobertes, soleres) i les **divisions internes** organitzen l'espai (envans, falsos sostres). Cada part té un comportament diferent davant d'incendis, col·lapses o filtracions. *(§5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-02 · 🟢 Bàsic**
Quin rang de llums es considera de **llums petites**?
- A) Menys de 2 m.
- B) De 2 a 4 m.
- C) De 4 a 8 m.
- D) De 8 a 15 m.

*Solució:* **C)** — **4–8 m**. Per damunt dels **8 m** ja parlem de **grans llums**, que exigeixen sistemes de **pòrtics** per cobrir espais amplis sense pilars intermedis. *(§5.4.1 · §5.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-03 · 🟡 Mitjà**
Per a què es fan servir els sistemes de **grans llums** i quin n'és l'element clau?
- A) Per a habitatges entre mitgeres; l'element clau és el mur de càrrega.
- B) Per cobrir espais amplis **sense pilars intermedis**; l'element clau és el **pòrtic**.
- C) Per a edificis de gran alçada; l'element clau és la pantalla estructural.
- D) Per a soterranis; l'element clau és el mur de contenció.

*Solució:* **B)** — naus industrials, magatzems, pavellons esportius, centres logístics, edificacions agrícoles. El **pòrtic** és el conjunt de **pilars i jàsseres** inclinades o corbades que treballen conjuntament. *(§5.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-04 · 🟡 Mitjà**
Segons el principi de **jerarquia estructural**, quin és el recorregut de les càrregues?
- A) Fonaments → pilars → jàsseres → bigues.
- B) Pilars → fonaments → bigues → jàsseres.
- C) Jàsseres → bigues → fonaments → pilars.
- D) Bigues → jàsseres → pilars o murs → fonaments.

*Solució:* **D)** — les càrregues es transmeten **de dalt a baix**. 🔴 **Com més avall se situa un element en la jerarquia, més càrrega acumula i més greu pot ser el seu col·lapse**: el dany a un pilar o a una jàssera pot comprometre diversos nivells. *(§5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-05 · 🟡 Mitjà**
A partir de quina època es generalitza el sistema de **pilars i forjats** (porticat)?
- A) A partir dels anys 70.
- B) A partir de la postguerra, als anys 40.
- C) A partir de l'any 2000.
- D) Al segle XIX, amb l'arribada de l'acer.

*Solució:* **A)** — el sistema porticat és el model més utilitzat en l'edificació moderna especialment **a partir dels anys 1970**. La data és útil en intervenció: permet estimar el sistema estructural només sabent l'antiguitat de l'edifici. *(§5.4.1 · §5.5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-06 · 🟡 Mitjà**
En un sistema **porticat**, quina funció tenen les parets de façana i els envans?
- A) Suporten el pes dels forjats juntament amb els pilars.
- B) Substitueixen els pilars a les plantes superiors.
- C) **No tenen funció estructural**: fan de tancaments o divisions.
- D) Transmeten les càrregues horitzontals als fonaments.

*Solució:* **C)** — en el **porticat** les parets de façana i els envans **no tenen funció estructural**: fan de **tancaments o divisions**. És justament el que permet **espais més oberts, plantes flexibles i edificis més alts**. L'esquelet resistent són els **pilars i les jàsseres**. ⚠️ Compte de no generalitzar-ho a l'edificació antiga: en el sistema **tradicional** les parets exteriors **sí** que són portants. *(§5.4.1 · §5.5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-07 · 🟡 Mitjà**
Quin comportament tenen els **pòrtics metàl·lics** davant d'un incendi?
- A) Resisteixen millor que els de formigó pel seu poc pes.
- B) Es carbonitzen lentament i de manera previsible.
- C) Mantenen la capacitat portant fins als 800 °C.
- D) L'acer perd resistència amb molta rapidesa i pot provocar **col·lapses sobtats**.

*Solució:* **D)** — als **pòrtics metàl·lics** l'acer **perd resistència amb molta rapidesa** i això pot provocar **col·lapses sobtats**, sense avís previ. Són molt lleugers i ràpids de muntar, i habituals a les naus industrials, però aquesta és la contrapartida. Per comparació: la **fusta** és la que té un comportament **més previsible** al foc —es carbonitza lentament, encara que exigeixi proteccions—, i els **prefabricats de formigó** aguanten bé però, pel seu **pes elevat**, generen **col·lapses molt greus** si falla un punt crític. *(§5.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-08 · 🟡 Mitjà**
Quin avantatge té la **fusta** enfront de l'acer en els pòrtics de grans llums?
- A) Que no necessita cap tipus de protecció contra el foc.
- B) Que el seu comportament davant del foc és **més previsible**.
- C) Que no es pot deformar.
- D) Que permet llums més grans que qualsevol altre material.

*Solució:* **B)** — l'avantatge de la **fusta** és que el seu comportament davant del foc és **més previsible**: la fusta es **carbonitza per fora** i conserva secció resistent a l'interior, cosa que dona un col·lapse anunciat en comptes de sobtat. Ara bé, **exigeix proteccions adequades** (per això «Que no necessita cap tipus de protecció contra el foc» és fals). La **laminada** permet grans llums amb pes reduït, però no és el material de llum màxima. *(§5.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-09 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** sobre el comportament dels sistemes constructius:
- A) El sistema de murs de càrrega **no tolera bé l'eliminació o degradació de cap element portador**, i en el porticat la **unió entre pilars i forjats** és l'element clau de l'estabilitat global.
- B) En el sistema tradicional només les parets interiors tenen funció portant.
- C) En el sistema porticat el punt crític són els envans de compartimentació.
- D) En els pòrtics prefabricats de formigó les unions no són rellevants perquè el material és molt robust.

*Solució:* **A)** — el sistema de **murs de càrrega** **no tolera bé l'eliminació o degradació de cap element portador** —qualsevol tall o buit al mur el compromet—, i en el **porticat** l'element clau de l'estabilitat global és la **unió entre pilars i forjats**. Cada sistema té el seu **punt feble propi**, i encertar-lo és el que canvia la maniobra: al **tradicional** són les parets **exteriors i interiors** que fan de portants, no només les interiors; al **porticat** els **envans no tenen funció estructural**; i als **pòrtics prefabricats** el punt crític són precisament les **unions i els recolzaments**, i no deixen de ser-ho per la robustesa del material. *(§5.5.1 · §5.5.2 · §5.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-10 · 🔴 Avançat**
Què pot desencadenar la pèrdua d'un **únic** element en una estructura de grans llums?
- A) Únicament la caiguda del tancament de façana.
- B) Cap conseqüència, perquè els pòrtics són redundants entre si.
- C) El **col·lapse total de la coberta**, especialment en estructures metàl·liques.
- D) Una deformació local sense afectació de la resta de l'estructura.

*Solució:* **C)** — pot desencadenar el **col·lapse total de la coberta**, especialment en **estructures metàl·liques**: n'hi ha prou amb un pilar, una jàssera o una **unió**. En els sistemes de grans llums no hi ha camins alternatius per a les càrregues, i per això l'estabilitat es confia a la **trava**: unions rígides i **creus de Sant Andreu**. Cada sistema la garanteix de manera diferent, i identificar-la és part del reconeixement. *(§5.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-11 · 🔴 Avançat**
Quin és l'element **clau de l'estabilitat global** d'un sistema porticat i per tant el seu punt crític en emergències?
- A) Les parets de façana, que travessen tota l'alçada de l'edifici.
- B) Les creus de Sant Andreu que travan els pòrtics metàl·lics.
- C) Els envans interiors, que reparteixen les càrregues entre pilars.
- D) La **unió entre pilars i forjats**.

*Solució:* **D)** — en el **sistema porticat** —el més utilitzat en l'edificació moderna, **especialment a partir dels anys 1970**— l'esquelet resistent el formen **pilars i jàsseres**, i la **unió entre pilars i forjats** és l'element clau de l'estabilitat global i el punt crític en emergències. Les **façanes i els envans** precisament **no tenen funció estructural** en aquest sistema. I el **pilar** és l'element més crític perquè la seva fallada **compromet diversos nivells** alhora. *(§4.2 · §5)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-12 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre els sistemes constructius:
- A) Els sistemes de llums petites cobreixen entre 4 i 8 m, i els de grans llums, més de 8 m sense pilars intermedis.
- B) El sistema porticat és el més habitual a partir dels anys 70, i les seves parets no tenen funció estructural.
- C) En els pòrtics metàl·lics l'acer perd resistència molt ràpidament en un incendi, mentre que la fusta té un comportament més previsible.
- D) Els pòrtics prefabricats de formigó tenen bona resistència al foc, i el que menys cal vigilar-hi són les unions, que en són el punt més robust.

*Solució:* **D)** — la falsa és la de les unions: els pòrtics prefabricats de formigó sí que tenen **bona resistència al foc**, però el seu pes elevat fa que la fallada d'un **punt crític** —els **recolzaments o les unions**— pugui provocar **col·lapses molt greus**; les unions són precisament el que **més** cal vigilar. Les altres són certes: llums petites de **4–8 m** i grans llums de **més de 8 m** sense pilars intermedis; el **porticat** s'estén a partir dels **anys 70** i les parets hi són **tancaments**; i l'**acer** perd resistència **molt de pressa** (col·lapses sobtats), mentre que la **fusta** és **més previsible**. *(§5.4.1 · §5.4.2 · §5.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-13 · 🔴 Avançat**
Quin gruix tenen els murs del sistema tradicional de murs de càrrega i de quins materials són?
- A) De 10 a 15 cm, de totxana i guix.
- B) De 30 a 60 cm, de maó massís, pedra o tàpia.
- C) De 15 a 20 cm, de formigó armat esvelt i continu.
- D) De 60 a 100 cm, sempre de carreus de pedra.

*Solució:* **B)** — al **sistema tradicional**, els murs són de **maó massís, pedra o tàpia**, amb gruix de **30 a 60 cm**. (Com a element, els murs de càrrega es donen de 20 a 60 cm.) *(§5.4.1 · §4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-14 · 🔴 Avançat**
Quins sistemes s'utilitzen en naus, magatzems i pavellons per cobrir espais amplis sense pilars intermedis?
- A) Els de grans llums (més de 8 m), basats en pòrtics.
- B) Els de llums petites, de 4 a 8 m, amb murs de càrrega gruixuts.
- C) Els porticats d'habitatge, amb pilars de formigó cada 4 m.
- D) Els de lloses de fonamentació, sense cap element vertical.

*Solució:* **A)** — els **sistemes de grans llums (superiors a 8 m)** cobreixen espais amplis **sense pilars intermedis** (naus, magatzems, pavellons, centres logístics) i l'**element clau són els pòrtics**. Els de **llums petites** són de **4 a 8 m**. *(§5.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-15 · 🔴 Avançat**
Quin element garanteix l'estabilitat d'alguns sistemes constructius, a més de la trava i les unions rígides?
- A) Les creus de Sant Andreu.
- B) Les làmines impermeabilitzants de la coberta plana.
- C) Els falsos sostres de plaques de guix laminat.
- D) Els envans de totxana que separen les naus.

*Solució:* **A)** — cada sistema garanteix l'estabilitat de manera diferent: **trava**, **unions rígides** o **creus de Sant Andreu**. Làmines, falsos sostres i envans no tenen funció estructural. *(§5.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-16 · ⚫ Molt difícil**
Quina combinació de pòrtic de grans llums i risc al foc és correcta?
- A) Metàl·lic: col·lapse sobtat, perquè l'acer perd resistència.
- B) De fusta: col·lapse imprevisible, per la seva lleugeresa.
- C) Prefabricat de formigó: risc baix, perquè és molt lleuger i ràpid de muntar.
- D) Metàl·lic: comportament previsible, però amb proteccions.

*Solució:* **A)** — als **pòrtics metàl·lics** l'acer **perd resistència amb molta rapidesa** i pot provocar **col·lapses sobtats**. La **fusta** té un comportament **més previsible**; el **prefabricat de formigó** és robust però, pel **pes elevat**, pot donar **col·lapses molt greus** si falla un recolzament o una unió. *(§5.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P15-SIS-17 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre el sistema porticat:
- A) Es generalitza a partir dels anys 70 i permet plantes flexibles i edificis alts.
- B) La unió entre pilars i forjats és l'element clau de la seva estabilitat global.
- C) Les façanes i els envans hi conserven la funció estructural dels murs.
- D) En incendi, l'acer i el formigó perden capacitat portant, sobretot als pilars.

*Solució:* **C)** — és falsa perquè al **sistema porticat** les parets **ja no tenen funció estructural**: fan de tancaments o divisions, cosa que permet espais més oberts. La resta és literal: **anys 70**, la **unió pilar-forjat** com a element clau i la pèrdua de capacitat dels **pilars** en incendi. *(§5.4.1 · §5.5.2)*

> **PAU** — ⬜ pendent · Feedback:
