---
tema_numero: 22
bloc: 6
titol: Prevenció contra incendis
font: Bases oficials 2025 (DOGC) · CTE DB-SI (ed. 4 març 2025) · RIPCI (RD 513/2017) · RD 842/2013 · normes UNE-EN
plantilla: "[[plantilla-tema]]"
estat: esborrany   # esborrany | revisat | complet
tags: [temari, bloc-6]
---

# T22 — Prevenció contra incendis

> **Font:** estructura segons les **bases oficials 2025** (DOGC). Contingut redactat de nou
> a partir de tres normes, totes tres **obertes i llegides article per article**:
>
> | Norma | Què hi ha | Fitxer |
> |---|---|---|
> | **CTE DB-SI** — Document Bàsic *Seguretat en cas d'Incendi*, ed. **4 de març de 2025** | L'**edifici**: sectorització, evacuació, estructura. I l'**Annex A**, que és el diccionari oficial | `CTE_DBSI.pdf` |
> | **RIPCI** — RD **513/2017** (text consolidat) | Les **instal·lacions**: extintors, BIE, columna seca, hidrants, ruixadors, control de fums | `RD_513_2017.pdf` |
> | **RD 842/2013** | La **classificació** de reacció i resistència al foc: les euroclasses | `RD_842_2013.pdf` |
>
> Cada dada porta entre parèntesis l'apartat que la sosté: `(RIPCI §7)`, `(DB-SI Annex A)`.
>
> ⚠️ **Ancoratge que sorprèn:** les **definicions** de *reacció* i *resistència* al foc **NO
> són al RD 842/2013** —que és la norma que les preguntes citen per a les euroclasses— sinó a
> l'**Annex A del DB-SI**. El RD 842/2013 va derogar el RD 312/2005 i **no en va reproduir les
> definicions**: només conté taules de classificació. Citar-lo com a font de la definició seria
> un error.

> **Abast:** aquí hi ha **com es protegeix un edifici** del foc. La **naturalesa del foc**
> (classes de foc, transmissió de calor, flashover) és a [[T09_Naturalesa_del_foc|T09]]; els
> **agents extintors** i els seus mecanismes, a [[T10_Metodes_agents_extintors|T10]]; el
> **material** de construcció i les seves propietats, a [[T24_Construccio_I|T24]], i els
> **elements estructurals**, a [[T25_Construccio_II|T25]]. La **classificació normativa** del
> comportament al foc (euroclasses, R/EI/REI) és **d'aquest tema**, encara que el subjecte
> sigui un material.

## Índex

**Bloc 1 — Com respon el material al foc: la classificació**

1. [[#1. Reacció i resistència al foc: les dues propietats|Reacció i resistència al foc: les dues propietats]]
2. [[#2. Les euroclasses de reacció al foc|Les euroclasses de reacció al foc]]
3. [[#3. La classificació de resistència al foc: R, E, I|La classificació de resistència al foc: R, E, I]]

**Bloc 2 — Com es dissenya l'edifici: la protecció PASSIVA (CTE DB-SI)**

4. [[#4. El DB-SI: com està organitzat|El DB-SI: com està organitzat]]
5. [[#5. Sectorització d'incendis|Sectorització d'incendis]]
6. [[#6. Evacuació d'ocupants|Evacuació d'ocupants]]
7. [[#7. Resistència al foc de l'estructura|Resistència al foc de l'estructura]]

**Bloc 3 — Què s'instal·la a dins: la protecció ACTIVA (RIPCI)**

8. [[#8. Protecció passiva vs protecció activa|Protecció passiva vs protecció activa]]
    - 8.1. Les dues normes es reparteixen la feina
    - 8.2. **Taula CTE** — quan cal cada element (per ús d'edifici) + **totes les distàncies**
    - 8.3. **Taula RIPCI** — posicionament i **revisions** (trimestral · anual · quinquennal)
9. [[#9. Detecció i alarma|Detecció i alarma]]
10. [[#10. Extintors|Extintors]]
    - 10.1. Pressió permanent vs no permanent
    - 10.2. El color: RAL 3000
    - 10.3. Com es mesura l'eficàcia: els focs tipus
11. [[#11. Boques d'incendi equipades (BIE)|Boques d'incendi equipades (BIE)]]
12. [[#12. Columna seca|Columna seca]]
13. [[#13. Hidrants contra incendis|Hidrants contra incendis]]
14. [[#14. Ruixadors automàtics i sistemes fixos|Ruixadors automàtics i sistemes fixos]]
15. [[#15. Control de fums i calor|Control de fums i calor]]
16. [[#16. Abastament d'aigua contra incendis|Abastament d'aigua contra incendis]]
17. [[#17. Vocabulari|Vocabulari]]

---

# Bloc 1 — Com respon el material al foc: la classificació

## 1. Reacció i resistència al foc: les dues propietats

Són **dues coses diferents** i l'examen les creua contínuament: et dona la definició d'una i et
posa l'altra de distractor. La manera de no fallar mai és aquesta:

| | **Reacció** al foc | **Resistència** al foc |
|---|---|---|
| **De qui parla** | Del **MATERIAL** (un producte) | De l'**ELEMENT constructiu** (una paret, un pilar) |
| **Què mesura** | Quant **alimenta** el foc | Quant **aguanta** el foc |
| **Es mesura en** | **Classes** (A1, A2, B, C, D, E, F) | **Minuts** (R 30, EI 60, REI 120) |
| **Pregunta que respon** | *«Aquesta moqueta, crema?»* | *«Aquesta paret, quant m'aguantarà?»* |

**Les definicions oficials** (DB-SI, **Annex A · Terminologia**) — literals, perquè és així com
cauen:

> **Reacció al foc:** *«Resposta d'un material al foc mesurada en termes de la seva
> **contribució al desenvolupament** del mateix **amb la seva pròpia combustió**, sota
> condicions específiques d'assaig.»*

> **Resistència al foc:** *«**Capacitat d'un element de construcció** per mantenir durant un
> **període de temps determinat** la **funció portant** que li sigui exigible, així com la
> **integritat** i/o l'**aïllament tèrmic**, en els termes especificats en l'assaig normalitzat
> corresponent.»*

> [!tip] Clau d'examen
> Aquestes dues definicions són **el mateix parell de preguntes, girat**:
> - `81/19.2#13` pregunta la **resistència** i posa la de reacció com a distractor.
> - `81/23#47` pregunta la **reacció** i posa la de resistència com a distractor.
>
> Les paraules que et salven: si sents **«pròpia combustió»** i **«contribució»** → **REACCIÓ**.
> Si sents **«funció portant»**, **«integritat»**, **«aïllament tèrmic»** i **«període de
> temps»** → **RESISTÈNCIA**. No cal entendre res més: cal **reconèixer la frase**.
>
> ⚠️ Els altres dos distractors habituals són **definicions mutilades**: *«capacitat portant
> durant l'acció del foc»* (li falta la integritat i l'aïllament) i *«integritat i funció
> portant»* (li falta l'aïllament). **Una definició a la qual li falta una peça és falsa.**

---

## 2. Les euroclasses de reacció al foc

Les fixa el **RD 842/2013**, que classifica els productes de construcció segons el seu
comportament davant el foc. Substitueix el sistema antic **M0–M4**.

### 2.1. Els tres components de la classificació

Una classificació completa té la forma **`B-s1,d0`** i es llegeix en tres trossos:

| Tros | Què és | Valors |
|---|---|---|
| **Lletra** | **Contribució al foc** | **A1 · A2 · B · C · D · E · F** |
| **`s`** (*smoke*) | **Opacitat dels FUMS** | **s1 · s2 · s3** |
| **`d`** (*droplets*) | **Caiguda de gotes** o partícules inflamades | **d0 · d1 · d2** |

**La lletra — de millor a pitjor:**

| Classe | Significat |
|---|---|
| **A1** | **No contribueix** al foc en cap grau. És l'òptim (pedra, formigó, ceràmica, acer) |
| **A2** | Contribució **pràcticament nul·la** |
| **B** | Contribució **molt limitada** |
| **C** | Contribució **limitada** |
| **D** | Contribució **mitjana** (la fusta hi sol caure) |
| **E** | Contribució **alta** |
| **F** | **Sense classificar** — o no s'ha assajat, o no arriba ni a la E |

**Els subíndexs `s` i `d`:**

- **`s1`** poca opacitat · **`s2`** mitjana · **`s3`** la pitjor (*ni s1 ni s2*).
- **`d0`** = **cap gota** inflamada en 600 s a l'assaig SBI (UNE-EN 13823) · **`d1`** = gotes
  durant **menys de 10 s** · **`d2`** = ni d0 ni d1.
- ⚠️ **La classe A1 no porta subíndexs**: si no contribueix gens al foc, no té fums ni gotes a
  mesurar. Per això el terratzo és **A1<sub>FL</sub>** i **no** «A1-s1,d0».

> [!warning] Les euroclasses NO mesuren la toxicitat dels fums
> És el parany més important del tema (`81/19.2#71`). Els paràmetres avaluats són **tres**:
> - la **contribució al foc** (la lletra),
> - l'**opacitat** dels fums (la `s` — *quant hi veig?*),
> - la **caiguda de gotes** inflamades (la `d`).
>
> **La toxicitat dels fums NO s'avalua**, tot i ser el que de fet mata la gent. Tampoc s'hi
> avaluen l'alçada de flama, la temperatura d'ignició ni la capacitat portant (això últim és
> **resistència**, no reacció).

### 2.2. Els subíndexs d'ús: on va col·locat el producte

La mateixa classe canvia de nom segons **on** s'instal·la el producte, perquè el foc no ataca
igual un terra que un sostre:

| Subíndex | Ús | Exemple |
|---|---|---|
| *(cap)* | **Aplicació general**: parets i sostres | **B-s1,d0** |
| **FL** (*floorings*) | **TERRES** (paviments) | **A1<sub>FL</sub>** · **C<sub>FL</sub>-s1** |
| **roof** | **COBERTES**, sotmeses a foc exterior | **B<sub>roof</sub>(t1)** |
| **L** (*linear*) | Aïllament tèrmic de **canonades** (elements lineals) | **B<sub>L</sub>-s1,d0** |

> [!tip] Clau d'examen
> - **Un paviment de terratzo és A1<sub>FL</sub>** (`81/21#3`). Els distractors juguen amb la
>   presència del subíndex: «A1-s1,d0» és **fals per partida doble** (una A1 no porta
>   subíndexs, i un terra ha de portar **FL**).
> - **B<sub>roof</sub>(t1) → COBERTES** (`81/21#46`). El `roof` t'ho està dient en anglès.
> - **Com més a prop de la A, millor**, i com més baixos els subíndexs, millor: **B-s1,d0** és
>   **millor** que **D-s2,d1** en els tres paràmetres alhora (`81/24#92`). No cal calcular res.

---

## 3. La classificació de resistència al foc: R, E, I

Els **elements constructius** es classifiquen amb tres lletres i un **temps en minuts**. Les
lletres vénen del francès, i per això no són intuïtives en català:

| Lletra | Ve de | Què garanteix |
|---|---|---|
| **R** | *Résistance* | **Capacitat portant** — l'element **no s'ensorra** |
| **E** | *Étanchéité* | **Integritat** — **no deixa passar** flames ni gasos calents |
| **I** | *Isolation* | **Aïllament tèrmic** — la cara **freda** no s'escalfa prou per encendre res a l'altre costat |

**Es combinen segons la funció que fa l'element:**

| Classificació | Què fa l'element | Exemples |
|---|---|---|
| **R** | **Només aguanta** (portant, no compartimenta) | **Pilar**, **jàssera**, **encavallada** de coberta |
| **EI** | **Només compartimenta** (no aguanta càrrega) | **Envà** separador, **porta** tallafoc |
| **REI** | **Aguanta I compartimenta** alhora | **Forjat** entre sectors, **paret de càrrega** sectoritzadora |

**Temps normalitzats:** 15, 20, **30**, 45, **60**, **90**, **120**, **180**, 240 minuts.

**Les portes** porten un codi propi: **EI₂ *t*-C5**

- **EI₂** = la manera de mesurar l'aïllament al marc de la porta.
- ***t*** = **la MEITAT** del temps exigit a la paret on va (o **la quarta part** si es passa a
  través d'un vestíbul d'independència amb dues portes) — DB-SI, taula 1.2.
- **C5** = **tancament automàtic** (la porta es tanca sola).

> [!tip] Clau d'examen
> Aquí no es raona: es llegeix **què fa** l'element i es tradueix. Les quatre que han caigut:
>
> | Element | Fa de… | Resposta | Pregunta |
> |---|---|---|---|
> | **Forjat** que compartimenta dos sectors | Portant **i** compartimentador | **REI 120** | `81/19.1#93` |
> | **Paret sectoritzadora amb funció portant** | Portant **i** compartimentador | **REI 120** | `81/23#58` |
> | **Encavallada** d'una coberta lleugera | **Només portant** | **R 30** | `81/21#17` |
> | **Jàssera** d'aparcament sota habitatges | **Només portant** | **R 120** | `81/19.1#45` |
>
> **La regla d'or:** si l'enunciat diu *«sectoritza»*, *«compartimenta»* o *«separa sectors»*,
> hi ha d'haver **EI**. Si a més **sosté càrrega** (forjat, paret de càrrega), és **REI**. Si
> **només sosté** (pilar, biga, jàssera, encavallada), és **R a seques** — encara que estigui
> en un lloc perillosíssim. Una **jàssera no compartimenta res**: per molt aparcament que hi
> hagi a sobre, serà **R**, mai REI.

---

# Bloc 2 — Com es dissenya l'edifici: la protecció PASSIVA (CTE DB-SI)

## 4. El DB-SI: com està organitzat

El **Document Bàsic SI** del Codi Tècnic de l'Edificació té **sis seccions**, i saber-ne
l'ordre ja et situa mitja pregunta:

| Secció | De què va |
|---|---|
| **SI 1** | **Propagació INTERIOR** — sectors d'incendi, locals de risc especial |
| **SI 2** | **Propagació EXTERIOR** — façanes i cobertes, distància entre edificis |
| **SI 3** | **EVACUACIÓ d'ocupants** — sortides, recorreguts, escales |
| **SI 4** | **Instal·lacions de protecció** contra incendis — quina dotació cal |
| **SI 5** | **Intervenció dels BOMBERS** — accessibilitat i entorn de l'edifici |
| **SI 6** | **Resistència al foc de l'ESTRUCTURA** |

A més, l'**Annex A** és el **diccionari oficial**: totes les definicions que l'examen pregunta
literalment (sector de risc mínim, escala protegida, sortida de planta…) surten d'aquí.

---

## 5. Sectorització d'incendis

**Sector d'incendi** (DB-SI, Annex A) — literal:

> *«Espai d'un edifici separat d'altres zones del mateix per **elements constructius
> delimitadors resistents al foc** durant un període de temps determinat, en l'interior del qual
> es pot **confinar (o excloure) l'incendi** perquè no es pugui propagar a (o des de) una altra
> part de l'edifici.»*

⚠️ **Els locals de risc especial NO es consideren sectors d'incendi** — ho diu la mateixa
definició. És una distinció que cau.

**Per a què serveix sectoritzar** — tres objectius, tots de *contenció*:

1. **Limitar la propagació** de l'incendi (a la resta de l'edifici i als edificis veïns).
2. **Protegir les persones**, donant temps a una evacuació segura.
3. **Facilitar l'extinció** als serveis de bombers.

> [!warning] Sectoritzar NO evita que l'incendi aparegui
> La sectorització és **protecció passiva**: actua **quan el foc ja hi és**, limitant-ne
> l'abast. **No impedeix la ignició** (`81/23#50`). Confondre *contenir* amb *evitar* és
> exactament l'error que busca l'enunciat.

**Portes de pas entre sectors:** **EI₂ *t*-C5**, on ***t* és la meitat** del temps de la paret
(o la quarta part, si es passa per un vestíbul d'independència amb dues portes).

**Locals i zones de risc especial** (DB-SI, SI 1) — es classifiquen en **baix, mitjà i alt**
segons la mida i la càrrega de foc. De la taula oficial:

| Local | Risc baix | Risc mitjà | Risc alt |
|---|---|---|---|
| Tallers de manteniment, magatzems de material combustible, arxius | 100 < V ≤ 200 m³ | 200 < V ≤ 400 m³ | **V > 400 m³** |
| Magatzem de residus | 5 < S ≤ 15 m² | 15 < S ≤ 30 m² | **S > 30 m²** |

---

## 6. Evacuació d'ocupants

### 6.1. Les sortides

**Sortida d'edifici** (Annex A): *«Porta o forat de sortida a un **espai exterior segur**.»*

**Sortida de planta** (Annex A) — és **algun** d'aquests elements, i pot estar fins i tot en una
altra planta:

1. L'**arrencada d'una escala** compartimentada com els sectors, o la **porta d'accés** a una
   escala protegida, a un passadís protegit o al **vestíbul d'independència** d'una escala
   especialment protegida.
2. Una **porta de pas, a través d'un vestíbul d'independència, a un sector diferent** de la
   mateixa planta.
3. Una **sortida d'edifici**.

> [!tip] Clau d'examen
> **Una sortida d'edifici ÉS una sortida de planta** (`81/21#71`). Sona estrany —sembla que
> hagin de ser coses diferents— però la definició de l'Annex A la inclou explícitament. En
> canvi **una porta d'accés a un passadís** (no protegit) **no ho és**, ni tampoc la porta d'un
> **local de risc especial**.

**Longitud dels recorreguts** fins a una sortida de planta: **≤ 25 m** en general · **35 m** en
ús Aparcament.

### 6.2. Les escales

| Tipus | Què la defineix |
|---|---|
| **No protegida** | Una escala normal |
| **Protegida** | Recinte de **traçat continu** fins al desembarcament, **compartimentat** respecte de la resta de l'edifici amb elements i **portes resistents al foc**. És un recinte prou segur perquè els ocupants **hi puguin romandre** un temps determinat |
| **Especialment protegida** | **Tot l'anterior** + un **vestíbul d'independència DIFERENT a cadascun dels seus accessos des de cada planta** |

**Definició literal d'escala especialment protegida** (Annex A):

> *«Escala que **reuneix les condicions d'escala protegida** i que **a més disposa d'un vestíbul
> d'independència diferent en cadascun dels seus accessos des de cada planta**. L'existència
> d'aquest vestíbul **no és necessària** quan es tracti d'una **escala oberta a l'exterior**, ni
> **a la planta de sortida** de l'edifici quan es tracti d'una escala per a **evacuació
> ascendent**.»*

> [!tip] Clau d'examen
> - D'una **escala protegida**, el que **sempre** es pot afirmar és que està **compartimentada
>   amb elements i portes resistents al foc** (`81/19.2#64`). El que **NO** és sempre cert: que
>   tingui **pressió positiva** (és una mesura possible, no obligatòria), que tingui **detecció
>   automàtica**, ni que tingui **vestíbul d'independència a cada accés** — això últim és
>   precisament el que la convertiria en **especialment** protegida.
> - De l'**especialment protegida**, la frase correcta és **la definició sencera amb les seves
>   DUES excepcions** (escala oberta a l'exterior · planta de sortida en evacuació ascendent)
>   (`81/25#69`, hold-out). Els distractors n'ometen una, o se les inventen.

### 6.3. El sector de risc mínim

**Definició literal** (Annex A) — són **quatre condicions**, i totes cauen:

> Sector d'incendi que compleix:
> 1. Està destinat **exclusivament a circulació** i **no constitueix un sector sota rasant**.
> 2. La **densitat de càrrega de foc** no excedeix de **40 MJ/m²** al conjunt del sector, ni de
>    **50 MJ/m²** en qualsevol dels recintes que conté.
> 3. Està **separat** de qualsevol altra zona que no tingui la consideració de sector de risc
>    mínim mitjançant elements de resistència al foc **EI 120**, i la comunicació es fa a través
>    de **vestíbuls d'independència**.
> 4. Té resolta l'evacuació, **des de tots els seus punts**, mitjançant **sortides d'edifici
>    directes a un espai exterior segur**.

> [!tip] Clau d'examen
> La separació és **EI 120** (`81/25#95`, hold-out). El distractor diu **«R 30»**, i és fals per
> **dos** motius alhora: el **valor** (120, no 30) i **la lletra** — un element que **separa**
> ha de portar **EI**, no **R** (§3). És una pregunta del Bloc 2 que es respon amb el Bloc 1.

---

## 7. Resistència al foc de l'estructura

El **DB-SI 6** fixa la **R** exigida als elements estructurals segons l'ús i l'alçada
d'evacuació. Els valors que han caigut:

| Situació | Resistència exigida |
|---|---|
| **Aparcament situat SOTA un altre ús** (p. ex. sota habitatges) | **R 120** |
| **Aparcament** en edifici d'ús exclusiu o **situat SOBRE** un altre ús | **R 90** |
| Residencial Habitatge (segons l'alçada d'evacuació) | R 60 · R 90 · R 120 |

> [!tip] Clau d'examen
> Una **jàssera** d'un aparcament **sota** un edifici d'habitatges és **R 120** (`81/19.1#45`).
> Són **dues coses alhora**: el **valor** surt de la taula (aparcament **sota** un altre ús =
> 120, el cas més exigent) i la **lletra** surt de la funció (una jàssera **només sosté** →
> **R**). Els distractors ofereixen EI-180, E-90 i I-90: **cap element portant no es classifica
> amb E o I a seques**.

---

# Bloc 3 — Què s'instal·la a dins: la protecció ACTIVA (RIPCI)

## 8. Protecció passiva vs protecció activa

La frontera és **si l'element fa alguna cosa quan hi ha foc**, o simplement **hi és**:

| | **PASSIVA** | **ACTIVA** |
|---|---|---|
| **Què fa** | **No actua: està.** Ja construïda, resisteix | **Actua**: detecta, avisa o extingeix |
| **Objectiu** | **Limitar** la propagació i guanyar temps | **Combatre** el foc o donar l'alarma |
| **Exemples** | Sectorització · R/EI/REI de l'estructura · reacció al foc dels materials · vies d'evacuació | Extintors · BIE · columna seca · hidrants · detecció i alarma · ruixadors · control de fums |
| **Norma** | **CTE DB-SI** | **RIPCI** (RD 513/2017) |

> [!tip] Clau d'examen
> `81/24#83` demana **quina és ACTIVA**, i la resposta és **«la disponibilitat d'extintors cada
> 15 metres»**. Els tres distractors són **totes passives**, i es reconeixen perquè totes tres
> són **verbs de construcció**: *limitar la propagació amb elements sectoritzadors* · *disminuir
> els efectes sobre l'estructura* · *facilitar l'evacuació i l'accessibilitat*. **Un extintor és
> un aparell; una paret, no.**

### 8.1. Les dues normes es reparteixen la feina

Cada element de protecció activa apareix **dues vegades**, i cal no barrejar-ho:

| | **CTE DB-SI** (secció SI 4) | **RIPCI** (RD 513/2017) |
|---|---|---|
| Respon a… | **QUAN cal posar-lo** | **COM ha de ser i com es manté** |
| Depèn de… | L'**ús** de l'edifici, la **superfície** i l'**alçada d'evacuació** | L'**element** en si |
| Conté… | La **dotació** (taula 1.1) i la distància a l'origen d'evacuació | El **posicionament**, les **proves** i les **revisions** |

---

### 8.2. Taula CTE — QUAN cal cada element (DB-SI, taula 1.1)

**OE** = origen d'evacuació · **h** = alçada d'evacuació · **S** = superfície construïda.

| Ús de l'edifici | Extintors | BIE | Columna seca <sup>(5)</sup> | Hidrants exteriors <sup>(3)</sup> | Detecció / alarma | Extinció automàtica |
|---|---|---|---|---|---|---|
| **EN GENERAL** | **Sempre**: un de **21A-113B** a **≤ 15 m** de recorregut a cada planta des de tot **OE**, i a les **zones de risc especial** <sup>(1)</sup> | Només a **risc especial ALT** amb **sòlids** combustibles <sup>(2)</sup> | — | **h descendent > 28 m** o **h ascendent > 6 m**; o densitat **> 1 pers./5 m²** i **S 2.000–10.000 m²**. **Un fins a 10.000 m²** i un més per cada 10.000 addicionals | — | **h > 80 m** · **cuines** > 20 kW (Hospitalari/Res. Públic) o > 50 kW (resta) <sup>(4)</sup> · **centres de transformació** amb PI < 300 °C i > 1.000 kVA per aparell (o > 4.000 kVA el conjunt) |
| **Residencial Habitatge** | *(la general)* | — | **h > 24 m** | S **5.000–10.000 m²** | **h > 50 m** | — |
| **Administratiu** | *(la general)* | **S > 2.000 m²** <sup>(7)</sup> | **h > 24 m** | S **5.000–10.000 m²** | Alarma **S > 1.000 m²** · Detecció **S > 2.000 m²** *(només a les zones de risc alt; **si S > 5.000 m², a TOT l'edifici**)* | — |
| **Docent** | *(la general)* | **S > 2.000 m²** <sup>(7)</sup> | **h > 24 m** | S **5.000–10.000 m²** | Alarma **S > 1.000 m²** · Detecció **S > 2.000 m²** *(zones de risc alt; **> 5.000 m² → tot l'edifici**)* | — |
| **Comercial** | *(la general)* **+** en agrupacions de locals de risc especial **mitjà i alt** amb **S > 1.000 m²**: extintors **mòbils de 50 kg** de pols, **un per cada 1.000 m²** que superin el límit | **S > 500 m²** <sup>(7)</sup> | **h > 24 m** | S **1.000–10.000 m²** | Alarma **S > 1.000 m²** · Detecció **S > 2.000 m²** <sup>(8)(9)</sup> | Àrea pública de vendes **> 1.500 m²** **i** càrrega de foc **> 500 MJ/m²** |
| **Pública concurrència** | *(la general)* | **S > 500 m²** <sup>(7)</sup> | **h > 24 m** | Cines, teatres, auditoris i discoteques **500–10.000 m²** · recintes **esportius 5.000–10.000 m²** | Alarma si **ocupació > 500 pers.** (apta per a **megafonia**) · Detecció **S > 1.000 m²** <sup>(8)</sup> | — |
| **Residencial Públic** | *(la general)* | **S > 1.000 m²** **o** allotjament de **> 50 persones** <sup>(7)</sup> | **h > 24 m** | S **2.000–10.000 m²** | **S > 500 m²** <sup>(8)</sup> | **h > 28 m** **o** **S > 5.000 m²** |
| **Hospitalari** | *(la general)* **+** a les zones de risc especial **alt** amb **S > 500 m²**: un extintor **mòbil de 25 kg** de pols o CO₂ **per cada 2.500 m²** | **En tot cas** <sup>(7)</sup> | ⚠️ **h > 15 m** | S **2.000–10.000 m²** | **En tot cas**: detectors **+ polsadors** manuals, amb alarma local, general i **instruccions verbals**. Amb **> 100 llits**: **telèfon directe amb bombers** | — |
| **Aparcament** | *(la general)* | **S > 500 m²** <sup>(7)</sup> — **s'exclouen els robotitzats** | **> 3 plantes sota rasant** o **> 4 sobre rasant**, **amb preses a totes les plantes** | S **1.000–10.000 m²** | Convencionals **S > 500 m²** <sup>(8)</sup> · els **robotitzats**, **polsadors en tot cas** | **Tot aparcament robotitzat** |

**Les notes de la taula 1.1** (són les que amaguen la meitat de les preguntes):

| Nota | Què diu |
|---|---|
| **(1)** | Un extintor **a l'exterior** del local de risc especial, prop de la porta. A dins, els necessaris perquè el **recorregut real** fins a algun (inclòs el de fora) no superi **15 m** a risc **mitjà o baix**, ni **10 m** a risc **ALT** |
| **(2)** | Les BIE són de **45 mm**… **excepte en Residencial Habitatge**, que són de **25 mm** |
| **(3)** | Per al còmput compten els hidrants **de la via pública** situats a **menys de 100 m** de la **façana accessible** |
| **(5)** | ⚠️ Els **municipis poden substituir la columna seca per BIE** si l'emplaçament o la dotació dels serveis públics d'extinció no en garanteixen la utilitat |
| **(6)** | El sistema d'alarma transmet senyals **visuals** a més d'acústiques (accessibilitat auditiva) |
| **(7)** | Les BIE d'aquesta fila són de **tipus 25 mm** |
| **(8)** | El sistema disposarà **almenys de detectors** d'incendi |

> [!tip] Clau d'examen — què destaca d'aquesta taula
> - **La columna seca és h > 24 m a tot arreu… excepte a l'HOSPITALARI, que és h > 15 m.** És
>   l'única excepció per alçada, i per tant la pregunta natural. L'**aparcament** no va per
>   alçada sinó per **plantes** (> 3 sota rasant o > 4 sobre).
> - **L'Hospitalari ho porta gairebé tot «en tot cas»** (BIE i detecció). Té sentit: els
>   ocupants **no es poden autoevacuar**.
> - **L'extintor 21A-113B a 15 m és l'única dotació universal**: el porten tots els edificis, i
>   no depèn ni de la superfície ni de l'alçada.
> - ⚠️ **Els dos extintors mòbils no es confonen:** **Comercial → 50 kg** (agrupacions de risc
>   mitjà i alt > 1.000 m², un per cada 1.000 m²) · **Hospitalari → 25 kg** (risc alt > 500 m²,
>   un per cada 2.500 m²). Kg i m² **creuats a posta**.
> - ⚠️ **El calibre de les BIE:** les de les files **per ús** són de **25 mm** (nota 7). Els
>   **45 mm** només surten a la fila **general** (nota 2) — i ni allà, si l'edifici és
>   **Residencial Habitatge**.
> - Per al còmput d'hidrants **compten els de la via pública** a **menys de 100 m de la façana
>   accessible** (nota 3).

**Les distàncies, totes juntes** — és el que més es pregunta:

| Element | Distància màxima | D'on a on | Norma |
|---|---|---|---|
| **Extintor** | **15 m** | De recorregut, des de **tot origen d'evacuació**, a cada planta | CTE |
| **Extintor** (risc especial **mitjà o baix**) | **15 m** | Fins a algun extintor, inclòs el de l'exterior del local | CTE, nota 1 |
| **Extintor** (risc especial **ALT**) | ⚠️ **10 m** | Ídem — **més exigent** perquè el risc és més gran | CTE, nota 1 |
| **Extintor** *(el RIPCI ho repeteix)* | **15 m** | Recorregut màxim **HORITZONTAL** des de qualsevol punt del sector que sigui OE | RIPCI |
| **Extintor** (alçada) | ⚠️ La **part superior** entre **80 cm i 120 cm** del terra | Sobre suports fixats a **paraments verticals** | RIPCI |
| **BIE** | **5 m** | De cada **sortida de sector d'incendi**, sobre el recorregut d'evacuació | RIPCI |
| **BIE** (alçada) | **1,50 m** | Del terra al **centre** de la BIE (o al pany de l'armari) | RIPCI |
| **Columna seca** | **60 m** | Recorregut màxim **fins a la columna**, seguint recorreguts d'evacuació | RIPCI |
| **Columna seca** (alçada) | **0,90 m** | Del terra al **centre de les boques** (presa exterior i sortides de planta) | RIPCI |
| **Hidrant** | **100 m** (zona urbana) · **40 m** (resta) | Recorregut real, mesurat **horitzontalment**, fins a qualsevol hidrant | RIPCI |
| **Hidrant** (a façana) | Entre **5 m i 15 m** | Si **no** són a la via pública | RIPCI |

> [!warning] L'alçada de l'extintor: 80–120 cm, NO 1,70 m
> El RIPCI vigent (RD 513/2017) diu que la **part superior** de l'extintor ha de quedar
> **entre 80 cm i 120 cm** sobre el terra. **El 1,70 m és del reglament ANTIC** (RD 1942/1993,
> derogat), i encara circula per molts apunts. Si l'enunciat cita el **RD 513/2017**, la
> resposta és **80–120 cm**.
>
> Fixa't també que el recorregut de **15 m** de l'extintor el diuen **les dues normes**: el CTE
> el mesura **des de tot origen d'evacuació**, i el RIPCI, com a **recorregut horitzontal** des
> de qualsevol punt del sector que sigui OE. Diuen el mateix.

---

### 8.3. Taula RIPCI — COM es posiciona i cada quant es revisa

| | **Extintors** | **BIE** | **Columna seca** | **Hidrants** | **Ruixadors** | **Detecció** |
|---|---|---|---|---|---|---|
| **Posicionament** | Part superior entre **80 i 120 cm** del terra, sobre **paraments verticals** · a prop d'on és **més probable** que s'iniciï el foc i de les **sortides** · recorregut **≤ 15 m** | Centre (o pany de l'armari) a **≤ 1,50 m** del terra · **sempre una a ≤ 5 m** de la sortida de sector · preferentment **prop de portes i sortides** · **25 mm** (semirígida) o **45 mm** (plana) | Presa a **façana**, connexió **siamesa**, racors de **70 mm** i purga de 25 mm · columna **DN80** d'acer galvanitzat · sortides de **45 mm** als **recintes d'escala** · **boques a 0,90 m** del terra · **vàlvules de bola** · recorregut **< 60 m** | Columna o **sota terra** · **fora** dels espais de circulació i estacionament · **< 100 m** (urbà) / 40 m (resta) · un amb sortida de **100 mm** · a **5–15 m** de la façana | Xarxa de canonades · **lloc de control** · broquets de descàrrega, **lliures d'obstacles** | **≥ 500 mm** d'espai lliure sota el detector, en **totes** les direccions |
| **Prova de recepció** | — | Pressió **estàtica** ≥ **980 kPa** (10 kg/cm²), **2 h** · *(alta pressió: 1,5 × la pressió de treball màxima, 2 h)* | Pressió **estàtica**: **1.470 kPa** (fins a 30 m) · **2.450 kPa** (> 30 m), **2 h** | — | — | — |
| **Trimestral / semestral** *(Taula I — l'usuari o el mantenidor)* | Que és al seu lloc, accessible, senyalitzat, **manòmetre a la zona d'operació**, precintes sencers, no descarregat | Senyalització, accessibilitat, **lectura del manòmetre**, estat de llança, vàlvula i mànega | Accessibilitat de la presa de carrer i de les preses de pis · tapes i tancaments · **maniobrar totes les claus** | Accessibilitat i senyalització · estanquitat · treure les tapes i **greixar les rosques** · **obrir i tancar** l'hidrant | Broquets **lliures d'obstacles** · lectura de manòmetres · senyalització dels comandaments de dispar | Funcionament amb **cada font de subministrament** · pilots i fusibles · acumuladors |
| **Anual** *(Taula II — empresa mantenidora)* | Programa de manteniment anual de la **UNE 23120** | Inspecció anual segons la **UNE-EN 671-3** | *(vegeu quinquennal)* | **Estanquitat dels taps** i **canvi de les juntes dels racors** | Programa anual de la **UNE-EN 12845** | Prova **individual** de tots els detectors · totes les maniobres |
| **Quinquennal (5 anys)** | ⚠️ **Prova de nivell C (timbrat)**, segons l'annex III del **Reglament d'Equips a Pressió** (RD 809/2021) | Inspecció i manteniment **quinquennals de la MÀNEGA** (UNE-EN 671-3) | **Prova de la instal·lació en les condicions de la seva recepció** | — | *(a més: cada **3 anys**, cada 10 i cada 25, segons la UNE-EN 12845)* | Verificació **cada 5 anys** un cop superada la vida útil |
| **Vida útil / substitució** | ⚠️ **Retimbrat 3 vegades** a partir de la data de timbrat → de facto, **20 anys** | **Mànegues: substituir cada 20 anys** des de la posada en servei (llevat que el fabricant en certifiqui més) | — | — | — | **10 anys** si el fabricant no en fixa cap |

> [!warning] Els números de manteniment que cauen
> - **Extintor: es timbra i es RETIMBRA tres vegades.** Com que el timbrat és **quinquennal**,
>   això dona una vida de **20 anys** (timbrat + 3 retimbrats). L'ancoratge real **no és el
>   RIPCI**: és el **Reglament d'Equips a Pressió (RD 809/2021, annex III)**, al qual el RIPCI
>   remet.
> - **BIE: la mànega es prova cada 5 anys i se substitueix als 20.** No confonguis la
>   **revisió** (quinquennal) amb la **substitució** (20 anys).
> - **Detectors: vida útil 10 anys** si el fabricant no en diu res — i a partir d'aleshores,
>   verificació **cada 5 anys** sobre una mostra representativa.
> - ⚠️ **Compte amb el 20:** són **20 anys la mànega de BIE**, **20 anys de facto l'extintor**
>   (per 3 retimbrats) i **10 anys el detector**. Tres xifres diferents per a tres elements.

> [!warning] Repartiment trimestral vs semestral #verificar
> La **Taula I** del RIPCI es titula *«Programa de manteniment **trimestral i semestral**»* i
> reparteix cada operació en una de les dues columnes amb una **marca dins la cel·la**. El PDF
> consolidat del BOE **no exposa aquestes marques a la capa de text**: es poden llegir les
> operacions, però **no de quina columna són**.
>
> Les operacions llistades a dalt són **les de la Taula I** (correctes com a conjunt), però
> **el repartiment exacte 3 mesos / 6 mesos per operació està sense verificar**. No et fiïs
> d'aquesta fila per a una pregunta que demani *«cada quant»* fins a confirmar-ho contra el
> BOE en HTML o contra el quadre de l'empresa mantenidora.

---

## 9. Detecció i alarma

**Tipus de detectors** (RIPCI; marcatge CE segons la sèrie **UNE-EN 54**):

| Detector | Com salta | UNE-EN |
|---|---|---|
| **De calor** (puntual) — **termostàtic** | En arribar a una **temperatura fixa** | 54-5 |
| **De calor** (puntual) — **termovelocimètric** | Per la **velocitat de pujada** de la temperatura (gradient) | 54-5 |
| **De fums** (puntual) — **òptic** | Detecta les **partícules de fum** (dispersió de la llum) | 54-7 |
| **De flama** (puntual) | Detecta la **radiació** UV/IR de la flama | 54-10 |
| **De fums lineal** | Feix òptic entre emissor i receptor | 54-12 |
| **Per aspiració** | **Aspira aire** contínuament i l'analitza | 54-20 |

> [!tip] Clau d'examen
> En un establiment **tèxtil de cotó**, el detector més **ràpid** és l'**òptic de fums**
> (`81/19.1#69`). El raonament ve de [[T09_Naturalesa_del_foc|T09]]: el cotó fa una combustió
> **lenta i amb molt de fum abans que hi hagi flama** (foc latent). Els detectors **tèrmics**
> —termostàtic, termovelocimètric, termofusible— necessiten **calor**, i per tant arriben
> **tard**: el fum apareix molt abans que la temperatura pugi.
>
> **Regla:** *molt fum i poca flama* (sòlids, cotó, fusta) → **detector de FUMS**. *Molta flama
> i poc fum* (líquids inflamables, alcohols) → **detector de FLAMA**.

---

## 10. Extintors

**L'eficàcia** és la mesura de què és capaç d'apagar. S'escriu **`21A-113B-C`**:

- **`21A`** → capacitat davant focs de **classe A** (sòlids). El número indica la mida del
  bugat normalitzat que apaga.
- **`113B`** → capacitat davant focs de **classe B** (líquids), en litres.
- **`C`** → apte per a **gasos**. **No porta número**: els focs de gas no es graduen.

**El CTE (DB-SI 4, taula 1.1)** exigeix:

- **Eficàcia mínima `21A-113B`** — la que dona una **pols ABC de 6 kg**.
- Un extintor **a 15 m de recorregut com a màxim**, en cada planta, des de tot origen
  d'evacuació.
- I també **a les zones de risc especial**.

> [!tip] Clau d'examen
> L'eficàcia mínima d'un extintor de **pols de 6 kg ABC** segons el CTE és **21A-113B-C**
> (`81/24#77`). Els distractors només canvien el número **B** (115B, 117B, 131B): **memoritza
> el 113**, que és el que acompanya sempre el 21A.

### 10.1. Com s'impulsa l'agent: pressió permanent vs no permanent

És la classificació **constructiva** de l'extintor — com surt l'agent quan prems la maneta:

| | **Pressió PERMANENT** (o *incorporada*) | **Pressió NO permanent** (*botellí*) |
|---|---|---|
| **On és el gas** | **Barrejat amb l'agent**, dins l'**única** ampolla, ja pressuritzat de fàbrica | En un **botellí independent** (CO₂ o N₂), separat de l'agent |
| **Té manòmetre?** | **SÍ** — i per això la revisió trimestral en comprova l'agulla | **NO** en porta *(la pressió no existeix fins que s'activa)* |
| **Com s'activa** | Prems la maneta i surt: **ja està a pressió** | El percussor **perfora el botellí**, el gas pressuritza l'ampolla **i llavors** surt |
| **Avantatge** | Immediat, més simple, es comprova d'una ullada | Es manté despressuritzat: **menys fatiga** del recipient i millor per a l'ús industrial |

> [!tip] Clau d'examen
> **El manòmetre és el senyal delator.** Si l'extintor **té manòmetre**, és de **pressió
> permanent**; si **no en té**, és de **botellí** (pressió no permanent). Per això la
> comprovació trimestral del RIPCI diu *«que l'indicador de pressió es troba a la zona
> d'operació»*: **només s'aplica als de pressió permanent**.

### 10.2. El color: RAL 3000

El cos de l'extintor és **vermell RAL 3000** (*vermell foc*). És el color normalitzat, i el
mateix codi RAL que fan servir els equips de protecció contra incendis en general.

- Els **distintius** de la seva càrrega (i, si escau, la zona del coll) poden portar altres
  colors, però **el cos és RAL 3000**.

### 10.3. Com es mesura l'eficàcia: els focs tipus

L'eficàcia (`21A-113B`) **no és una etiqueta comercial**: és el resultat d'**apagar un foc
normalitzat de veritat** en un assaig. Els «focs tipus» es construeixen així:

| Classe | Com és el **foc tipus** | Què vol dir el número |
|---|---|---|
| **A** (sòlids) | Una **pila de llistons de fusta** de secció normalitzada, muntada sobre un suport. Es deixa cremar i s'ha d'apagar del tot | El número (**21A**) és la **longitud de la pila en dm**: el `21A` són **2,1 m** de llistons |
| **B** (líquids) | Un **recipient circular** amb una mescla de **⅔ d'heptà i ⅓ d'aigua**. Es deixa cremar **1 minut** i, en acabat, s'ha d'apagar | El número (**113B**) són els **litres** de la mescla del recipient |
| **C** (gasos) | **No hi ha foc tipus**: no es pot normalitzar l'assaig d'un raig de gas | Per això la **C no porta mai número** |

- L'aigua del foc tipus B **no és cap caprici**: fa de llit sota l'heptà, perquè el combustible
  cremi en una làmina de gruix constant i l'assaig sigui **repetible**.
- **La `C` sense número** és la conseqüència directa de no tenir foc tipus. És la raó per la
  qual l'eficàcia s'escriu **`21A-113B-C`** i no `21A-113B-30C`.

> [!tip] Clau d'examen
> El **113B** vol dir **113 litres** de mescla (⅔ heptà + ⅓ aigua) apagats després de deixar-la
> cremar **1 minut**; el **21A**, una pila de fusta de **2,1 m**. Saber-ho **explica** per què
> els distractors de `81/24#77` (115B, 117B, 131B) són absurds: **no són valors de la sèrie
> normalitzada**, i el 113 sí que ho és.

> ⚠️ **Ancoratge:** aquesta secció (pressió permanent, RAL 3000 i els focs tipus) **NO surt del
> RIPCI ni del CTE**: és de la sèrie **UNE-EN 3** (extintors portàtils), norma **de pagament**
> que no tenim. El contingut és estàndard i coherent amb el que el RIPCI dona per suposat —la
> comprovació trimestral del **manòmetre**, per exemple, només té sentit amb la distinció de
> §10.1—, però **la seva font no és cap de les tres normes obertes**, i així consta.

---

## 11. Boques d'incendi equipades (BIE)

**Dos tipus** (RIPCI):

| Tipus | Mànega | Norma |
|---|---|---|
| **BIE de 25 mm** | Mànega **semirígida** (no cal desplegar-la sencera per usar-la) | **UNE-EN 671-1** |
| **BIE de 45 mm** | Mànega **plana** (cal estendre-la del tot) | **UNE-EN 671-2** |

- Les de **25 mm** poden portar una **presa addicional de 45 mm** per als **serveis
  professionals** d'extinció.
- **Ubicació:** el **centre** de la BIE (o de l'armari) com a màxim a **1,50 m del terra**. Se
  n'ha de situar **sempre una a menys de 5 m** de cada **sortida de sector d'incendi**, mesurats
  sobre el recorregut d'evacuació.
- **Prova de posada en servei:** pressió **estàtica** igual a la màxima de servei i, com a mínim,
  **980 kPa (10 kg/cm²)** durant **2 hores**.
- **BIE d'alta pressió:** la xarxa ha de proporcionar una **pressió dinàmica mínima de 3.450 kPa
  (35 kg/cm²)** a l'orifici de sortida de qualsevol BIE, durant **1 hora** com a mínim, en la
  hipòtesi de funcionament simultani de les **2 BIE hidràulicament més desfavorables**.

### 11.1. El factor K

> **Factor K:** el **factor hidràulic** que dona el **FABRICANT** i que permet determinar el
> **CABAL en funció de la PRESSIÓ**. Relaciona, doncs, **pressió i cabal**:
>
> ```
> Q = K · √P
> ```

- Es defineix a la norma **UNE-EN 671** i s'aplica a les **BIE** — **no** a la columna seca.
- És **del fabricant**, no de l'instal·lador. I no té res a veure amb l'estanquitat, ni amb el
  radi d'acció de la mànega, ni amb les pèrdues de càrrega.

> [!tip] Clau d'examen
> Dues preguntes, la mateixa resposta: el factor K és **d'una BIE** i **relaciona pressió i
> cabal** (`81/24#35`), i és el **factor hidràulic indicat pel FABRICANT que permet determinar
> el cabal en funció de la pressió** (`81/19.2#56`). Els distractors ataquen sempre les mateixes
> tres variables: **qui** el dona (fabricant, **no** instal·lador) · **què** relaciona
> (pressió-cabal, **no** estanquitat ni pèrdues de càrrega) · **on** s'aplica (BIE, **no**
> columna seca).

---

## 12. Columna seca

Una canonada **buida** que recorre l'edifici i que **omplen els bombers** des del carrer. **No
és per als ocupants**: per això va senyalitzada amb el text **«ÚS EXCLUSIU SERVEIS D'EXTINCIÓ
D'INCENDIS»**.

**Composició** (RIPCI):

- **Presa d'aigua a la façana** (o zona fàcilment accessible als bombers), amb **connexió
  siamesa**, claus incorporades i **racors de 70 mm**, amb tapa i **clau de purga de 25 mm**.
- **Columna** de tub d'**acer galvanitzat DN80**.
- **Sortides** a les plantes, amb connexió siamesa i **racors de 45 mm** amb tapa.
- Les boques de sortida van als **recintes d'escala** o als vestíbuls previs.
- **La presa exterior i les sortides de planta tenen el centre de les boques a 0,90 m** sobre
  el nivell del terra. Les **vàlvules són de bola**, amb palanca d'accionament incorporada.
- Cal **reservar un emplaçament senyalitzat per al camió de bombeig** davant la presa, lliure
  d'obstacles.

> [!warning] Els tres calibres de la columna seca, i el quart que no ho és
> **70 mm** la presa de façana · **DN80** la columna · **45 mm** les sortides de planta · i la
> **purga**, de **25 mm**. Cap d'ells és el **100 mm**, que és el de l'**hidrant** (§13). Són
> els números que el tribunal creua.

**Ascendent vs descendent** — és el contrast que pregunten:

| | **ASCENDENT** | **DESCENDENT** |
|---|---|---|
| **Sortides** | A les plantes **PARELLES fins a la 8a**, i a **TOTES** a partir d'aquesta | A **CADA planta** |
| **Vàlvula de seccionament** | Cada **4 plantes**, **PER SOBRE** de la sortida | A **cada planta**, la clau **just PER SOTA** de la sortida |

**Distància:** cada edifici tindrà les columnes seques suficients perquè el **recorregut màxim
fins a elles**, seguint els recorreguts d'evacuació, sigui **inferior a 60 m**.

**Prova d'estanquitat i resistència mecànica** (abans de la posada en servei) — **pressió
ESTÀTICA** igual a la màxima de servei i, com a mínim:

| Alçada de la columna | Pressió mínima | Durada |
|---|---|---|
| **Fins a 30 m** | **1.470 kPa** (15 kg/cm²) | **2 hores** |
| **Més de 30 m** | **2.450 kPa** (25 kg/cm²) | **2 hores** |

> [!tip] Clau d'examen
> - La prova és a **pressió ESTÀTICA** (no dinàmica), de **2.450 kPa** en columnes de **més de
>   30 m**, durant **2 hores** (`81/19.1#33`). Els distractors toquen les tres variables:
>   *dinàmica* per estàtica, *10 m* per 30 m, i *1 hora* per 2 hores.
>   ⚠️ **El RIPCI dona DUES pressions**: els **1.470 kPa** de les columnes **fins a 30 m** són
>   el germà oblidat, i podrien preguntar-los igual de bé.
> - **Descendent → vàlvula i sortida a CADA planta, amb la clau just PER SOTA** (`81/24#84`).
>   Té sentit físic: en una columna descendent l'aigua **baixa**, i la clau ha d'anar **aigües
>   avall** de la sortida per poder seccionar-la.
> - **Menys de 60 m** de recorregut fins a la columna (`81/25#85`, hold-out). ⚠️ El RIPCI parla
>   del **recorregut fins a les columnes**, no de la *distància entre* columnes: l'enunciat ho
>   simplifica, però el número és **60**.

---

## 13. Hidrants contra incendis

Preses d'aigua **de la xarxa** per abastir els camions o atacar directament (RIPCI).

**Tipus:** de **columna** (UNE-EN 14384) o **sota terra**/arqueta (UNE-EN 14339). **Tots dos han
de portar marcatge CE.**

**Condicions perquè una zona es consideri protegida per hidrants:**

| Condició | Valor |
|---|---|
| **Distància de recorregut real** (mesurada horitzontalment) a qualsevol hidrant | **< 100 m en zones urbanes** · **< 40 m** a la resta |
| Almenys **un** hidrant (si pot ser, a l'**entrada de l'edifici**) | Ha de tenir una sortida de **100 mm** |
| Distància a la façana (si no són a la via pública) | Entre **5 m i 15 m** |
| **Cabal** ininterromput mínim per boca | **500 l/min** |
| **Pressió** mínima a la boca de sortida | **100 kPa** (1 kg/cm²) si l'únic ús és omplir camions en zona urbana · **500 kPa** (5 kg/cm²) a la resta |
| Ubicació | Llocs **fàcilment accessibles**, **fora** dels espais destinats a circulació i estacionament de vehicles, i senyalitzats |

> [!warning] 100 mm l'hidrant · 70 mm la columna seca
> `81/25#18` (hold-out) demana la **INCORRECTA**, i és la que diu que la sortida de l'hidrant ha
> de ser de **70 mm**: el RIPCI n'exigeix **100 mm**.
>
> El **70** existeix —i per això la trampa funciona— però és **en un altre lloc**: són els
> **racors de la presa de façana de la COLUMNA SECA** (§12). El tribunal ha barrejat els dos
> números a posta. **Hidrant → 100 mm · columna seca → 70 mm.**

---

## 14. Ruixadors automàtics i sistemes fixos

**Components** d'un sistema de ruixadors (RIPCI): **xarxa de canonades** d'alimentació · **lloc
de control** · **broquets de descàrrega**.

**Com s'obre un ruixador:** cada ruixador és **autònom** i el tanca un element **termosensible**.
Quan la temperatura hi arriba, l'element **cedeix** i l'aigua surt — **només per aquell
ruixador**, no per tots.

| Element termosensible | Com cedeix |
|---|---|
| **Ampolla de vidre** | El líquid de dins es **dilata** amb la calor i **TRENCA** l'ampolla |
| **Fusible metàl·lic** | Una soldadura de **baix punt de fusió es fon** |

**Tipus de sistema**, segons què hi ha a la canonada:

- **Canonada mullada** (*wet pipe*) — la canonada està **sempre plena d'aigua** a pressió. És el
  cas normal (**UNE-EN 12845**).
- **Canonada seca** — plena d'**aire** a pressió; per a locals amb risc de **gelades**.
- **Diluvi** — ruixadors **oberts**, **sense** element termosensible; els obre **TOTS alhora** una
  **vàlvula** accionada pel sistema de **detecció**.

> [!tip] Clau d'examen
> En un sistema de **canonada mullada** amb ruixadors d'**ampolla de vidre** (UNE-EN 12845),
> l'obertura es produeix pel **trencament de l'ampolla** (`81/21#10`). Els distractors
> descriuen **altres sistemes**: l'**electrovàlvula** accionada per la detecció és el sistema de
> **diluvi**, i el **fusible** és l'*altre* element termosensible, no el d'aquest ruixador. El
> «desplaçament axial de l'ampolla» **no existeix**: l'ampolla **es trenca**, no es mou.

---

## 15. Control de fums i calor

El fum mata abans que el foc i cega les vies d'evacuació. El RIPCI divideix els sistemes de
control de fum en **quatre subgrups, segons l'ESTRATÈGIA** — literal:

| Estratègia | En què consisteix | On s'usa |
|---|---|---|
| **Flotabilitat dels gasos calents** | Els fums calents **pugen sols**; s'obren aireadors a dalt i entra aire net per baix, i es genera una **capa lliure de fums** per damunt del nivell del terra | Edificis de **sostre alt** |
| **Pressió diferencial** (pressurització) | Es posa a **sobrepressió** el recinte que es vol protegir, perquè el fum no hi pugui entrar | **Vies d'evacuació** (escales, vestíbuls) |
| **Ventilació horitzontal** | Es força el moviment del fum **en horitzontal** | Edificis de **reduïda esveltesa**: **túnels**, **aparcaments** |
| **Extracció de fums** | S'**aspiren** els fums | **Aparcaments**, o **després** d'actuar un sistema de supressió |

> [!tip] Clau d'examen
> Són **quatre** i cap més (`81/19.1#38`): **flotabilitat · pressió diferencial · ventilació
> horitzontal · extracció**. Els distractors hi afegeixen o hi treuen elements inventats
> («sobreventilació», «sobrepressió», «pressió negativa», «impulsió de fums»).
>
> **Truc:** compta'n **quatre** i comprova que hi surti la paraula **«flotabilitat»**. És la que
> no s'inventa mai ningú, i **sense ella l'opció és falsa**.

---

## 16. Abastament d'aigua contra incendis

**Els tres components bàsics:**

1. Una **font de subministrament** d'aigua (dipòsit, aljub, xarxa pública).
2. Un **sistema d'impulsió** (el grup de bombes).
3. Una **xarxa de distribució** fins als equips.

**El grup de bombes** — què fa cadascuna:

| Bomba | Arrencada | Aturada | Per a què serveix |
|---|---|---|---|
| **Jockey** (auxiliar) | **Automàtica** | **AUTOMÀTICA** | **Mantenir la PRESSIÓ** del sistema, **reposant petites fuites**. És petita: **no dona cabal d'incendi** |
| **Principal** | **Automàtica** | **MANUAL** | Donar el **cabal i la pressió** de disseny quan hi ha incendi de debò |

**La lògica del sistema:** la xarxa està **pressuritzada**. Si la pressió **baixa una mica** (una
fuita), arrenca la **jockey** i la torna a pujar; en arribar a la consigna, **s'atura sola**. Si
la pressió **baixa molt** (s'ha obert una BIE o ha saltat un ruixador), la jockey no hi arriba i
arrenca la **principal** — i aquesta **NO s'atura sola**: l'ha d'aturar una persona, perquè el
sistema **no pot decidir per si mateix que l'incendi s'ha acabat**.

> [!tip] Clau d'examen
> La bomba **jockey** té **arrencada I aturada AUTOMÀTIQUES** i manté la **PRESSIÓ** reposant
> petites fuites (`81/19.2#11` i `81/23#5` — **la mateixa pregunta, dos anys diferents**). Els
> dos paranys:
> - **«Manté el CABAL»** → **fals**: manté la **PRESSIÓ**. La jockey és una bomba **petita**; si
>   hagués de donar cabal d'incendi, no caldria la principal.
> - **«Aturada manual»** → **fals per a la jockey**, però **CERT per a la principal**. Aquí és
>   on t'enxampen: **el que s'atura manualment és la bomba PRINCIPAL**.
>
> I el sistema de bombeig **no sempre és doble** (`81/23#75`): el que **sempre** hi és són els
> **tres components** (font · impulsió · distribució).

---

## 17. Vocabulari

> **Última secció de la nota, sempre.** Recull els termes que l'examen pot preguntar
> directament i les paraules tècniques difícils del tema. Format fix (`Terme · Definició ·
> Apartat`) perquè l'**eina de vocabulari de l'app** la pugui llegir.

| Terme | Definició | Apartat |
|---|---|---|
| **Reacció al foc** | Resposta d'un **material** mesurada per la seva **contribució al foc amb la pròpia combustió** | §1 |
| **Resistència al foc** | Capacitat d'un **element** de mantenir un temps determinat la **funció portant**, la **integritat** i/o l'**aïllament tèrmic** | §1 |
| **Euroclasse** | Classificació europea de **reacció al foc**: lletra (A1–F) + `s` (fums) + `d` (gotes) | §2 |
| **`s`** (*smoke*) | Subíndex d'**opacitat dels fums**: s1 (poca) · s2 (mitjana) · s3 (molta) | §2.1 |
| **`d`** (*droplets*) | Subíndex de **caiguda de gotes inflamades**: d0 (cap) · d1 (< 10 s) · d2 | §2.1 |
| **F** (euroclasse) | Producte **sense classificar**: o no s'ha assajat, o no arriba ni a la E | §2.1 |
| **FL** (*floorings*) | Subíndex dels productes de **TERRA** (paviments): p. ex. **A1<sub>FL</sub>** | §2.2 |
| **roof** | Subíndex dels productes de **COBERTA**: p. ex. **B<sub>roof</sub>(t1)** | §2.2 |
| **R** (*Résistance*) | **Capacitat portant**: l'element **no s'ensorra** | §3 |
| **E** (*Étanchéité*) | **Integritat**: **no deixa passar** flames ni gasos calents | §3 |
| **I** (*Isolation*) | **Aïllament tèrmic**: la cara freda no s'escalfa prou per encendre res a l'altre costat | §3 |
| **REI** | Element que **sosté I compartimenta** alhora (forjat, paret de càrrega sectoritzadora) | §3 |
| **EI₂ *t*-C5** | Codi d'una **porta** tallafoc: *t* = **meitat** del temps de la paret · **C5** = **tancament automàtic** | §3 |
| **Sector d'incendi** | Espai separat per elements resistents al foc dins el qual **es pot confinar l'incendi**. Els **locals de risc especial NO** ho són | §5 |
| **Local de risc especial** | Zona classificada en risc **baix / mitjà / alt** per la seva mida i càrrega de foc. **No és un sector d'incendi** | §5 |
| **Sector de risc mínim** | Sector de **circulació exclusiva**, no sota rasant, càrrega de foc **≤ 40 MJ/m²**, separat amb **EI 120** i amb sortides d'edifici directes a l'exterior | §6.3 |
| **Sortida d'edifici** | Porta o forat de sortida a un **espai exterior segur** | §6.1 |
| **Sortida de planta** | Arrencada d'escala protegida, porta a un sector diferent per vestíbul, **o una sortida d'edifici** | §6.1 |
| **Escala protegida** | Recinte de **traçat continu**, **compartimentat** amb elements i portes resistents al foc, on els ocupants **poden romandre** un temps determinat | §6.2 |
| **Escala especialment protegida** | Escala protegida **+ vestíbul d'independència diferent a cada accés de cada planta** | §6.2 |
| **Vestíbul d'independència** | Recinte intermedi que **separa** dos espais perquè el fum no passi d'un a l'altre | §6.2 |
| **Protecció passiva** | **No actua: està.** Sectorització, R/EI/REI, reacció al foc dels materials | §8 |
| **Protecció activa** | **Actua**: detecta, avisa o extingeix. Extintors, BIE, ruixadors, detecció | §8 |
| **Detector termostàtic** | Salta en arribar a una **temperatura fixa** | §9 |
| **Detector termovelocimètric** | Salta per la **velocitat de pujada** de la temperatura | §9 |
| **21A-113B-C** | **Eficàcia mínima** d'extintor segons el CTE (pols ABC de 6 kg). La **C no porta número** | §10 |
| **Foc tipus** | Foc **normalitzat** que l'extintor ha d'apagar en assaig per acreditar la seva eficàcia | §10.3 |
| **Foc tipus B** | Recipient amb **⅔ d'heptà i ⅓ d'aigua**, que crema **1 minut** abans d'apagar-lo; el número són els **litres** | §10.3 |
| **Extintor de pressió permanent** | Gas i agent **a la mateixa ampolla**, ja pressuritzats: **porta manòmetre** | §10.1 |
| **Extintor de pressió no permanent** | El gas va en un **botellí separat** que es perfora en activar-lo: **no porta manòmetre** | §10.1 |
| **RAL 3000** | El **vermell foc** normalitzat del cos de l'extintor | §10.2 |
| **Timbrat / retimbrat** | Prova de pressió (**nivell C**) de l'extintor, **cada 5 anys**; es retimbra **3 vegades** → uns **20 anys** de vida | §8.3 |
| **Dotació** (CTE, taula 1.1) | Quins equips exigeix el CTE segons l'**ús**, la **superfície** i l'**alçada d'evacuació** | §8.2 |
| **Alçada de l'extintor** | La **part superior** va entre **80 i 120 cm** del terra (RIPCI 2017) — **no** el 1,70 m del reglament derogat | §8.2 |
| **Origen d'evacuació (OE)** | El punt des del qual es mesuren els recorreguts: cap extintor no pot quedar a més de **15 m** | §8.2 |
| **BIE** | **Boca d'incendi equipada**: de **25 mm** (mànega semirígida) o **45 mm** (mànega plana) | §11 |
| **Factor K** | **Factor hidràulic del FABRICANT** d'una BIE que relaciona **cabal i pressió** (`Q = K·√P`) | §11.1 |
| **Columna seca** | Canonada **buida** que omplen els bombers des del carrer: **ús exclusiu dels serveis d'extinció** | §12 |
| **Ruixador** (*sprinkler*) | Broquet **autònom** amb element termosensible: s'obre **només el que rep la calor** | §14 |
| **Sistema de diluvi** | Ruixadors **oberts** que s'activen **TOTS alhora** per una vàlvula manada per la detecció | §14 |
| **Flotabilitat dels gasos calents** | Estratègia de control de fums que aprofita que **el fum calent puja sol** | §15 |
| **Pressió diferencial** | Estratègia de control de fums: **pressuritzar** la via d'evacuació perquè el fum no hi entri | §15 |
| **Bomba jockey** | Bomba **auxiliar**, d'arrencada i aturada **automàtiques**, que manté la **PRESSIÓ** reposant **petites fuites** | §16 |
| **Bomba principal** | Dona el **cabal d'incendi**. Arrencada **automàtica**, aturada **MANUAL** | §16 |

---

Relacionat: [[T09_Naturalesa_del_foc|T09 — Naturalesa del foc (classes de foc, flashover)]] ·
[[T10_Metodes_agents_extintors|T10 — Mètodes i agents extintors]] ·
[[T24_Construccio_I|T24 — Construcció I (el material)]] ·
[[T25_Construccio_II|T25 — Construcció II (els elements estructurals)]] ·
[[T12_Hidraulica|T12 — Hidràulica (pèrdues de càrrega, bombes)]]

<!--
Per a IA: aquest tema és l'ÚNICA font de veritat per generar les seves preguntes.
Cada pregunta generada ha de citar l'apartat concret d'aquí.
Frontera: la CLASSIFICACIÓ normativa del comportament al foc (euroclasses, R/EI/REI) → aquí,
encara que el subjecte sigui un material. Les PROPIETATS del material → T24. Els ELEMENTS
estructurals → T25. La naturalesa del foc → T09. Els agents extintors → T10.

REGISTRE DE CANVIS
2026-07-11 · RE-VERIFICACIÓ DE LES TAULES contra els PDFs (petició d'en Pau: «les dades haurien
  de ser el màxim de fiables»). Va destapar que la primera versió de les taules es va escriure
  sobre una extracció amb les LÍNIES TALLADES a 118 caràcters, i diverses cel·les havien perdut
  el final de la frase. Errors corregits:
  · ⚠️ ERROR DE BULT — el CALIBRE DE LES BIE estava al revés. Deia «45 mm excepte Residencial
    Habitatge». El correcte: les BIE de les files PER ÚS són de 25 mm (nota 7 de la taula 1.1);
    els 45 mm només surten a la fila GENERAL (nota 2), i ni allà si és Residencial Habitatge.
  · Hospitalari: l'extintor mòbil de risc especial alt és de 25 kg (faltava el pes).
  · Comercial: els mòbils són de 50 kg, en agrupacions de risc especial MITJÀ I ALT > 1.000 m²,
    un per cada 1.000 m² que superin el límit (faltaven el «mitjà i alt» i la ràtio).
  · Administratiu i Docent: la detecció a partir de 2.000 m² és NOMÉS a les zones de risc alt;
    a partir de 5.000 m², a TOT l'edifici (faltava el segon llindar sencer).
  · Aparcament: la columna seca exigeix preses a TOTES les plantes; els robotitzats porten
    polsadors en tot cas (faltaven les dues coses).
  · Afegides les NOTES (1)–(8) de la taula 1.1 en una taula pròpia: hi viu la meitat de les
    preguntes (el 10 m del risc alt, el calibre de les BIE, el còmput d'hidrants de la via
    pública, i que els MUNICIPIS PODEN SUBSTITUIR la columna seca per BIE).
  Dades noves que van sortir en rellegir el RIPCI sencer:
  · ⚠️ ALÇADA DE L'EXTINTOR: la part superior va entre 80 i 120 cm del terra. El 1,70 m que
    circula pels apunts és del RD 1942/1993, DEROGAT. Trampa de manual.
  · Columna seca: el centre de les boques (presa exterior i sortides) va a 0,90 m del terra, i
    les vàlvules són DE BOLA amb palanca incorporada.
  · BIE: l'exigència dels 5 m decau si ja hi ha una altra BIE a una altra sortida del sector que
    cobreixi tota la superfície a protegir.
2026-07-11 · REVISIÓ D'EN PAU aplicada (2 comentaris).
  (1) §8 guanya les DUES TAULES DE SÍNTESI que va demanar, una per norma, amb els elements de
  protecció activa com a columnes:
    · §8.2 TAULA CTE — «quan cal cada element»: la taula 1.1 del DB-SI sencera, amb una fila
      per ús d'edifici (general · habitatge · administratiu · docent · comercial · pública
      concurrència · residencial públic · hospitalari · aparcament) i una taula annexa amb
      TOTES LES DISTÀNCIES (extintor 15 m —i 10 m a risc especial ALT—, BIE 5 m i 1,50 m,
      columna seca 60 m, hidrant 100/40 m i 5–15 m a façana).
      Troballa: la columna seca és h > 24 m a tot arreu EXCEPTE a l'HOSPITALARI, que és
      h > 15 m — l'única excepció de la taula, i per tant la pregunta natural.
    · §8.3 TAULA RIPCI — «posicionament + revisions»: posicionament, prova de recepció,
      trimestral/semestral, anual, quinquennal i vida útil, per element.
  (2) §10 Extintors s'obre en tres subapartats: §10.1 pressió permanent vs no permanent (el
  MANÒMETRE és el senyal delator: només en porten els de pressió permanent) · §10.2 el color
  RAL 3000 · §10.3 com es mesura l'eficàcia amb els FOCS TIPUS (el 21A és una pila de fusta de
  2,1 m; el 113B són 113 L de ⅔ heptà + ⅓ aigua que cremen 1 minut; la C no porta número
  perquè no té foc tipus normalitzable).
  Dades noves anclades al RIPCI: RETIMBRAT de l'extintor 3 vegades (prova de nivell C, annex III
  del RD 809/2021 d'Equips a Pressió) → vida de facto 20 anys · la MÀNEGA de BIE es prova cada
  5 anys i se substitueix als 20 · els detectors tenen vida útil de 10 anys si el fabricant no
  en fixa cap, i després es verifiquen cada 5.
  ⚠️ VERIFICACIÓ OBERTA (§8.3): el repartiment TRIMESTRAL vs SEMESTRAL operació per operació no
  s'ha pogut extreure — la Taula I del RIPCI el marca amb una creu DINS la cel·la i el PDF del
  BOE no exposa aquestes marques a la capa de text. Les operacions són correctes com a conjunt;
  el «cada quant» de cadascuna, no. Registrat a `Temari-Verificacions.md` (retirat 19/07/2026).
  ⚠️ ANCORATGE HONEST: pressió permanent/no permanent, RAL 3000 i els focs tipus són de la
  sèrie UNE-EN 3 (extintors portàtils), norma de pagament que NO tenim. El contingut és
  estàndard i coherent amb el RIPCI (la comprovació trimestral del manòmetre només té sentit
  amb la distinció de §10.1), però la seva font no és cap de les tres normes obertes.
2026-07-11 · NOTA REGENERADA DES DE ZERO. S'elimina la dependència del PDF de l'acadèmia i el
  `font_pdf`. Escrita contra les tres normes, aportades per en Pau i llegides article per
  article: CTE DB-SI (ed. 4 març 2025), RIPCI (RD 513/2017 consolidat) i RD 842/2013.
  Organitzada en 3 blocs seguint l'ordre natural del problema: com respon el MATERIAL (la
  classificació) → com es dissenya l'EDIFICI (protecció passiva) → què s'hi INSTAL·LA
  (protecció activa). Creuada una a una contra les 33 preguntes oficials (27 del consolidat +
  6 del hold-out cec).
  ⚠️ ANCORATGE CORREGIT: les definicions de reacció i resistència al foc NO són al RD 842/2013
  —la norma que les preguntes citen per a les euroclasses— sinó a l'ANNEX A del DB-SI. El
  RD 842/2013 va derogar el RD 312/2005 i no en va reproduir les definicions: només conté
  taules de classificació. Una nota escrita de memòria les hauria atribuïdes al RD: error de
  font.
  Tres preguntes del HOLD-OUT cec de 2025 han quedat RESOLTES contra la norma:
  · 81/25#18 — la incorrecta és la sortida de «70 mm»: el RIPCI n'exigeix 100 mm a l'hidrant de
    l'entrada. El 70 existeix, però són els racors de la presa de façana de la columna seca.
  · 81/25#93 — BIE d'alta pressió: 3.450 kPa = 35 kg/cm² (el distractor «34.450 kPa» és una
    trampa de coma).
  · 81/25#95 — el sector de risc mínim se separa amb EI 120, no amb R 30 (fals pel valor I per
    la lletra: un element que separa porta EI, no R).
  Dades que la norma dona i cap examen ha preguntat encara (candidates a caure): la columna seca
  té DUES pressions de prova (1.470 kPa fins a 30 m · 2.450 kPa per damunt) i els exàmens només
  han preguntat la segona · sortides de la columna ascendent a les plantes parelles fins a la
  8a · cabal mínim d'hidrant 500 l/min · BIE sempre a menys de 5 m de la sortida de sector.
  ANCORATGE HONEST: el «factor K» i la bomba «jockey» NO es defineixen al RIPCI. El factor K és
  de la UNE-EN 671 (el RIPCI s'hi remet) i la jockey, de la UNE 23500. Totes dues són normes UNE
  de pagament i no les tenim: el contingut és correcte i coherent amb les preguntes oficials,
  però la seva àncora no és el RIPCI, i així consta.
-->
