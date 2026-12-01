---
tema_numero: 19
bloc: 5
titol: Elements d'instal·lacions de fluids
font: Bases oficials 2025 (DOGC) · màquines hidràuliques · normativa tècnica lliure (UNE, CTE) · coneixement tècnic
plantilla: "[[plantilla-tema]]"
estat: revisat   # esborrany | revisat | complet
tags:
  - temari
  - bloc-5
---

# T19 — Elements d'instal·lacions de fluids

> **Font:** estructura segons les **bases oficials 2025** (DOGC). Contingut redactat
> de nou a partir de màquines hidràuliques i normativa tècnica lliure (UNE, CTE).

> **Abast:** aquesta nota cobreix l'**equipament** de les instal·lacions de fluids.
> Els **principis** (pressió, Bernoulli, pèrdues de càrrega, alçada manomètrica,
> NPSH, cop d'ariet, Venturi) viuen a [[T12_Hidraulica|T12 — Hidràulica]].

## Índex

**Bloc I — Màquines de fluids**

1. [[#1. Classificació de les màquines de fluids|Classificació de les màquines de fluids]]
2. [[#2. Bombes|Bombes]]
    - 2.1. Classificació
    - 2.2. Bombes rotodinàmiques
    - 2.3. Bombes volumètriques
    - 2.4. Autobombes d'extinció
    - 2.5. Altres bombes del servei
3. [[#3. Cargol d'Arquimedes|Cargol d'Arquimedes]]
4. [[#4. Turbines|Turbines]]
    - 4.1. Turbina hidràulica
    - 4.2. Altres turbines
5. [[#5. Ventiladors|Ventiladors]]

**Bloc II — Elements de control**

6. [[#6. Vàlvules|Vàlvules]]
    - 6.1. Segons la funció
    - 6.2. Segons el mecanisme
    - 6.3. Segons l'accionament
    - 6.4. Vàlvules de diverses vies
    - 6.5. Vàlvula de sobrepressió
7. [[#7. Reguladors de pressió|Reguladors de pressió]]
8. [[#8. Dosificadors i injectors|Dosificadors i injectors]]

**Bloc III — Conduccions**

9. [[#9. Tubs, mànegues i materials|Tubs, mànegues i materials]]
    - 9.1. Conduccions d'aigua
    - 9.2. Conduccions de gas
    - 9.3. Conduccions d'oli i circuits hidràulics

---

# Bloc I — Màquines de fluids

## 1. Classificació de les màquines de fluids

El criteri primer és el **sentit de la transferència d'energia** entre la màquina i el
fluid:

| Família | Sentit de l'energia | Fluid | Exemples |
|---|---|---|---|
| **Generadores** | La **màquina cedeix** energia **al fluid** | Líquid (**incompressible**) | **Bomba** centrífuga, de pistó |
| | | Gas (**compressible**) | **Ventilador**, **compressor** |
| **Motrius** (motores) | El **fluid cedeix** energia **a la màquina** | Líquid | **Turbina hidràulica**: Pelton, Francis, Kaplan |
| | | Gas o vapor | Turbina de vapor, aerogenerador |

> [!warning] «Generadora» es refereix al fluid, no a l'electricitat
> Una **turbina hidràulica** és una màquina **motriu** — n'extreu energia de l'aigua —
> encara que estigui acoblada a un **generador** elèctric. Els dos sentits del terme són
> **oposats**: la nomenclatura de màquines de fluid mira **qui cedeix energia a qui**.
>
> Compte també amb la paraula **«turbina»** a seques: en una **turbina de gas** designa
> sovint el **conjunt motor**, que conté una etapa **generadora** (el **compressor**, que
> dona energia a l'aire) i una de **motriu** (la turbina pròpiament dita, que la'n treu).
> El mateix passa amb el **turbocompressor** d'un motor.
>
> I hi ha màquines **reversibles**: els grups **bomba-turbina** de les centrals
> hidroelèctriques de **bombament** funcionen com a generadora o com a motriu segons
> l'hora del dia.

> La distinció per fluid: una **bomba** es dissenya per a fluids **incompressibles** →
> impulsa **líquids**. Per moure un **gas** cal un **ventilador** o un **compressor**.

---

## 2. Bombes

**Bomba hidràulica** — màquina en què el líquid absorbeix energia mecànica d'un motor
i la transforma en energia hidràulica (pressió i velocitat).

Les magnituds que la descriuen (**alçada manomètrica**, **potència**, **punt de
funcionament**, **NPSH** i **cavitació**) són principi hidràulic i estan a
[[T12_Hidraulica|T12 §6.3]].

### 2.1. Classificació

El criteri principal és **com** es transfereix l'energia:

| Família | Principi | Règim | Comportament |
|---|---|---|---|
| **Rotodinàmiques** (turbomàquines) | Un **rodet** giratori cedeix energia **cinètica** al fluid, que després es converteix en pressió | Sempre **rotatives** | Cabal **continu**, molt sensible a la pressió |
| **Volumètriques** (desplaçament positiu) | **Aïllen un volum** de líquid i el desplacen mecànicament (principi **hidrostàtic**) | **Alternatives** o **rotatives** | Cabal **gairebé independent** de la pressió |

> **Rendiment segons el punt de treball.** Les **rotodinàmiques** rendeixen més amb
> **cabals grans i pressions moderades**. A **pressions altes** són les
> **volumètriques** les que donen més rendiment.

Subtipus:

- **Rotodinàmiques** — **centrífugues** (radials), **axials** i **mixtes**
  (helicocentrífugues).
- **Volumètriques**
    - **Alternatives** — de pistó, d'èmbol, de diafragma o membrana.
    - **Rotatives** — d'engranatges, de paletes, lobulars, peristàltiques, de
      **cargol** o vis sens fi.

Criteris secundaris (una bomba pot pertànyer a diversos alhora):

| Criteri | Tipus |
|---|---|
| **Trajectòria del fluid** | Centrífugues · Axials · Mixtes |
| **Orientació de l'eix** | Horitzontals · Verticals |
| **Nombre de rodets (etapes)** | Monoetapa · Multietapa |
| **Estructura del rodet** | Obert · Semiobert · Tancat |

### 2.2. Bombes rotodinàmiques

**Trajectòria del fluid:**

| Tipus | Entrada → sortida | Ús |
|---|---|---|
| **Centrífuga (radial)** | Entra **axial** per l'ull del rodet i surt **radial**, és a dir **perpendicular a l'eix** | Cabals moderats i alçades notables |
| **Axial** | Entra i surt **paral·lel a l'eix** | **Grans cabals** amb alçada reduïda |
| **Mixta** | Component axial i radial alhora | Punt intermedi |

En la **centrífuga**, el rodet llança el líquid cap a la perifèria per força
centrífuga i la **voluta** (càmera en espiral que envolta el rodet) el recull i
**transforma la velocitat en pressió** abans de la boca d'impulsió.

**Etapes:**
- **Monoetapa** — un sol rodet aporta tota l'energia.
- **Multietapa** — diversos rodets **en sèrie**; cada etapa **suma alçada**, de manera
  que s'assoleixen pressions més altes amb el mateix cabal.

**Estructura del rodet:**

| Rodet | Pales | Avantatge / desavantatge |
|---|---|---|
| **Obert** | Unides només a l'eix | Ideal per a aigua amb **impureses**; cedeix energia menys eficientment |
| **Semiobert** | Solidàries a una paret posterior | Punt intermedi |
| **Tancat** | Entre dues parets solidàries | **Cedeix més energia**; risc d'obstrucció amb impureses, més complex |

**Orientació de l'eix i encebament:**
- **Horitzontals** — bomba i motor a la mateixa alçada; manteniment fàcil. **Cal
  encebar-les**: la centrífuga **no s'auto-aspira**, i girar en sec la fa malbé
  (el líquid també lubrica i refrigera).
- **Verticals** — motor sobre la bomba; pot treballar **submergida**, cas en què **no
  cal encebar**.

> **Encebament** — omplir de líquid el cos de bomba i el tub d'aspiració (o fer-hi el
> buit) abans d'arrencar, per expulsar-ne l'aire.

### 2.3. Bombes volumètriques

Un òrgan mòbil tanca un volum de líquid i el trasllada de l'aspiració a la impulsió.
Com que el volum desplaçat per cicle és fix, el **cabal és proporcional a la
velocitat de gir** i gairebé no depèn de la pressió de sortida.

| Família | Models | Ús típic |
|---|---|---|
| **Alternatives** | Pistó, èmbol, **diafragma** | Pressions molt altes, cabals petits; dosificació |
| **Rotatives** | Engranatges, paletes, lobulars, **cargol**, peristàltiques | Fluids viscosos, olis hidràulics |

⚠️ **Mai** treballen contra una impulsió tancada sense **vàlvula de seguretat**: en no
poder cedir cabal, la pressió creix fins a trencar l'element més feble.

### 2.4. Autobombes d'extinció

Les autobombes de bombers munten bombes **centrífugues** accionades pel motor del
vehicle:

- **Multietapa** (rodets en sèrie) per donar dues pressions de treball: rodets
  **semioberts** a la **baixa pressió** (tolera impureses) i **tancats** a l'**alta
  pressió**.
- Van equipades amb **manovacuòmetre** (mesura pressions positives i negatives, vegeu
  [[T12_Hidraulica|T12 §2.3]]) i amb **regulador de pressió** (§7).
- Necessiten **encebament** per aspirar d'un punt d'aigua obert.

### 2.5. Altres bombes del servei

| Bomba | Tipus | Ús |
|---|---|---|
| **Motobomba** | Centrífuga amb motor de combustió o elèctric propi | Esgotaments, omplir la cisterna. Poca pressió → **monoetapa**, rodet semiobert |
| **Turbobomba** | Centrífuga compacta, eix accionat per un **motor hidràulic** | Esgotaments; impulsa **aigües brutes** |
| **Electrobomba** | Accionada per motor elèctric | Pressió i cabal **inversament proporcionals** (mínima pressió → màxim cabal) |
| **Bomba manual** | Alternativa de pistó, energia humana | Motxilles forestals, gat hidràulic. Reserva quan fallen les altres |

---

## 3. Cargol d'Arquimedes

Bomba **volumètrica rotativa** (vis sens fi) per **elevar** aigua — o materials
granulars — d'un nivell a un altre de superior. Una superfície **helicoidal** solidària
a un eix gira dins d'un cilindre o canal **inclinat**; cada pas de rosca reté un
volum de líquid i el fa pujar.

**Condicions de funcionament:**

- Cal **inclinació** (el cargol treballa dins d'un rang d'angle) i **gir**.
- L'extrem inferior ha d'estar **parcialment submergit**, **no** totalment.
- ⚠️ El **volum del cargol no ha d'estar completament ple d'aigua**: cada compartiment
  ha de contenir una bossa d'aigua **separada per aire** de la següent. Si el cargol
  s'inunda del tot, els compartiments deixen d'estar aïllats i **no eleva**.

**Prestacions:** **cabals grans** amb **alçades petites**; tolera sòlids en suspensió
(depuradores, regadiu, elevació d'aigües residuals) i el seu rendiment és poc sensible
a les variacions de nivell.

---

## 4. Turbines

### 4.1. Turbina hidràulica

Màquina **motriu** (§1): **l'aigua cedeix** la seva energia a un rodet de pales, que la
converteix en energia mecànica de rotació i, acoblada a un **generador**, en elèctrica.

> El **rodet d'una turbina** i el **rodet d'una bomba** (§2.2) es diuen igual i giren
> igual, però l'energia hi circula **en sentits oposats**.

| Grup | Principi | Pressió al pas del rodet | Models |
|---|---|---|---|
| **D'acció** | Aprofita l'**energia cinètica** d'un raig que colpeja les pales | **No varia** | **Pelton** |
| **De reacció** | El fluid arriba a pressió i **s'expandeix** dins el rodet | **Varia** | **Francis**, **Kaplan** |

| Model | Flux | Salt i cabal | Trets |
|---|---|---|---|
| **Pelton** | Tangencial, admissió parcial | **Gran salt**, **poc cabal** | Rodet amb "culleres" (caçoletes); acció |
| **Francis** | Mixt (radial → axial) | Salts i cabals **mitjans** | Deflectors regulables; el model més estès |
| **Kaplan** | **Axial** (hèlix) | **Salt petit**, **gran cabal** | Àleps orientables; embassaments i centrals de riu |

### 4.2. Altres turbines

⚠️ En aquests dos casos la paraula «turbina» designa el **conjunt motor**, no només
l'element motriu: totes dues màquines **contenen una etapa generadora** que dona energia
al fluid (§1).

- **De gas** — motor endotèrmic rotatiu: **compressor** (generadora) + cambra de
  combustió + **turbina** (motriu). El treball se n'extreu per l'eix, o com a empenta per
  reacció (turboreactor).
- **De vapor** — motor exotèrmic rotatiu en **circuit tancat**: caldera + **turbina**
  (motriu) + condensador + **bomba d'alimentació** (generadora).

---

## 5. Ventiladors

Màquina rotativa que transmet energia a un **fluid gasós** (habitualment aire). A
diferència de la bomba, mou fluids **compressibles**; a diferència del compressor, la
relació de compressió és molt baixa. Funcions: fer circular l'aire, renovar-lo,
extreure fums.

| Ventilador | Flux | Cabal | Pressió | Trets |
|---|---|---|---|---|
| **Axial** | Segueix l'eix | **Molt alt** | Baixa | El més indicat per moure **grans volums d'aire** |
| **Centrífug** | Entrada axial, sortida radial | Moderat | **Alta** | Vèncer conductes i resistències |
| **Tangencial** | Entrada i sortida tangencials | Baix | Baixa | Molt **silenciós** |
| **Heliocentrífug** | Mixt axial + centrífug | Alt | Mitjana | Compacte, poc soroll |

**En extinció i ventilació post-incendi:**

- **Motoventiladors** — motor de combustió; gran potència i cabal, autònoms.
  Inconvenient: **arrosseguen els gasos tòxics** del seu propi escapament.
- **Electroventiladors** — sense fums, més silenciosos i lleugers; amb bateria no
  depenen de la xarxa.

Tècniques: **ventilació per pressió positiva (PPV)**, insuflant aire per sobrepressió,
i **ventilació per pressió negativa**, extraient els fums.

---

# Bloc II — Elements de control

## 6. Vàlvules

Mecanisme que **controla el flux** d'un circuit. Dues característiques pròpies:

- **Posicions** — estats del mecanisme intern (normalment 2 o 3).
- **Vies** — nombre de boques de connexió.

### 6.1. Segons la funció

| Funció | Descripció |
|---|---|
| **Interrupció o tall** | Obrir o tancar totalment el pas del fluid |
| **Retenció o antiretorn** | **Assegurar la direcció del fluid**: només el deixa circular en un sentit |
| **Regulació** | Ajustar el cabal, la pressió o la temperatura |
| **Seguretat** | Alliberar fluid en excedir una pressió (§6.5) |
| **Accionament automàtic** | Qualsevol de les anteriors amb un actuador |

> L'objectiu principal d'una **vàlvula antiretorn** és **assegurar la direcció** del
> fluid — no regular-ne el cabal ni la pressió.

### 6.2. Segons el mecanisme

| Vàlvula | Mecanisme | Trets |
|---|---|---|
| **De bola** | Esfera foradada, gir de **¼ de volta (90°)** | Tancament molt ràpid → atenció al **cop d'ariet** |
| **De papallona** | Disc circular que rota, **¼ de volta** | **Bidireccional**, compacta, baix cost |
| **De mascle** | Con amb forat central, **¼ de volta** | Bidireccional, senzilla, poca pèrdua de càrrega |
| **De comporta** | Multivolta; una cunya llisca en angle recte | Tancament **progressiu** → **evita el cop d'ariet**. No regula: obre o tanca |
| **De globus (o de seient)** | Multivolta; disc obturador sobre un seient | Molta pèrdua de càrrega, però **la més adequada per regular** |
| **De retenció / antiretorn** | Automàtica, un sol sentit | Variants: **de peu** (amb filtre, a l'aspiració), de **clapeta** oscil·lant, de pistó, de bola |

### 6.3. Segons l'accionament

- **Manual** — palanca, volant, polsador.
- **Mecànic** — un motor o una lleva actua sobre una molla.
- **Pneumàtic o hidràulic** — mitjançant un circuit de pressió.
- **Electrovàlvula** — dispositiu electromecànic accionat per una **bobina solenoide**;
  posicions obert/tancat.

### 6.4. Vàlvules de diverses vies

Una **vàlvula de tres vies** té tres boques. Segons com les connecti:

| Tipus | Boques | Funció |
|---|---|---|
| **Mescladora** | **2 entrades + 1 sortida** | **Barreja** dos corrents en un de sol |
| **Desviadora (distribuïdora)** | **1 entrada + 2 sortides** | **Reparteix** un corrent cap a dues destinacions |

> Exemple al servei: la vàlvula de tres vies de les bombes d'autobomba (aspiració de
> la cisterna, aspiració exterior i accés al cos de bomba), amb dues posicions.

### 6.5. Vàlvula de sobrepressió

Vàlvula amb un **tarat** de pressió màxima que dona seguretat als equips a pressió
(caldera, escalfador, bomba volumètrica). En detectar-hi un excés, s'obre sola i
**expulsa fluid** fins a recuperar la pressió correcta.

No pot ser l'únic mecanisme de seguretat: l'acompanya un **got d'expansió**, que
absorbeix les dilatacions i els **cops d'ariet** del funcionament normal.

---

## 7. Reguladors de pressió

Element que **manté constant la pressió** en un punt del circuit, independentment de
les variacions d'entrada o de la demanda.

**En una bomba hidràulica**, l'objectiu principal del regulador és **mantenir la
pressió de sortida gairebé constant, independentment del cabal** que se li demani. Com
a efecte protector, quan es tanquen llances evita les **sobrepressions** i els **cops
d'ariet** (vegeu [[T12_Hidraulica|T12 §7]]).

**En una xarxa**, es col·loca després de la vàlvula principal de tall i **redueix**
la pressió aigües avall mitjançant un **diafragma** regulable.

| Regulador | Què regula | Posició de repòs |
|---|---|---|
| **De membrana, reductor** | La pressió de **sortida**, constant encara que variï l'entrada | Normalment **obert** (pas restringit, no bloquejat) |
| **De contrapressió** | La pressió d'**entrada**; s'instal·la al final de la línia | Normalment **tancat** (la pressió d'entrada ha de vèncer la molla) |

El **regulador de pressió d'aigua** sol integrar un **pilot reductor** (fixa la
pressió aigües avall), una **vàlvula de tres vies**, un **filtre** i un **manòmetre**.

---

## 8. Dosificadors i injectors

> Enfatitzar diferencia entre dosificicador i injectors

### 8.1. Dosificadors

Afegeixen un component en una **quantitat precisa**:

| Tipus | Funcionament |
|---|---|
| **Volumètric** | Tolva + gots telescòpics amb el volum exacte |
| **De cargol sense fi** | La quantitat depèn del nombre de voltes del cargol |
| **De pistó** | Un pistó introdueix el volum adequat; apte per a líquids densos o viscosos |
| **Per gravetat** | Vàlvula al fons d'un recipient, oberta el temps necessari. Només líquids |

### 8.2. Injectors (dosificadors proporcionals)

Afegeixen un líquid a un solvent en proporció constant **sense veure's afectats** pels
canvis de pressió o de cabal, i **sense electricitat**: els acciona la pròpia pressió
de l'aigua.

Funcionen per **efecte Venturi** ([[T12_Hidraulica|T12 §8]]): un estretament accelera
l'aigua i hi crea una **depressió** que **succiona l'espumogen** proporcionalment al
cabal. És el principi del **premesclador** d'escumes d'extinció.

---

# Bloc III — Conduccions

## 9. Tubs, mànegues i materials

### 9.1. Conduccions d'aigua

**Xarxa de distribució d'aigua potable.** Els dos materials més utilitzats avui són el
**polietilè** i la **fosa dúctil**, amb comportaments oposats:

| | Fosa dúctil | Polietilè (PE) |
|---|---|---|
| **Estabilitat tèrmica** | **Alta** — coeficient de dilatació molt baix | **Baixa** — coeficient de dilatació elevat |
| **Conductivitat tèrmica** | Alta (conductor) | Baixa → **bon aïllant tèrmic** |
| **Resistència a l'impacte** | Alta, material tenaç | Bona, però és un plàstic flexible |
| **Pes i muntatge** | Pesat, per trams i unions mecàniques | Lleuger, flexible, en bobines |
| **Corrosió** | Cal revestiment | **No es corroeix** |

**Escomeses i instal·lació interior** (no s'han de corroir):

| Material | Característiques | Diàmetres habituals |
|---|---|---|
| **Coure (tipus M)** | El més habitual; resistent a la corrosió, baix fregament | 15, 18, 22 mm |
| **Polietilè (PE)** | Apte per soterrar; negre amb línia **blava** (potable) o **verda** (rec) | 20, 25, 32, 40, 50 mm |
| **PE reticulat (PEX)** | Flexible, resistent a l'impacte i a la temperatura; innocu | — |
| **Multicapa** | PEX + alumini + PEX; suma la rigidesa de l'alumini | — |
| **PE-RT** | Com el PEX però sense reticular; més barat | — |
| **Polipropilè (PPR)** | Aigua potable, no potable i rec; color verd | ≥ 20 mm |
| **PVC** | Lleuger i econòmic | 20 – 50 mm |

**Evacuació** (bàsicament **PVC**):

| Diàmetre | Ús |
|---|---|
| 40 mm | Desguassos de banyeres, dutxes, lavabos, aigüeres, rentadores |
| 50 mm | Recollida d'aigües de diversos aparells |
| 90 / 110 mm | Sortida dels inodors |
| 110 mm | Diàmetre **mínim** dels baixants |

**Mànegues d'extinció.** Diàmetres nominals **Ø25, Ø45 i Ø70**; el volum d'aigua que
contenen es calcula a [[T12_Hidraulica|T12 §6.1]].

### 9.2. Conduccions de gas

| Material | Característiques |
|---|---|
| **Coure (tipus L)** | Més gruix de paret que el tipus M → suporta millor la pressió |
| **Acer galvanitzat** | Recobert de zinc; alta resistència a la corrosió i l'oxidació |
| **Polietilè d'alta densitat (PEAD)** | Inert, no tòxic, flexible; el color **groc** identifica el gas soterrat |

> Desenvolupament complet a [[T28_Installacions_gas|T28 — Instal·lacions de gas]].

### 9.3. Conduccions d'oli i circuits hidràulics

| Pressió | Construcció | Aplicació |
|---|---|---|
| **Baixa** (< 20 bar) | Cautxú amb malla de reforç | Combustible i olis lubricants |
| **Mitjana** | Trena d'acer + cautxú sintètic | Maquinària pesant (−40 °C a 100 °C) |
| **Alta** | Doble trena d'acer + poliuretà reforçat | Neteja a pressió (125 – 400 bar) |
| **Extrema** | Cautxú amb espirals d'acer (4 – 6 capes) | Construcció i maquinària pesada (350 – 400 bar) |

**Mànegues d'excarceració.** Treballen a **molt alta pressió** (fins a ≈ **700 bar**),
en longituds de 5, 10, 15 i 20 m. **No** s'han de sotmetre a tracció ni torsió, el
radi de gir mínim és d'uns **40 mm** i no s'han d'exposar a altes temperatures. El
principi de funcionament de l'eina és el de **Pascal** ([[T12_Hidraulica|T12 §3.4]]).

---

<!--
REGISTRE DE CANVIS

2026-07-09 · Nota reescrita íntegrament des de fonts lliures (màquines hidràuliques i
             normativa tècnica), amb organització i redacció pròpies. Estructurada en
             3 blocs. Avançada fora de la cua de regeneració perquè A-01 ho exigia.
2026-07-09 · A-01 aplicada: rep l'equipament de bombes des de T12 §6.3 (rodet, voluta,
             encebament, disposició, regulador, cargol d'Arquimedes).
2026-07-09 · Buit tancat: condició del cargol d'Arquimedes (§3), que no era a cap nota.
2026-07-09 · Afegits fosa dúctil vs polietilè (§9.1), vàlvula de 3 vies mescladora vs
             desviadora (§6.4) i el rendiment rotodinàmiques vs volumètriques (§2.1).
2026-07-09 · Revisió d'en Pau. §1 i §4 CORREGITS: la classificació ara és generadores
             (bomba, ventilador, compressor) vs motrius (turbina), amb l'avís que
             «generadora» mira el FLUID i és el sentit OPOSAT a l'elèctric — una turbina
             hidràulica és motriu encara que mogui un generador. §4.2: en una turbina de
             gas o de vapor la paraula designa el conjunt motor, que conté una etapa
             generadora (compressor, bomba d'alimentació). Afegits els grups reversibles
             bomba-turbina.
2026-07-09 · Verificació pendent de §9.1 (diàmetres comercials) TANCADA: verificats
             per en Pau. Retirat el tag de la nota.

Cobertura d'exàmens: 81/23#69 (fluids incompressibles §1) · 81/23#93 (3 vies
mescladora §6.4) · 81/24#12 (cargol no completament ple §3) · 81/24#13 (regulador,
sortida constant indep. del cabal §7) · 81/24#19 (sortida del rodet perpendicular
a l'eix §2.2) · 81/24#51 (antiretorn, assegurar direcció §6.1).
Hold-out 2025 (cec, només cobertura): #44 turbines · #62 rotodinàmiques vs
volumètriques · #63 ventilador axial · #89 fosa dúctil vs polietilè.

Font de veritat per generar preguntes: cada pregunta ha de citar l'apartat concret.
-->
