---
tema_numero: 9
bloc: 4
titol: Naturalesa del foc
font: Bases oficials 2025 (DOGC) · normativa tècnica (UNE-EN 2, NFPA 921) · coneixement tècnic
plantilla: "[[plantilla-tema]]"
estat: esborrany   # esborrany | revisat | complet
tags: [temari, bloc-4]
---

# T09 — Naturalesa del foc

> **Font:** estructura segons les **bases oficials 2025** (temari de la
> convocatòria). Contingut redactat de nou a partir de coneixement tècnic i
> normativa pública (UNE-EN 2, NFPA 921). Notes per apartats amb numeració
> pròpia per poder citar l'apartat exacte en generar preguntes.

> [!warning] Pendents de verificar (`#verificar`) — índex a `Temari-Verificacions.md` (retirat 19/07/2026)
> - **§6 — Límits d'inflamabilitat:** els valors LII/LSI per substància són
>   constants físiques estàndard; confirmar contra font autoritzada (NTP de
>   l'**INSST** / *NIOSH Pocket Guide*) abans d'usar-los en preguntes.
> - **§8.4 — Gasos de combustió:** rangs d'inflamabilitat i densitats relatives,
>   mateixa nota que §6.

## Índex

1. [[#1. Temperatura i fonts de calor|Temperatura i fonts de calor]]
2. [[#2. Transferència de la calor|Transferència de la calor]]
3. [[#3. Teoria del foc|Teoria del foc]]
4. [[#4. Elements del foc|Elements del foc]]
5. [[#5. Tipus de combustió|Tipus de combustió]]
6. [[#6. Combustions estequiomètriques i límits|Combustions estequiomètriques i límits]]
7. [[#7. Classes de foc|Classes de foc]]
8. [[#8. Productes de la combustió|Productes de la combustió]]
9. [[#9. Propagació del foc|Propagació del foc]]
10. [[#10. Fenòmens extrems|Fenòmens extrems: explosions, flashover, backdraft]]

---

## 1. Temperatura i fonts de calor

El foc és una reacció química d'**oxidació** d'una matèria combustible, amb tres
trets: és **exotèrmica** (desprèn energia), allibera **calor i llum** i genera
altres productes (CO₂, H₂O…). La seva intensitat depèn de les substàncies que hi
intervenen.

### 1.1. Calor i temperatura

- **Calor** — intercanvi d'energia entre dos cossos a **diferent temperatura**;
  sempre flueix del **cos calent al fred**. Es mesura en **joules (J)** i
  **calories (cal)**: **1 cal = 4,18 J**.
- **Temperatura** — magnitud que mesura l'**energia cinètica mitjana** de les
  molècules. Indica **si** hi haurà transmissió d'energia, no *quanta* n'hi ha
  emmagatzemada. Unitat SI: **Kelvin (K)**; també °C i °F. El **zero absolut**
  (0 K = −273 °C) és la temperatura més baixa possible: les molècules s'aturen.

Canvis d'escala:

| De → a | Fórmula |
|---|---|
| Kelvin → Celsius | °C = K − 273 |
| Celsius → Kelvin | K = °C + 273 |
| Fahrenheit → Celsius | °C = (°F − 32) · 5/9 |
| Celsius → Fahrenheit | °F = °C · 9/5 + 32 |

Referències de l'H₂O: fusió 0 °C / 273 K / 32 °F · ebullició 100 °C / 373 K / 212 °F.

### 1.2. Fonts de calor

Segons el seu origen: **tèrmiques** (flama), **mecàniques** (fregament),
**químiques** (reacció exotèrmica), **elèctriques** (curtcircuits) i **nuclears**.

### 1.3. Magnituds calorífiques

- **Capacitat calorífica** — calor per elevar **1 K** la temperatura d'un cos
  (no té en compte massa ni dimensions). SI: **J/K**.
- **Calor específica (Qe)** — calor per elevar **1 K** la temperatura d'**1 kg**
  de material; és pròpia de cada substància i del seu estat. SI: **J/(kg·K)**.
- **Calor latent** — calor per produir un **canvi d'estat** en 1 kg de
  substància **sense variar la temperatura**. SI: **J/kg**.
- **Equilibri tèrmic** — en barrejar dos cossos a diferent temperatura, la calor
  passa del calent al fred fins igualar-se: **E = m · Qe · ΔT**.

Valors de referència de la **calor específica**:

| Material | Qe (J/kg·°C) |
|---|---|
| Aigua (líquida) | 4.180 |
| Gel | 2.100 |
| Sorra | 840 |
| Ferro | 460 |
| Coure | 400 |

L'aigua líquida = **4.180 J/kg·°C = 1 cal/g·°C** (sòlida i gasosa ≈ 0,5 cal/g·°C).

**Calor latent** de l'aigua:

| Canvi d'estat | cal/g | kJ/kg |
|---|---|---|
| Fusió (sòlid → líquid) | 80 | 334 |
| Vaporització (líquid → gas) | 540 | 2.257 |

---

## 2. Transferència de la calor

La calor es propaga de tres maneres, sovint simultànies:

- **Conducció** — per **contacte directe** entre cossos a diferent temperatura;
  requereix un medi conductor. Segueix la **llei de Fourier**: el flux de calor
  és proporcional a la secció, a la diferència de temperatura i a la
  conductivitat del material. En un incendi, els elements metàl·lics
  d'estructura transmeten calor a estances allunyades.
- **Convecció** — en **fluids** (líquids i gasos) pel **moviment de la matèria**:
  el fluid calent perd densitat i puja, cedeix calor, es refreda i baixa
  (**convecció natural**); si el moviment el forcen bombes o ventiladors,
  **convecció forçada**. És la via principal de propagació ascendent del fum.
- **Radiació** — emissió d'energia en **ones electromagnètiques** des d'un cos
  calent; no necessita medi. Creix molt amb la temperatura del cos radiant i pot
  generar **focus secundaris** a gran distància.

---

## 3. Teoria del foc

La combustió és una reacció **d'oxidació-reducció (redox) exotèrmica** entre un
**combustible** i un **comburent** (habitualment O₂), per transferència
d'electrons:

- **Combustible** = agent **reductor**: s'oxida, **perd** electrons.
- **Comburent** = agent **oxidant**: es redueix, **guanya** electrons.

Segons el grau d'oxidació assolit:

- **Completa** — el combustible s'oxida al màxim (es consumeix del tot).
- **Incompleta** — no s'hi arriba; queda combustible sense cremar.
- **Estequiomètrica (teòrica)** — la quantitat exacta de comburent per al
  combustible; es consumeixen tots dos al 100%.

---

## 4. Elements del foc

Calen tres elements (**triangle del foc**) i, per mantenir-se, un quart
(**tetraedre del foc**).

### 4.1. Combustible

Substància sòlida, líquida o gasosa capaç de reaccionar amb un oxidant a partir
de certa temperatura. Punts característics:

- **Punt de vaporització/ebullició** — temperatura a què comença a emetre vapors.
- **Punt d'inflamació (flashpoint)** — temperatura mínima a què emet prou vapors
  per inflamar-se **mentre** s'hi aplica un focus; si es retira el focus, s'atura.
- **Punt d'ignició (firepoint)** — temperatura a què la combustió **es manté per
  si mateixa** sense focus extern (apareix la reacció en cadena); uns graus per
  sobre del punt d'inflamació.
- **Punt d'autoinflamació** — temperatura mínima a què el combustible, amb
  comburent present, s'inflama **espontàniament** sense focus extern.

### 4.2. Comburent

Agent oxidant que sosté la combustió reduint-se; el més comú és l'**oxigen de
l'aire**. Composició de l'aire: **N₂ 78% · O₂ 21% · gasos inerts ~1%**. Altres
comburents: halògens, peròxid d'hidrogen, nitrats, clorats, permanganats.

Segons la concentració d'O₂:

- **≤ 21%** — combustions incompletes; es genera **CO**; baixen rang
  d'inflamabilitat i velocitat.
- **> 21%** — pugen rang i velocitat (**≥ 24%**: velocitat ×2; **≥ 40%**: ×4).

### 4.3. Energia d'activació

Energia mínima que cal aportar perquè s'iniciï la combustió. Fonts d'ignició:
tèrmiques, mecàniques, elèctriques i químiques.

### 4.4. Reacció en cadena

Quart element del **tetraedre**: genera **radicals lliures** (espècies molt
reactives) que incorporen nou combustible i comburent i mantenen la combustió.

---

## 5. Tipus de combustió

### 5.1. Segons el combustible

| Combustible | Característiques |
|---|---|
| **Líquids** | Cremen en fase gasosa (es vaporitzen abans); a menor temperatura d'ebullició, més perillosos. |
| **Gasos** | Sense punt d'inflamació ni d'ignició; poden fer **deflagracions o detonacions**. |
| **Metalls** | Temperatures molt altes, reaccions violentes, extinció amb mètodes especials. |
| **Sòlids** | *Amb flama* a la superfície · *incandescents* (l'O₂ penetra pels porus) · *en pols* (molta superfície de contacte → alta velocitat, fins i tot explosions). |

**Piròlisi** — descomposició tèrmica d'un combustible (típicament sòlid) que
allibera gasos inflamables **en absència d'oxigen** (no és un canvi d'estat).
En la fusta: fins a ~100 °C s'evapora l'aigua; **200–280 °C** s'inicia la
piròlisi; cap als **500 °C** acaba i segueix combustió incandescent de la capa
carbonosa fins a ~800 °C.

### 5.2. Segons la velocitat de propagació

| | Lenta | Simple | Deflagració | Detonació |
|---|---|---|---|---|
| **Velocitat** | Inapreciable | < 1 m/s | > 1 m/s | > 340 m/s |
| **Trets** | No varia la tª ambient; sense flama | La tª ambient puja | Ones de pressió contínues | Ones de xoc; mescla ~estequiomètrica |
| **Exemples** | Oxidació del ferro | Paper cremant amb flama | Vapors inflamables | Vapors inflamables a pressió |

---

## 6. Combustions estequiomètriques i límits

Un combustible emet vapors abans d'inflamar-se; són aquests vapors els que
cremen, i només dins el **rang d'inflamabilitat**:

- **LII (límit inferior d'inflamabilitat)** — mescla més **pobra** en combustible
  que encara crema.
- **LSI (límit superior)** — mescla més **rica** que encara crema.
- **Rang d'inflamabilitat (RI)** — franja entre LII i LSI: com més ampla i com
  més alt el LSI, més perillosa la substància.
- **Mescla estequiomètrica (ME)** — concentració òptima de combustible i
  comburent; sol situar-se cap al centre del rang, amb tendència al LII.

Efecte de les variables sobre el rang:

| Variable ↑ | Rang | LII | LSI |
|---|---|---|---|
| **Temperatura** (+100 °C) | + ~16% | − ~8% | + ~8% |
| **Pressió** | Directament proporcional | Gairebé inapreciable | Augmenta força |
| **Quantitat d'O₂** | Directament proporcional | No s'afecta | Augmenta |

Valors de referència (**% en volum a l'aire**) — constants físiques estàndard:

| Substància | LII (%) | LSI (%) |
|---|---|---|
| Metà (CH₄) | ~5,0 | ~15,0 |
| Propà | ~2,1 | ~9,5 |
| Butà | ~1,8 | ~8,4 |
| Hidrogen | ~4,0 | ~75,0 |
| Acetilè | ~2,5 | ~100 |
| Monòxid de carboni (CO) | ~12,5 | ~74,0 |
| Amoníac (NH₃) | ~15,0 | ~28,0 |
| Acetona | ~2,5 | ~13,0 |
| Gasolina | ~1,4 | ~7,6 |

> ⚠️ Els valors exactes varien lleugerament segons la font. **Confirmar contra
> NTP de l'INSST o el *NIOSH Pocket Guide*** abans d'usar-los en preguntes. #verificar

---

## 7. Classes de foc

Segons el combustible que crema (**norma UNE-EN 2:1994/A1:2005**):

| Classe | Material | Exemples |
|---|---|---|
| **A** | Sòlids | Fusta, paper, plàstics |
| **B** | Líquids | Benzina, pintura |
| **C** | Gasos | Butà, propà, acetilè |
| **D** | Metalls | Sodi, potassi, magnesi |
| **F** | Olis i greixos de cuina | Fregidores |

> Els **focs amb presència de tensió elèctrica** es tracten com a classe A/B amb
> la precaució addicional del risc elèctric (no formen una classe pròpia a la norma).

---

## 8. Productes de la combustió

Depenen del combustible i del procés. Els compostos orgànics generen:

- **Combustió completa**: CO₂ + vapor d'aigua.
- **Combustió incompleta**: CO₂, aigua i molt més **monòxid de carboni (CO)**.

Els sòlids deixen a més **cendres** i residus difícils de cremar.

### 8.1. Temperatura i poder calorífic

La **calor de combustió** és l'energia alliberada per unitat de massa. Es
distingeix:

- **PCS (poder calorífic superior)** — inclou l'energia de l'aigua condensada.
- **PCI (poder calorífic inferior)** — no la inclou (allibera menys energia).

**PCS** de referència:

| Combustible | PCS (MJ/kg) |
|---|---|
| Hidrogen | 141,8 |
| Metà | 55,5 |
| Propà | 50,4 |
| Butà | 49,5 |
| Gasolina | 47,3 |
| Gasoil | 44,8 |
| Fusta | ~15 |

### 8.2. Flames

Fenomen lluminós i exotèrmic en **fase gasosa**; no es dona en totes les
combustions. Dos tipus:

- **De premescla** — combustible i comburent barrejats **abans** de cremar; flama
  d'**alta temperatura**, cònica, blavosa (fogó, bufador).
- **De difusió** — es barregen **durant** la combustió; flama de **baixa
  temperatura**, groga/taronja, oscil·lant (espelma).

Color de la flama segons el material:

| Color | Material |
|---|---|
| Daurat | Ferro |
| Violeta | Potassi |
| Blanc | Magnesi |
| Blau | Hidrocarburs |
| Verd | Bari, coure |
| Taronja | Sodi, calci |
| Vermell | Estronci, liti |

### 8.3. Fum

Segons la NFPA, el fum consta de **partícules sòlides i líquides** (sutge,
cendra), **gasos** de piròlisi/combustió i **aire** arrossegat. És el **primer
factor de risc** en un incendi (asfíxia, intoxicació; pot ser inflamable).

Color del fum segons el material:

| Color | Material |
|---|---|
| Blanc | Productes vegetals |
| Groc | Sofre, àcids |
| Gris | Fibra vegetal, cel·lulosa |
| Gris fosc | Cautxú |
| Negre | Petroli i derivats |

### 8.4. Gasos

Si no tenen un perill secundari (inflamabilitat, toxicitat, corrosivitat), els
gasos de combustió són **asfixiants** per si mateixos.

| Gas | Inflamable | Tòxic | Dens. rel.† | Origen |
|---|---|---|---|---|
| Monòxid de carboni (CO) | Sí | Sí | 0,97 | Combustions incompletes |
| Diòxid de carboni (CO₂) | No | Asfixiant | 1,5 | Combustió completa; desplaça l'O₂ |
| Àcid cianhídric (HCN) | Sí | Molt | 0,9 | Materials amb nitrogen (cautxú, plàstics) |
| Àcid sulfhídric (H₂S) | Sí | Molt | 1,2 | Matèria orgànica amb sofre |
| Diòxid de sofre (SO₂) | No | Sí | 2,2 | Materials amb sofre |
| Diòxid de nitrogen (NO₂) | No | Sí | 1,6 | Cel·lulosa, poliuretà |
| Amoníac (NH₃) | Sí | Sí | 0,6 | Llana, seda, polímers |
| Fosgen (COCl₂) | No | Molt | 3,4 | Clor, PVC |

> † Densitat relativa respecte a l'aire (aire = 1). Valors estàndard;
> **confirmar contra INSST/NIOSH** abans d'usar-los en preguntes. #verificar

---

## 9. Propagació del foc

La propagació respon als mateixos mecanismes de transmissió de la calor
(conducció, convecció, radiació). En **incendis forestals** hi intervenen tres
variables: **relleu**, **meteorologia** i **vegetació**.

El Cos de Bombers empra una adaptació del **Campbell Prediction System (CPS)**,
amb tres factors:

- **Pendent** — el front que ascendeix acosta el combustible a la flama i guanya
  velocitat i intensitat.
- **Vent** — empeny el front, oxigena i asseca el combustible.
- **Orientació solar** — el combustible més irradiat està més sec i inflamable.

**Alineació de factors**: plena (3/3), mitja (2/3), baixa (1/3) o fora
d'alineació (0/3).

Focs forestals **segons la propagació**: **de vent** (el vent marca la direcció;
alta velocitat), **topogràfics** (mana el relleu) i **convectius** (gran
inestabilitat atmosfèrica, efecte xemeneia i focus secundaris).

Focs **segons l'estrat de vegetació**: **de subsol** (arrels i matèria orgànica;
lent, sense flama), **de superfície** (propaga ràpid) i **de capçades** (parts
altes; molt influïts pel vent: passiu, actiu, antorxeig).

---

## 10. Fenòmens extrems

Una **explosió** és una expansió violenta i ràpida d'un sistema d'energia, amb
alliberament d'energia **calòrica, lumínica i sonora** i, en general, una ona
expansiva. Dos tipus:

- **Física** — canvis bruscos de pressió/temperatura que trenquen el recipient
  (ex.: **BLEVE**).
- **Química** — reaccions violentes de gasos, vapors o pols (**deflagració** o
  **detonació**; ex.: flashover, backdraft).

### 10.1. Flashover

Fase transitòria d'un incendi d'interior on les superfícies exposades a la
radiació assoleixen la **temperatura d'inflamació gairebé simultàniament** i
l'incendi es **generalitza** a tot el recinte.

- **Condicions**: càrrega de combustible suficient (coixí de gasos calents) i
  proporció d'O₂ adequada (ventilació suficient).
- **Indicadors**: final de la fase de creixement, coixí de gasos dens i fosc,
  temperatures molt altes. La ventilació dels bombers en accedir pot precipitar-lo.

### 10.2. Backdraft

**Deflagració** per entrada **sobtada d'aire** en un espai confinat amb productes
de combustió incompleta i falta d'O₂.

- **Procés**: en consumir-se l'O₂ desapareixen les flames, però els combustibles
  calents segueixen emetent gasos inflamables; una obertura sobtada aporta
  comburent, la mescla entra en rang i **es reactiva violentament**.
- **Indicadors**: recinte infraventilat, **pulsacions** (sembla "respirar"),
  coixí de gasos dens amb tons ataronjats.
- **Flashover vs backdraft**: el flashover creix **gradualment**; el backdraft és
  **sobtat** (deflagració).

### 10.3. BLEVE

*Boiling Liquid Expanding Vapor Explosion* — vaporització **sobtada i violenta**
d'un líquid o gas liquat a pressió, en un recipient tancat hermèticament que es
trenca. És un fenomen **físic** (canvi d'estat), no químic.

- **Condicions**: substància en fase líquida o gas liquat (un sòlid o un gas no
  fan BLEVE) i recipient tancat; **no** cal incendi previ. Si la substància és
  inflamable, es forma una **bola de foc**.
- **Conseqüències**: sobrepressió, projecció de fragments i radiació tèrmica.

---

<!--
Per a IA: aquest tema és l'ÚNICA font de veritat per generar les seves
preguntes. Cada pregunta generada ha de citar l'apartat concret d'aquí.
Estructura basada en les bases oficials 2025; contingut redactat de nou.
-->
