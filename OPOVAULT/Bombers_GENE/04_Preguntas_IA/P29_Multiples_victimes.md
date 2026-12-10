---
tema: 29
nom: Incidents de múltiples víctimes
temari: "[[T29_Multiples_victimes]]"
estat: esborrany
voltes: 5
preguntes: 80
ultima_volta: "09/12/2026"
---

# P29 · Tests d'Incidents de múltiples víctimes

> **Banc de preguntes IA del tema (en revisió).** Preguntes tipus test (4 opcions) generades a partir del temari `T29_Multiples_victimes.md`. La resposta correcta i el desenvolupament són a la línia *Solució*. Cada pregunta cita l'apartat del temari.
>
> ✅ **Format d'examen de `REGLES.md` §2.0**: opcions en majúscula amb punt final i **13 preguntes del motlle CORRECTA/INCORRECTA** (16 %).
>
> **Dificultat:** 🟢 **Bàsic** · 🟡 **Mitjà** · 🔴 **Avançat** · ⚫ **Molt difícil**. Ordenades de menys a més dins de cada bloc.
>
> **ID:** `P29-<BLOC>-<núm>` (IMV · TRIA · START · MET · ORG · ZONA · SEG).
>
> 🔴 **El bloc START admet preguntes de classificació**: el manual porta **7 casos pràctics** resolts, i aquest és l'únic tema on el tribunal pot plantejar un escenari amb constants i demanar el color. S'han aprofitat amb **números diferents** dels del manual, per si ja s'han treballat a classe. Tots els casos diuen explícitament si la víctima **camina**, perquè és el primer paràmetre de l'algoritme.
>
> ⚠️ **1a volta: no s'ha generat res de l'`## Annex`** (decisió de Pau, 01/08/2026).
>
> 🔁 **2a volta (10/10/2026): +17 preguntes**, totes **🔴 Avançat**, fins a les **50** del terra de `REGLES.md` §6. El gruix va al bloc **START amb casos NOUS** —cinc, amb números diferents dels 7 del manual, que ja s'hauran treballat a classe— i cadascun ataca una frontissa diferent de l'algoritme: caminar per sobre de l'hemorràgia, el llindar de 30 rpm, el que separa VERD de GROC, l'estat mental amb constants normals i la **regla d'or del dubte**.
>
> ⚫ **3a volta — Molt difícil (21/11/2026): +5 preguntes ⚫** (START-17 · IMV-10 · ORG-09 · ZONA-04 · MET-06). Nivell per sobre de 🔴, definit a `REGLES.md` §3: creuen apartats, CORRECTA/INCORRECTA amb dues dades per opció, càlculs de més d'un pas o condicions simultànies.
>
> 🆕 **4a volta — Ampliació de difícils (01/12/2026): +10 ⚫.** **Propòsit:** endurir els simulacres (nou repartiment de Pau: 0 % 🟢 · 10 % 🟡 · 50 % 🔴 · 40 % ⚫) sense que es repeteixin: les ⚫ passen de 5 a 15 per tema i les 🔴 arriben a un mínim de 30. A les noves, la correcta **no** és l'opció més llarga (la llargada delatava la resposta, Simulacre 3). IDs: START-18 · START-19 · START-20 · START-21 · ORG-10 · ORG-11 · IMV-11 · MET-07 · SEG-07 · IMV-12.
>
> 🔁 **5a volta — Revisió completa (09/12/2026, feedback de Ferran).** Escala baixada un nivell (antic ⚫ → 🔴, antic 🔴 → 🟡, antic 🟡 → 🟢); auditoria de les 65 amb `REGLES.md` §2.0.3 (casos START amb «no camina» explícit, casos en 3a persona, respostes completes, explicacions que justifiquen primer la correcta, sense negretes a les opcions); **+15 ⚫ noves**: IMV-13 · IMV-14 · TRIA-04 · START-22 · START-23 · START-24 · START-25 · MET-08 · MET-09 · ORG-12 · ORG-13 · ORG-14 · ZONA-05 · SEG-08 · SEG-09.
>
> ### 🔁 Historial de voltes
>
> | Volta | Data | Noves | Acumulat |
> |---|---|---|---|
> | **1a** | 01/08/2026 | 33 | 33 |
> | **2a** | 10/10/2026 | +17 | 50 |
> | **3a · ⚫** | 21/11/2026 | +5 | 55 |
> | **4a · 🔴⚫** | 01/12/2026 | +10 | 65 |
> | **5a · revisió ⚫** | 09/12/2026 | +15 | **80** |
>
> *Terra de `REGLES.md` §6: **50 per tema**.* ✅ **Assolit.**
>
> ⚖️ **Passada impugnador (10/12/2026):** 2 corregides · 0 tretes.
>
> **Revisió (Pau).** A cada pregunta hi ha `> **PAU** — ⬜ pendent · Feedback:`. Canvia `⬜ pendent` per **✅ aprovada** (va al banc oficial) o **❌ descartada**, i escriu-hi el que vulguis. No toco cap pregunta fins que m'avisis.

## 1. Concepte d'IMV *(§1)*

**P29-IMV-01 · 🟢 Bàsic**
Segons el protocol APCAT, a partir de quines xifres es considera un incident de múltiples víctimes (IMV)?
- A) 3 o més víctimes greus o mortals, o 5 o més que requereixen trasllat hospitalari.
- B) 6 o més víctimes greus o mortals, o 10 o més que requereixen trasllat hospitalari.
- C) 10 o més víctimes greus o mortals, o 20 o més que requereixen trasllat hospitalari.
- D) 6 o més víctimes de qualsevol gravetat, o 10 o més ateses in situ per lesions lleus.

*Solució:* **B)** — l'**APCAT** (Protocol d'Atenció a les Persones davant Emergències Greus a Catalunya) considera un IMV a partir de **6 o més víctimes greus o mortals**, o **10 o més víctimes que requereixen trasllat hospitalari**. Són **mínims**: el criteri de fons no és numèric, perquè un IMV és la situació que **desborda la capacitat assistencial local** i depèn de la **relació entre víctimes i recursos**. Els llindars de 3/5 i 10/20 són xifres inventades, i el primer criteri compta víctimes **greus o mortals**, no de qualsevol gravetat. *(§1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-02 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** sobre les característiques d'un incident de múltiples víctimes:
- A) Afecta una regió sencera i comporta el col·lapse de les estructures socials i assistencials.
- B) Es produeix en un entorn geogràfic limitat, amb les estructures socials i assistencials en normalitat.
- C) Requereix sempre la declaració prèvia d'una emergència d'interès nacional per poder activar el protocol.
- D) Es caracteritza perquè, quan arriben els primers equips, el risc ja està controlat i definit.

*Solució:* **B)** — un IMV es dona en un **entorn geogràfic limitat** (no una regió sencera) i amb les **estructures socials i assistencials en normalitat** (no guerra ni col·lapse general). Les quatre característiques del manual són: nombre important de víctimes · entorn geogràfic limitat · estructures en normalitat · i, en el moment inicial, **risc descontrolat o mal definit**, que és justament el contrari d'arribar amb el risc ja controlat. Cap declaració d'emergència d'interès nacional no forma part de la definició. *(§1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-03 · 🟢 Bàsic**
Quin és l'objectiu de la intervenció en un incident de múltiples víctimes?
- A) Salvar cada víctima per separat, començant per la que es troba més a prop.
- B) Traslladar totes les víctimes, tan aviat com es pugui, al centre hospitalari més pròxim.
- C) Obtenir el màxim benefici per al major nombre de persones afectades.
- D) Estabilitzar totes les víctimes a l'escenari abans d'iniciar cap evacuació.

*Solució:* **C)** — l'objectiu és obtenir el **màxim benefici per al major nombre** de persones, **no salvar cada víctima per separat**. Això implica prioritzar qui rep assistència i quan, classificar per gravetat (**triatge**), aplicar maniobres salvadores **només quan calen** i **no comprometre recursos sense benefici real**. Enviar tothom al centre més pròxim el col·lapsaria, i estabilitzar-les totes abans d'evacuar contradiu la priorització. *(§1.4 · §3.7)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-04 · 🟢 Bàsic**
Segons la classificació dels IMV per la causa, en quin tipus d'incident assumeix el lideratge el cos policial?
- A) En les emergències estructurals i tecnològiques, com una explosió en una nau.
- B) En les catàstrofes naturals amb afectació humana directa, com una inundació.
- C) En els accidents de mitjans de transport col·lectiu, com un accident d'autocar.
- D) En els incidents intencionats (il·lícit penal), com un atemptat o un tiroteig.

*Solució:* **D)** — en els **incidents intencionats (il·lícit penal)** —atemptats, tiroteigs, explosions, enverinaments— **el cos policial assumeix el lideratge**, perquè hi ha **risc actiu** (persones armades, explosius secundaris), i els bombers hi actuen **com a suport un cop l'escenari és segur**. Exemples del manual: La Rambla de Barcelona (2017) i París (2015). En les emergències estructurals i tecnològiques, les catàstrofes naturals i els accidents de transport, sense il·lícit penal, el comandament operatiu és de Bombers. *(§1.6 · §3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-05 · 🟢 Bàsic**
Segons el manual, quins factors influeixen en la resposta a un incident de múltiples víctimes, a més del nombre de víctimes?
- A) Únicament la distància al parc de bombers més proper i el nombre de dotacions disponibles a la zona.
- B) La franja horària i la meteorologia, però no el perfil de les víctimes, que valora el META.
- C) Únicament l'hora d'activació del protocol APCAT i el cos que n'assumeix el comandament operatiu, sense altres factors.
- D) La franja horària i la meteorologia, el perfil de les víctimes, la possibilitat de més d'un escenari actiu i les implicacions emocionals i mediàtiques.

*Solució:* **D)** — el manual cita com a factors que influeixen la **franja horària i la meteorologia**, el **perfil de les víctimes** (infants, gent gran, mobilitat reduïda), la possibilitat de **més d'un escenari actiu** (atac coordinat) i les **implicacions emocionals i mediàtiques**. Per això demana una **mirada flexible i adaptativa**: cada incident és únic. El perfil de les víctimes sí que hi compta, i ni la distància al parc ni l'hora d'activació de l'APCAT no hi figuren. *(§1.7)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-06 · 🟢 Bàsic**
Quines funcions assigna el manual al Cos de Bombers en un IMV, més enllà del rescat?
- A) Fer la valoració inicial, liderar la cèl·lula d'avaluació, establir el zonatge i decidir on va el CCA.
- B) Dirigir el triatge avançat, l'evacuació hospitalària i la distribució de víctimes per centres.
- C) Assumir en exclusiva la filiació de totes les víctimes, ferides, il·leses i mortals.
- D) Liderar l'atenció sanitària i decidir l'ordre i la destinació de l'evacuació.

*Solució:* **A)** — més enllà del rescat, els bombers garanteixen la seguretat estructural i operativa, fan la **valoració inicial** i activen el procediment, **lideren la cèl·lula d'avaluació** (amb SEM i seguretat), estableixen el **zonatge** (calenta, tèbia, freda; **excepte en il·lícit penal**) i decideixen la ubicació del **CCA**. El triatge avançat (META), l'atenció sanitària i l'evacuació són del **SEM**, i la filiació recau principalment en **policia i SEM**, amb ajuda dels bombers només a l'inici. *(§1.3 · §1.4 · §3.8)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-07 · 🟡 Mitjà**
En quina de les causes d'IMV tenen els bombers un paper central per l'accés, les recerques i l'establiment de zones segures?
- A) En els accidents de mitjans de transport col·lectiu, com l'autocar de Pineda de Mar (2024).
- B) En les emergències estructurals i tecnològiques: explosions, incendis i ensorraments.
- C) En les àrees de pública concurrència, com l'allau humana del Madrid Arena (2012).
- D) En els incidents intencionats, com l'atemptat de La Rambla de Barcelona (2017).

*Solució:* **B)** — en les **emergències estructurals i tecnològiques** —explosions, incendis, ensorraments— els bombers hi tenen un **paper central** per l'**accés**, les **recerques** i les **zones segures**, amb alt risc de **col·lapse i explosions secundàries**; l'exemple del manual és la nau industrial de Badalona (2020). En els incidents intencionats és el **cos policial** qui assumeix el lideratge, i els bombers actuen com a suport un cop l'escenari és segur. *(§1.6)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-08 · 🟡 Mitjà**
Segons el manual, de què depèn que una situació d'emergència sigui un incident de múltiples víctimes?
- A) Del nombre absolut de víctimes, a partir del llindar que fixa l'APCAT.
- B) De l'extensió del territori afectat i del col·lapse de les estructures assistencials.
- C) De la gravetat de les lesions que presenta la víctima més greu de l'escenari.
- D) De la relació entre les víctimes i els recursos disponibles en un temps útil.

*Solució:* **D)** — un IMV és la situació que **desborda la capacitat assistencial local**: les necessitats sanitàries superen els recursos disponibles en un temps útil, i per això **no depèn exclusivament del nombre de víctimes, sinó de la relació entre aquestes i els recursos**. Els llindars de l'APCAT (6 greus o mortals, o 10 trasllats) són mínims de referència, no la definició. I l'entorn geogràfic és **limitat**, amb les estructures **en normalitat**: el col·lapse general no és un IMV. *(§1.1 · §1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-09 · 🟡 Mitjà**
Indica la resposta **INCORRECTA** pel que fa a l'organització del comandament en un IMV:
- A) Els Mossos assumeixen el comandament operatiu quan hi ha presumpte il·lícit penal i risc afegit.
- B) Els Bombers assumeixen el comandament operatiu en accidents, incendis i ensorraments sense indicis de delicte.
- C) El comandament operatiu equival al lideratge total de la intervenció sobre tots els cossos.
- D) El SEM lidera l'atenció sanitària i l'evacuació, i els Mossos o la policia s'encarreguen de la seguretat.

*Solució:* **C)** — és fals: el comandament operatiu **no equival a lideratge total**, sinó que forma part d'un **model de comandament integrat**, on cada cos conserva el seu àmbit. Són certes la resta: **Mossos** amb presumpte il·lícit penal i risc afegit, **Bombers** en la resta de situacions amb risc sense indicis d'il·lícit penal, i el **SEM** al capdavant de l'atenció sanitària i l'evacuació, amb **Mossos/policia** a càrrec de la seguretat. *(§1.4 · §3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-10 · 🔴 Avançat**
Segons el protocol APCAT, quina d'aquestes situacions compleix per si sola el criteri quantitatiu d'incident de múltiples víctimes?
- A) Un accident amb 9 persones que necessiten trasllat hospitalari, 5 de les quals són greus.
- B) Una intoxicació amb 9 persones que necessiten trasllat hospitalari i cap víctima greu.
- C) Una allau humana amb 20 persones amb lesions lleus ateses al mateix lloc.
- D) Un incendi amb 3 víctimes greus i 3 víctimes mortals.

*Solució:* **D)** — el criteri és **6 o més víctimes greus o mortals**, o **10 o més víctimes que requereixen trasllat hospitalari**: 3 greus més 3 mortals fan **6 greus o mortals**. Els paranys: 9 trasllats (amb 5 greus entre ells) no arriben a cap dels dos llindars; 9 trasllats es queden a un del llindar de 10; i 20 lleus ateses in situ no compleixen cap criteri. Tot i així, l'activació del protocol és un **criteri operatiu, no matemàtic**. *(§1.1 · §3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-11 · 🔴 Avançat**
Un accident deixa 4 morts, 1 ferit greu i 8 ferits lleus; tots els ferits requereixen trasllat hospitalari. Compleix per si sol el criteri quantitatiu d'IMV de l'APCAT?
- A) No: hi ha 5 víctimes greus o mortals i 9 que requereixen trasllat.
- B) Sí, pel criteri de víctimes greus o mortals, perquè n'hi ha 6.
- C) No: els morts no compten en cap dels dos criteris de l'APCAT.
- D) Sí, pel criteri de trasllat hospitalari, perquè en són 10.

*Solució:* **A)** — **no** compleix cap dels dos llindars: greus o mortals són 4 + 1 = **5** (cal **6 o més**), i els trasllats són 1 + 8 = **9** (cal **10 o més**; els morts no es traslladen). Els morts sí que compten en el criteri de víctimes greus o mortals (no en el de trasllat). Tot i així, el primer operatiu pot activar el protocol si percep una **desproporció clara** entre víctimes i mitjans: l'activació és un **criteri operatiu, no matemàtic**. *(§1.1 · §3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-12 · 🔴 Avançat**
Un despreniment cau sobre un càmping i hi ha risc de nous despreniments. Segons la classificació dels IMV per la causa, de quin tipus d'incident es tracta i quina pauta d'actuació hi correspon?
- A) Emergència tecnològica; cal entrar sense esperar per accedir a les víctimes.
- B) Catàstrofe natural; cal actuar amb rapidesa, però amb precaució.
- C) Il·lícit penal; el lideratge és policial fins que l'escenari sigui segur.
- D) Àrea de pública concurrència; el risc principal és l'allau humana.

*Solució:* **B)** — és una **catàstrofe natural amb afectació humana directa** (el manual cita precisament el despreniment sobre un càmping): cal actuar amb **rapidesa però amb precaució**, perquè el **risc no està estabilitzat** (rèpliques, nous despreniments). No hi ha cap indici d'il·lícit penal ni d'origen tecnològic, i l'allau humana és pròpia de les àrees de pública concurrència. *(§1.6)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-13 · ⚫ Molt difícil**
La primera dotació de bombers que arriba a un accident de trànsit compta 4 ferits greus i 7 ferits que requereixen trasllat hospitalari (els 4 greus inclosos). En aquell moment només hi ha dues ambulàncies disponibles a la zona i el cap de la dotació percep una desproporció clara entre víctimes i mitjans. Segons el manual, què correspon?
- A) No activar l'APCAT, perquè no s'arriba ni a 6 greus o mortals ni a 10 trasllats hospitalaris.
- B) Activar l'APCAT, perquè l'activació és un criteri operatiu i no matemàtic.
- C) Esperar que el SEM confirmi el nombre de trasllats abans de decidir si s'activa l'APCAT.
- D) Activar l'APCAT només si, en arribar, la policia hi aprecia indicis d'il·lícit penal.

*Solució:* **B)** — el **primer operatiu que arriba** (bombers, SEM, Mossos o policia local) **activa el protocol APCAT** si percep una **desproporció clara entre víctimes i mitjans**: és un **criteri operatiu, no matemàtic**. Els llindars de **6 greus o mortals** o **10 trasllats** són mínims de referència, però un IMV es defineix per la **relació víctimes/recursos**, que aquí es desborda (7 trasllats per a dues ambulàncies). El parany és aturar-se a la xifra; ni cal esperar el SEM, que no és qui ha de decidir l'activació, ni l'il·lícit penal hi té res a veure: només determina el comandament. *(§1.1 · §3.1 · §3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-IMV-14 · ⚫ Molt difícil**
Segons el manual, quina d'aquestes situacions reuneix alhora les quatre característiques d'un incident de múltiples víctimes?
- A) Una inundació que afecta tota una regió, amb molts ferits, els hospitals operatius i el risc inicial descontrolat.
- B) Un ensorrament amb molts ferits en un barri, en plena situació de conflicte bèlic, amb el risc inicial encara mal definit.
- C) Un accident d'autocar amb molts ferits en un tram de carretera, amb els hospitals operatius i el risc inicial mal definit.
- D) Un incendi en una nau amb molts ferits, els hospitals operatius i el risc ja controlat i definit quan arriben els equips.

*Solució:* **C)** — compleix les quatre: **nombre important de víctimes**, **entorn geogràfic limitat** (un tram de carretera), **estructures socials i assistencials en normalitat** (hospitals operatius) i **risc descontrolat o mal definit** en el moment inicial. Cada una de les altres en falla exactament una: la inundació regional no té un entorn limitat; el conflicte bèlic trenca la normalitat de les estructures; i el risc ja controlat a l'arribada contradiu el risc inicial mal definit. *(§1.2)*

> **PAU** — ⬜ pendent · Feedback:

## 2. El concepte de triatge *(§2.1)*

**P29-TRIA-01 · 🟢 Bàsic**
Segons el manual d'incidents de múltiples víctimes, què estableix el triatge?
- A) Qui rep atenció immediata, qui pot esperar i qui no té possibilitat real de supervivència.
- B) Qui rep atenció immediata, a quin hospital va cada víctima i amb quin mitjà s'evacua.
- C) Qui necessita maniobres salvadores, qui necessita suport vital avançat i qui pot esperar.
- D) Qui s'evacua primer, qui es filia a l'Àrea Sanitària i qui es queda a la zona freda.

*Solució:* **A)** — el **triatge** és la **classificació ràpida** de les víctimes segons el seu estat i les necessitats prioritàries, amb l'objectiu del **màxim benefici per al major nombre**, i estableix **qui rep atenció immediata, qui pot esperar i qui no té possibilitat real de supervivència**. La destinació hospitalària i el mitjà d'evacuació els decideix després el **SEM**, i la filiació és una altra funció. *(§2.1 · §3.7)*

> **PAU** — ⬜ pendent · Feedback:

**P29-TRIA-02 · 🟢 Bàsic**
Què significa la sigla del mètode de triatge START?
- A) Simple Triage And Rapid Treatment.
- B) Sort, Treat, Assess, Rescue, Transport.
- C) Système de Triage et Assistance Rapide en Terrain.
- D) Standard Triage Algorithm for Rescue Teams.

*Solució:* **A)** — **START** són les inicials de **Simple Triage And Rapid Treatment**: una eina **reconeguda internacionalment**, ràpida i senzilla, aplicable per **personal operatiu format**, i el mètode que s'usa principalment a Catalunya. La sigla amb *Sort, Assess…* recorda el **SALT** (*Sort, Assess, Lifesaving Interventions, Treatment/Transport*), que és un mètode mixt. *(§2.2 · §2.5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-TRIA-03 · 🟡 Mitjà**
Segons el manual d'IMV, qui pot aplicar el triatge i en quin nivell el fan els bombers?
- A) Personal sanitari o no sanitari format; els bombers hi apliquen el triatge bàsic.
- B) Només el personal sanitari del SEM, tant en el triatge bàsic com en l'avançat.
- C) Els bombers poden etiquetar les víctimes, però no les poden classificar.
- D) Qualsevol intervinent present, sense cap formació prèvia específica en triatge.

*Solució:* **A)** — el triatge es fa **en fases** i el pot aplicar **personal sanitari o no sanitari format**; els bombers, com a primeres unitats, hi apliquen el **triatge bàsic** amb el mètode **START**. El **triatge avançat** (sistema **META**) sí que és responsabilitat del **personal mèdic**, a l'Àrea Sanitària. Sense formació no es pot aplicar. *(§2.1 · §2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-TRIA-04 · ⚫ Molt difícil**
Un bomber sense titulació sanitària, però format en triatge, és el primer intervinent que arriba a un IMV. Quina combinació d'actuacions s'ajusta al manual?
- A) Aplica el START, amb un temps màxim recomanat de 3 minuts per víctima, i deixa el META al personal mèdic.
- B) Etiqueta les víctimes amb cintes, però la classificació START queda reservada al personal sanitari.
- C) Aplica el START, amb un temps màxim recomanat d'1 minut per víctima, i deixa el META al personal mèdic.
- D) Aplica el START, amb un temps màxim recomanat d'1 minut per víctima, i revalora ell mateix amb el META.

*Solució:* **C)** — el triatge el pot aplicar personal **no sanitari format**, i els bombers, com a primeres unitats, fan el **triatge bàsic START**, amb un **temps màxim recomanat d'1 minut per víctima**; el **triatge avançat META** es fa a l'Àrea Sanitària i és responsabilitat del **personal mèdic**. Cada distractor en falla una condició: els 3 minuts per víctima, reservar la classificació al personal sanitari i assumir el META, que té en compte diagnòstics mèdics. *(§2.1 · §2.2.1 · §2.3)*

> **PAU** — ⬜ pendent · Feedback:

## 3. El mètode START *(§2.2)*

**P29-START-01 · 🟢 Bàsic**
Quin temps màxim recomana el manual per a cada víctima en el triatge START, i què valora el mètode?
- A) 30 segons, i valora les funcions vitals bàsiques.
- B) 1 minut, i valora les funcions vitals bàsiques.
- C) 1 minut, i valora les lesions específiques.
- D) 2 minuts, i valora les lesions específiques.

*Solució:* **B)** — el temps màxim recomanat és d'**1 minut per víctima**, i el START **no valora lesions específiques**, sinó **funcions vitals bàsiques**: respiració, circulació i estat mental. Valorar lesions és propi dels mètodes **basats en lesions** (TSI, RTS), que requereixen més temps. *(§2.2.1 · §2.5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-02 · 🟡 Mitjà**
Quines són les dues úniques maniobres salvadores que es poden fer durant el triatge START?
- A) Obrir la via aèria i controlar una hemorràgia externa greu.
- B) Iniciar la RCP i col·locar la víctima en posició lateral de seguretat.
- C) Immobilitzar la columna cervical i administrar oxigen a alt flux.
- D) Obrir la via aèria i iniciar la RCP si la víctima continua sense respirar.

*Solució:* **A)** — les dues úniques maniobres salvadores del START són **obrir la via aèria** i **controlar una hemorràgia externa greu**. El triatge no és assistència: qualsevol altra maniobra (RCP, immobilitzacions, oxigenoteràpia) aturaria la classificació i perjudicaria la resta de víctimes. Si després d'obrir la via aèria la víctima continua sense respirar, es classifica **NEGRE**, no s'inicia la RCP. *(§2.2.1 · §2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-03 · 🟢 Bàsic**
Quin és el primer paràmetre que es valora en el mètode START i quin color assigna si es compleix?
- A) La respiració espontània; si respira, la víctima és GROC.
- B) El pols radial; si n'hi ha, la víctima és VERD.
- C) L'estat mental; si segueix ordres, la víctima és VERD.
- D) Si la víctima camina; si camina, és VERD.

*Solució:* **D)** — el primer paràmetre és **«camina?»**: si la víctima pot caminar, és **VERD (prioritat 3)** i se la dirigeix a un punt segur. És el filtre més ràpid i separa de cop el gruix de víctimes lleus. Respiració, pols radial i estat mental són el segon, el tercer i el quart paràmetre, i només es valoren en qui no camina. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-04 · 🟡 Mitjà**
En el triatge START, quin color correspon a una víctima que no respira i que, després d'obrir-li la via aèria, continua sense respirar?
- A) Vermell (prioritat 1), per la necessitat d'assistència immediata.
- B) Groc (prioritat 2), mentre conservi el pols radial.
- C) Negre (prioritat 4), perquè no té senyals vitals.
- D) No es classifica fins a la revaloració amb el META.

*Solució:* **C)** — si continua sense respirar després d'obrir la via aèria, és **NEGRE (prioritat 4)**: sense senyals vitals. En canvi, si **comença a respirar** després d'obrir-la, és **VERMELL (prioritat 1)**. Aquesta és la bifurcació del segon paràmetre, i no es pot deixar cap víctima sense classificar. *(§2.2.2 · §2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-05 · 🟡 Mitjà**
En el triatge START, quin llindar de freqüència respiratòria classifica com a VERMELL una víctima que respira espontàniament?
- A) Més de 20 rpm.
- B) Més de 25 rpm.
- C) Més de 30 rpm.
- D) Més de 35 rpm.

*Solució:* **C)** — si la víctima respira espontàniament i la FR és **superior a 30 rpm**, és **VERMELL (prioritat 1)**; si és **inferior a 30**, es passa al paràmetre següent, la **perfusió** (pols radial). *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-06 · 🟡 Mitjà**
Per valorar la perfusió en el triatge START, quin paràmetre aconsella el manual i per què?
- A) El pols radial, perquè és més objectiu.
- B) El reompliment capil·lar, perquè és més ràpid.
- C) La coloració de la pell, perquè no requereix contacte.
- D) La pressió arterial, perquè és la mesura més fiable.

*Solució:* **A)** — el manual aconsella el **pols radial** en comptes del reompliment capil·lar, perquè és **més objectiu**. Si **no hi ha pols radial**, la víctima és **VERMELL**; si és normal, es passa al quart paràmetre, l'**estat mental**. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-07 · 🟢 Bàsic**
En el triatge, què significa el color GROC?
- A) Víctima crítica, amb possibilitat de supervivència amb assistència immediata.
- B) Víctima sense senyals vitals o amb lesions incompatibles amb la vida.
- C) Víctima amb lesions lleus, que pot esperar o rebre atenció ambulatòria.
- D) Víctima greu, que pot esperar un temps limitat.

*Solució:* **D)** — el **groc (prioritat 2)** correspon a víctimes **greus que poden esperar un temps limitat**. La resta de la taula: **vermell (1)**, crítiques però amb possibilitat de supervivència amb assistència immediata; **verd (3)**, lesions lleus; **negre (4)**, sense senyals vitals o amb lesions incompatibles amb la vida. *(§2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-08 · 🟡 Mitjà**
En el triatge START, un home que no pot caminar respira a 36 rpm, té pols radial i segueix ordres simples. Quin color li correspon?
- A) Verd (prioritat 3).
- B) Groc (prioritat 2).
- C) Vermell (prioritat 1).
- D) Negre (prioritat 4).

*Solució:* **C)** — una **FR superior a 30 rpm** classifica directament **VERMELL (prioritat 1)**: n'hi ha prou amb **un sol criteri**, i l'algoritme s'atura sense valorar la perfusió ni l'estat mental. Que tingui pols radial i segueixi ordres el faria groc només amb una FR inferior a 30. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-09 · 🟡 Mitjà**
En el triatge START, una dona que no pot caminar, conscient, respira a 24 rpm i no se li palpa el pols radial. Quin color li correspon?
- A) Verd, perquè està conscient i respira.
- B) Groc, perquè la freqüència respiratòria és normal.
- C) Negre, per l'absència de pols.
- D) Vermell, per perfusió deficient.

*Solució:* **D)** — l'**absència de pols radial** és criteri directe de **VERMELL** (perfusió deficient, indicatiu de xoc), encara que la FR sigui inferior a 30 i la víctima estigui conscient. El **negre** exigeix que **no respiri després d'obrir la via aèria**, no l'absència de pols radial. *(§2.2.2 · §2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-10 · 🟢 Bàsic**
Quines dades han de constar a les targetes de triatge?
- A) Només el color assignat i el nom de la víctima.
- B) Hora i lloc, signes vitals, nom, sexe, edat i observacions.
- C) El diagnòstic mèdic, el tractament i l'hospital de destinació.
- D) L'hospital de destinació, el mitjà d'evacuació i el color.

*Solució:* **B)** — les **targetes de triatge** recullen **hora i lloc**, **signes vitals**, **nom, sexe i edat** i **observacions**. L'alternativa són les **cintes de colors** (canell, turmell o lloc visible). L'etiquetatge ha de ser **visible i entenedor** per garantir la **continuïtat assistencial**. El diagnòstic mèdic és propi del META, i la destinació hospitalària la decideix el SEM. *(§2.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-11 · 🟡 Mitjà**
En el triatge START, un home es desplaça caminant pel seu compte, està orientat i presenta una ferida sagnant a l'avantbraç que ell mateix es comprimeix. Quin color li correspon?
- A) Vermell (prioritat 1), per l'hemorràgia externa activa.
- B) Groc (prioritat 2), per la lesió greu que pot esperar.
- C) Verd (prioritat 3), perquè camina.
- D) Negre (prioritat 4), fins a reavaluar-lo al META.

*Solució:* **C)** — el primer paràmetre del START és **«camina?»**: si la víctima es desplaça pel seu compte és **VERD (prioritat 3)** i se la dirigeix a un punt segur, sense mesurar-li FR, pols ni estat mental. La ferida no canvia el color: controlar una hemorràgia externa greu és una de les **dues maniobres salvadores**, però és un tractament, no un criteri de classificació. *(§2.2.1 · §2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-12 · 🟡 Mitjà**
En el triatge START, una dona que no camina respira espontàniament a 32 rpm, té pols radial i segueix ordres simples. Quin color li correspon?
- A) Groc (prioritat 2), perquè manté la perfusió i l'estat mental.
- B) Vermell (prioritat 1), perquè la FR supera les 30 rpm.
- C) Verd (prioritat 3), perquè està conscient i col·labora.
- D) Negre (prioritat 4), per la freqüència respiratòria.

*Solució:* **B)** — amb una **FR superior a 30 rpm** el START classifica **VERMELL (prioritat 1)**: n'hi ha prou amb **un sol criteri**, i no cal que els altres paràmetres estiguin alterats. Tenir pols radial i seguir ordres donaria **GROC** només si la FR fos inferior a 30. *(§2.2.2 · §2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-13 · 🟡 Mitjà**
En el triatge START, un home no pot caminar per una fractura a la cama, respira a 18 rpm, té pols radial i segueix ordres simples. Quin color li correspon?
- A) Groc (prioritat 2): greu, però pot esperar un temps limitat.
- B) Verd (prioritat 3), perquè les constants són normals.
- C) Vermell (prioritat 1), perquè no es pot desplaçar sol.
- D) Negre (prioritat 4), si no es pot evacuar d'entrada.

*Solució:* **A)** — recorre l'algoritme sense disparar cap criteri de vermell: **no camina**, respira per **sota de 30 rpm**, **té pols radial** i **segueix ordres**, i acaba en **GROC (prioritat 2)**. El que separa el verd del groc és el **primer paràmetre**: el verd és qui es desplaça pel seu compte. No caminar no fa vermell: només ho fan la respiració, la perfusió o l'estat mental. *(§2.2.2 · §2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-14 · 🟡 Mitjà**
En el triatge START, una dona que no camina respira a 26 rpm i té pols radial, però està confosa i no segueix ordres simples. Quin color li correspon?
- A) Groc (prioritat 2), perquè la respiració i la perfusió són correctes.
- B) Verd (prioritat 3), si pot ser acompanyada fins al punt segur.
- C) Negre (prioritat 4), per l'alteració del nivell de consciència.
- D) Vermell (prioritat 1), per l'alteració de l'estat mental.

*Solució:* **D)** — l'**estat mental** és el quart paràmetre: si la víctima **no pot seguir ordres simples o està confosa**, és **VERMELL (prioritat 1)**, encara que la FR i la perfusió siguin normals. L'alteració mental pot ser el primer signe d'una lesió greu que les constants encara no delaten. *(§2.2.2 · §2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-15 · 🟡 Mitjà**
En el triatge START, una víctima que no camina respira a 28 rpm i té pols radial, però per l'estrèpit de l'escenari no es pot determinar si segueix ordres simples. Com es resol la classificació?
- A) Es classifica GROC i es deixa constància a la targeta que l'estat mental és dubtós.
- B) Es classifica amb el color de prioritat superior, és a dir, VERMELL.
- C) Es repeteix la valoració fins a tenir una resposta clara, encara que se superi el minut.
- D) Es deixa sense etiquetar fins que la revalori el personal mèdic amb el sistema META.

*Solució:* **B)** — la **regla d'or** del START és que, **en cas de dubte, es classifica amb el color de prioritat superior**, per **evitar infravaloracions**: aquí, **VERMELL**. No es pot allargar la valoració més enllà del **temps màxim recomanat d'1 minut**, i deixar una víctima sense etiquetar trenca la continuïtat assistencial que garanteixen les cintes i les targetes. *(§2.2.1 · §2.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-16 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** respecte als codis de color del triatge:
- A) El vermell correspon a les víctimes amb lesions incompatibles amb la vida.
- B) El groc correspon a les víctimes amb lesions lleus i atenció ambulatòria.
- C) El negre correspon a víctimes sense senyals vitals o amb lesions incompatibles amb la vida.
- D) El verd correspon a les víctimes crítiques que requereixen assistència immediata.

*Solució:* **C)** — el **negre (prioritat 4)** cobreix **dos supòsits**, i n'hi ha prou amb un: **sense senyals vitals** o amb **lesions incompatibles amb la vida**. La resta: **vermell (1)**, crítiques però amb possibilitat de supervivència amb assistència immediata; **groc (2)**, greus que poden esperar un temps limitat; **verd (3)**, lesions lleus, que poden esperar o rebre atenció ambulatòria. *(§2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-17 · 🔴 Avançat**
Un bomber que fa el triatge START troba dues víctimes que no poden caminar. La 1 respira a 24 rpm i té pols radial, però no pot seguir ordres simples. La 2 no respira, però comença a respirar en obrir-li la via aèria. Quin color correspon a cadascuna?
- A) (1) Vermell; (2) vermell.
- B) (1) Groc; (2) vermell.
- C) (1) Vermell; (2) negre.
- D) (1) Groc; (2) negre.

*Solució:* **A)** — les dues són **VERMELL**. La 1 té una FR inferior a 30 i pols radial, però **no segueix ordres simples**: l'estat mental alterat la fa vermell, encara que les constants siguin normals. La 2 **respira després d'obrir la via aèria**, i això també és vermell; només seria **NEGRE** si **continués sense respirar**. Els paranys: donar groc a qui té les constants bé però no segueix ordres, i negre a qui recupera la respiració. *(§2.2.2 · §2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-18 · 🔴 Avançat**
Un bomber que fa el triatge START troba una víctima que no respira; li obre la via aèria i la víctima comença a respirar a 12 rpm. Quin color li correspon?
- A) Vermell.
- B) Negre.
- C) Groc, perquè la freqüència és inferior a 30 rpm.
- D) Groc, si després té pols radial i segueix ordres.

*Solució:* **A)** — una víctima que no respirava i **respira després d'obrir la via aèria** és **VERMELL (prioritat 1)**, sigui quina sigui la freqüència: no es continua amb els paràmetres de FR, pols i estat mental. Només seria **NEGRE** si continués sense respirar. El llindar de 30 rpm s'aplica a qui **respira espontàniament**. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-19 · 🔴 Avançat**
Un bomber fa el triatge START a cinc víctimes que no caminen: V1 no respira ni després d'obrir-li la via aèria; V2 respira a 34 rpm; V3 respira a 20 rpm, té pols radial i segueix ordres; V4 respira a 18 rpm i no té pols radial; V5 respira a 24 rpm, té pols radial i està confosa. Quantes víctimes són VERMELL?
- A) 2.
- B) 4.
- C) 3.
- D) 1.

*Solució:* **C)** — hi ha **3 vermells**: V2 (**FR superior a 30 rpm**), V4 (**sense pols radial**) i V5 (**estat mental alterat**). V1 és **negre**, perquè no respira després d'obrir la via aèria, i V3 és **groc**, perquè supera els quatre paràmetres sense cap criteri de vermell. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-20 · 🔴 Avançat**
Durant el triatge START, un bomber troba una víctima amb una hemorràgia externa greu a la cuixa i una altra amb una fractura oberta al braç. Quina maniobra pot fer?
- A) Immobilitzar la fractura oberta i controlar l'hemorràgia.
- B) Cap: el triatge no permet fer cap maniobra.
- C) Només immobilitzar la fractura oberta.
- D) Només controlar l'hemorràgia externa greu.

*Solució:* **D)** — el START només admet **dues maniobres salvadores**: **obrir la via aèria** i **controlar una hemorràgia externa greu**. Immobilitzar una fractura no en forma part, perquè aturaria la classificació de la resta de víctimes; però tampoc és cert que el triatge no en permeti cap. *(§2.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-21 · 🔴 Avançat**
Si es dedica el temps màxim recomanat a cada víctima, quants bombers calen com a mínim per fer el triatge START a 24 víctimes en 6 minuts?
- A) 4 bombers.
- B) 6 bombers.
- C) 24 bombers.
- D) 2 bombers.

*Solució:* **A)** — calen **4 bombers**: el temps màxim recomanat és d'**1 minut per víctima**, de manera que cada bomber en classifica 6 en 6 minuts, i 24 / 6 = **4**. *(§2.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-22 · ⚫ Molt difícil**
En un triatge START, totes aquestes víctimes no poden caminar. Quina és GROC?
- A) Respira a 26 rpm, té pols radial i està confosa.
- B) Respira a 22 rpm, no té pols radial, segueix ordres simples i només té una contusió lleu al braç.
- C) Respira a 34 rpm, té pols radial i segueix ordres simples.
- D) Respira a 18 rpm, té pols radial, segueix ordres simples i té una fractura oberta de fèmur.

*Solució:* **D)** — la víctima amb FR de **18 rpm**, **pols radial** i que **segueix ordres simples** supera els quatre paràmetres sense cap criteri de vermell i és **GROC (prioritat 2)**; la fractura oberta no hi compta, perquè el START **no valora lesions específiques**, sinó **funcions vitals bàsiques**. Cada una de les altres falla exactament un paràmetre i és **VERMELL**: l'estat mental alterat (confosa), l'absència de pols radial i la FR superior a 30 rpm. *(§2.2.1 · §2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-23 · ⚫ Molt difícil**
Un bomber fa el triatge START a sis víctimes que no caminen: V1 no respira ni després d'obrir-li la via aèria; V2 no respira, però comença a respirar en obrir-li la via aèria; V3 respira a 33 rpm; V4 respira a 20 rpm, té pols radial i segueix ordres; V5 respira a 16 rpm, té pols radial i no respon a ordres verbals; V6 respira a 24 rpm, té pols radial i segueix ordres. Segons l'ordre d'evacuació del manual, quines s'evacuen en primer lloc?
- A) V1, V2 i V3.
- B) V2, V3 i V5.
- C) V2 i V3.
- D) V3 i V5.

*Solució:* **B)** — s'evacuen primer els **vermells**, i ho són **V2, V3 i V5**: V2 perquè **respira després d'obrir la via aèria**, V3 per **FR superior a 30 rpm** i V5 per **estat mental alterat**, encara que les constants siguin normals. V1 és **negre** (no respira després d'obrir la via) i V4 i V6 són **grocs**, que van en segon lloc, abans dels verds. Els paranys: incloure el negre, oblidar el vermell per estat mental i classificar com a negre qui recupera la respiració. *(§2.2.2 · §3.7)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-24 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre el mètode de triatge START:
- A) Si la víctima respira espontàniament, una freqüència respiratòria inferior a 30 rpm la classifica directament com a VERMELL.
- B) Valora funcions vitals bàsiques (respiració, circulació i estat mental), i no lesions específiques, amb un màxim d'1 minut per víctima.
- C) Per valorar la perfusió aconsella el pols radial en comptes del reompliment capil·lar, perquè és més objectiu.
- D) En cas de dubte, la víctima es classifica amb el color de prioritat superior, per evitar infravaloracions.

*Solució:* **A)** — és falsa per una sola paraula: és una FR **superior** a 30 rpm la que classifica **VERMELL**; si és **inferior a 30**, es passa a valorar la **perfusió** (pols radial). Les altres són certes: el START valora **funcions vitals bàsiques** i no lesions, amb **1 minut per víctima**; aconsella el **pols radial** perquè és **més objectiu**; i, en cas de dubte, aplica el **color de prioritat superior**. *(§2.2.1 · §2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-START-25 · ⚫ Molt difícil**
Un bomber que fa el triatge START troba una víctima que no camina, respira a 22 rpm, no té pols radial i presenta una hemorràgia externa greu a la cuixa. Quina actuació s'ajusta al mètode?
- A) Controlar l'hemorràgia i classificar-la GROC, perquè la FR és inferior a 30 rpm.
- B) Classificar-la VERMELL sense controlar l'hemorràgia, perquè el triatge no admet maniobres.
- C) Controlar l'hemorràgia, immobilitzar la cama i classificar-la VERMELL per l'absència de pols.
- D) Controlar l'hemorràgia externa greu i classificar-la VERMELL per l'absència de pols radial.

*Solució:* **D)** — el START permet **controlar una hemorràgia externa greu** (una de les **dues úniques maniobres salvadores**, amb obrir la via aèria) i classifica **VERMELL** qualsevol víctima **sense pols radial**, encara que la FR sigui inferior a 30. Cada distractor en falla una condició: donar groc ignorant l'absència de pols; negar que es pugui fer cap maniobra; i afegir una immobilització, que no és cap de les dues maniobres permeses. *(§2.2.1 · §2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

## 4. Altres mètodes de triatge *(§2.3 · §2.5)*

**P29-MET-01 · 🟢 Bàsic**
Què és el sistema META en un incident de múltiples víctimes i qui n'és responsable?
- A) El triatge bàsic que apliquen els bombers a peu d'incident, amb els quatre paràmetres.
- B) El triatge avançat que es fa a l'Àrea Sanitària, responsabilitat del personal mèdic.
- C) El triatge avançat que es fa a la zona calenta, responsabilitat dels bombers formats.
- D) El sistema de filiació de les víctimes, responsabilitat dels cossos policials i del SEM.

*Solució:* **B)** — el **META** és el **triatge avançat** que es fa quan les víctimes arriben a l'**Àrea Sanitària**, i n'és responsable el **personal mèdic**. A diferència del START, té en compte **diagnòstics mèdics i necessitats terapèutiques**, i serveix per afinar la classificació: estabilització immediata, assignació de recursos i ordre i destinació de l'evacuació. L'Àrea Sanitària és a la zona freda, no a la calenta. *(§2.3 · §3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P29-MET-02 · 🟡 Mitjà**
Com es classifiquen els mètodes de triatge segons la seva operativitat?
- A) Funcionals, basats en lesions i mixtos.
- B) Bàsics, avançats i hospitalaris de referència.
- C) Prehospitalaris, hospitalaris i de catàstrofe.
- D) Individuals, col·lectius i massius.

*Solució:* **A)** — segons l'operativitat, els mètodes són **funcionals** (només funcions vitals; ràpids però imprecisos en casos complexos: START, CareFlight), **basats en lesions** (més precisos però amb més temps i coneixement, fase hospitalària: TSI, RTS) i **mixtos** (combinen funcions vitals i lesions: SALT). *(§2.5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-MET-03 · 🟡 Mitjà**
Indica la resposta **INCORRECTA** sobre la comparació de mètodes de triatge:
- A) El START és molt ràpid i senzill, però pot sobrevalorar o infravalorar.
- B) El SALT és més complet i estructurat, però més lent i tècnic.
- C) El CareFlight és molt ràpid per mobilitat, però no valora l'estat mental.
- D) El TSI/RTS és el més recomanable per al triatge inicial a l'escenari.

*Solució:* **D)** — és fals: el **TSI/RTS** té alta precisió mèdica, però **requereix dades clíniques i temps**, i el seu àmbit són els **hospitals i el triatge avançat**, no la primera intervenció. A Catalunya s'usa principalment el **START**, i el professional s'adapta al sistema del comandament mèdic. Les altres tres afirmacions reprodueixen la taula comparativa del manual. *(§2.5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-MET-04 · 🟡 Mitjà**
Quina diferència de fons hi ha entre el triatge START i el sistema META?
- A) El META té en compte diagnòstics mèdics i necessitats terapèutiques.
- B) El META només valora funcions vitals bàsiques, però amb llindars més estrictes.
- C) El META l'apliquen els bombers a l'escenari i el START, el personal mèdic.
- D) El META substitueix el START des del primer contacte amb la víctima.

*Solució:* **A)** — el **META** té en compte **diagnòstics mèdics i necessitats terapèutiques**, mentre que el **START** és funcional i només valora **funcions vitals bàsiques** (respiració, circulació i estat mental). El META el fa el **personal mèdic** a l'**Àrea Sanitària** per afinar la classificació, assignar recursos i fixar l'ordre i la destinació de l'evacuació: no substitueix el START, sinó que el **revalora**. *(§2.2.1 · §2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-MET-05 · 🟡 Mitjà**
On s'apliquen típicament els mètodes de triatge TSI i RTS i quin inconvenient tenen?
- A) A la primera intervenció extrahospitalària, i poden sobrevalorar o infravalorar.
- B) Als hospitals i al triatge avançat, i requereixen dades clíniques i temps.
- C) A les emergències prehospitalàries, i no valoren l'estat mental de la víctima.
- D) Als incidents complexos amb personal format, i són més lents i tècnics.

*Solució:* **B)** — el **TSI** (*Trauma Severity Index*) i l'**RTS** (*Revised Trauma Score*) són mètodes **basats en lesions**, d'alta precisió mèdica, propis dels **hospitals i del triatge avançat**, i el seu inconvenient és que **requereixen dades clíniques i temps**. Sobrevalorar o infravalorar és el risc del START; no valorar l'estat mental, del CareFlight; i ser més lent i tècnic, del SALT. *(§2.5.1 · §2.5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-MET-06 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre els mètodes de triatge:
- A) En cas de dubte, el START classifica la víctima amb el color de prioritat inferior, per no saturar els recursos.
- B) El START recomana un màxim d'1 minut per víctima i només admet dues maniobres salvadores: obrir la via aèria i controlar una hemorràgia externa greu.
- C) El CareFlight és un mètode funcional molt ràpid, però no valora l'estat mental de la víctima.
- D) El SALT és un mètode mixt, que combina la valoració de les funcions vitals i de les lesions.

*Solució:* **A)** — és falsa: en cas de dubte, el START classifica amb el color de **prioritat superior**, per **evitar infravaloracions**. Les altres són certes: **1 minut** per víctima i **dues maniobres salvadores** (obrir la via aèria i controlar una hemorràgia externa greu); el **CareFlight** és funcional i **no valora l'estat mental**; i el **SALT** és **mixt**. *(§2.2.1 · §2.5.1 · §2.5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-MET-07 · 🔴 Avançat**
Quina parella de mètode de triatge i característica és correcta?
- A) SALT: funcional i el més ràpid de tots els mètodes.
- B) CareFlight: funcional, però no valora l'estat mental.
- C) TSI: mixt i d'ús extrahospitalari, sobre el terreny.
- D) START: basat en el tipus i la gravetat de les lesions.

*Solució:* **B)** — el **CareFlight** (Austràlia) és **funcional** i molt ràpid per mobilitat, però **no valora l'estat mental**. El SALT és **mixt** i més lent; el TSI és **basat en lesions** i hospitalari; i el START és **funcional**: valora funcions vitals, no lesions. *(§2.5.1 · §2.5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-MET-08 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre els mètodes de triatge segons la seva operativitat:
- A) Els funcionals, com el START i el CareFlight, valoren només funcions vitals i són precisos en casos complexos.
- B) Els basats en lesions, com el TSI i l'RTS, són més precisos, però requereixen més temps i coneixement.
- C) Els mixtos, com el SALT, combinen funcions vitals i lesions, i són més complets i estructurats, però més lents i tècnics.
- D) El START és el que s'usa principalment a Catalunya, i el professional s'adapta al sistema del comandament mèdic.

*Solució:* **A)** — és falsa per una sola paraula: els mètodes **funcionals** (START, CareFlight) valoren només funcions vitals i són ràpids i senzills, però **imprecisos** en casos complexos. Les altres són certes: els **basats en lesions** (TSI, RTS) són més precisos però requereixen més temps i coneixement (fase hospitalària); els **mixtos** (SALT) són més complets i estructurats però més lents i tècnics; i a Catalunya s'usa principalment el **START**, adaptant-se al sistema del comandament mèdic. *(§2.5.1 · §2.5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-MET-09 · ⚫ Molt difícil**
Quin mètode de triatge compleix alhora aquestes tres condicions: és funcional, la seva aplicació típica és la primera intervenció extrahospitalària i valora l'estat mental de la víctima?
- A) El CareFlight.
- B) El START.
- C) El SALT.
- D) L'RTS.

*Solució:* **B)** — el **START** és **funcional**, la seva aplicació típica és la **primera intervenció extrahospitalària** i el seu quart paràmetre és l'**estat mental** (seguir ordres simples). El **CareFlight** també és funcional i prehospitalari, però **no valora l'estat mental**; el **SALT** és **mixt** i s'aplica en incidents complexos amb personal format; i l'**RTS** és **basat en lesions** i hospitalari. *(§2.2.2 · §2.5.1 · §2.5.2)*

> **PAU** — ⬜ pendent · Feedback:

## 5. Organització de la intervenció *(§3.1–§3.3)*

**P29-ORG-01 · 🟢 Bàsic**
Qui activa el protocol APCAT en un IMV i amb quin criteri?
- A) El SEM, un cop feta la valoració sanitària completa de totes les víctimes.
- B) El primer operatiu que arriba, si percep una desproporció clara entre víctimes i mitjans.
- C) La sala de control del 112, en rebre l'avís, quan es confirmen 6 víctimes greus o mortals.
- D) El comandament operatiu, un cop constituït el CCA i comptades les víctimes.

*Solució:* **B)** — l'activa el **primer operatiu que arriba** (bombers, SEM, Mossos o policia local) si, en la primera valoració, percep una **desproporció clara entre víctimes i mitjans**. És un **criteri operatiu, no matemàtic**: no cal esperar el recompte, ni la valoració sanitària completa, ni el CCA. *(§3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-02 · 🟡 Mitjà**
Qui forma la cèl·lula d'avaluació en un IMV i quant de temps actua?
- A) Els comandaments de tots els grups actuants, durant tota la intervenció.
- B) Els caps de Bombers i del SEM, fins que arriba la unitat mòbil de comandament.
- C) Un representant del SEM, un de Bombers i un de Mossos; només en la fase inicial.
- D) Un únic comandament designat per la sala de control, fins al final del servei.

*Solució:* **C)** — la cèl·lula d'avaluació la formen **tres figures**: un representant del **SEM**, un dels **Bombers** i un dels **Mossos** (o policia local), i **actua només en la fase inicial**. Valora l'escenari, defineix el Pla d'acció i les prioritats, estableix criteris de seguretat i prepara el **CCA**; després la rellevan els comandaments naturals, que es coordinen al CCA. *(§3.2 · §3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-03 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** sobre el comandament operatiu en un IMV segons l'APCAT:
- A) Recau sempre en els Bombers, com a operatiu de referència, i la resta de cossos s'hi subordinen.
- B) Recau en els Mossos si hi ha il·lícit penal i en els Bombers en la resta, dins un comandament integrat.
- C) El determina el SEM segons el nombre de víctimes greus o mortals que hi ha a l'escenari en arribar.
- D) Recau en el cos que arriba primer al lloc, i el manté fins al final de la intervenció sense relleu.

*Solució:* **B)** — segons l'APCAT, el comandament operatiu recau en els **Mossos d'Esquadra** quan hi ha **presumpte il·lícit penal** i risc afegit, i en els **Bombers** en la resta de situacions amb risc sense indicis d'il·lícit penal. No equival a lideratge total: forma part d'un **model de comandament integrat**. El primer que arriba només fa la primera valoració i activa el protocol. *(§3.1 · §3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-04 · 🟢 Bàsic**
Segons el manual, amb quins criteris s'ordena l'evacuació de les víctimes d'un IMV?
- A) Per ordre d'arribada dels mitjans de transport a l'Àrea Sanitària, sense tenir en compte el color.
- B) Gravetat (vermells, grocs, verds) i proximitat de l'hospital de referència.
- C) Gravetat inversa (verds primer, per alliberar espai) i proximitat de l'hospital.
- D) Gravetat (vermells, grocs, verds), necessitats especialitzades i capacitat hospitalària.

*Solució:* **D)** — s'evacua segons el **grau de gravetat** (1r vermells, 2n grocs, 3r verds), les **necessitats especialitzades** (trauma, cremats, pediatria) i la **capacitat de cada hospital**. Per **evitar el col·lapse** d'un únic centre, les víctimes es distribueixen entre hospitals comarcals o bàsics, de referència i d'alta tecnologia; per això la proximitat sola no és criteri. Ho decideix el **SEM**. *(§3.7)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-05 · 🟢 Bàsic**
Per a què serveix la filiació de les víctimes d'un IMV, segons el manual?
- A) Per determinar les responsabilitats civils i penals derivades de l'incident.
- B) Per seguir les víctimes traslladades, informar els familiars i mantenir un registre ordenat.
- C) Per calcular els recursos sanitaris i el nombre d'ambulàncies necessàries.
- D) Per fer el triatge avançat de les víctimes i decidir la destinació hospitalària de cadascuna.

*Solució:* **B)** — la **filiació** permet fer el **seguiment de les víctimes traslladades**, **informar els familiars**, gestionar la informació judicial i sanitària i mantenir un **registre ordenat**. Inclou **totes** les persones (ferides, il·leses i mortals) i recau principalment en els **cossos policials i el SEM**, amb ajuda dels bombers en les fases inicials. *(§3.8)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-06 · 🟡 Mitjà**
Què és el Centre de Comandament Avançat (CCA) en un IMV?
- A) La zona on s'agrupen les víctimes per rebre una primera valoració i ser evacuades.
- B) L'estructura de tres figures que fa la primera valoració conjunta de l'escenari.
- C) El primer cercle de seguretat que delimiten els Mossos al voltant de l'incident.
- D) El punt de trobada dels comandaments dels cossos, continuació de la cèl·lula d'avaluació.

*Solució:* **D)** — el **CCA** és el **punt de trobada dels comandaments** dels cossos (Bombers, SEM, Mossos, policies locals, Protecció Civil) i la **continuació natural de la cèl·lula d'avaluació**, ara amb els caps operatius de cada servei: s'hi coordinen les actuacions i es prenen les decisions estratègiques. L'espai on s'agrupen les víctimes és l'**Àrea Sanitària**, i l'estructura de tres figures és la **cèl·lula d'avaluació**. *(§3.2 · §3.5 · §3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-07 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** respecte a la cèl·lula d'avaluació d'un IMV:
- A) La formen els caps operatius de cada servei i es manté activa durant tota la intervenció.
- B) La lidera el SEM, perquè la primera valoració de l'escenari és essencialment sanitària.
- C) Defineix el Pla d'acció i les prioritats, estableix criteris de seguretat i prepara el CCA.
- D) S'encarrega de fer el triatge avançat de les víctimes que arriben a l'Àrea Sanitària.

*Solució:* **C)** — la cèl·lula d'avaluació **valora l'escenari**, **defineix el Pla d'acció i les prioritats**, **estableix criteris de seguretat** i **prepara la instal·lació del CCA**. La formen tres figures (SEM, Bombers i Mossos o policia local), la **lideren els bombers** i **actua només en la fase inicial**. El triatge avançat és del personal mèdic, amb el META. *(§1.3 · §3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-08 · 🟡 Mitjà**
Com es distribueixen les víctimes d'un IMV entre hospitals i qui ho decideix?
- A) Totes al centre de referència més proper, per no dispersar la informació; el CCA.
- B) Entre hospitals de diversos nivells, per evitar el col·lapse d'un sol centre; el SEM.
- C) Segons la capacitat de les ambulàncies disponibles a cada moment; els Bombers.
- D) Per ordre d'arribada a l'Àrea Sanitària, independentment del color; el SEM.

*Solució:* **B)** — per **evitar el col·lapse d'un únic centre**, les víctimes es reparteixen entre hospitals **comarcals o bàsics, de referència i d'alta tecnologia**, segons la gravetat, les necessitats especialitzades i la capacitat de cada hospital. Les decisions les pren el **SEM**, amb **suport logístic** dels bombers si cal (helicòpter, 4x4). *(§3.7)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-09 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre l'organització d'un incident de múltiples víctimes:
- A) La cèl·lula d'avaluació està formada per un representant del SEM, un dels Bombers i un dels Mossos (o policia local).
- B) En un atemptat, el comandament operatiu recau en els Mossos d'Esquadra, i els bombers només entren amb autorització expressa.
- C) L'Àrea Sanitària s'ubica dins la zona tèbia i la gestionen els Bombers, amb el suport del SEM.
- D) El triatge avançat amb el sistema META es fa a l'Àrea Sanitària i és responsabilitat del personal mèdic.

*Solució:* **C)** — és falsa: l'Àrea Sanitària s'ubica **dins la zona freda** i la **gestiona el SEM**, tot i que els bombers sovint en donen suport logístic al muntatge i la protecció. Les altres són certes: la **cèl·lula d'avaluació** la formen SEM, Bombers i Mossos; amb **il·lícit penal**, el comandament és dels Mossos i els bombers entren **només amb autorització expressa**; i el **META** el fa el personal mèdic a l'Àrea Sanitària. *(§2.3 · §3.2 · §3.3 · §3.5 · §4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-10 · 🔴 Avançat**
Quina parella de situació i comandament operatiu és correcta, segons l'APCAT?
- A) Tiroteig amb agressor actiu: els Bombers, per l'atenció als ferits.
- B) Accident d'autocar sense indicis de delicte: el SEM.
- C) Explosió en una fàbrica, sense indicis de delicte: els Bombers.
- D) Atemptat amb explosius: el SEM, per l'atenció a les víctimes.

*Solució:* **C)** — els **Bombers** tenen el comandament operatiu en les situacions amb risc **sense indicis d'il·lícit penal**: accidents, incendis, ensorraments, fenòmens extrems i **tecnològics**, com una explosió en una fàbrica. Amb presumpte il·lícit penal (tiroteig, atemptat) el té **Mossos**; el SEM lidera l'atenció sanitària, però no té el comandament operatiu. *(§3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-11 · 🔴 Avançat**
Quin és l'ordre d'evacuació de les víctimes d'un IMV i qui en decideix la distribució hospitalària?
- A) Grocs, vermells i verds; ho decideixen els Bombers.
- B) Verds, grocs i vermells; ho decideixen els Mossos.
- C) Vermells, verds i grocs; ho decideix el CCA.
- D) Vermells, grocs i verds; ho decideix el SEM.

*Solució:* **D)** — s'evacua per gravetat: **1r vermells, 2n grocs, 3r verds**, i la distribució entre hospitals la decideix el **SEM**, amb suport logístic de Bombers si cal. *(§3.7)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-12 · ⚫ Molt difícil**
En un incendi amb ensorrament parcial d'un edifici, sense indicis d'il·lícit penal, arriben alhora una dotació de bombers, una ambulància del SEM i una patrulla de policia local. Quina estructura de la fase inicial s'ajusta al manual?
- A) Una cèl·lula d'avaluació liderada pel SEM, perquè la primera necessitat és sanitària, que prepara la instal·lació del CCA.
- B) Una cèl·lula d'avaluació liderada per Bombers, sense la policia local, perquè només hi poden ser els Mossos d'Esquadra.
- C) Una cèl·lula d'avaluació amb un representant de cada cos, liderada per Bombers, que prepara la instal·lació del CCA.
- D) Una cèl·lula d'avaluació amb un representant de cada cos, liderada per Bombers, que substitueix el CCA fins al final.

*Solució:* **C)** — la **cèl·lula d'avaluació** la formen **tres figures**: un representant del **SEM**, un dels **Bombers** i un dels **Mossos o policia local**; els **bombers la lideren** i **prepara la instal·lació del CCA**. A més, sense il·lícit penal el comandament operatiu és de **Bombers**. Cada distractor en falla una condició: el lideratge del SEM, l'exclusió de la policia local i la permanència fins al final, quan la cèl·lula **actua només en la fase inicial** i el CCA n'és la continuació. *(§1.3 · §3.2 · §3.3 · §3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-13 · ⚫ Molt difícil**
En un IMV causat per un tiroteig amb un agressor actiu, quina combinació de comandament, zonatge i actuació dels bombers s'ajusta al manual?
- A) Comandament dels Bombers, perquè hi ha víctimes atrapades; els Mossos delimiten els cercles de seguretat.
- B) Comandament dels Mossos; els bombers fixen les zones calenta, tèbia i freda i hi entren quan estan delimitades.
- C) Comandament dels Mossos, que delimiten els cercles; els bombers entren sense esperar si hi ha víctimes visibles.
- D) Comandament dels Mossos, que delimiten els cercles; els bombers entren només amb autorització expressa.

*Solució:* **D)** — amb **presumpte il·lícit penal** i risc afegit, el comandament operatiu és dels **Mossos d'Esquadra**, la policia **controla la causa** i assegura el perímetre, i **permet l'entrada de bombers només amb autorització expressa**. El zonatge calenta/tèbia/freda dels bombers s'estableix **excepte en il·lícit penal**: aquí manen els cercles de seguretat policials. Cada distractor en falla una condició: el comandament, el zonatge i l'entrada sense autorització. *(§1.3 · §3.3 · §4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ORG-14 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre la distribució hospitalària i la filiació en un IMV:
- A) La distribució hospitalària la decideix el CCA, i la filiació inclou les víctimes ferides i mortals, però no les il·leses.
- B) La distribució hospitalària la decideix el SEM, i la filiació inclou només les víctimes traslladades a un hospital.
- C) La distribució hospitalària la decideix el SEM, i la filiació recau principalment en els Bombers durant tot l'incident.
- D) La distribució hospitalària la decideix el SEM, i la filiació inclou les víctimes ferides, les il·leses i les mortals.

*Solució:* **D)** — les decisions d'evacuació i distribució hospitalària les pren el **SEM**, i la **filiació** ha de recollir **totes** les persones: **ferides, il·leses i mortals**. Cada una de les altres falla per un sol element: el CCA no decideix la distribució i les il·leses sí que es filien; la filiació recau principalment en **policia i SEM**, amb ajuda dels bombers **només en les fases inicials**; i no es limita a les traslladades, tot i que el seu seguiment n'és una de les finalitats. *(§3.7 · §3.8)*

> **PAU** — ⬜ pendent · Feedback:

## 6. Zonatge i Àrea Sanitària *(§3.4 · §3.5)*

**P29-ZONA-01 · 🟡 Mitjà**
En un IMV, a quines zones de Bombers equival el primer cercle de seguretat dels Mossos d'Esquadra?
- A) A la zona calenta i la tèbia.
- B) Només a la zona calenta.
- C) A la zona tèbia i la freda.
- D) Només a la zona freda.

*Solució:* **A)** — el **primer cercle** de seguretat engloba la zona de risc immediat i mitjà, que inclou la **zona calenta i la tèbia** de Bombers, amb accés fortament restringit. El **segon cercle** equival a la **zona freda**, on s'instal·len l'Àrea Sanitària, el CCA i els punts logístics. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ZONA-02 · 🟢 Bàsic**
On se situa l'Àrea Sanitària d'un IMV i qui la gestiona?
- A) A la zona tèbia, gestionada conjuntament per Bombers i SEM.
- B) A la zona calenta, gestionada pel SEM per reduir els trasllats.
- C) Dins la zona freda, gestionada pel SEM amb suport dels bombers.
- D) Dins la zona freda, gestionada pels Bombers amb suport del SEM.

*Solució:* **C)** — l'**Àrea Sanitària** se situa a prop de l'incident però **dins la zona freda**, i la **gestiona el SEM**, encara que el muntatge i la protecció requereixin sovint el **suport logístic dels bombers**. Hi s'agrupen les víctimes per a la primera valoració, l'atenció d'urgència, el **triatge avançat (META)** i l'evacuació. *(§3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ZONA-03 · 🟡 Mitjà**
Quin requisit d'accés ha de complir l'Àrea Sanitària d'un IMV?
- A) Una única entrada i sortida controlada, i estar ben senyalitzada.
- B) Accessos múltiples, per agilitzar l'entrada simultània de víctimes.
- C) Una entrada diferent per a cada color de triatge, ben senyalitzada.
- D) Una entrada controlada pels Mossos dins del primer cercle de seguretat.

*Solució:* **A)** — l'Àrea Sanitària ha d'estar **ben senyalitzada** i tenir una **única entrada i sortida controlada**. Se situa a prop de l'incident però **dins la zona freda** —el **segon cercle** dels Mossos, no el primer—, la gestiona el SEM i el muntatge i la protecció solen requerir el suport logístic dels bombers. *(§3.4 · §3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ZONA-04 · 🔴 Avançat**
Com es correspon el zonatge de Bombers amb els cercles de seguretat dels Mossos en un IMV?
- A) El primer cercle és només la zona calenta, i el segon engloba les zones tèbia i freda.
- B) El primer cercle són les zones calenta i tèbia; el segon, la freda, amb l'Àrea Sanitària i el CCA.
- C) El primer cercle són les zones calenta i tèbia; el segon, la freda, però el CCA va al primer cercle.
- D) El primer cercle és la zona freda, i el segon engloba les zones calenta i tèbia.

*Solució:* **B)** — el **primer cercle** engloba la zona de risc immediat i mitjà, és a dir, les zones **calenta i tèbia** de Bombers, amb l'accés fortament restringit; el **segon cercle** és l'àmbit ampli de seguretat, la **zona freda**, on s'instal·len l'**Àrea Sanitària**, el **CCA** i els punts logístics. Els paranys: deixar la tèbia fora del primer cercle, situar el CCA al primer cercle i invertir els cercles. *(§3.4 · §3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P29-ZONA-05 · ⚫ Molt difícil**
Quina ubicació, gestió i accés de l'Àrea Sanitària d'un IMV compleixen alhora el que fixa el manual?
- A) Al primer cercle de seguretat dels Mossos, gestionada pel SEM, amb una única entrada i sortida controlada.
- B) Al segon cercle de seguretat dels Mossos, gestionada pels Bombers, amb una única entrada i sortida controlada.
- C) Al segon cercle de seguretat dels Mossos, gestionada pel SEM, amb una única entrada i sortida controlada.
- D) Al segon cercle de seguretat dels Mossos, gestionada pel SEM, amb una entrada separada per a cada color.

*Solució:* **C)** — l'Àrea Sanitària va **dins la zona freda**, que equival al **segon cercle de seguretat** dels Mossos; la **gestiona el SEM** (amb suport logístic dels bombers per al muntatge i la protecció) i ha de tenir una **única entrada i sortida controlada**. Cada distractor en falla exactament una condició: el primer cercle (zones calenta i tèbia), la gestió pels Bombers i les entrades separades per colors. *(§3.4 · §3.5)*

> **PAU** — ⬜ pendent · Feedback:

## 7. Seguretat *(§4)*

**P29-SEG-01 · 🟢 Bàsic**
Què diu el manual sobre la relació entre seguretat i rapidesa en un IMV?
- A) Que en un IMV la rapidesa d'intervenció ha de prevaler sobre la seguretat.
- B) Que la valoració de seguretat correspon només als Mossos d'Esquadra.
- C) Que la seguretat s'aplica un cop classificades totes les víctimes.
- D) Que actuar amb seguretat no és opcional ni incompatible amb la rapidesa.

*Solució:* **D)** — el manual diu que **actuar amb seguretat no és opcional ni incompatible amb la rapidesa**: una intervenció ordenada evita que l'incident empitjori o generi **noves víctimes entre els equips**. Els IMV solen ser **inestables**, amb múltiples riscos simultanis, i l'avaluació del risc **no és estàtica**. *(§4 · §4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-SEG-02 · 🟡 Mitjà**
Indica la resposta **INCORRECTA** sobre l'actuació dels bombers en un IMV amb sospita d'il·lícit penal:
- A) La policia assegura la zona perimetral, buscant explosius secundaris, i preserva les proves.
- B) Els bombers no han de tocar cap objecte que pugui ser una prova o un explosiu.
- C) Els bombers poden accedir a la zona sense autorització si hi ha víctimes visibles.
- D) Els bombers se centren en la protecció de vides i en la seva pròpia seguretat.

*Solució:* **C)** — és fals: la policia **permet l'entrada de bombers només amb autorització expressa**, encara que hi hagi víctimes visibles, i els bombers **no s'han d'exposar a un segon atac**. Les altres són certes: la policia controla la causa, assegura el perímetre buscant **explosius secundaris** i preserva les proves; els bombers no toquen objectes sospitosos i se centren en la protecció de vides i la seva pròpia seguretat. *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-SEG-03 · 🟢 Bàsic**
En un IMV, de qui depèn el control de la causa quan el perill és d'origen ambiental, estructural o tecnològic?
- A) Dels Bombers, que aturen o confinen la fuga, extingeixen l'incendi i estabilitzen estructures.
- B) Dels Mossos, que són els responsables de la seguretat de l'escenari i del perímetre.
- C) Del SEM, que és el responsable de l'Àrea Sanitària i de l'evacuació de les víctimes.
- D) De Protecció Civil, que és la coordinadora dels grups actuants a l'emergència.

*Solució:* **A)** — en la majoria d'IMV (accidents, incendis, fuites, ensorraments), **el control de la causa depèn de Bombers**: aturar o confinar la fuga, controlar i extingir l'incendi, estabilitzar estructures i usar equips especialitzats (bombes, escuma, detectors de gasos). Els Mossos controlen la causa només quan hi ha il·lícit penal. *(§4.2 · §4.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P29-SEG-04 · 🟢 Bàsic**
Quin equipament exigeix el manual per accedir a la zona calenta d'un IMV?
- A) EPI complet, amb ERA si hi ha risc tòxic o de fums, i comunicacions.
- B) Casc i guants, per no perdre agilitat en el triatge de les víctimes.
- C) Vestit de protecció química en tots els casos, amb ERA i comunicacions.
- D) Un EPI lleuger, per prioritzar la mobilitat entre víctimes.

*Solució:* **A)** — la zona calenta exigeix **EPI complet** (equip d'intervenció estructural, casc, guants, ulleres i mascareta), **ERA si hi ha risc tòxic o de fums** i **comunicacions**. Els equips especials i les pautes NRBQ s'apliquen **només en sospita de contaminació** química, biològica o radiològica, no en tots els casos. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P29-SEG-05 · 🟡 Mitjà**
Què preveu el manual per prevenir el desgast físic i emocional del personal en un IMV?
- A) Gestionar-lo un cop acabat el servei, perquè és un efecte inevitable.
- B) Atendre només el personal sanitari, pel contacte directe amb les víctimes.
- C) Relleus i descans, suport psicològic i espais de descompressió.
- D) Resoldre'l amb la rotació ordinària dels torns de guàrdia.

*Solució:* **C)** — el manual preveu **relleus i descans**, **suport psicològic**, **espais de descompressió** i informació clara, perquè els IMV tenen un fort **impacte psicològic** (víctimes mortals, infants, violència). L'**atenció post-incident és una part essencial de la seguretat**, no un afegit. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P29-SEG-06 · 🟡 Mitjà**
Quin caràcter té l'avaluació inicial del risc en un IMV?
- A) És una valoració tancada que fixa la seguretat de tota la intervenció.
- B) És competència exclusiva de la cèl·lula d'avaluació i es fa un sol cop.
- C) No és estàtica: exigeix un seguiment constant durant tota la intervenció.
- D) Es repeteix només si apareixen noves víctimes o un segon escenari actiu.

*Solució:* **C)** — l'avaluació inicial és **visual, ràpida però rigorosa** (riscos actius o potencials, accessibilitat i estabilitat, indicis d'il·lícit penal, si és segur entrar o cal esperar reforços), i **no és estàtica**: exigeix **seguiment constant durant tota la intervenció**, perquè els IMV són inestables i amb múltiples riscos simultanis. *(§4 · §4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-SEG-07 · 🔴 Avançat**
En un atemptat, un bomber autoritzat a entrar veu una motxilla abandonada al costat d'una víctima. Què ha de fer?
- A) Retirar-la per poder accedir a la víctima.
- B) No tocar-la i avisar la policia.
- C) Obrir-la per comprovar què conté.
- D) Endur-se-la a la zona freda.

*Solució:* **B)** — no l'ha de tocar i ha d'avisar la policia: amb **il·lícit penal**, els bombers **no** han de **tocar objectes que puguin ser proves o explosius** secundaris, ni exposar-se a un segon atac. La **policia** controla la causa i preserva les proves. *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P29-SEG-08 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre la seguretat del personal en un IMV:
- A) L'avaluació inicial del risc és visual, ràpida però rigorosa, i es manté amb un seguiment constant.
- B) Si hi ha sospita de contaminació química, biològica o radiològica, s'apliquen les pautes NRBQ.
- C) L'atenció post-incident al personal és una part essencial de la seguretat, no un afegit.
- D) A la zona calenta l'ERA és obligatòria en tots els casos, encara que no hi hagi risc tòxic.

*Solució:* **D)** — és falsa: a la zona calenta cal **EPI complet** i **comunicacions**, però l'**ERA** s'exigeix **només si hi ha risc tòxic o de fums**. Les altres són certes: l'avaluació del risc és visual, ràpida però rigorosa i **no és estàtica**; en sospita de contaminació química, biològica o radiològica s'apliquen les **pautes NRBQ** (zones de descontaminació, equips especials); i l'**atenció post-incident** forma part de la seguretat. *(§4.1 · §4.3 · §4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P29-SEG-09 · ⚫ Molt difícil**
Una dotació de bombers arriba a una explosió en un mercat amb indicis d'atemptat. Quina actuació compleix alhora les pautes del manual?
- A) Esperar l'autorització expressa de la policia, no tocar cap objecte sospitós i protegir-se d'un segon atac.
- B) Esperar l'autorització expressa de la policia, retirar els objectes que impedeixen l'accés i protegir-se d'un segon atac.
- C) Entrar sense autorització si hi ha víctimes visibles, no tocar cap objecte sospitós i protegir-se d'un segon atac.
- D) Esperar l'autorització expressa de la policia, no tocar cap objecte sospitós i fixar les zones calenta, tèbia i freda.

*Solució:* **A)** — amb sospita d'**il·lícit penal**, la policia controla la causa i **permet l'entrada de bombers només amb autorització expressa**; els bombers **no han de tocar objectes que puguin ser proves o explosius** ni **exposar-se a un segon atac**, i se centren en la protecció de vides i la seva pròpia seguretat. Cada distractor en falla una condició: retirar objectes, entrar sense autorització i fixar el zonatge, que els bombers estableixen **excepte en il·lícit penal**. *(§1.3 · §4.2.1)*

> **PAU** — ⬜ pendent · Feedback:
