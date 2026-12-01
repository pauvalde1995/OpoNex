---
titol: Fronteres entre temes — mapa de classificació
proposit: Font de veritat de què pertany a cada tema (bidireccional)
estat: viu (s'omple a mesura que es regeneren els temes)
---

# Fronteres entre temes

> **Font de veritat de les fronteres** entre temes del temari 2026: quin concepte
> és de quin tema i amb quin no s'ha de confondre. Bidireccional i **centralitzat**
> (no es repeteix dins de cada nota). S'omple a mesura que es regenera cada tema.
>
> **Doble ús:** (1) en **generar preguntes** d'un tema, consultar què NO és seu per
> no crear-ne fora de lloc; (2) llavor de les **regles de classificació de la Fase 2**
> (remapeig del banc) amb la numeració nova. Substitueix, per al temari nou, l'antic
> ``Class-Regles.md``.

## Regles per concepte (per classificar)

| Concepte | Va a | No confondre amb | Nota |
|---|---|---|---|
| **BLEVE** | T27 (NRBQ) | T8 (backdraft/flashover) | el manual de T8 no tracta la BLEVE |
| **Propagació d'incendis forestals** (CPS, pendent/vent/orientació, tipus de focs forestals, estrats de vegetació) | T25 | T8 §9 (propagació genèrica de la calor) | |
| **Euroclasses EN 13501-1 · resistència al foc R/EI/REI** | T23 i T15 | T8 (només n'esmenta l'existència) | classificació normativa de materials/estructures |
| **Unitats i magnituds de calor/temperatura, conversions, redox** | T9 / T10 | T8 | base fisicoquímica que el manual de T8 dona per sabuda |
| **Pressió (unitats: bar, kg/cm², mca) i càlcul P=F/S** | T9 | T13 | T9 dona les **unitats**; la **hidràulica** (Bernoulli, pèrdues de càrrega) és T13 |
| **Electromagnetisme** | T11 | T9 | el manual de Física ho deriva a Electricitat |
| **Instal·lació elèctrica** (REBT/ITC-BT, escomesa, quadre, ICP, diferencial, magnetotèrmic, presa de terra com a sistema) | T12 | T11 | T11 dona els **fonaments físics i el risc** genèric; la instal·lació i les proteccions són T12 |
| **Lleis de Kirchhoff / Equacions de Maxwell** | — (fora de temari) | T11 | el manual les cita com a **fora d'abast**; no són de cap tema del temari |
| **Mecànica de vehicles** (transmissió, frenada, cadena cinemàtica) | T19 | T9 | T9 usa exemples de vehicles però la mecànica del vehicle és T19 |
| **Calor específica i calor latent** (4180 J/kg°C; 79,7/539 cal/g) | **T10** | T8 | T10 les defineix; T8 les aplica a l'extinció (no duplicar-hi els valors) |
| **Classificació de gasos ADR / matèries perilloses** | T27 | T10 | T10 classifica gasos pel **punt crític** (físic), "divergeix de l'ADR" |
| **Combustió i teoria del foc** (triangle/tetraedre, extinció) | T8 | T10 | T10 només té la "reacció de combustió" com a tipus de reacció |

## Per tema

### T3 · PRL i EPI *(bloc legal)*
Continguts propers que **NO** són d'aquest tema:
- **EPI operatiu del bomber** (peces, normes **EN**, nivells DGPEIS bàsic/N.0–N.3, **ERA**, càlcul de consums, vestits químics) → **T20**. T3 dona l'EPI com a **categoria legal**: definició, exclusions, criteris d'ús, **categories I/II/III** i **marcatge CE**.
- **Toxicologia i límits d'exposició** (VLA, VLA-ED = TLV-TWA, DL50, CL50, IPVS) → **T27** (i el seu ús operatiu a **T20**). ⚠️ La nota vella T03 els tenia, però **les bases de T3 2026 no els inclouen**.
- **Protecció civil, plans i emergències com a sistema** → **T21** i **T6**. T3 només té les **mesures d'emergència de l'empresa** (art. 20: primers auxilis, lluita contra incendis i evacuació).
- **Classificació de reacció/resistència al foc** i seguretat en cas d'incendi dels edificis → **T23**.
- **Funció pública, drets i deures del funcionari, règim disciplinari** → **T2**. T3 només arriba fins a l'**incompliment laboral** de l'art. 29.3.

> ⚠️ **Dues exclusions legals que es creuen i s'han de saber juntes:** la **Llei 31/1995 art. 3.2** exclou del seu àmbit els **serveis operatius de protecció civil** en cas de greu risc, catàstrofe i calamitat pública; i el **RD 773/1997 art. 2.2.b** exclou de la definició d'EPI els **equips dels serveis de socors i salvament**. Cap de les dues deixa el bomber desprotegit: **el remeten a la seva normativa específica**.

> 🔴 **Les categories d'EPI (I/II/III) són del Reglament (UE) 2016/425, Annex I** — **no** del RD 773/1997, que no les esmenta. Vegeu `NORMATIVA.md`.

### T4 · Igualtat *(bloc legal)*
Continguts propers que **NO** són d'aquest tema:
- **Règim sancionador de les dues lleis** → fora de les bases (19/2020 títol V · 17/2015 cap. V).
- **Competències i organització administrativa** de la 17/2015 (Generalitat, ens locals, **Institut Català de les Dones** com a òrgan) → fora de les bases (cap. II). ⚠️ L'ICD **sí** surt dins del cap. III (art. 16.1), que entra.
- **Violència masclista com a matèria pròpia** (Llei 5/2008) → **no és de T4**; les dues lleis només s'hi remeten per a les definicions d'assetjament.
- **PRL i vigilància de la salut** → **T3**; T4 només hi aporta la **perspectiva de gènere** (17/2015, art. 44).
- **Drets i deures del personal funcionari, règim disciplinari** → **T2**.

> ⚠️ **Quina llei és quina:** la **19/2020** és la **general** (qualsevol motiu de discriminació, verbs «garantir i erradicar», definicions a l'**art. 4**); la **17/2015** és l'**especial per raó de sexe** (verbs «establir i regular mecanismes i recursos», definicions a l'**art. 2**). La **coeducació** està definida a **totes dues** amb matisos diferents.

### T1 · Constitució, Estatut i Administració *(bloc legal)*
Continguts propers que **NO** són d'aquest tema:
- 🔴 **Geografia comarcal i espais naturals protegits** (nombre de municipis, població per comarca, parcs naturals, límits comarcals) → **FORA DEL TEMARI 2026**. ⚠️ Les 9 preguntes de l'antic **T32** són d'això; **proposta per a la Fase 2: `fora-2026`**, no reassignar-les a T1.
- **Estructura del Departament d'Interior** i organigrama del Cos → **T7**.
- **Règim del personal** (classes, selecció, situacions) → **T2**. T1 només té l'**art. 103.3 CE** (mèrit i capacitat).
- **Règim lingüístic** desplegat → **T5**; T1 només té l'**art. 6 de l'Estatut**.
- **Competències de protecció civil** desplegades → **T6**.
- **Procediment administratiu** (Llei 39/2015) i **règim jurídic** (Llei 40/2015) → **fora de temari**: la Resolució les cita per al procés selectiu, no com a contingut.

> ⚠️ **Descentralització ≠ desconcentració:** la primera traspassa competències **a un altre ens** amb personalitat pròpia; la segona, **dins del mateix ens**, a òrgans inferiors. Totes dues són a l'**art. 103.1 CE**, que en té **cinc** i **no** inclou «eficiència».

### T2 · Funció pública *(bloc legal)*
Continguts propers que **NO** són d'aquest tema:
- **Escales i categories del Cos de Bombers** (superior, executiva, tècnica, de suport) → **T6** (Llei 5/1994, art. 15).
- **Segona activitat** → **T6**: és figura pròpia del Cos, **no** una situació administrativa de l'art. 84.
- **Faltes i sancions de bombers** → **T6** (arts. 42–45 de la Llei 5/1994), que són **addicionals** a les generals dels arts. 115–117 del DL 1/1997.
- **Posicions de guàrdia** (cap de sortida, sotscap territorial…) → **T7**: escala/categoria és el que **ets**, posició de guàrdia el que **fas**.
- **Acreditació del coneixement del català** → **T5** (Llei 1/1998, art. 11.3).
- **PRL i vigilància de la salut** → **T3**; T2 només hi remet (arts. 98–99).

> 🔴 **La trampa del «concurs»:** és el sistema **EXCEPCIONAL de SELECCIÓ** (art. 50) però el sistema **NORMAL de PROVISIÓ** (art. 62).

### T5 · Política lingüística *(bloc legal)*
Continguts propers que **NO** són d'aquest tema:
- **Nivells concrets de català exigits** (A2, B2, C1…) → **T2**: l'art. 11.3 remet a la **legislació de funció pública**; la Llei 1/1998 **no dona cap nivell**.
- **Ensenyament, mitjans de comunicació, activitat socioeconòmica, onomàstica** → **fora de les bases** (capítols II–VI de la llei).
- **Article 3 de l'Estatut** (règim lingüístic constitucional) → **T1**; T5 el **desplega**.
- **Aranès** → regulat avui per la **Llei 35/2010**: l'art. 7 de la 1/1998 consta **«No vigent»**.

### T6 · SPEIS i protecció civil *(bloc legal)*
Continguts propers que **NO** són d'aquest tema:
- **Posicions de guàrdia, nivells de comandament i organigrama** → **T7** (Decrets 276/2016 i 12/2023).
- **Cicle de gestió d'emergències, resiliència, mapa de riscos, grups actuants, CCA** → **T21** (manual).
- 🔴 **Plans especials concrets (INUNCAT, INFOCAT, NEUCAT, PLASEQCAT, TRANSCAT)** → **NO són a la Llei 4/1997** (verificat: 0 ocurrències). L'únic acrònim del text és **PROCICAT** (art. 7.6). Es responen des del **pla**, no des de l'articulat.
- **Règim general de funció pública** → **T2**.

> ⚠️ **Autoritats de protecció civil: la llei en diu DUES** (alcalde i conseller, art. 40); el manual de T21 en diu tres. **Mana la llei.**
> 🔴 **Correspondència amb el Decret 12/2023:** **brigada** = **regió d'emergències** · **zona** = **àrea regional** (T7 §8).

### T7 · Guàrdia i reestructuració d'Interior *(bloc legal)*
Continguts propers que **NO** són d'aquest tema:
- **SISCOM/ICS com a sistema de gestió d'incidents** (PAI, tram de control, comandament unificat) → **T22**; T7 té les **posicions i nivells** que fixa el Decret.
- **Escales i categories** del Cos → **T6**; T7 té les **posicions de guàrdia** i quines categories les cobreixen.
- **Provisió de llocs i permanència mínima de 2 anys** (Decret 123/1997) → **T2**.
- 🔴 **Estructura del Decret 243/2007** → **DEROGADA**: no és de cap tema, i les 4 preguntes que la citen consten `norma_derogada`.

### T8 · Teoria del foc i agents extintors
Continguts propers que **NO** són d'aquest tema:
- **BLEVE** → **T27** (Riscos NRBQ).
- **Propagació d'incendis forestals** (sistema CPS, tipus de focs forestals, estrats de vegetació) → **T25** (Incendis forestals).
- **Euroclasses (EN 13501-1) i resistència al foc** (R/EI/REI) → **T23** (Prevenció) i **T15** (Construcció).
- **Unitats/magnituds de calor i temperatura, conversions, redox** → **T9** (Física) i **T10** (Química).

### T9 · Física
Continguts propers que **NO** són d'aquest tema:
- **Termodinàmica** (calor, temperatura, transmissió de calor) → **T8** i **T10** (el manual de Física ho deriva explícitament a altres manuals).
- **Electromagnetisme** → **T11** (Electricitat).
- **Hidràulica / mecànica de fluids** (Bernoulli, pèrdues de càrrega, cop d'ariet) → **T13**. T9 només dona les **unitats de pressió** (bar, kg/cm², mca) i el càlcul P = F/S.
- **Mecànica de vehicles** (transmissió, frenada, cadena cinemàtica) → **T19** (T9 en fa servir exemples).

### T10 · Química
Continguts propers que **NO** són d'aquest tema:
- **Teoria del foc i combustió** (triangle/tetraedre, mecanismes d'extinció) → **T8** (T10 només té la "reacció de combustió" com a tipus de reacció química).
- **Transmissió de la calor en incendis** (conducció/convecció/radiació) → **T8** (T10 tracta la conductivitat tèrmica com a **propietat del material**).
- **Classificació de matèries perilloses / gasos segons l'ADR** → **T27** (T10 classifica els gasos pel **punt crític**, criteri físic que "divergeix de l'ADR").
- **Electricitat** (fenomen i risc elèctric) → **T11** (T10 tracta la conductivitat elèctrica com a **propietat del material**).
- **Hidràulica / pressió de fluids** (Bernoulli, pèrdues de càrrega) → **T13**.
> Nota: la **calor específica** (4180) i la **calor latent** (79,7/539 cal/g) SÍ són de T10 (§7.3), no de T8.

### T11 · Electricitat
Continguts propers que **NO** són d'aquest tema:
- **Instal·lació elèctrica i proteccions** (REBT/ITC-BT, escomesa, quadre general, ICP, interruptor diferencial i magnetotèrmic, esquemes de connexió a terra TT/TN/IT) → **T12** (Instal·lacions). T11 dona el **fenomen físic** (què és el corrent, magnituds, lleis, tipus de corrent) i el **risc genèric** (efectes sobre el cos, tensió de pas, arc, incendi).
- **Electromagnetisme** SÍ és de T11 (§8): el manual de Física (T9) hi deriva explícitament.
- **Conductivitat elèctrica com a propietat del material** (aigua destil·lada aïllant, sals que la fan conductora) → **T10** (§9.3). T11 tracta els materials com a conductors/semiconductors/aïllants (§2.3) des del vessant del pas de corrent.
- **Símil hidràulic** (§6): és una **analogia didàctica** dins de T11; la hidràulica real (Bernoulli, pèrdues de càrrega, bombes) és **T13**.
- **Lleis de Kirchhoff i Equacions de Maxwell:** el manual les cita com a **fora d'abast**; no pertanyen a cap tema del temari.

### T12 · Instal·lacions (electricitat, aigua, gas)
Continguts propers que **NO** són d'aquest tema:
- **Fenomen físic i risc genèric de l'electricitat** (magnituds, lleis, tipus de corrent, efectes sobre el cos) → **T11**. T12 tracta la **instal·lació** (xarxa, proteccions, aparells de mesura, 5 regles d'or, EPI dielèctric).
- **Hidràulica de bombes i mànegues** (Bernoulli, pèrdues de càrrega, cabal) → **T13**. T12 tracta la **instal·lació d'aigua de l'edifici** (escomesa, comptador, muntants, sanejament).
- **Risc del gas com a matèria perillosa / NRBQ, intoxicació per CO com a agressiu químic** → **T27**. T12 tracta la **instal·lació de gas domèstica** (bombona, regulador, claus, conductes d'evacuació).
- **Construcció i elements estructurals** → **T15**.

### T13 · Hidràulica i bombes
Continguts propers que **NO** són d'aquest tema:
- **Unitats de pressió** (bar, kg/cm², mca, atm) i el càlcul P = F/S → també a **T9** (Física); aquí s'apliquen a la hidràulica (Stevin, Bernoulli, pèrdues de càrrega).
- **Instal·lació elèctrica de bombes, proteccions** → **T12**.
- **Instal·lació d'aigua fixa d'un edifici** (canonades, comptador, sanejament) → **T12**. T13 tracta les **mànegues, manegots i llances** d'extinció.
- **Agents extintors i escumes** (composició, mecanismes d'extinció) → **T8**; T13 només tracta la **llança d'escuma** com a equip (baixa/mitja expansió).

### T14 · Cartografia i orientació
Continguts propers que **NO** són d'aquest tema:
- Aquest tema és força autocontingut. La **xarxa Rescat** (comunicacions) s'esmenta com a element de la COE, però es tracta a **T17**.
- Els **incendis forestals** (on s'usa la xarxa de camins i PAIF) → **T25**; T14 dona només la cartografia (COE, codi SOC).

### T15 · Construcció
Continguts propers que **NO** són d'aquest tema:
- **Reacció i resistència al foc dels materials, euroclasses (EN 13501-1), R/EI/REI** → **T23** (Prevenció). T15 tracta el comportament **mecànic/estructural** (esforços, materials, elements, sistemes).
- **Comportament del foc en l'edifici** (flashover, propagació) → **T8**; T15 dona el **col·lapse estructural** i com afecta el foc a acer/formigó/fusta.
- **Incendis estructurals (operativa d'intervenció)** → **T24**; T15 dona els fonaments constructius que la sustenten.

### T16 · Assistències tècniques
Continguts propers que **NO** són d'aquest tema:
- **Grans vessaments de productes / matèries perilloses** → **T27** (NRBQ). T16 només tracta la neteja de calçada de **petits** vessaments amb absorbents.
- **EPI genèric i complements** → **T20**; T16 en cita l'ús puntual (guants, ERA en apicultura, antitall de motoserra).
- **Rescat en alçada / estructures col·lapsades / medi natural** → bloc **I** (T30–T34); T16 dona l'assistència tècnica bàsica.
- **Vegetació i comportament del foc forestal** → **T25**; T16 només tracta el tall d'arbrat com a tècnica.

### T17 · Comunicacions per ràdio
Continguts propers que **NO** són d'aquest tema:
- **SIG / cartografia operativa** (ArcGIS, Fieldmaps, COE) → **T14**; T17 les cita com a complement de les comunicacions.
- **Estructura de comandament, sectorització, CCA/PAI (SISCOM/ICS)** → **T22**; T17 dona l'**organització de canals** de ràdio, no l'estructura de comandament.
- La **xarxa Rescat** com a element inventariat de la COE → **T14** (aquí se'n donen les capacitats tècniques i modes).

### T18 · Vehicles d'intervenció
Continguts propers que **NO** són d'aquest tema:
- **Conducció i mecànica del vehicle** (tracció, frenada, diferencials, seguretat activa/passiva) → **T19**. T18 dona la **tipologia i les capacitats** dels vehicles.
- **Hidràulica de la bomba centrífuga i les mànegues** → **T13**; T18 només diu que l'autobomba porta bomba d'alta/baixa pressió.
- **Operativa NRBQ** (vestits tipus 1, descontaminació) → **T27**; T18 descriu el **vehicle** FRQ.
- **Estructura de comandament** (CCA) → **T22**; T18 descriu els **vehicles** de comandament (UCL/UCM/UCP).

### T19 · Conducció i mecànica
Continguts propers que **NO** són d'aquest tema:
- **Tipologia de vehicles i AEA** → **T18**. T19 dona la **conducció** i la **mecànica** (cadena cinemàtica, tracció, frenada, diferencials, angles d'atac).
- **EPI del conductor / dotació** → **T20**; T19 només n'exigeix l'ús (cinturó, no taps auditius).
- **Fenomen físic del risc elèctric** → **T11**; **cartografia i itineraris (FOER)** → **T14**.

### T20 · Equips de protecció individual (EPI)
Continguts propers que **NO** són d'aquest tema:
- **Marc legal de PRL** (Llei 31/1995 + RD 773/1997) → també **T3** (PRL i EPI legals); T20 dona l'**equip** i el seu ús operatiu.
- **Fenomen del risc elèctric** (per què el guant dielèctric protegeix) → **T11**; el **guant** com a EPI és de T20.
- **Operativa NRBQ i nivells de zonatge** → **T27**; T20 dona els **vestits de protecció química** i la seva permeabilitat.
- **Construcció i col·lapse** (per què cal casc/protecció) → **T15**.

### T21 · Gestió d'emergències i protecció civil
Continguts propers que **NO** són d'aquest tema:
- **Estructura de comandament tàctica de la intervenció** (SISCOM/ICS, CCA, sectors, PAI, tram de control) → **T22**. T21 dona el **sistema de protecció civil** (plans, autoritats, grups actuants, CECAT).
- **Legislació dels SPEIS i de la protecció civil de Catalunya** (Llei 5/1994, Llei 4/1997) → **T6** (bloc legal). T21 les cita com a marc del sistema.
- **Comunicacions per ràdio i xarxa RESCAT** (organització de canals) → **T17**; T21 les cita com a tecnologia de suport dels centres de coordinació.

### T22 · Sistema de Comandament (SISCOM)
Continguts propers que **NO** són d'aquest tema:
- **Protecció civil, plans i grups actuants, CCA com a figura del pla** → **T21**. T22 dona els **principis de comandament tàctic** (únic/integrat/unificat, +1/-1, PAI, modularitat, tram de control) i l'organització de recursos (equip→maniobra→grup→sector→zona).
- **Organització dels canals de ràdio** (trànsit/servei/sector/directe) → **T17**; T22 dona l'estructura de comandament, no els canals.
- **Decret 276/2016 de guàrdia i comandament** (funcions de guàrdia) → **T7**; aquí se'n cita el principi de comandament únic.

### T23 · Prevenció d'incendis bàsica
Continguts propers que **NO** són d'aquest tema:
- **Reacció i resistència al foc, euroclasses (EN 13501), sectorització, R/EI/REI** → compartit amb **T15** (Construcció). T23 ho tracta des de la **prevenció normativa** (CTE/RSCIEI); T15, des del comportament estructural.
- **Teoria del foc, tetraedre, classes de foc, mecanismes d'extinció i agents extintors** → **T8**. T23 en reprodueix un **glossari** de suport, però el desenvolupament és de T8.
- **Instal·lació d'aigua i hidrants de la xarxa** (funcionament hidràulic) → **T12/T13**; T23 dona els **requisits normatius** dels hidrants (SP-120) i la columna seca.
- **FOER com a eina de cartografia operativa i itineraris** → **T14**; aquí es descriu el **contingut** de la fitxa.

### T24 · Incendis estructurals
Continguts propers que **NO** són d'aquest tema:
- **Teoria del foc** (tetraedre, flashover, backdraft, mecanismes d'extinció, agents extintors) → **T8**. T24 aplica la lectura del fum i les maniobres a l'edifici.
- **Construcció, resistència al foc i col·lapse estructural** → **T15** (i prevenció/sectorització a **T23**). T24 dona l'**operativa d'intervenció**.
- **EPI, ERA i control de contaminants** → **T20**; **SISCOM/AGO/CACE com a sistema** → **T22**.
- **Incendis forestals i d'interfície** → **T25**; **incendis de vehicles/contenidors** → **T26**; **NRBQ** → **T27**.

### T25 · Incendis forestals
Continguts propers que **NO** són d'aquest tema:
- **Teoria del foc/tetraedre i classes de foc** → **T8**. T25 dona el **comportament del foc forestal** (CPS, alineació de forces, patrons).
- **Incendis d'interfície i estructures amenaçades** → també **T24** (defensa d'estructures); aquí es donen des de la perspectiva forestal.
- **Cartografia, sectors i punts d'aigua (PAIF)** → **T14**; **EPI forestal** → **T20**; **INFOCAT i protecció civil** → **T21**.

### T26 · Incendis diversos (vehicles, contenidors, urbans)
Continguts propers que **NO** són d'aquest tema:
- **BLEVE, gasos a pressió i matèries perilloses (ADR)** en detall → **T27** (NRBQ). T26 en dona el risc bàsic en el vehicle.
- **Rescat/excarceració en accidents de trànsit** → assistències tècniques i **FSV** (T16/T18); T26 tracta el **foc** del vehicle.
- **Teoria del foc i escumes** → **T8**; **evolució a incendi estructural o forestal** → **T24/T25**.
- **Instal·lació de gas del vehicle vs domèstica** → **T12** (domèstica).

### T27 · Riscos NRBQ
Continguts propers que **NO** són d'aquest tema:
- **BLEVE i la classificació física dels gasos (punt crític)** → es tracta la **classificació ADR/matèries perilloses** aquí; el fenomen físic del gas és a **T10**, i la BLEVE hi conflueix (T27 n'és el destí operatiu).
- **Teoria del foc, escumes i mecanismes d'extinció** → **T8**; T27 dona les **maniobres NRBQ** (abatiment de núvol, supressió de vapors).
- **Instal·lació de gas** → **T12**; **EPI genèric** → **T20** (aquí, els vestits tipus 1 ET específics); **protecció civil/PLASEQCAT/TRANSCAT** → **T21**.
- **Conductivitat/propietats elèctriques i risc elèctric** → **T11**.

### T28 · Assistència sanitària
Continguts propers que **NO** són d'aquest tema:
- **Triatge de múltiples víctimes (START/META), APCAT, organització de l'IMV** → **T29**. T28 dona la valoració i les maniobres **individuals** (XABCDE, RCP, hemorràgies).
- **EPI, ERA i gestió del risc biològic** → **T20**; **intoxicació per CO i fums de la combustió** → **T8/T24** (aquí, la seva detecció clínica amb pulsicooxímetre).
- **Rescat tècnic i mobilització en entorns hostils** (muntanya, col·lapse) → bloc **I**; T28 dona les tècniques de mobilització/immobilització sanitàries.

### T29 · Incidents de múltiples víctimes (IMV)
Continguts propers que **NO** són d'aquest tema:
- **Valoració i maniobres sanitàries individuals** (XABCDE, RCP, immobilització) → **T28**. T29 dona el **triatge col·lectiu** i l'organització de l'escena.
- **Estructura de comandament tàctica (SISCOM/CCA)** → **T22**; **protecció civil i APCAT com a pla** → **T21**.
- **NRBQ i descontaminació de víctimes** → **T27**; **incendis estructurals com a causa** → **T24**.

### T30 · Estructures col·lapsades (USAR)
Continguts propers que **NO** són d'aquest tema:
- **Construcció, materials i comportament estructural** (com i per què falla un edifici) → **T15**. T30 dona l'**operativa USAR/INSARAG** (recerca, apuntalament, rescat sobre runa).
- **Assistència sanitària a l'atrapat** (XABCDE, síndrome d'aixafament) → **T28**. T30 en dona l'accés i l'extracció tècnica.
- **Maniobres amb cordes i treball en alçada** → **T33** (rescat urbà) i **T31** (medi natural). T30 les aplica a la runa.
- **Col·lapse per inundació i valoració estructural GREC** → **T34**; **risc NRBQ associat a un col·lapse industrial** → **T27**.

### T31 · Salvaments en el medi natural terrestre
Continguts propers que **NO** són d'aquest tema:
- **Maniobres amb cordes en entorn urbà (SAS, ascens/descens, AEA, ascensors)** → **T33**. T31 dona la progressió i el rescat en muntanya, barrancs, coves i neu.
- **Cartografia, orientació i coordenades** → **T14**; **EPI de muntanya i progressió** → **T20**.
- **Recerca canina i organització de recerques també en col·lapse/allau** → conflueix amb **T30/T34**; aquí es dona la recerca en medi natural (UPA, batudes, contenció).
- **Assistència sanitària individual i evacuació medicalitzada** → **T28**; **NEUCAT/ALLAUCAT i protecció civil** → **T21**.

### T32 · Accidents de mobilitat viària
Continguts propers que **NO** són d'aquest tema:
- **Coneixement mecànic del vehicle i sistemes de propulsió (manteniment)** → **T18/T19**. T32 en dona el que cal per a l'**excarceració** (parts estructurals, riscos).
- **Biomecànica clínica i atenció a la víctima (XABCDE, immobilització)** → **T28**; **múltiples víctimes/triatge en accident d'autobús o tren** → **T29**.
- **Matèries perilloses i ADR (camió cisterna, tren de mercaderies)** → **T27**. T32 en dona el risc bàsic i la identificació.
- **Estabilització/apuntalament i col·lapse** → **T30**; **zonatge i AGO com a sistema** → **T22**.

### T33 · Rescat urbà (alçada i ascensors)
Continguts propers que **NO** són d'aquest tema:
- **Maniobres amb cordes en medi natural (ancoratges naturals, barrancs, neu)** → **T31**. T33 dona el treball en alçada urbà (SAS, AEA, escales) i el rescat en ascensors.
- **Estabilització/apuntalament i rescat sobre runa** → **T30**; **construcció i estabilitat de l'edifici** → **T15**.
- **PRL i marc normatiu de treball en alçada (Llei 31/1995, RD 2177/2004)** → context legal (bloc legal); aquí s'apliquen a la maniobra.
- **AEA i vehicles especials (característiques del vehicle)** → **T18**; **assistència a la víctima despenjada** → **T28**.

### T34 · Inundacions (rescat en medi aquàtic)
Continguts propers que **NO** són d'aquest tema:
- **GRAE i recerca/organització en medi natural terrestre** → **T31**; **estructures col·lapsades i valoració GREC** → **T30**. T34 dona la intervenció en aigua (rescat aquàtic, buidatge, contenció).
- **Hidràulica, bombes i cabals** (funcionament) → **T13**; T34 dona l'ús operatiu de motobombes/electrobombes en el buidatge.
- **Risc i sistema de protecció civil, plans d'inundacions (INUNCAT), avisos SMP** → **T21**; T34 els cita com a marc i eina de valoració.
- **Assistència a víctimes i hipotèrmia clínica** → **T28**; **risc elèctric per línies submergides** → **T11**.
