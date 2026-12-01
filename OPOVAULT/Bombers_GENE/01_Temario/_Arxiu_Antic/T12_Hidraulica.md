---
tema_numero: 12
bloc: 5
titol: Hidràulica
font: Bases oficials 2025 (DOGC) · mecànica de fluids · hidràulica d'incendis · coneixement tècnic
plantilla: "[[plantilla-tema]]"
estat: revisat   # esborrany | revisat | complet
tags:
  - temari
  - bloc-5
---

# T12 — Hidràulica

> **Font:** estructura segons les **bases oficials 2025** (DOGC). Contingut redactat
> de nou a partir de mecànica de fluids i hidràulica aplicada a l'extinció. Tema amb
> **força càlcul** (pressió, continuïtat, Bernoulli, pèrdues de càrrega).

> **Abast:** aquesta nota cobreix els **principis** dels fluids. L'**equipament**
> (tipus de bombes, rodet, voluta, encebament, vàlvules, reguladors, turbines)
> viu a [[T19_Elements_installacions_fluids|T19 — Elements d'instal·lacions de
> fluids]].

## Índex

**Bloc I — Introducció**

1. [[#1. Propietats dels fluids|Propietats dels fluids]]
    - 1.1. Fluids i compressibilitat
    - 1.2. Densitat i pes específic
    - 1.3. Viscositat
2. [[#2. Pressió|Pressió]]
    - 2.1. Definició i unitats
    - 2.2. Pressió absoluta, atmosfèrica i relativa
    - 2.3. Instruments de mesura

**Bloc II — Hidrostàtica**

3. [[#3. Lleis de la hidrostàtica|Lleis de la hidrostàtica]]
    - 3.1. Llei de la hidrostàtica
    - 3.2. Equació fonamental
    - 3.3. Teorema de Torricelli
    - 3.4. Principi de Pascal
    - 3.5. Principi d'Arquimedes

**Bloc III — Hidrodinàmica**

4. [[#4. Règim de flux i continuïtat|Règim de flux i continuïtat]]
    - 4.1. Pressió dinàmica
    - 4.2. Règim laminar i turbulent
    - 4.3. Equació de continuïtat
5. [[#5. Equació de Bernoulli|Equació de Bernoulli]]
6. [[#6. Instal·lacions hidràuliques|Instal·lacions hidràuliques]]
    - 6.1. Cabal
    - 6.2. Pèrdues de càrrega
    - 6.3. Bombes: principi de funcionament
7. [[#7. Cop d'ariet|Cop d'ariet]]
8. [[#8. Efecte Venturi|Efecte Venturi]]

---

# Bloc I — Introducció

## 1. Propietats dels fluids

- **Fluid** — substància que es deforma de manera contínua quan se li aplica una
  força tangencial, per petita que sigui. Inclou **líquids** i **gasos**.
- **Hidràulica** — branca de la mecànica de fluids que estudia el comportament dels
  **líquids**. Les seves lleis són **generals per a tots els líquids**. Es divideix
  en dues parts:
    - **Hidrostàtica** — els líquids **en repòs**.
    - **Hidrodinàmica** — els líquids **en moviment**.

### 1.1. Fluids i compressibilitat

| Fluid | Compressibilitat | Forma |
|---|---|---|
| **Gas** | **Compressible** (el volum varia amb la pressió) | Ocupa tot el recipient |
| **Líquid** | Pràcticament **incompressible** | Adopta la forma del recipient, manté el volum |

La incompressibilitat dels líquids és la base del **principi de Pascal** i de tota
la transmissió hidràulica de força.

### 1.2. Densitat i pes específic

- **Densitat (ρ)** — massa per unitat de volum: **ρ = m / V** [kg/m³]. L'aigua pura
  a 4 °C té ρ = **1.000 kg/m³** (1 g/cm³).
- **Pes específic (γ)** — pes per unitat de volum: **γ = ρ · g** [N/m³].
- **Densitat relativa** — quocient entre la densitat del fluid i la de l'aigua
  (**adimensional**). Un líquid amb densitat relativa **> 1 s'enfonsa** en aigua;
  **< 1 sura**.

Densitats de referència (temperatura ambient, excepte on s'indiqui):

| Substància | ρ [kg/m³] | ρ [g/cm³] | Respecte de l'aigua |
|---|---:|---:|---|
| **Mercuri** | 13.600 | 13,6 | S'enfonsa |
| **Àcid sulfúric** | 1.840 | 1,84 | S'enfonsa |
| **Aigua de mar** | 1.025 | 1,025 | S'enfonsa |
| **Aigua pura (4 °C)** | 1.000 | 1,00 | *Referència* |
| **Oli lubricant / d'oliva** | ≈ 915 | ≈ 0,92 | Sura |
| **Alcohol etílic** | 789 | 0,79 | Sura |
| **Gasolina** | 680 – 750 | 0,68 – 0,75 | Sura |
| **Aire (1 atm, 20 °C)** | 1,2 | 0,0012 | — |

### 1.3. Viscositat

**Resistència interna d'un fluid a fluir** (fregament entre capes). A més
viscositat, més costa que el fluid es mogui i **més pèrdues de càrrega** genera
(§6.2).

| Tipus | Símbol | Definició | Unitat SI | Unitat CGS |
|---|---|---|---|---|
| **Dinàmica (absoluta)** | μ (o η) | Resistència al lliscament entre capes | **Pa·s** | poise (1 Pa·s = 10 poise) |
| **Cinemàtica** | ν | Quocient μ/ρ | **m²/s** | stokes (1 m²/s = 10⁴ St) |

Com hi influeixen la temperatura i la pressió:

| | Temperatura | Pressió |
|---|---|---|
| **Líquids** | En **augmentar** T, la viscositat **disminueix** | En **augmentar** P, la viscositat **augmenta** (lleugerament) |
| **Gasos** | En **augmentar** T, la viscositat **augmenta** | Pràcticament **no hi influeix** a pressions moderades |

- Un fluid **ideal** (usat en molts càlculs teòrics) és el que es considera
  incompressible i **sense viscositat** ni fregament.

---

## 2. Pressió

### 2.1. Definició i unitats

**Pressió** = força perpendicular exercida per unitat de superfície:

> **P = F / S** &nbsp;&nbsp; [N/m² = pascal, **Pa**]

És directament proporcional a la força i inversament proporcional a la superfície.
La unitat SI és el **pascal**, però a la pràctica de bombers s'usen **bar** i
**kg/cm²**.

**Taula de conversió.** Cada fila és **1 unitat** de la unitat indicada; les
columnes en donen l'equivalència:

| 1 unitat de ↓ | atm | bar | kg/cm² | Pa | PSI | mmHg |
|---|---:|---:|---:|---:|---:|---:|
| **atm** | 1 | 1,013 | 1,033 | 101.325 | 14,70 | 760 |
| **bar** | 0,987 | 1 | 1,020 | 100.000 | 14,50 | 750,1 |
| **kg/cm²** | 0,968 | 0,981 | 1 | 98.067 | 14,22 | 735,6 |
| **Pa** | 9,87·10⁻⁶ | 10⁻⁵ | 1,02·10⁻⁵ | 1 | 1,45·10⁻⁴ | 7,50·10⁻³ |
| **PSI** | 0,0680 | 0,0689 | 0,0703 | 6.895 | 1 | 51,71 |
| **mmHg (torr)** | 1,32·10⁻³ | 1,33·10⁻³ | 1,36·10⁻³ | 133,3 | 0,0193 | 1 |

> **Condicions de la taula.** Els valors corresponen a l'**atmosfera estàndard**:
> 1 atm = **101.325 Pa exactes**, definida al **nivell del mar** amb
> **g = 9,80665 m/s²**. Els **760 mmHg** es defineixen amb una columna de
> **mercuri a 0 °C** (ρ = 13.595,1 kg/m³). L'**1 kg/cm²** és l'*atmosfera tècnica*
> (at) = 98.066,5 Pa, i **no** coincideix amb l'atmosfera estàndard.

> A part: **1 N/mm² = 1 MPa = 10 bar = 10⁶ Pa = 145 PSI.**

> **Regla pràctica:** **10 m de columna d'aigua ≈ 1 bar** (≈ 1 kg/cm²). És la
> conversió clau per calcular pressions per alçada.

> [!warning] Unitats no vàlides de pressió
> Preguntes recurrents demanen distingir unitats de pressió de les que no ho són:
> el **watt (W)**, el **joule (J)** o el **newton (N)** sols **no** són unitats de
> pressió (ho és força/superfície). Sí ho són Pa, bar, atm, mmHg, PSI, kg/cm².

### 2.2. Pressió absoluta, atmosfèrica i relativa

| Tipus | Definició | Signe |
|---|---|---|
| **Absoluta** | Pressió atmosfèrica + pressió relativa. Referida al buit total | Sempre **≥ 0** |
| **Atmosfèrica (baromètrica)** | Pes de la columna d'aire sobre la superfície | A l'aire lliure = P absoluta |
| **Relativa (manomètrica)** | Pressió prescindint de l'atmosfèrica | Pot ser **negativa** (mín. ≈ −1 bar) |

A l'aire lliure la pressió relativa és 0, per tant **P absoluta = P atmosfèrica**.
La relativa mínima és ≈ −1 bar perquè l'absoluta no pot baixar de 0 i l'atmosfèrica
val com a màxim ≈ 1 bar.

### 2.3. Instruments de mesura

| Aparell | Què mesura |
|---|---|
| **Baròmetre** | Pressió atmosfèrica (absoluta) |
| **Manòmetre** | Pressió relativa **positiva** (amb l'agulla a 0 marca l'atmosfèrica) |
| **Vacuòmetre** | Pressió relativa **negativa** (depressió / buit) |
| **Manovacuòmetre** | Positives i negatives alhora — el de les **autobombes** de bombers |

---

# Bloc II — Hidrostàtica

## 3. Lleis de la hidrostàtica

Estudia els **líquids en repòs**.

### 3.1. Llei de la hidrostàtica

La diferència de pressió entre dos punts d'un líquid depèn de la densitat i de
l'alçada, però **no** de la quantitat de líquid ni de la forma del recipient:

| Depèn de | No depèn de |
|---|---|
| Densitat del líquid | Quantitat de líquid |
| Alçada de la columna (profunditat) | Forma del recipient |

### 3.2. Equació fonamental de la hidrostàtica

> **P = ρ · g · h** &nbsp;&nbsp; [Pa]

on ρ = densitat, g = 9,81 m/s², h = alçada de columna sobre el punt.

- Diferència entre dos punts: **P₂ − P₁ = ρ · g · (h₂ − h₁)**.
- Si un punt és a la superfície oberta a l'atmosfera: **P₂ = ρ · g · h + P_atm**.

> **Exemple:** al fons d'un dipòsit amb 10 m d'aigua, la pressió estàtica és
> ρ·g·h = 1000 · 9,81 · 10 ≈ **98.100 Pa ≈ 0,98 bar** (≈ 1 bar, coherent amb la
> regla dels 10 m).

### 3.3. Teorema de Torricelli

La velocitat de sortida d'un líquid (ideal) per un orifici situat a una alçada **h**
per sota de la superfície lliure és:

> **v = √(2 · g · h)**

- **Depèn de:** la **gravetat** i l'**alçada** de la columna de líquid.
- **No depèn de:** la **densitat** del líquid, el **diàmetre de l'orifici** ni la
  **rugositat** de les parets del dipòsit.

> **Matís (cabal ≠ velocitat).** La *velocitat* de sortida no depèn de la secció de
> l'orifici, però el *cabal* sí: **Q = S · v**. Per això un dipòsit amb una sortida
> més petita triga **més** a buidar-se, tot i que l'aigua en surti a la mateixa
> velocitat.

**Aplicació a l'aspiració de les autobombes** (fer el buit per alimentar-se d'aigua):

- La pressió atmosfèrica equival a **760 mmHg**.
- L'alçada d'aspiració **teòrica** a nivell del mar és **10,33 m**; a la
  **pràctica** ≈ **7 m** per pèrdues i cavitació. L'alçada **efectiva** és sempre
  **inferior** a la teòrica (mai superior). Vegeu §6.3.
- En **aspiració**, el manovacuòmetre marca dècimes de bar negatives = metres que
  puja l'aigua pel tub (ex: −0,3 bar ≈ 3 m).
- En **impulsió** des d'un hidrant, marca la pressió positiva que entra a la bomba.

### 3.4. Principi de Pascal

Tota pressió aplicada sobre un fluid **tancat i incompressible** es transmet **per
igual i sense disminuir** a tots els punts del fluid i a les parets del recipient.

- **Premsa hidràulica** (vasos comunicants amb dos èmbols):

  > **F₁ / S₁ = F₂ / S₂**

  Permet **multiplicar la força**: un èmbol petit que rep una força petita mou un
  èmbol gran amb força gran. El **treball es conserva** — l'èmbol petit recorre més
  distància que el gran.
- **Aplicació a bombers:** és el principi de les **eines hidràuliques d'excarceració**
  (cisalla, separador, cilindres) i del **gat hidràulic**: una bomba petita genera la
  pressió i el fluid la transmet íntegra a un èmbol de superfície gran, que dona la
  força de tall o d'empenta.
- **Paradoxa hidrostàtica:** a la mateixa profunditat i amb el mateix fluid, la
  pressió és igual **sigui quina sigui la forma** del recipient. Amb fluids de
  densitat diferent, la pressió és major on el fluid és més dens.

### 3.5. Principi d'Arquimedes

Tot cos submergit en un fluid rep una força vertical cap amunt (**empenta**) igual
al **pes del volum de fluid desallotjat**:

> **E = ρ_fluid · g · V_desallotjat** &nbsp;&nbsp; [N] &nbsp;·&nbsp; **Pes aparent = Pes real − E**

| Relació | Condició | Resultat |
|---|---|---|
| E > Pes | ρ_fluid > ρ_cos | El cos **puja / sura** |
| E = Pes | ρ_fluid = ρ_cos | **Flota** en equilibri (enrasat o submergit) |
| E < Pes | ρ_fluid < ρ_cos | El cos **s'enfonsa** |

---

# Bloc III — Hidrodinàmica

## 4. Règim de flux i continuïtat

Estudia els **líquids en moviment**. Es regeix per l'**equació de continuïtat** i
per la **conservació de l'energia** (Bernoulli).

### 4.1. Pressió dinàmica

Pressió associada a la velocitat d'un fluid en moviment. **Depèn de la densitat i
de la velocitat** del líquid:

> **P_dinàmica = ½ · ρ · v²** &nbsp;&nbsp; [Pa]

En canvi, la **pressió estàtica** (§3.2) depèn de l'**alçada i la densitat**.

### 4.2. Règim laminar i turbulent

| Règim | Descripció |
|---|---|
| **Laminar** | El fluid circula en capes paral·leles, ordenadament, sense barreja apreciable |
| **Turbulent** | Circula amb remolins i barreja transversal |

Es classifiquen amb el **nombre de Reynolds** (adimensional):

> **Re = (ρ · v · D) / μ = (v · D) / ν**

| Règim | Reynolds |
|---|---|
| Laminar | **< 2.000** |
| Transitori | 2.000 – 4.000 |
| Turbulent | **> 4.000** |

- Hi **influeixen** la **velocitat**, el **diàmetre**, la **densitat** i la
  **viscositat** — i, indirectament, la **temperatura** (perquè modifica ρ i μ).
- Re alt (velocitat o diàmetre grans, viscositat baixa) afavoreix la **turbulència**;
  el règim laminar es dona a **velocitats baixes o viscositats altes**.

### 4.3. Equació de continuïtat

En una conducció **estanca** (sense fuites), el **cabal es manté constant**:

> **Q = S · v = constant** &nbsp; → &nbsp; **S₁ · v₁ = S₂ · v₂**

Si la secció **disminueix**, la velocitat **augmenta** (i a la inversa). És la base
de l'efecte Venturi i de les llances: la velocitat màxima d'una línia d'aigua és a
la **punta de llança** oberta, que és on la secció és mínima.

---

## 5. Equació de Bernoulli

Per a un **fluid ideal** (incompressible, sense viscositat) en règim estacionari,
l'energia total per unitat de volum es manté **constant** al llarg del trajecte:

> **P + ρ · g · h + ½ · ρ · v² = constant**

(pressió estàtica + pressió deguda a l'alçada + pressió dinàmica). És la
conservació de l'energia aplicada als fluids: si la velocitat augmenta en un tram,
la pressió estàtica disminueix. La suma de pressió estàtica i dinàmica **no** és
zero: és una **constant** (la pressió total).

- **Tub de Pitot:** mesura la **pressió total** d'un fluid en circulació; combinat
  amb la pressió estàtica (manòmetre) permet deduir la **dinàmica** i, doncs, la
  velocitat del corrent.

---

## 6. Instal·lacions hidràuliques

### 6.1. Cabal

**Cabal (Q)** = volum de líquid que travessa una secció per unitat de temps.

- En funció de la velocitat: **Q = S · v** [m³/s]. Com que S = π·r², el cabal creix
  **amb el quadrat del radi** (i del diàmetre).
- En funció de la pressió (llances, ruixadors): **Q = K · √P**, on **K** és el
  factor hidràulic (constant del fabricant).
- Unitats habituals: **m³/s** (SI), **L/min**, **m³/h**.

**Volum d'aigua contingut en una mànega.** És el volum del cilindre:

> **V = (π · D² / 4) · L**

Per als **trams estàndard de 20 m**:

| Diàmetre | Volum d'un tram de 20 m |
|---|---:|
| Ø25 | 9,8 L |
| Ø45 | 31,8 L |
| Ø70 | 77,0 L |
| Ø100 | 157,1 L |

### 6.2. Pèrdues de càrrega (PdC)

Pèrdua de **pressió** en circular per una conducció. Tres causes:

**1. Per alçada d'impulsió** — segons la regla dels 10 m: pujar l'aigua resta
pressió (**−1 bar per 10 m**), baixar-la n'afegeix (**+1 bar per 10 m**).

**2. Per fregament** — equació de **Darcy-Weisbach**, en alçada de columna
(m.c.a.) o en pressió:

> **h_f = f · (L / D) · (v² / 2g)** &nbsp;&nbsp; [m.c.a.]
>
> **Δp = f · (L / D) · (ρ · v² / 2)** &nbsp;&nbsp; [Pa]

Substituint **v = 4Q / (π·D²)** s'obté la forma en funció del **cabal**:

> **h_f = (8 · f · L · Q²) / (π² · g · D⁵)**

on **f** és el **factor de fricció de Darcy**, adimensional, que depèn del **nombre
de Reynolds** i de la **rugositat relativa ε/D** de la conducció (diagrama de
**Moody**). En règim laminar, **f = 64 / Re**.

Es llegeix directament de les fórmules:

| Les PdC per fregament… | …depenen de | …com |
|---|---|---|
| ✅ | **Longitud (L)** | Directament proporcional |
| ✅ | **Velocitat (v)** o **cabal (Q)** | Proporcional al **quadrat** |
| ✅ | **Diàmetre (D)** | Inversament proporcional a **D⁵** (forma en cabal) |
| ✅ | **Rugositat (ε)** de la paret | A més rugositat, més PdC |
| ✅ | **Viscositat** i **densitat** del fluid | Via el nombre de Reynolds i **f** |
| ❌ | **Pressió de treball** | En conducció **rígida** no hi influeix |

> **Conseqüència pràctica:** per **minimitzar** les PdC d'una instal·lació cal
> **escurçar** la mànega, **augmentar-ne el diàmetre** i **reduir-ne la rugositat**.
> El diàmetre és amb diferència el factor més potent (D⁵).

> En canonades **rígides** les PdC són independents de la pressió; en **flexibles**
> el diàmetre s'eixampla amb la pressió i les PdC **disminueixen**.

**3. Per singularitats** — canvis de secció o direcció (colzes, vàlvules,
reduccions). Es calculen amb un coeficient **K** o per **longitud equivalent**:

> **h_s = K · (v² / 2g)**

**Pressió a la llança = P_bomba − PdC_fregament − PdC_alçada.**

> Relació ràpida: amb la llança **oberta** l'aigua es mou i actuen les PdC per
> fregament (la pressió estàtica es converteix en dinàmica); amb la llança
> **tancada** només afecten les PdC per alçada.

### 6.3. Bombes: principi de funcionament

> **Només el principi.** Els **tipus** de bombes, el **rodet**, la **voluta**,
> l'**encebament** i la disposició (monoetapa/multietapa, horitzontal/vertical)
> són **equipament** i viuen a [[T19_Elements_installacions_fluids|T19 §2]].

Una **bomba hidràulica** transfereix energia mecànica d'un motor al líquid i
l'augmenta d'energia hidràulica (pressió i velocitat).

**Alçada manomètrica (H)** — energia per unitat de pes que la bomba comunica al
líquid, expressada en metres de columna d'aigua [m.c.a.]. És el que ha de vèncer la
bomba:

> **H = H_geomètrica + PdC_totals + P_requerida_a_la_llança**

**Potència** — la potència hidràulica útil i la potència a l'eix:

> **P_hidràulica = ρ · g · Q · H** &nbsp;&nbsp; [W] &nbsp;·&nbsp; **P_eix = P_hidràulica / η**

**Punt de funcionament** — intersecció de dues corbes:

| Corba | Què és | Forma |
|---|---|---|
| **Característica de la bomba** | H que dona la bomba per a cada cabal Q | **Decreixent** amb Q |
| **Resistent de la instal·lació** | H que exigeix la instal·lació per a cada Q | **Creixent** amb Q (∝ Q²) |

El **punt de funcionament** és on es tallen: fixa el cabal i la pressió reals. Si es
redueixen les PdC (mànega més gruixuda, més curta), la corba resistent baixa i el
punt de funcionament es desplaça a **més cabal**.

**Cavitació i NPSH** — si la pressió a l'entrada del rodet baixa fins a la **pressió
de vapor** del líquid, es formen bombolles de vapor que imploten dins la bomba:
soroll, vibració, **erosió** dels àleps i caiguda de cabal.

- Es preveu amb el **NPSH** (*Net Positive Suction Head*, alçada neta positiva
  d'aspiració). Cal **NPSH disponible > NPSH requerit** per la bomba.
- **Alçada d'aspiració** (§3.3): **teòrica** 10,33 m al nivell del mar; **pràctica**
  ≈ 7 m. L'alçada **efectiva** és **sempre inferior a la teòrica**, i disminueix amb
  l'**altitud** (menys pressió atmosfèrica) i amb la **temperatura** de l'aigua (més
  pressió de vapor).

---

## 7. Cop d'ariet

**Sobrepressió brusca** en una instal·lació hidràulica per una **variació sobtada
del cabal**. També es coneix com a **cop / impuls de Jukovski (Zhukovsky)**.

- ⚠️ **No és exclusiu dels líquids:** el fenomen també es considera en conduccions
  de **gasos i vapor**.

Es produeix en:

- Tancar bruscament una vàlvula o llança (onada de pressió que pot deteriorar
  materials).
- Obrir ràpidament cap a una instal·lació buida amb una reducció important de
  secció.

### De què depèn

L'ona de pressió viatja a la **celeritat a** i triga **2L/a** a anar i tornar. Segons
si la vàlvula es tanca en més o menys temps que aquest **temps crític**, mana una
fórmula o l'altra:

| Tancament | Fórmula | Sobrepressió |
|---|---|---|
| **Ràpid** (t < 2L/a) | **Jukovski**: Δp = ρ · a · Δv | Màxima |
| **Lent** (t > 2L/a) | **Michaud**: Δh = (2 · L · v) / (g · t) | Atenuada |

| Depèn de | Com |
|---|---|
| **Velocitat / cabal** del fluid | Directament proporcional |
| **Densitat (ρ)** del fluid | Directament proporcional |
| **Longitud (L)** de la conducció | Directament proporcional *(Michaud)* |
| **Temps de tancament (t)** de la vàlvula | **Inversament** proporcional — tancar de pressa augmenta el cop |
| **Diàmetre** de la canonada i **gruix** de la paret | Via la celeritat **a** |
| **Rigidesa / elasticitat** de la canonada | **Inversament** proporcional a l'elasticitat: com **més elàstica**, **menys** cop d'ariet |

> **No depèn del punt d'ebullició del fluid.**

**Protecció:** vàlvules de **tancament progressiu** (de comporta), mànegues
**flexibles** (que absorbeixen l'ona de pressió), **calderins**/gots d'expansió i
maniobra correcta de les vàlvules.

---

## 8. Efecte Venturi

En un **estretament** d'una canonada, la velocitat del líquid **augmenta**
(continuïtat) i la seva **pressió estàtica disminueix** (Bernoulli). En eixamplar-se
de nou, la velocitat baixa i la pressió es recupera.

- **Aplicació a bombers:** el **premesclador** d'escuma — la depressió creada a
  l'estretament aspira l'espumogen i el barreja amb l'aigua. Vegeu els **injectors
  proporcionals** a [[T19_Elements_installacions_fluids|T19 §5]].

---

<!--
REGISTRE DE CANVIS

2026-07-09 · Nota reescrita íntegrament des de fonts lliures (mecànica de fluids i
             hidràulica d'incendis) i reestructurada en 3 blocs.
2026-07-09 · §7 Cop d'ariet CORREGIT. Deia que no depenia del diàmetre i ometia la
             densitat, el temps de tancament i la fórmula de Michaud: contradeia
             81/21#11, 81/23#79 i 81/24#64. Afegit que també es dona en gasos.
2026-07-09 · §6.2 afegits rugositat i viscositat com a factors de PdC (81/19.2#17,
             81/24#15) i les fórmules de Darcy-Weisbach.
2026-07-09 · §1.2 taula de densitats (81/23#4) · §1.3 efecte de la pressió sobre la
             viscositat (81/24#40) · §3.3 Torricelli depèn de g I de h (81/19.2#95).
2026-07-09 · A-01 aplicada: l'equipament de bombes passa a T19; §6.3 conserva només
             el principi (alçada manomètrica, potència, punt de funcionament, NPSH).
2026-07-09 · Verificació pendent dels volums de mànega TANCADA: són trams de 20 m,
             V = π·D²/4 · L. Retirat el tag de la nota.

Font de veritat per generar preguntes: cada pregunta ha de citar l'apartat concret.
-->