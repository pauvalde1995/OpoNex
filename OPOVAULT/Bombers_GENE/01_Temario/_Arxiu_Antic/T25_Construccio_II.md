---
tema_numero: 25
bloc: 10
titol: Construcció II — Edificació
font: Bases oficials 2025 (DOGC) · CTE (DB-SE, DB-SE-AE, DB-SE-C, DB-SE-F) · mecànica d'estructures · coneixement tècnic
plantilla: "[[plantilla-tema]]"
estat: revisat   # esborrany | revisat | complet
tags: [temari, bloc-10]
---

# T25 — Construcció II: edificació

> **Font:** estructura segons les **bases oficials 2025** (DOGC). Contingut redactat de
> nou a partir de mecànica d'estructures i de normativa pública (**CTE**: DB-SE accions i
> seguretat estructural, DB-SE-AE accions en l'edificació, DB-SE-C fonaments, DB-SE-F
> fàbrica). Redacció pròpia.

> **Abast:** aquesta nota cobreix els **esforços i els elements estructurals**. Les
> **propietats del material** (límit elàstic, mòdul de Young, anisotropia, higroscopicitat)
> viuen a [[T24_Construccio_I|T24 — Construcció I: materials]]; la **classificació
> normativa de reacció i resistència al foc** (euroclasses, R/EI/REI), a
> [[T22_Prevencio_incendis|T22 — Prevenció d'incendis]]. Forces, moments i equilibri:
> [[T08_Fisica|T08 §Estàtica]].

## Índex

**Bloc 1 — Com treballa una estructura**

1. [[#1. Accions i reaccions|Accions i reaccions]]
    - 1.1. Classificació de les accions
    - 1.2. Sobrecàrregues d'ús i coeficients de majoració
    - 1.3. Reaccions i transmissió al terreny
2. [[#2. Esforços|Esforços]]
    - 2.1. Tipus d'esforços
    - 2.2. Flexió: cantell, moment flector i armat
    - 2.3. Vinclament
    - 2.4. Torsió
3. [[#3. Enllaços, equilibri i tipus d'estructures|Enllaços, equilibri i tipus d'estructures]]
    - 3.1. Enllaços (nusos i recolzaments)
    - 3.2. Isostàtiques, hiperestàtiques i hipostàtiques
    - 3.3. Classificació de les estructures pel seu comportament
    - 3.4. Estructures triangulades: l'encavallada

**Bloc 2 — El procés constructiu**

> L'ordre de la nota és **l'ordre en què es construeix**:
>
> ```
> Moviment de terres → Fonaments → Elements de construcció → Estructura → Tancaments → Coberta
> ```

4. [[#4. Moviment de terres|Moviment de terres]]
5. [[#5. Fonaments|Fonaments]]
    - 5.1. Superficials o directes
    - 5.2. Profunds
    - 5.3. Dimensionament
6. [[#6. Murs de contenció, pantalles i apuntalaments|Murs de contenció, pantalles i apuntalaments]]
7. [[#7. Elements de construcció verticals: pilars i murs|Elements de construcció verticals: pilars i murs]]
    - 7.1. Pilars
    - 7.2. Murs de càrrega
    - 7.3. Formats de la fàbrica ceràmica: el peu català
8. [[#8. Elements de construcció horitzontals: forjats, bigues, arcs i voltes|Elements de construcció horitzontals: forjats, bigues, arcs i voltes]]
    - 8.1. Forjats unidireccionals
    - 8.2. Forjats bidireccionals
    - 8.3. Arcs i voltes
9. [[#9. Estructura: sistemes estructurals de l'edifici|Estructura: sistemes estructurals de l'edifici]]
10. [[#10. Tancaments i façanes|Tancaments i façanes]]
11. [[#11. Cobertes|Cobertes]]
12. [[#12. Vocabulari|Vocabulari]]

---

# Bloc 1 — Com treballa una estructura

## 1. Accions i reaccions

- **Acció:** tota causa capaç de produir **esforços** i **deformacions** en l'estructura.
- **Reacció:** força que els suports (i, en darrer terme, el terreny) oposen a les accions
  per mantenir l'equilibri.

### 1.1. Classificació de les accions

Segons el **CTE DB-SE-AE**, per la seva **variació en el temps**. Cada família té les seves
**subclasses**, i és aquí on cauen les preguntes:

| Tipus | Definició | Subclasses (DB-SE-AE) |
|---|---|---|
| **Permanents** (G) | Actuen **sempre**, amb **posició i valor constants** | **1.** Pes propi · **2.** Pretesat · **3.** Accions del terreny |
| **Variables** (Q) | Poden actuar o no, i **canvien** de valor o de posició | **1.** Sobrecàrrega d'ús · **2.** Accions sobre **baranes** i elements divisoris · **3.** Vent · **4.** Accions tèrmiques · **5.** Neu |
| **Accidentals** (A) | Probabilitat d'ocurrència **petita** però de gran importància | **1.** Sisme · **2.** Incendi · **3.** Impacte |

- **Pes propi:** el dels elements estructurals, els tancaments, els envans, els paviments i
  els revestiments (les anomenades **càrregues mortes**).
- **Pretesat:** l'acció introduïda a propòsit en armar el formigó pretesat o postesat.
- **Accions del terreny:** empenta de les terres i pressió de l'aigua freàtica.

> [!tip] Clau d'examen
> Els paranys clàssics cauen aquí:
> - El **vent** és una acció **variable**, no accidental (`81/21#6`).
> - Les **accions tèrmiques** (deformacions per variació de la temperatura ambient) també
>   són **variables**, no accidentals (`81/23#89`).
> - El **pes propi** dels elements estructurals és una càrrega **permanent** — no ho és
>   ni la neu, ni l'ocupació de persones/mobiliari/vehicles, ni les accions tèrmiques
>   (`81/19.2#63`).
> - Les **accidentals** del DB-SE-AE són **només tres**: **sisme, incendi i impacte**.

### 1.2. Sobrecàrregues d'ús i coeficients de majoració

- La **sobrecàrrega d'ús** és el pes de tot allò que pot gravitar sobre l'edifici per raó
  del seu ús. El CTE DB-SE-AE la tabula per **categoria d'ús**: p. ex. **zones
  residencials (habitatge) ≈ 2 kN/m²**; les zones d'accés públic pugen segons l'aglomeració.
- **Coeficients parcials de seguretat** (majoració, DB-SE), en situació persistent i efecte
  desfavorable:

| Acció | Coeficient |
|---|---|
| Permanent (G) | **1,35** |
| Variable (Q) | **1,50** |
| Accidental (A) | **1,00** |

> [!tip] Clau d'examen
> **Memoritza els tres coeficients.** El parany típic és intercanviar-los: el que es
> majora **més** és la càrrega **variable** (**1,50**), perquè és la més incerta; la
> **permanent** es coneix millor i puja només a **1,35**. L'**accidental** no es majora
> (**1,00**): ja és una hipòtesi extrema.

### 1.3. Reaccions i transmissió al terreny

La càrrega **baixa** per l'estructura fins al terreny:

```
forjat/bigueta → biga (jàssera) → pilar → fonament → terreny
```

- Sota el fonament, la pressió es reparteix en el que s'anomena **bulb de pressions**: es
  concentra just a sota i s'esvaeix en profunditat.
- La **funció dels fonaments** és, precisament, **repartir al terreny les càrregues de
  l'edificació** — no repartir-les als pilars (van al revés), ni aïllar, ni tancar
  (`81/19.2#7`).

---

## 2. Esforços

**Esforç** = la **força interna** que apareix dins d'una peça com a resposta a les accions
exteriors, i que tendeix a **deformar-la** o a **trencar-la**. No és la força exterior: és
el que la secció de la peça ha de suportar perquè la força exterior existeix.

- La seva intensitat es mesura com a **tensió**, força per unitat de superfície:
  **σ = F / A** (unitats: N/m² = **Pa**; en construcció, MPa o N/mm²).
- Tot esforç va acompanyat d'una **deformació**; si la càrrega no supera el **límit
  elàstic** ([[T24_Construccio_I|T24 §1]]), la peça recupera la forma en retirar-la.

### 2.1. Tipus d'esforços

Els **quatre primers són esforços simples** (n'hi ha prou amb un mecanisme per explicar-los);
els **tres últims són compostos**, perquè combinen els anteriors.

| # | Esforç | Descripció | Fórmula / nota |
|---|---|---|---|
| **Simples** | | | |
| 1 | **Tracció** | Forces **divergents** sobre l'eix; la peça s'**allarga** | σ = N / A |
| 2 | **Compressió** | Forces **convergents** sobre l'eix; la peça s'**escurça** | σ = N / A |
| 3 | **Tallant** o **cisallament** | Forces oposades en **plans paral·lels i molt propers**; tendeix a tallar la secció | τ = V / A · esquerdes a ≈ **45°**, trencament **sec, sense avís** |
| 4 | **Flexió** | Forces **perpendiculars** a l'eix longitudinal; la peça tendeix a **corbar-se** | Moment flector **M** |
| **Compostos** | | | |
| 5 | **Punxonament** | **Compressió + tallant**: una càrrega concentrada **travessa** una placa (el pilar «perfora» el forjat) | S'evita **massissant** la zona: **àbac** |
| 6 | **Vinclament** | **Compressió + flexió**: compressió sobre una peça **esvelta**, que falla per **desplaçament lateral** | Vegeu §2.3 |
| 7 | **Torsió** | Dos **parells** de forces en sentits contraris i en plans paral·lels; la peça es **retorça** | Moment torsor **T** · Vegeu §2.4 |

> [!tip] Clau d'examen
> - Un **pilar** es comporta molt bé a **compressió** (`81/19.2#82`).
> - Una **biga d'acer** sotmesa a forces puntuals o repartides que **tendeixen a corbar-la**
>   treballa a **flexió** (`81/24#62`).
> - Compte amb la definició de **torsió**: *«dos parells de forces en sentits contraris i
>   en dos plans paral·lels»* és el distractor que sovint es col·loca al costat del
>   vinclament (`81/19.1#37`).

### 2.2. Flexió: cantell, moment flector i armat

- El **cantell** d'una biga és l'**alçada de la secció** (no l'amplada, ni el perímetre, ni
  l'àrea) (`81/19.2#57`).
- Per què mana el cantell: el moment d'inèrcia d'una secció rectangular és

```
I = b · h³ / 12
```

  El cantell **h** va **al cub** → **doblar el cantell multiplica per 8 la inèrcia**, mentre
  que doblar l'amplada només la duplica.

- **Distribució de tensions:** en flexió, una cara de la biga es comprimeix i l'altra es
  tracciona; entremig hi ha la **fibra neutra**, on la tensió és nul·la.
- Com que el **formigó resisteix bé la compressió i molt malament la tracció**, l'acer es
  col·loca on hi ha **tracció**: una **jàssera** de formigó armat porta **més barres d'acer
  allà on la peça està sotmesa a tracció** (`81/19.1#11`).
- Els **estreps** són les barres disposades **transversalment** en un pilar o una biga, que
  **lliguen les barres principals** de l'armadura i **resisteixen els esforços tallants**
  (`81/19.2#67`). No confondre amb **llinda**, **encofrat** ni **dovella**.

- **Moment flector en un voladís** (mènsula) amb una càrrega puntual **F** a l'extrem lliure,
  mesurant *x* des d'aquest extrem:

```
M(x) = F · x        →   M(extrem lliure) = 0
                        M(encastament)   = F · L   (màxim)
```

> [!tip] Clau d'examen
> Al **punt d'aplicació** de la càrrega, a l'extrem lliure del voladís, el moment flector
> **és 0** — el braç de palanca hi val zero. El màxim és a l'**encastament** (`81/19.2#97`).

### 2.3. Vinclament

**Vinclament** = **deformació lateral** d'una peça **llarga i esvelta** que **es corba per
la seva part central** per efecte d'una **compressió excessiva** exercida **en el sentit
del seu eix longitudinal** (`81/19.1#37`, `81/21#4`).

- **Esveltesa:** λ = L_k / i , on **L_k** és la longitud de vinclament (depèn dels
  enllaços) i **i** el radi de gir de la secció. Com més esvelt, més perill.
- **Càrrega crítica d'Euler**, a partir de la qual la peça vincla:

```
P_k = π² · E · I / L_k²
```

- Conseqüència pràctica: una peça pot vinclar **molt abans** d'esgotar la resistència a
  compressió del material. Per això els pilars esvelts es tornen a lligar amb **estreps** i
  s'escurça la longitud de vinclament.

> [!warning] No confondre
> **Vinclament** = compressió + esveltesa → deformació **lateral**.
> **Flexió** = força **perpendicular** a l'eix. **Torsió** = dos parells contraris.
> **Tallant** = forces en plans paral·lels.

### 2.4. Torsió

**Torsió** = la peça es **retorça** sobre el seu eix per l'acció de **dos parells de forces
que actuen en sentits contraris i en dos plans paral·lels**.

- Cada secció **gira** respecte de la contigua: apareix un **moment torsor (T)** i, dins la
  peça, **tensions tangencials** (τ) que creixen del centre cap a la perifèria.
- Per això les seccions **tubulars i tancades** resisteixen la torsió molt millor que les
  massisses del mateix pes: el material treballa allà on la tensió és màxima.
- **On apareix a l'edifici:** bigues de vora que reben el forjat per un sol costat,
  escales de cargol, jàsseres amb voladissos asimètrics. Es combat amb **estreps tancats**
  i **cèrcols** perimetrals.

> [!tip] Clau d'examen
> Cap pregunta oficial del banc ha demanat encara la torsió com a resposta correcta, però
> **la seva definició s'utilitza com a distractor** del vinclament (`81/19.1#37`) i de la
> flexió (`81/24#62`). Cal saber-la per **descartar-la**.

---

## 3. Enllaços, equilibri i tipus d'estructures

### 3.1. Enllaços (nusos i recolzaments)

| Enllaç | Impedeix | Permet | Incògnites (2D) |
|---|---|---|---|
| **Recolzament mòbil** | El desplaçament **perpendicular** a la superfície | El desplaçament longitudinal i el **gir** | 1 |
| **Articulació** (recolzament fix, ròtula) | El desplaçament en **qualsevol direcció**, vertical i horitzontal | El **gir relatiu** de les barres que hi concorren | 2 |
| **Encastament** | El desplaçament **i el gir** | Res | 3 (2 forces + **moment**) |

> [!tip] Clau d'examen
> El nus que **impedeix el desplaçament en qualsevol direcció** —vertical i horitzontal—
> **però permet el gir relatiu** és l'**articulació** (`81/21#91`). L'**encastament** és el
> que **no** permet el gir.

### 3.2. Isostàtiques, hiperestàtiques i hipostàtiques

L'**equilibri estàtic** d'un cos pla (**1a llei de Newton**) dona **tres** equacions:

```
ΣFx = 0        ΣFy = 0        ΣM = 0
```

**Grau d'hiperestaticitat** = (nombre d'incògnites de reacció) − (nombre d'equacions
d'equilibri).

| Estructura | Relació | Es resol… | Estabilitat |
|---|---|---|---|
| **Hipostàtica** | Incògnites **<** equacions | No cal: **no és una estructura**, és un **mecanisme** | ❌ **Inestable** |
| **Isostàtica** | Incògnites **=** equacions (grau 0) | **Només** amb les equacions d'equilibri | ✅ Estable, **determinada** |
| **Hiperestàtica** | Incògnites **>** equacions | Cal afegir condicions de **compatibilitat de deformacions** | ✅ Estable, **indeterminada** (redundant) |

> [!tip] Clau d'examen
> Les estructures que **es poden analitzar i resoldre simplement aplicant la Primera Llei
> de Newton** (l'equilibri) són les **isostàtiques** (`81/23#91`). Les **hiperestàtiques**
> no: hi ha més incògnites que equacions. Les **hipostàtiques** no s'aguanten.
>
> A canvi, una estructura **hiperestàtica** és **més segura davant un col·lapse local**:
> si una barra falla, la càrrega es redistribueix. És el motiu pel qual els edificis reals
> es projecten hiperestàtics.

### 3.3. Classificació de les estructures pel seu comportament

| Família | Esforç dominant |
|---|---|
| **Cables** | **Tracció** pura |
| **Arcs i voltes** | **Compressió** |
| **Bigues i pòrtics** | **Flexió** |
| **Estructures triangulades** (gelosies, encavallades) | **Axials**: tracció i compressió a les barres |
| **Membranes, làmines i corfes** | Resisteixen **per la forma** |

> Els **sistemes estructurals d'edificació** (muraris, porticats, reticulars…) es veuen al
> seu lloc del procés constructiu: **§9**.

### 3.4. Estructures triangulades: l'encavallada

L'**encavallada** és una estructura **triangulada** de barres, típica de **cobertes
lleugeres de gran llum** (naus, esglésies).

| Peça | Funció | Esforç |
|---|---|---|
| **Parell** (o cavall) | Les dues barres inclinades del pendent | **Compressió** |
| **Tirant** | Barra horitzontal inferior; **impedeix que els parells s'obrin** | **Tracció** |
| **Monjo** o **pendeló** | Peça **vertical** central: separa les dues meitats, s'acobla al **vèrtex superior** i **sosté pel seu punt mitjà el tirant** | **Tracció** |
| **Tornapuntes** | Diagonals que escurcen la llum dels parells | **Compressió** |
| **Corretges** | Bigues longitudinals que recolzen sobre els parells i reben la coberta | Flexió |

> [!tip] Clau d'examen
> - Les barres d'una encavallada treballen **unes a tracció i d'altres a compressió**
>   (`81/19.1#91`). No hi treballen ni a flexió, ni a torsió.
> - El **monjo** (= **pendeló**) és la **peça vertical** que penja del vèrtex i **sosté el
>   tirant**: precisament perquè **penja**, treballa a **tracció** (`81/23#30`, `81/24#63`).
>   No confondre'l amb el **tornapunta** (diagonal), el **cavall/parell** (inclinat) ni la
>   **corretja** (longitudinal).

---

# Bloc 2 — El procés constructiu

> **L'ordre dels apartats és l'ordre de l'obra:**
>
> ```
> Moviment de terres → Fonaments → Elements de construcció → Estructura → Tancaments → Coberta
> ```

## 4. Moviment de terres

- **Desmunt** (excavar per rebaixar) · **terraplè** (aportar terra per pujar la cota) ·
  **buidat** (excavació sota la cota zero).
- Excavacions estretes: **rasa** (allargada i poc profunda) · **pou** (vertical) ·
  **galeria** (horitzontal, sota terra).
- **Esponjament:** en excavar-la, la terra **augmenta de volum** (perd compactació).
- **Talús:** inclinació que cal donar a les parets d'una excavació perquè les terres no
  llisquin. Com **més cohesiu** és el terreny (roca), més **vertical** pot ser; les sorres
  i les argiles humides exigeixen talussos molt més tesos.

---

## 5. Fonaments

El **fonament** rep les accions de l'estructura i les **transmet al terreny**, repartint-les
fins que la pressió sigui admissible per al sòl.

**Criteri del CTE DB-SE-C:** un fonament és **superficial** quan la seva **profunditat de
recolzament** és **inferior a unes 8 vegades la seva amplada**; per sobre d'aquesta
relació, es considera **profund**.

### 5.1. Superficials o directes

Reparteixen la càrrega en un pla horitzontal poc profund; les dimensions **horitzontals**
manen sobre la profunditat.

**Les tres sabates, pel nombre de pilars que recullen** — és la distinció que cal tenir clara:

| Sabata | Quants pilars | Quan s'usa |
|---|---|---|
| **Aïllada** | **1** pilar | El cas general. *Rígida* → treballa a compressió · *flexible* → apareixen traccions i cal **armar-la** |
| **Combinada** | **2** pilars (excepcionalment 3) | Dos pilars **massa propers** perquè hi càpiguen dues sabates aïllades, o un pilar de mitgera que no es pot centrar |
| **Contínua** o **correguda** | **3 o més** pilars **alineats**, o bé **tot un mur** | Alineacions de pilars propers i, sobretot, els **murs de càrrega** |

Altres fonaments superficials:

| Tipus | Suporta |
|---|---|
| **Bigues flotants / riostres** | Lliguen sabates entre si i reparteixen |
| **Llosa** (de fonamentació) | **Tot** el conjunt de pilars i murs sobre una única placa: terrenys fluixos, nivell freàtic alt, reduir assentaments diferencials |
| **Engraellat** | Retícula de bigues sota pilars i murs |

### 5.2. Profunds

Traslladen la càrrega a estrats resistents situats **lluny de la superfície**.

- **Pilots** (pilons): per **punta** (recolzen en l'estrat ferm), per **fust o fricció**
  (es sostenen pel fregament lateral) o **combinats**. Poden ser **prefabricats** (clavats)
  o **executats «in situ»** (perforats i formigonats).
- **Encepat:** massís de formigó que **corona i lliga els caps** d'un grup de pilots i hi
  reparteix la càrrega del pilar.
- **Micropilots:** pilots de **petit diàmetre** (per sota d'uns 300 mm), útils en
  **recalçaments** i espais on no hi entra maquinària gran.
- **Pou de fonamentació:** excavació que baixa fins a l'estrat resistent i s'omple; és una
  solució **intermèdia** (semiprofunda).

> [!tip] Clau d'examen
> **Els pilots/pilons NO són fonamentació superficial** (`81/19.1#6`, `81/25#81`). Sí que ho
> són la **llosa armada**, les **sabates** (aïllades, contínues, combinades) i les **bigues
> flotants de formigó armat**. També són **elements estructurals** els **micropilots**, la
> **sabata aïllada** i la **llosa de fonamentació** — l'**envà**, en canvi, **no**
> (`81/19.2#36`).

### 5.3. Dimensionament

La superfície del fonament ha de repartir la càrrega fins a no superar la **tensió admissible**
del terreny:

```
A ≥ N / σ_adm
```

- **A més càrrega** de l'edificació → **fonament més gran** (proporció **directa**).
- **A més cohesió / capacitat portant** del terreny → **fonament més petit** (proporció
  **inversa**).

> [!tip] Clau d'examen
> *«La dimensió dels fonaments és **inversament proporcional a la cohesió del terreny** i
> **directament proporcional a les càrregues** que suporta»* (`81/23#37`). Depèn de **totes
> dues** coses: qualsevol opció que en negui una és falsa.

---

## 6. Murs de contenció, pantalles i apuntalaments

**Murs de contenció** — es construeixen (o es reblen) **després** d'excavar i aguanten
l'**empenta** de les terres.

| Tipus | Com resisteix |
|---|---|
| **Per gravetat** | Resisteix **pel seu propi pes**. El **fust no és resistent a flexió** i **no pot resistir traccions** → secció massissa, sense armar (`81/24#27`) |
| **En mènsula** (lleuger, en T o L) | El fust treballa a **flexió** i va **armat**; s'ajuda del pes de les terres sobre el taló |
| **De soterrani** | Trava a dalt i a baix amb els forjats |
| **Amb contraforts** | Nervis que rigiditzen el fust |

- **Parts:** **sabata** (puntera davant, **taló** darrere), **alçat** o **fust**,
  **intradós** (cara vista) i **trasdós** (cara del terreny), **tacó** (ressalt inferior
  que impedeix el **lliscament**).
- **Murs pantalla:** es construeixen **abans** d'excavar, des de la superfície, i **no
  necessiten fonament** propi (es formigonen dins l'excavació sostinguda amb **llots
  bentonítics**, per **bataches** i amb **murets guia**).
- **Recalçament:** reforçar o substituir el fonament d'un edifici **ja existent**.

**Apuntalament** (estintolament provisional):

- **Puntal:** element (normalment vertical o inclinat) que transmet la càrrega.
- **Sotapont:** element que **assegura la repartició uniforme dels esforços** que han
  d'absorbir els **puntals**, i que es col·loca **al terra**, sota els seus peus
  (`81/25#88`).
- **Capçal** o **sopanda:** la peça equivalent, però a la part **superior**, en contacte amb
  l'element apuntalat.

---

## 7. Elements de construcció verticals: pilars i murs

### 7.1. Pilars

- Element **vertical lineal** que rep les càrregues de les bigues i les baixa als fonaments.
- Treballa fonamentalment a **compressió**; el seu mode de fallada característic és el
  **vinclament** (§2.3), i pot patir **punxonament** contra el forjat (es resol amb **àbacs**).
- De formigó armat: **armadura longitudinal** + **estreps** transversals.

### 7.2. Murs de càrrega

- **Element estructural superficial** que treballa principalment a **compressió**.
- El seu **gruix** caracteritza la **capacitat resistent**.
- Acostumen a tenir **poques obertures** (cada forat interromp el pas de la càrrega i obliga
  a col·locar una **llinda**).
- El seu **gruix mínim**, en fàbrica de **maó**, és de **15 cm** (`81/19.2#78`).
- **Estabilitat** davant l'espenta lateral: augmentar el gruix, **contraforts**, **murs
  caputxins** (dos fulls lligats amb traves) i **murs de trava** perpendiculars.

> [!warning] Parany freqüent
> Els forjats que es recolzen sobre parets de càrrega **NO disposen d'àbacs**. L'**àbac** és
> el recreixement del forjat **al voltant d'un pilar**, propi de les estructures
> **reticulars**, i serveix contra el **punxonament**. Atribuir àbacs a les parets de
> càrrega és l'opció falsa de `81/24#89`.

### 7.3. Formats de la fàbrica ceràmica: el peu català

El **peu** és la unitat tradicional de gruix de les parets de fàbrica. En el **format de peu
català**, **2 peus = 3 pams**, d'on **1 peu ≈ 29–30 cm**.

| Paret | Gruix aproximat |
|---|---|
| De **mig peu** | ≈ **15 cm** |
| De **peu** | ≈ **30 cm** |
| De **peu i mig** | ≈ **45 cm** |
| De **dos peus** | ≈ **60 cm** |

> [!tip] Clau d'examen
> Una **paret de peu i mig** en format de peu català fa **uns 45 cm** (`81/21#85`). El
> sistema encaixa amb el gruix mínim del §7.2: **mig peu ≈ 15 cm**.

---

## 8. Elements de construcció horitzontals: forjats, bigues, arcs i voltes

El **forjat** és el pla horitzontal que separa plantes; recull la sobrecàrrega d'ús i la
porta a bigues, murs o pilars. Treballa a **flexió**.

- **Jàssera:** biga **principal**, de gran secció, que rep altres bigues.
- **Bigueta:** biga **secundària**, la que forma el forjat unidireccional.
- **Cèrcol:** biga **perimetral** que lliga i trava el forjat en tot el seu contorn.

### 8.1. Forjats unidireccionals

Transmeten la càrrega en **una sola direcció**, a través de **nervis o biguetes**.

- **Biguetes i revoltons:** biguetes (de formigó, acer o fusta) amb peces d'entrebigat
  (revoltons) i una **capa de compressió** de formigó amb **malla electrosoldada** a sobre.
- **Plaques prefabricades autoresistents:** **prelloses**, **lloses alveolars** (pretesades,
  amb alvèols longitudinals), lloses nervades.
- **Forjat col·laborant:** xapa d'acer grecada que fa d'**encofrat i d'armadura** alhora,
  amb el formigó abocat a sobre.

### 8.2. Forjats bidireccionals

Transmeten la càrrega en **dues direccions**; s'executen en **formigó armat in situ**.

- **Reticular:** malla de nervis perpendiculars amb **cassetons** (alleugeridors) entre
  ells; al voltant dels pilars els cassetons desapareixen i es forma l'**àbac**, massís,
  contra el **punxonament**.
- **Llosa massissa:** placa contínua de formigó armat; admet grans càrregues i formes
  irregulars.

### 8.3. Arcs i voltes

Treballen a **compressió** i traslladen als suports una **empenta** amb component
**horitzontal** (tant més gran com més **rebaixat** és l'arc).

- **Dovella:** cadascuna de les peces (trapezoïdals) de l'arc · **clau:** la dovella
  **central** · **contraclau:** les dovelles immediatament contigües a la clau ·
  **coixí** o **salmer:** les dovelles d'**arrencada**.
- **Intradós:** superfície **interior** (còncava) · **extradós:** l'**exterior**.
- **Cindri** (o **cintra**): encofrat auxiliar corbat sobre el qual es basteix l'arc o la
  volta; es retira **quan la clau ja està col·locada** i la peça s'aguanta sola.
- **Volta a la catalana** (volta de maó de pla): es basteix amb **maons col·locats de pla**,
  en diverses gruixes; la **primera capa** es pren amb **guix** (algeps), que adorm de
  pressa i permet treballar **sense cindri**, i les següents amb morter. És un element
  estructural que treballa **a compressió**, sense armadura ni alleugeridors — d'aquí
  l'**escala amb volta a la catalana** (`81/25#53`).

---

## 9. Estructura: sistemes estructurals de l'edifici

Un cop es coneixen els elements, el **sistema** és la manera com es combinen per baixar la
càrrega fins als fonaments.

| Sistema | Forjat | Trets |
|---|---|---|
| **Murari** (murs de càrrega) | Unidireccional | Els murs porten la càrrega; poques plantes; poques obertures |
| **Porticat** | Unidireccional | El més usat. **Pòrtic = 2 pilars + 1 jàssera**. **Va** (o vano) = distància entre pilars d'un pòrtic; **crugia** = distància entre pòrtics. Les parets **no** són estructurals |
| **Reticular** | Bidireccional | Sense jàsseres: el forjat descarrega directament als pilars mitjançant **àbacs**; llums més grans |
| **Espacial** o tridimensional | — | Les barres treballen en les **tres** dimensions |
| **Mixt** | — | Combinació (p. ex. murs de càrrega + pòrtics) |

**D'on surt el pòrtic:** l'estructura porticada neix de **substituir uns elements «extensos»
de caràcter superficial** (els murs) **per conjunts d'elements «lineals»** —bigues i pilars—
disposats en **plans paral·lels**. La càrrega passa de la **bigueta o placa** a les **bigues**,
d'aquestes als **pilars** i finalment als **fonaments** (`81/21#101`).

> [!tip] Clau d'examen
> En un sistema **porticat**, les parets **no** són estructurals: l'**envà** és un element de
> **compartimentació**, mai estructural (`81/19.2#36`).

**La «casa de cos»** — sistema tradicional català de **murs de càrrega**:

- **Dues parets mitgeres de càrrega, paral·leles** (i, sovint, una de central).
- **Regularitat** en la distribució interior (crugies repetides).
- **Traves** a les façanes i a l'escala interior.
- Els **sostres carreguen en UNA sola direcció**, recolzant-se sobre les mitgeres.

> [!tip] Clau d'examen
> La característica que **NO** correspon a la casa de cos és *«sostres carregant en diverses
> direccions per travar-se»*: hi són **unidireccionals** (`81/21#82`).

---

## 10. Tancaments i façanes

La **façana** és el tancament exterior vertical: separa l'interior del clima. Els
**revestiments** (pintura, arrebossat) no compten com a capes.

| Solució | Descripció |
|---|---|
| **Massissa o d'un sol full** | Un únic full resistent (pedra, **tapial**, maó massís, termoargila) |
| **Amb extradossat interior** | Full exterior de fàbrica (**gero**), que pot anar revestit o aplacat de pedra o ceràmica i **pot ser de càrrega o no**, i un **envà interior** d'obra amb l'**aïllament a la cambra** |
| **Ventilada** | Full exterior separat per una **cambra d'aire ventilada** (efecte xemeneia) que evacua humitat i calor; evita **ponts tèrmics** |
| **Mur cortina** | **Façana lleugera**, majoritàriament de **vidre**, suportada per una **subestructura metàl·lica autoportant** que **se subjecta a** l'estructura de l'edifici |
| **Prefabricada** | Panells (lleugers sobre muntants, o pesants autoportants) |
| **SATE** (abrigada) | Aïllament continu **per l'exterior**; suprimeix ponts tèrmics; molt usat en rehabilitació |

> [!tip] Clau d'examen
> - **Mur cortina** (`81/19.1#29`): la subestructura és **autoportant** i **es penja de**
>   l'estructura de l'edifici — **NO forma part de l'estructura portant**. Aquesta és
>   exactament la diferència amb el distractor.
> - La descripció *«paret de gero… i envà interior d'obra amb un aïllament situat a la
>   cambra interior»* és una **façana amb extradossat interior**, no una ventilada ni una
>   massissa (`81/21#36`).

**Altres tancaments:** **envà** (partició interior, no estructural) · **mitgera** (paret de
contacte amb l'edifici veí) · **testera** (façana lateral cega) · **envà pluvial** (protecció
provisional d'una mitgera vista).

**Obertures:** la **llinda** o **dintell** salva el forat per dalt; els **brancals** en són
els costats verticals; l'**ampit** el remat inferior (l'ampit d'una finestra).

---

## 11. Cobertes

És la part superior i **més exposada** de l'edifici. Segons el **pendent**:

| Coberta | Pendent | Estanquitat |
|---|---|---|
| **Plana** | **1 % – 5 %** | **Làmina impermeabilitzant contínua** |
| **Inclinada** | Per sobre del **5 %** | Per **solapament** de les peces (teula, pissarra, xapa); com més petita la peça, més pendent cal |

- **Segons l'ús:** **transitables** (terrats, amb paviment) o **no transitables** (acabat de
  graves o de teula, accessibles només per manteniment).
- **Segons l'ordre de capes:** **tradicional** (aïllament **sota** la impermeabilització) o
  **invertida** (aïllament **sobre** la impermeabilització, que queda protegida).

> [!tip] Clau d'examen
> Una **coberta plana transitable** té un pendent **mínim de l'1 % i màxim del 5 %**
> (`81/19.1#30`). El pendent **0 %** no existeix: sempre cal evacuar l'aigua.

**Elements d'una coberta:**

| Element | Què és |
|---|---|
| **Carener** | Línia **superior** on es troben dos vessants: aresta **convexa** |
| **Aiguafons** (o llima fonera) | Línia d'intersecció de dos vessants que s'ajunten formant un angle **còncau**; hi conflueix l'aigua (`81/25#68`) |
| **Cavalló** | Peça (teula) que **cobreix el carener** |
| **Minvell** | Remat de la trobada entre la coberta i un **parament vertical** (mitgera, badalot); hi mor la impermeabilització |
| **Ràfec** | Vol de la coberta més enllà de la façana |
| **Llata** | Llistó de fusta de secció petita que suporta les teules |
| **Canaló** i **baixant** | Recullen i baixen l'aigua |
| **Badalot** | Cos que sobresurt de la coberta (caixa d'escala, maquinària) |
| **Bonera** | Forat d'evacuació d'aigua d'una coberta plana |

---

## 12. Vocabulari

> **Última secció de la nota, sempre.** Recull els termes que l'examen pot preguntar
> directament i les paraules tècniques difícils del tema. Format fix (`Terme · Definició ·
> Apartat`) perquè l'**eina de vocabulari de l'app** la pugui llegir.

| Terme | Definició | Apartat |
|---|---|---|
| **Àbac** | Recreixement massís del forjat al voltant d'un pilar, contra el **punxonament** | §8.2 |
| **Ampit** | Remat **inferior** d'una obertura (ampit de finestra) | §10 |
| **Badalot** | Cos que sobresurt de la coberta (caixa d'escala, maquinària) | §11 |
| **Biga paredera** | Biga recolzada o encastada **al llarg d'un mur**, que hi reparteix la càrrega | §8 |
| **Bigueta** | Biga **secundària** que forma el forjat unidireccional | §8 |
| **Bonera** | Forat d'evacuació d'aigua d'una coberta plana | §11 |
| **Brancal** | Costat **vertical** d'una obertura | §10 |
| **Cantell** | **Alçada** de la secció d'una biga | §2.2 |
| **Capa de compressió** | Capa de formigó amb malla sobre les biguetes | §8.1 |
| **Capitell** | Peça de coronament d'un pilar o columna, sota l'àbac | §7.1 |
| **Cassetó** | Peça alleugeridora del forjat reticular | §8.2 |
| **Cèrcol** | Biga **perimetral** que lliga i trava el forjat | §8 |
| **Cindri** o **cintra** | Encofrat auxiliar **corbat** sobre el qual es basteix un arc o volta; es retira en col·locar la clau | §8.3 |
| **Clau** (de volta) | Dovella **central** de l'arc, l'última a col·locar-se | §8.3 |
| **Contraclau** | Les dovelles **immediatament contigües** a la clau | §8.3 |
| **Coixí** (o **salmer**) | Dovella d'**arrencada** de l'arc | §8.3 |
| **Contrafort** | Engruiximent que rigiditza un mur | §7.2 |
| **Crugia** | Distància entre **dos pòrtics** consecutius (o dos murs de càrrega) | §9 |
| **Dovella** | Cadascuna de les peces trapezoïdals de l'arc | §8.3 |
| **Empenta** | Reacció **horitzontal** que un arc o volta transmet als suports | §8.3 |
| **Encepat** | Massís que corona i lliga els caps d'un grup de **pilots** | §5.2 |
| **Esperes** | Barres d'armadura que sobresurten per empalmar | §5 |
| **Estrep** | Barra **transversal** que lliga l'armadura i resisteix el **tallant** | §2.2 |
| **Formigó de neteja** | Capa prèvia que anivella i protegeix l'armadura de la sabata | §5 |
| **Intradós / extradós** | Superfície **interior** (còncava) / **exterior** d'un arc o volta | §8.3 |
| **Jàssera** | Biga **principal**, de gran secció, que rep altres bigues | §8 |
| **Llata** | Llistó de fusta de secció petita que suporta les teules | §11 |
| **Llinda** o **dintell** | Element horitzontal que **salva una obertura** per dalt | §10 |
| **Minvell** | Remat de la trobada entre coberta i parament vertical | §11 |
| **Monjo** o **pendeló** | Peça **vertical** central de l'encavallada; treballa a **tracció** | §3.4 |
| **Mur caputxí** | Mur de **dos fulls** de fàbrica separats per una **cambra d'aire** i lligats amb traves | §7.2 |
| **Nan** | Tram curt de pilar entre la sabata i el forjat | §5 |
| **Pòrtic** | **2 pilars + 1 jàssera** | §9 |
| **Pont tèrmic** | Zona on es trenca la continuïtat de l'aïllament | §10 |
| **Sotapont** | Element que reparteix uniformement els esforços **als peus dels puntals**, col·locat a terra | §6 |
| **Tacó** | Ressalt inferior d'un mur de contenció, contra el **lliscament** | §6 |
| **Tapial** | Mur de **terra compactada** dins d'un encofrat (tàpia) | §10 |
| **Tornapunta** | Barra **diagonal** que escurça la llum d'un parell (encavallada) o rigiditza un suport | §3.4 |
| **Va** o **vano** | Distància entre **dos pilars** consecutius d'un pòrtic | §9 |
| **Voladís** o **mènsula** | Biga encastada per un extrem i **lliure** per l'altre | §2.2 |

> [!warning] Dos termes que no són sinònims
> La **biga paredera** és una biga **horitzontal** que descansa al llarg d'un **mur**; el
> **tornapunta** és una barra **diagonal** que treballa a **compressió**. Comparteixen l'ús
> en estructures de fusta, però ni la posició ni la funció coincideixen.

---

Relacionat: [[T24_Construccio_I|T24 — Materials de construcció]] ·
[[T22_Prevencio_incendis|T22 — Reacció i resistència al foc (R/EI)]] ·
[[T08_Fisica|T08 — Forces, moments i equilibri]]

<!--
Per a IA: aquest tema és l'ÚNICA font de veritat per generar les seves
preguntes. Cada pregunta generada ha de citar l'apartat concret d'aquí.
Frontera amb T24: la PROPIETAT del material va a T24; l'ESFORÇ i l'ELEMENT
estructural, aquí. La classificació normativa de foc (euroclasses, R/EI) va a T22.

REGISTRE DE CANVIS
2026-07-10 · Nota regenerada des de zero (bases oficials 2025 + CTE + mecànica
  d'estructures). S'elimina la dependència del PDF de l'acadèmia i el `font_pdf`.
2026-07-10 · Buits de `Temari-Buits.md` (retirat 19/07/2026) tancats: §7.3 formats de la fàbrica ceràmica i
  el peu català (81/21#85) · §3.2 estructures isostàtiques / hiperestàtiques /
  hipostàtiques i la 1a llei de Newton (81/23#91).
2026-07-10 · Afegit el que el banc pregunta i la nota anterior no deia: cantell = alçada
  de la secció (81/19.2#57) · moment flector nul a l'extrem lliure del voladís
  (81/19.2#97) · més armadura on hi ha tracció a la jàssera (81/19.1#11) · façana amb
  extradossat interior (81/21#36) · casa de cos amb sostres unidireccionals (81/21#82) ·
  mur per gravetat: fust no resistent a flexió (81/24#27) · monjo = pendeló, a tracció
  (81/23#30, 81/24#63) · les parets de càrrega NO tenen àbacs (81/24#89) · accions
  tèrmiques i vent = variables (81/23#89, 81/21#6) · volta a la catalana i aiguafons
  (hold-out 81/25#53, 81/25#68) · sotapont (hold-out 81/25#88).
2026-07-10 · Retirades les xifres d'abast dubtós que no pregunta cap examen (angles del
  bulb de pressions, % d'esponjament, graus de talús, gruixos de façana i cantells de
  forjat). Els criteris que es conserven s'ancoren al CTE (relació 8:1 superficial/profund,
  γG=1,35 i γQ=1,50, pendent 1-5% de la coberta plana).
2026-07-10 · REVISIÓ D'EN PAU aplicada. (1) Reestructurada en 2 blocs: «Com treballa una
  estructura» i «El procés constructiu», aquest darrer seguint l'ordre de l'obra
  (moviment de terres → fonaments → elements → estructura → tancaments → coberta); els
  sistemes estructurals surten de §3.3 i §7.4 i es concentren al nou §9, i cobertes se
  separa de tancaments. (2) §1.1 subclassificació completa de les accions del DB-SE-AE
  (pretesat i accions del terreny; baranes; les accidentals són només 3: sisme, incendi,
  impacte — s'elimina «explosió»). (3) §1.2 nova clau d'examen sobre els coeficients.
  (4) §2 s'obre amb la definició d'esforç i 2.1 passa a dir-se «Tipus d'esforços».
  (5) Els esforços es marquen com 4 simples + 3 compostos; per fer-ho coherent, la
  FLEXIÓ passa a simple i el PUNXONAMENT a compost (es definia com compressió+tallant).
  (6) Nou §2.4 Torsió, tot i no haver sortit encara a cap examen. (7) §5.1 distinció
  explícita per nombre de pilars: aïllada 1 · combinada 2 · correguda ≥3 o mur.
  (8) §12 vocabulari convertit en taula, amb els termes demanats (mur caputxí, tapial,
  cèrcol, minvell, llata, cindri/cintra, contraclau, coixí, brancal, ampit, biga
  paredera…). Nota: «biga paredera» i «tornapunta» NO són sinònims; s'expliquen per separat.
2026-07-10 · L'annex passa a dir-se `## 12. Vocabulari` i la columna «On» a «Apartat»:
  convenció nova d'en Pau — cada tema acaba amb una secció Vocabulari de format fix
  (`Terme · Definició · Apartat`), que alimentarà l'eina de vocabulari de l'app.
-->
