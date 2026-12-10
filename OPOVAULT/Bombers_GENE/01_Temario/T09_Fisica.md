---
tema: 9
titol: Física
bloc: "C · Foc i ciències"
font: "[[Tema-09-MAN.GRAL.003.pdf]]"
font_codi: MAN.GRAL.003 (V.1, 2026)
estat: revisat
revisat: "2026-07-27 (V1 ✅ Pau — reproducció del manual oficial; cobertura de bases verificada)"
preguntes: "[[P09_Fisica]]"
generat: 2026-07-17 (des del manual oficial New)
manual_versio: "01"
manual_data_versio: 2026-02-01
manual_canvis: Redacció inicial del document
fidelitat: molt alta (text complet del manual; només netejat d'artefactes d'extracció i fórmules reconstruïdes)
---

| | Significat |
|:--:|---|
| 🔴 | Alt rendiment: això cau |
| ⚠️ | Parany / matís que enganya |
| 🔑 | Clau d'examen (amb ID) |
| ⚖️ | Discrepància entre fonts |
| 🔥 | Definició estrella |

# T9 · Física

> Reproducció **completa** del manual operatiu **MAN.GRAL.003** (Versió 01,
> 01/02/2026): tot el text, exemples inclosos. Només s'han netejat els artefactes
> d'extracció i reconstruït les fórmules (el text extret les distorsiona).
> Font: [[Tema-09-MAN.GRAL.003.pdf]].

## Índex
1. [[#1. Introducció]]
    - [[#1.1. Objectiu del manual]]
2. [[#2. Magnituds i unitats]]
    - [[#2.1. Magnituds fonamentals]]
    - [[#2.2. Magnituds derivades]]
    - [[#2.3. Altres unitats comunes i equivalències]]
    - [[#2.4. Multiplicadors i divisors (prefixos del SI)]]
    - [[#2.5. Conversió d'unitats]]
    - [[#2.6. Escalars vs vectors]]
3. [[#3. Geometria i trigonometria]]
    - [[#3.1. Càlcul d'àrees i volums]]
    - [[#3.2. Teorema de Pitàgores]]
    - [[#3.3. Trigonometria bàsica]]
4. [[#4. Mecànica clàssica]]
    - [[#4.1. Cinemàtica]]
    - [[#4.2. Dinàmica]]
    - [[#4.3. Estàtica]]
    - [[#4.4. Treball, energia i potència]]
5. [[#5. Màquines simples]]
    - [[#5.1. Palanques]]
    - [[#5.2. Pla inclinat]]
    - [[#5.3. Torn]]
    - [[#5.4. Politges (polispast)]]

*Seccions complementàries (no numerades, derivades o alienes al manual):*
- [[#Fórmules i xifres clau]] · [[#Vocabulari]] · [[#Annex]]

## 1. Introducció
La física és la ciència que estudia les propietats de la matèria, l'energia i les seves interaccions. El seu objectiu és entendre el funcionament de l'Univers a gran i petita escala. Els seus camps d'estudi són amplis i variats:
- **Mecànica:** analitza el moviment, les forces i l'energia.
- **Termodinàmica:** estudia la calor i els seus efectes.
- **Electromagnetisme:** descriu la interacció entre camps elèctrics i magnètics.
- **Física nuclear i quàntica:** s'endinsa en el món de l'àtom i les partícules.

### 1.1. Objectiu del manual
Alguns d'aquests camps de la física es tracten en altres manuals, i altres s'escapen del seu abast. En aquest manual, ens centrarem en la **mecànica clàssica**, una branca fonamental de la física que descriu el moviment dels objectes i les forces que els afecten (sense entrar en els efectes de la relativitat ni la mecànica quàntica). Aquesta base teòrica ens permetrà entendre el funcionament d'eines, màquines i sistemes que utilitzem quotidianament els bombers.

## 2. Magnituds i unitats
Una **magnitud** és qualsevol propietat d'un cos o fenomen que es pot mesurar, com la massa o la distància. Una **unitat** és la mesura que utilitzem per a aquesta magnitud.

### 2.1. Magnituds fonamentals
A l'hora de treballar i entendre's amb gairebé tot el món, es fa servir el mateix sistema de mesura. En el **Sistema Internacional (SI)**, que és el que utilitza la ciència i la majoria de llocs del món, hi ha **7 unitats fonamentals**, que serveixen com a base per definir totes les altres magnituds (derivades):

| Magnitud fonamental | Símbol magnitud | Unitat del SI | Símbol unitat |
|---|---|---|---|
| Longitud | l | metre | m |
| Massa | m | quilogram | kg |
| Temps | t | segon | s |
| Temperatura | T | kelvin | K |
| Intensitat de corrent | I | ampere | A |
| Quantitat de substància | n | mol | mol |
| Intensitat lluminosa | Iv | candela | cd |

D'aquestes, les **3 primeres (longitud, massa i temps)** són les fonamentals de la mecànica clàssica.

### 2.2. Magnituds derivades
Les magnituds derivades són aquelles que s'obtenen combinant les magnituds fonamentals. Aquestes són les més utilitzades per descriure el moviment, les forces i l'energia dels sistemes físics. Les més comunes són:

| Magnitud derivada | Símbol magnitud | Unitat del SI | Símbol unitat |
|---|---|---|---|
| Superfície o àrea | S o A | metre quadrat | m² |
| Volum | V | metre cúbic | m³ |
| Velocitat | v | metre per segon | m/s |
| Acceleració | a | metre per segon quadrat | m/s² |
| Força | F | newton | N |
| Pressió | P | pascal | Pa |
| Treball | W | joule | J |
| Energia | E | joule | J |
| Potència | P | watt | W |
| Angles | α, β | radiants | rad |

Per convenció, el nom de la unitat sempre s'escriu en **minúscula** (per exemple, newton, joule), mentre que el seu símbol s'escriu amb **majúscula si la unitat deu el seu nom a un personatge històric** (per exemple, N de Newton, J de Joule). Per a la resta d'unitats, el símbol s'escriu en minúscula (per exemple, m de metre, s de segon).

### 2.3. Altres unitats comunes i equivalències
Hi ha altres unitats que no són del SI però que estan molt interioritzades i són d'ús molt habitual, per exemple:

| Magnitud | Unitat | Símbol | Equivalència |
|---|---|---|---|
| Temps | minut | min | 1 min = 60 s |
| | hora | h | 1 h = 3.600 s |
| Temperatura | grau Celsius | °C | T(K) = T(°C) + 273 |
| Superfície | hectàrea | ha | 1 ha = 10.000 m² |
| Volum | litre | l o L | 1 L = 0,001 m³ = 1.000 cm³ |
| Velocitat | quilòmetres per hora | km/h | 1 m/s = 3,6 km/h |
| Pressió | bars | bar | 1 bar = 100.000 Pa |
| | quilogram per centímetre quadrat | kg/cm² | 1,02 kg/cm² = 1 bar |
| | metres de columna d'aigua | mca (mH₂O) | 10,2 mca = 1 bar |
| Força | quilogram de força | kgf | 1 kgf = 9,8 N |
| Potència | cavall de vapor | CV | 1 CV = 735,5 W |
| Angle | grau sexagesimal | ° | 1 rad = 57,3° |
| Velocitat angular | revolucions per minut | rpm | 1 rad/s = 9,55 rpm |

A la pràctica es fa l'equivalència aproximada d'**1 bar ≈ 1 kg/cm² ≈ 10 mca**.

Quan es parla de força, col·loquialment es fan servir quilograms (kg) que és una unitat de massa. Estrictament hauríem de dir **quilograms de força (kgf)**, que és la força amb què atrau la gravetat a la Terra un quilogram de massa. A la pràctica es diu quilogram a seques i es fa l'equivalència aproximada d'**1 kgf ≈ 10 N**.

Els anglosaxons fan servir les seves unitats fora del SI, com les polzades (*inches*), les lliures per polzada quadrada (*psi*), els peus (*feet*), les milles (*mi*), graus fahrenheit (°F), galons per minut (*gpm*), etc. Aquestes unitats són d'ús habitual en països com els Estats Units i el Regne Unit, i ens les podem trobar en catàlegs i documentació tècnica.

### 2.4. Multiplicadors i divisors (prefixos del SI)
Per treballar amb unitats, sovint ens trobem amb valors molt grans o molt petits, i s'han de manejar moltes xifres. Els prefixos del Sistema Internacional ens ajuden a simplificar aquests números. S'afegeixen al principi de la unitat per indicar que s'ha de multiplicar o dividir per una potència de 10.

| | Prefix | Símbol | Factor de multiplicació |
|---|---|---|---|
| Multiplicadors | Giga | G | 1.000.000.000 (×10⁹) |
| | Mega | M | 1.000.000 (×10⁶) |
| | Kilo | k | 1.000 (×10³) |
| | Hecto | h | 100 (×10²) |
| | Deca | da | 10 (×10¹) |
| Divisors | deci | d | 0,1 (×10⁻¹) |
| | centi | c | 0,01 (×10⁻²) |
| | mili | m | 0,001 (×10⁻³) |
| | micro | μ | 0,000001 (×10⁻⁶) |
| | nano | n | 0,000000001 (×10⁻⁹) |

Exemples d'ús:
- Kilòmetre (km): 1 km = 1×1.000 m = 1.000 m
- Centímetre (cm): 1 cm = 1×0,01 m = 0,01 m
- Mil·lilitre (mL): 1 mL = 1×0,001 L = 0,001 L
- Megawatt (MW): 1 MW = 1×1.000.000 W = 1.000.000 W = 1.000 kW
- Decanewton (daN): 1 daN = 1×10 N = 10 N ≈ 1 kgf

### 2.5. Conversió d'unitats
La conversió d'unitats és el procés de transformar el valor d'una magnitud d'una unitat de mesura a una altra. Aquesta habilitat és essencial per assegurar que tots els càlculs i comunicacions es facin de manera coherent i precisa.

En l'aplicació de qualsevol fórmula física, **no es poden barrejar unitats**. Totes les magnituds han de ser en unitats coherents entre si. Per exemple, si la distància és en metres (m) i el temps en segons (s), la velocitat ha de ser en metres per segon (m/s). Si es fa servir el Sistema Internacional (SI), s'eviten errors comuns.

Per realitzar una conversió, fem servir el **factor de conversió**, que és un quocient o fracció que equival a 1: el que hi ha al numerador és igual al que hi ha al denominador però expressat en una altra unitat o múltiple. Per exemple, sabem que 1 metre equival a 100 centímetres; per tant, el factor de conversió pot ser 100 cm / 1 m o bé 1 m / 100 cm.

Per convertir una unitat, hem de multiplicar el valor original pels factors de conversió de manera que la unitat que volem eliminar quedi al denominador i la unitat resultant al numerador. Els termes iguals que queden al numerador i al denominador s'eliminen mútuament. Exemples pràctics:
- **Convertir 5 km a metres:** sabem que 1 km = 1.000 m → 5 km · (1.000 m / 1 km) = 5·1.000 m = 5.000 m.
- **Convertir 36 km/h a m/s:** apliquem diversos factors de conversió que coneixem fins a aconseguir les unitats que ens interessen.

### 2.6. Escalars vs vectors
Per descriure completament una magnitud física, de vegades no n'hi ha prou amb el seu valor numèric. Les magnituds es classifiquen en dos tipus: escalars i vectorials.

#### 2.6.1. Magnituds escalars
Una magnitud escalar es defineix completament amb un número i la unitat corresponent. Només tenen un valor o **mòdul**. No tenen ni direcció ni sentit. Per exemple: la massa d'un objecte (10 kg), la temperatura de l'ambient (25 °C), el temps transcorregut (30 s), el volum d'un dipòsit (3.500 L).

#### 2.6.2. Magnituds vectorials
Una magnitud vectorial requereix més informació per ser definida. A més del seu valor (o mòdul), també tenen una **direcció i un sentit**. La força és un exemple perfecte: no és el mateix aplicar una força de 10 N cap a l'esquerra que cap a la dreta, no és el mateix empènyer un cotxe cap endavant que de costat. Per exemple: la força (10 N amb una inclinació de 30°), la velocitat (100 km/h cap a l'est).

#### 2.6.3. Representació de vectors
Els vectors es representen gràficament amb una fletxa. Les parts que la formen representen els seus elements:
- **Mòdul** (magnitud, valor o intensitat): la longitud de la fletxa representa el valor numèric de la magnitud. Com més gran és la força, més llarga és la fletxa.
- **Direcció:** la línia sobre la qual actua la fletxa (horitzontal, vertical, nord-sud...).
- **Sentit:** la punta de la fletxa indica cap a on es dirigeix la força (cap a la dreta, nord...).
- **Punt d'aplicació:** l'origen de la fletxa indica el lloc exacte on s'aplica la magnitud.

Els vectors també els podem representar **analíticament** mitjançant les seves components (x, y, z) referenciades en un sistema de coordenades cartesià; així és més senzill establir equacions i fer càlculs aritmètics.

#### 2.6.4. Força i parell de forces
Com hem vist, la força és una magnitud vectorial, ja que es defineix pel seu mòdul, direcció, sentit i punt d'aplicació.

Una **força** és qualsevol acció que pot canviar l'estat de moviment d'un objecte, és a dir, posar-lo en moviment si està aturat, aturar-lo si es mou, o canviar-ne la direcció i la velocitat. Una força també pot provocar una **deformació** en un objecte. El seu efecte principal és la **translació** de l'objecte en la direcció en què s'aplica. La força es representa amb un vector i la lletra **F**, es mesura en **newtons (N)**, i es pot exercir per contacte o a distància (la força de la gravetat, el magnetisme). Sovint, per analitzar i fer càlculs, és útil **descompondre** el vector força en les seves components, Fx i Fy, sobre uns eixos cartesians. Les components són dues forces perpendiculars que produeixen el mateix efecte que la força F.

Un **parell de forces** és un sistema de dues forces iguals en mòdul i direcció, però de sentit contrari, que actuen sobre un mateix objecte en punts d'aplicació diferents. Aquestes dues forces tenen un efecte de **rotació, però no de translació**. El parell de forces o **moment de força** es representa amb una fletxa circular (indicant el sentit de gir) i les lletres **M o T** (de *torque* en anglès). Es mesura en **newton-metre (Nm)**, i es calcula multiplicant el valor d'una de les forces per la distància que separa els seus punts d'aplicació. El seu efecte és crucial per a l'ús d'eines com les claus angleses o per entendre el funcionament d'una palanca. Per exemple, quan girem el volant d'un cotxe estem aplicant un parell de forces; el motor d'un vehicle transmet un parell de forces a les rodes a través de la transmissió per fer-les girar; les sabates de fre per frenar; els pedals de la bicicleta...

> 📄 *El manual inclou figures de representació de vectors i del parell de forces (pàg. 9–10) no recollides en el text.*

## 3. Geometria i trigonometria
La geometria i la trigonometria són branques de les matemàtiques que, tot i no ser física en si mateixes, són eines fonamentals per a la física. Ens permeten analitzar les formes dels objectes, calcular distàncies, àrees i volums, i entendre les relacions entre angles i costats, eines imprescindibles per a moltes tasques.

### 3.1. Càlcul d'àrees i volums
El coneixement de les fórmules per a figures geomètriques bàsiques ens permet fer càlculs ràpids i estimar quantitats de materials, espais o pesos. En el cas de figures o polígons més complexos, sovint es poden descompondre en formes més simples (com rectangles i triangles) per calcular-ne la superfície total, per unió o sostracció.

*Exemple pràctic:* per estimar el pes de l'aigua en un dipòsit de base rectangular d'1 m per 2 m de costat i 1,5 m d'alt, primer calculem el volum: V = 1·2·1,5 = 3 m³. Sabent que la densitat de l'aigua és de 1.000 kg/m³, el pes de l'aigua serà de 3·1.000 = 3.000 kg.

**Àrees de figures planes (2D):**

| Figura | Àrea |
|---|---|
| Quadrat | l² (costat²) |
| Rectangle | b · h (base · alçada) |
| Triangle | (b · h) / 2 |
| Paral·lelogram | b · h |
| Trapezi | ((B + b) / 2) · h |
| Rombe | (D · d) / 2 (diagonals) |
| Cercle | π · r² |

**Volums de cossos geomètrics (3D):**

| Cos | Volum |
|---|---|
| Cub | l³ (aresta³) |
| Ortoedre (paral·lelepípede) | a · b · c |
| Prisma | Àrea_base · h |
| Cilindre | π · r² · h |
| Piràmide | (Àrea_base · h) / 3 |
| Con | (π · r² · h) / 3 |
| Esfera | (4/3) · π · r³ |

*(Fórmules estàndard; el manual les presenta en format d'imatge a les pàg. 11–12.)*

### 3.2. Teorema de Pitàgores
El teorema de Pitàgores és una de les eines més poderoses de la geometria. S'aplica **només a triangles rectangles** (aquells que tenen un angle de 90°). El teorema estableix que el quadrat de la **hipotenusa** (el costat més llarg del triangle, c) és igual a la suma dels quadrats dels altres dos costats (els **catets**, a i b): **c² = a² + b²**. És la base de molts càlculs, ja que figures més complexes i polígons es poden descompondre i projectar en triangles rectangles per facilitar la resolució.

*Exemple pràctic:* per arribar a una finestra situada a 6 m d'alçada, si la base de l'escala ha d'estar a 3 m de la paret, en tenim prou amb una escala extensible de màxim 7 m de llarg? Fem servir el teorema: l² = h² + b² = 6² + 3² = 36 + 9 = 45 → l = √45 ≈ 6,7 m. Sí, amb l'escala extensible de 7 m hi arribarem.

Una altra aplicació molt útil és la **regla del 3-4-5**, que permet construir o verificar un angle recte amb gran precisió. Si un triangle té costats amb una proporció de 3, 4 i 5, o qualsevol dels seus múltiples (6-8-10, 9-12-15, etc. — triangles semblants), sabem que l'angle oposat al costat més llarg (la hipotenusa) serà exactament de **90°**.

### 3.3. Trigonometria bàsica
La trigonometria s'ocupa de les relacions entre els costats i els angles dels triangles. Les funcions bàsiques són el **sinus (sin)**, el **cosinus (cos)** i la **tangent (tan)**. Ens permeten calcular angles o costats de triangles rectangles quan no els podem mesurar directament. Per a la majoria de càlculs haurem de fer servir una calculadora, però hi ha alguns angles que es poden recordar fàcilment, com els de 30°, 45° i 60°:

| Angle | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin α | 0 | √1/2 = 0,5 | √2/2 ≈ 0,7 | √3/2 = 0,866 | 1 |
| cos α | 1 | √3/2 = 0,866 | √2/2 ≈ 0,7 | √1/2 = 0,5 | 0 |
| tan α | 0 | √3/3 ≈ 0,57 | 1 | √3 ≈ 1,7 | ∞ |

*Exemple pràctic (autoescala):* una autoescala de bombers té el braç de 30 metres de llarg i està situada amb un angle de 60° respecte al terra horitzontal. A quina alçada arribarem i a quina distància de la façana l'hem de situar?
1. **Alçada (costat oposat):** utilitzem el sinus, que relaciona el costat oposat (alçada) amb la hipotenusa (braç). sin(60°) = alçada/30 → alçada = 30·sin(60°) = 30·0,866 ≈ 26 m.
2. **Distància a la façana (costat adjacent):** utilitzem el cosinus, que relaciona el costat adjacent (distància) amb la hipotenusa. cos(60°) = distància/30 → distància = 30·cos(60°) = 30·0,5 = 15 m.

## 4. Mecànica clàssica
La mecànica clàssica és la branca de la física que descriu el moviment dels cossos, les forces que actuen sobre ells i l'energia. Les seves bases es troben en les lleis que va formular **Isaac Newton** al segle XVII, que han permès entendre i predir el comportament d'objectes des de l'escala macroscòpica fins a la planetària.

### 4.1. Cinemàtica
La cinemàtica estudia el moviment d'un cos **sense tenir en compte les causes (forces)** que el provoquen. Es centra a descriure com es mou.

#### 4.1.1. Conceptes bàsics
- **Posició (x):** la ubicació en l'espai d'un objecte en un instant de temps concret. En qualsevol moviment sempre hi ha una posició inicial i una final.
- **Temps (t):** la durada del moviment, entre l'instant d'inici i el final.
- **Distància (d):** la distància recorreguda entre la posició inicial i la final.
- **Velocitat (v):** la rapidesa del canvi de posició, com de ràpid varia de posició.
- **Acceleració (a):** indicador de com canvia la velocitat. Una acceleració gran vol dir que la velocitat augmenta ràpidament a cada instant.

Per simplificar-ne l'estudi es fan servir models com el Moviment Rectilini Uniforme (MRU) i el Moviment Uniformement Accelerat (MUA):

#### 4.1.2. Moviment Rectilini Uniforme (MRU)
És el model més senzill: un cos es mou en línia recta a **velocitat constant**, és a dir ni accelera ni desaccelera (a = 0). Fórmula bàsica i derivades:
- v = d/t = (xf − xi)/t
- xf = xi + v·t

*Exemple:* entre Barcelona i Girona hi ha 100 km. Un cotxe amb el control de creuer a 120 km/h tota l'estona: quan trigarà a arribar? t = 100 km / 120 km/h = 0,83 h → 0,83 h · (60 min / 1 h) = 50 min. I si un camió triga 1 h 15 min (1,25 h), a quina velocitat va? v = 100 km / 1,25 h = 80 km/h.

#### 4.1.3. Moviment Uniformement Accelerat (MUA)
Un cos experimenta una **acceleració constant**; la velocitat canvia de manera uniforme. Fórmula bàsica i derivades:
- a = Δv/t = (vf − vi)/t
- vf = vi + a·t
- d = vi·t + ½·a·t²
- vf² = vi² + 2·a·d

*(La gravetat és una acceleració constant: g = 9,8 m/s².)*

*Exemple 1:* un vehicle circula a 72 km/h i frena amb una desacceleració de −5 m/s² (negatiu perquè va en sentit contrari al moviment). Quant triga a aturar-se i quina distància recorre? vi = 72 km/h = 20 m/s; vf = 0. t = (vf − vi)/a = (0 − 20)/(−5) = 4 s. d = (vf² − vi²)/(2·a) = (0 − 400)/(−10) = 40 m; o bé d = vi·t + ½·a·t² = 20·4 + ½·(−5)·4² = 80 − 40 = 40 m.

*Exemple 2:* a un bomber li cau el martell des de 20 m. A quina velocitat arribarà a terra? (g = 9,8 m/s², vi = 0). vf² = vi² + 2·a·d = 0 + 2·9,8·20 = 392 → vf = √392 ≈ 19,8 m/s ≈ 71 km/h. *(Recordar que les unitats han de ser coherents: no es poden barrejar m, km/h i m/s².)*

#### 4.1.4. Velocitat mitjana
Si hi ha acceleració, la velocitat varia amb el temps. La velocitat mitjana és aquella velocitat que, si fos constant, faria recórrer la mateixa distància en el mateix temps: vm = d/t = (vi + vf)/2.

#### 4.1.5. Moviment circular
Als models anteriors hem suposat moviment en línia recta, però en el món real després d'una recta ve una corba. En el moviment circular es mou per una trajectòria circular de radi constant; pot ser **uniforme** (velocitat constant, a = 0) o **uniformement accelerat** (velocitat variable, acceleració constant). Exemples: la pala del rotor d'un helicòpter, un camió fent una rotonda. Magnituds pròpies:
- **Velocitat angular (ω):** indica la rapidesa amb què l'objecte gira. En un gir complet recorre 360° (o 2π radiants). ω = angle recorregut (rad) / temps (s).
- **Acceleració angular (α):** indica com canvia la velocitat angular al llarg del temps; existeix només en el moviment circular uniformement accelerat (MCUA). α = (ωf − ωi)/t.
- **Acceleració centrípeta (ac):** és l'acceleració més important del moviment circular. Tot i que en el moviment circular uniforme la velocitat tangencial no canvia, la seva **direcció sí** que ho fa; aquesta acceleració, que **sempre apunta cap al centre** de la circumferència, és la responsable d'aquest canvi de direcció. ac = ω²·r = vt²/r (r = radi de la trajectòria).

Per girar (canviar de direcció) és necessària una **força centrípeta**, associada a l'acceleració centrípeta. És la mal anomenada "força centrífuga", que percebem com si ens empenyés cap a l'exterior de la corba, però en realitat la força és cap al centre i nosaltres percebem la reacció. En un vehicle agafant una corba, la força centrípeta és el **fregament dels pneumàtics amb l'asfalt**; sense aquesta força, el vehicle no podria girar.

### 4.2. Dinàmica
La dinàmica estudia el moviment dels cossos a partir de les **forces que el causen**. Les seves bases són les tres lleis de Newton, que ens ajuden a entendre per què els objectes es mouen, s'aturen o canvien de direcció.

#### 4.2.1. Les tres lleis de Newton

##### 4.2.1.1. Llei d'inèrcia
Un cos en repòs continuarà en repòs, i un cos en moviment continuarà en moviment rectilini uniforme, a menys que una força externa actuï sobre ell. *Exemple:* quan un vehicle de bombers frena de cop, les eines mal subjectades continuen el moviment cap endavant per la inèrcia; en una corba, les eines que es deixen anar segueixen en línia recta tangencial a la trajectòria.

##### 4.2.1.2. Llei fonamental de la dinàmica
Descriu la relació entre força, massa i acceleració: la força neta que actua sobre un cos és directament proporcional a l'acceleració que experimenta i a la seva massa: **F = m·a** (F = força neta o resultant en N, m = massa en kg, a = acceleració en m/s²). *Exemple:* si una persona sola empeny una moto per engegar-la, la seva acceleració serà molt més gran que si empeny un cotxe amb la mateixa força, ja que la moto té menys massa; per assolir la mateixa acceleració amb el cotxe caldrien diverses persones. Si la força neta és nul·la (la força amb què empenyem és igual a la resistència), el cotxe no es mou o no accelera (manté la velocitat constant).

##### 4.2.1.3. Llei d'acció-reacció
Per a cada força d'acció hi ha una força de reacció igual en magnitud i oposada en direcció. *Exemples:* el terra exerceix sobre nosaltres una força de reacció, igual i de sentit contrari al nostre pes, per evitar que ens hi enfonsem; quan un vehicle avança, les rodes empenyen el terra cap enrere amb la força de fricció (acció) i el terra reacciona empenyent les rodes cap endavant (reacció), fent que el vehicle avanci.

#### 4.2.2. Quantitat de moviment
És una magnitud física **vectorial** que descriu "quant" moviment té un objecte (l'entenem com la inèrcia que té). Es defineix com el producte de la massa per la velocitat: **p = m·v** (p en kg·m/s, m en kg, v en m/s). Com que la velocitat és un vector, la quantitat de moviment també ho és, amb la mateixa direcció i sentit que la velocitat.

**Conservació de la quantitat de moviment.** En un **sistema aïllat** (sense forces externes), la quantitat de moviment total es manté constant abans i després d'un esdeveniment com un xoc. *Exemple:* el **pèndol de Newton** demostra visualment la conservació de la quantitat de moviment i de l'energia: en deixar caure una bola d'un extrem, aquesta transfereix la seva quantitat de moviment a través de les boles del centre (que no es mouen) fins a l'última, que surt disparada amb la mateixa velocitat; si es deixen caure dues boles, la quantitat de moviment és el doble i surten disparades dues boles per l'altre extrem.

*Exemple (xoc frontal):* un camió de 10.000 kg avança a 10 m/s (36 km/h) cap a la dreta contra un cotxe de 2.000 kg que va a 20 m/s (72 km/h) cap a l'esquerra. Prenem positiu el sentit del camió (cap a la dreta), per tant la velocitat del cotxe és negativa. Sense deformació ni forces externes:
- Quantitat de moviment inicial: pi = m1·v1i + m2·v2i = 10.000·10 + 2.000·(−20) = 60.000 kg·m/s.
- Després del xoc queden enganxats i es mouen junts (massa total 12.000 kg); la quantitat de moviment es conserva: 60.000 = 12.000·vf → vf = 60.000/12.000 = 5 m/s.
El camió arrossegarà el cotxe cap a la dreta a 5 m/s: inicialment la quantitat de moviment (inèrcia) del camió és més gran que la del cotxe, tot i que aquest va el doble de ràpid (té molta menys massa).

### 4.3. Estàtica
L'estàtica és un cas particular de la dinàmica: estudia els cossos **en equilibri**, és a dir, quan l'acceleració és zero. Perquè un cos estigui en equilibri, la suma de totes les forces que actuen sobre ell ha de ser igual a zero.

La **força resultant** d'un conjunt de forces és aquella força única que les substitueix a totes amb el mateix efecte. Perquè un cos estigui en equilibri, s'han de complir **dues condicions**:
1. **Equilibri de forces:** la suma de les forces en qualsevol direcció ha de ser zero (força resultant nul·la).
2. **Equilibri de moments:** la suma de tots els moments (o parells de forces) respecte a qualsevol punt ha de ser zero (el moment resultant és nul i no hi haurà rotació).

El **centre de masses (o centre de gravetat)** és el punt on es pot considerar concentrada tota la massa d'un cos, de manera que l'efecte de les forces externes és el mateix que en el cos real. La seva posició és crucial per a l'estabilitat.

*Aplicació (autoescala):* l'estabilitat és crítica. La força vertical del pes del vehicle i la càrrega es compensa amb la reacció del terra als estabilitzadors. En desplegar l'escala i allunyar la cistella, o en carregar-la, el centre de masses del conjunt es desplaça i les forces canvien: els estabilitzadors del costat de treball fan més força mentre que els del costat contrari es descarreguen, la qual cosa pot comprometre l'estabilitat. Perquè estigui en equilibri, la suma de forces verticals ha de ser zero: la càrrega a la cistella més el pes propi (P+Q) es compensa amb les reaccions del terra als estabilitzadors (R1+R2); quan, treballant al costat, R1 es fa molt petita, R2 pot ser tant o més gran que tot el pes del vehicle, i el terra ha de poder suportar-ho (si no, l'autoescala bolca). Igualment, la suma de moments respecte a un punt ha de ser zero: el moment de les forces que volen bolcar (R1 i Q, sentit horari) s'ha d'igualar amb el de les que ho eviten (P, sentit antihorari) (R2 passa pel punt i no fa moment).

L'autoescala **no bolcarà mentre**:
- La vertical del **centre de masses (CdM)** caigui **dins la base de recolzament** (entre els estabilitzadors).
- Els estabilitzadors del costat contrari de la cistella no es descarreguin completament (R1 = 0).
- El **moment de bolcada (Mb)** no sigui superior al **moment d'antibolcada (Ma)**.
- El terra no cedeixi i sigui capaç de suportar la força de reacció (R2).

> 📄 *El manual inclou una figura de l'equilibri de forces de l'autoescala (pàg. 21) no recollida en el text.*

### 4.4. Treball, energia i potència
Una altra manera d'entendre la física és a través dels conceptes d'**energia** i els seus canvis. La mecànica clàssica es pot abordar des de les forces (dinàmica) o des de la perspectiva de l'energia i com es transfereix i es transforma.

#### 4.4.1. Treball
El treball és una magnitud física que descriu la **transferència d'energia** que es produeix quan actua una força sobre un cos i el desplaça. Es defineix i calcula com el **producte escalar** de la força aplicada pel desplaçament del cos en la direcció de la força: **W = F·d** (W en joules J, F en newtons N, d en metres m). Si les direccions de la força i el desplaçament no coincideixen, només la **component de la força projectada** en la direcció del moviment realitza treball. Si no hi ha força però hi ha desplaçament, o hi ha força però no hi ha desplaçament, no hi ha treball. Si el sentit de la força és contrari al del moviment, el treball és **negatiu** (li estem traient energia al sistema, per exemple quan frenem). *Exemple:* remolquem un cotxe amb una eslinga que tiba de costat a 60°. Si la tracció a l'eslinga és de 1.000 N, la component en la direcció del desplaçament és Fx = 1.000·cos(60°) = 1.000·0,5 = 500 N. Si el desplacem 10 m, el treball és W = 500·10 = 5.000 J = 5 kJ. La component transversal existeix i és contrarestada pel fregament de les rodes (evita que el cotxe es desviï), però no realitza treball útil.

> ➕ **Complement (fora del manual):** el **producte escalar** de dos vectors es calcula com **a·b = |a|·|b|·cos θ = aₓbₓ + a_yb_y (+ a_zb_z)**, on θ és l'angle que formen. El resultat és un **escalar** (un nombre, no un vector) i val **0 si els vectors són perpendiculars** (cos 90° = 0). Aplicat al treball: **W = F·d·cos θ** (a l'exemple, 1.000·10·cos 60° = 5.000 J).

#### 4.4.2. Energia
És la capacitat que té un objecte o sistema de realitzar treball. És una magnitud **escalar** (només té valor, no direcció ni sentit). Pot existir en diverses formes (química, elèctrica, calor...), però en mecànica clàssica ens centrem en dues: cinètica i potencial. Unitat SI: **joule (J)**.
##### 4.4.2.1. Energia cinètica (Ec)
L'energia que té un cos pel seu moviment. Per translació: **Ec = ½·m·v²** (m = massa, v = velocitat). Els cossos en rotació també tenen energia cinètica pel fet de girar: **Er = ½·I·ω²**, on **I** és el **moment d'inèrcia** (en kg·m²) i ω la velocitat angular (rad/s). El moment d'inèrcia és l'**anàleg rotacional de la massa**: mentre la massa dona idea de la resistència a canviar la velocitat lineal, el moment d'inèrcia mesura la resistència a modificar la velocitat de rotació; depèn de la massa i, sobretot, de com està distribuïda respecte a l'eix de gir. *Exemple:* a igual pes i velocitat de rotació, una roda de bicicleta de muntanya té més energia cinètica de rotació que un corró d'acer; i, a igual diàmetre, una roda de muntanya té més inèrcia de rotació que una de carretera (més massa a la perifèria), i costa més d'accelerar i frenar. Un cos té una energia cinètica **total** = suma de la de desplaçament + la de rotació (una roda de camió que es deixa anar té molta més energia cinètica total que la roda de recanvi que es desplaça a la mateixa velocitat sense girar).
##### 4.4.2.2. Energia potencial (Ep)
Energia emmagatzemada per la posició. La **gravitacional** és la que té un objecte per la seva alçada: **Ep = m·g·h** (m = massa en kg, g = 9,8 m/s², h = alçada en m). L'alçada es mesura respecte a un nivell de referència que triem nosaltres; el que importa és la **diferència** d'energia potencial entre el punt on és l'objecte i la referència. *Exemple:* un martell a la cistella de l'autoescala té poca Ep si només pot caure dins la cistella (alçada d'un metre), però molta si pot caure al carrer (alçada de desenes de metres). Hi ha altres formes d'Ep, com l'**elàstica** d'una molla estirada o comprimida.

##### 4.4.2.3. Principi de conservació de l'energia
En un sistema aïllat (sense forces externes), l'energia total es manté constant: no es crea ni es destrueix, només es transforma. En un sistema ideal sense fregament ni forces dissipatives, la suma de l'energia cinètica i la potencial (**energia mecànica total**) es manté constant: **Etotal = Ec + Ep = constant**. Ec i Ep es poden intercanviar: quan una augmenta, l'altra disminueix en la mateixa quantitat. *Exemple:* una bola rodolant pendent avall (món ideal sense fricció): (1) a dalt està aturada (v = 0, no té Ec); tota l'energia és Ep. (2) baixant, perd alçada (Ep) i guanya velocitat (Ec); l'Ec guanyada iguala l'Ep perduda. (3) al punt més baix, l'Ep és zero i l'Ec és màxima (igual a l'Ep inicial). (4) si troba una pujada, guanya alçada i perd velocitat, bescanviant Ec per Ep; en un món ideal s'aturarà a la mateixa alçada d'on ha sortit. Així funcionen les muntanyes russes: parteixen d'un punt prou elevat per tenir prou Ep per fer tot el recorregut sense aturar-se.

##### 4.4.2.4. Forces no conservatives
A la realitat hi ha forces, com el fregament o la resistència aerodinàmica, que realitzen **treball negatiu** (treuen energia al sistema, que es transforma majoritàriament en calor). Se'n diuen no conservatives perquè fan que l'energia mecànica no es conservi: **Einicial + Wnc = Efinal** (Wnc, treball de les forces no conservatives, sempre negatiu perquè van en sentit contrari al moviment). Per això la bola de l'exemple mai no arribarà a la mateixa alçada, i les muntanyes russes han de sortir d'un punt molt elevat. Són **conservatives** la gravetat i la força elàstica (l'energia que se'ls dona, la retornen íntegrament); són **no conservatives** el fregament, la resistència aerodinàmica i el fregament en líquids (pèrdua de càrrega en una mànega, amortidors del cotxe).

- **Fregament i adherència.** El fregament és una força no conservativa que apareix quan dos cossos en contacte es mouen l'un respecte a l'altre; actua sempre **en sentit contrari al moviment** i tendeix a frenar-lo. Dos tipus: **estàtic** (actua quan els cossos estan en repòs i s'oposa a l'inici del moviment) i **dinàmic** (quan ja estan en moviment; el seu valor és generalment inferior a l'estàtic). De manera simplificada: **Ff = μ·FN**, on la **força normal (FN)** és la que exerceix l'objecte contra la superfície perpendicularment, i el **coeficient de fregament (μ)** és un valor **adimensional** (com més gran, més fregament). Hi ha un coeficient estàtic (μs) i un de dinàmic (μd), normalment **μs > μd** (costa arrancar; un cop en moviment cal menys força). L'**adherència** és la capacitat de dues superfícies en contacte de resistir el lliscament relatiu gràcies a la fricció; hi ha adherència mentre la força que intenta moure l'objecte sigui més petita que la força de fregament estàtica màxima, i quan la superi hi haurà lliscament. El fregament ens interessa **disminuir-lo** quan s'oposa al moviment i dissipa energia en calor (a la maquinària s'usen lubricants), però la fricció i l'adherència són **necessàries** en molts aparells: frens, pneumàtics i nusos de les cordes.
- **Resistència aerodinàmica.** Força no conservativa que oposa l'aire quan un objecte avança travessant-lo. Depèn de la forma de l'objecte (coeficient aerodinàmic Cx), de la superfície frontal enfrontada al moviment, de la densitat de l'aire i, sobretot, de la **velocitat al quadrat** (si doblem la velocitat, quadrupliquem la força de resistència).

#### 4.4.3. Potència
És la rapidesa amb què es realitza un treball o es transfereix l'energia. Per fer un mateix treball (per exemple pujar la caixa d'eines a un segon pis), com més ràpid anem més potència desenvoluparem: **P = W/t = F·v** (treball en J dividit pel temps en s, o força en N per velocitat en m/s). Es mesura en **watts (W)**. Un mateix treball es pot fer amb una màquina poc potent o molt potent, però amb la primera trigarem més temps. *Exemple:* un cotxe estimbat en un talús que volem estirar amb un tràctel manual: a mà fem poca força i necessitarem moltes braçades i molta estona; amb un cabestrant elèctric, més potent, farem el mateix treball en poc temps.

#### 4.4.4. Rendiment i eficiència
És la proporció entre l'energia o potència **útil** que obtenim d'un sistema i la que hi hem introduït (consumida), normalment en %: **η = (energia o potència útil / energia o potència consumida) · 100**. Sempre és **inferior al 100 %** perquè les forces no conservatives (fregament, resistència aerodinàmica) transformen part de l'energia en calor o turbulències que no aprofitem. Ens centrem en el **rendiment mecànic** (pèrdues per fregament i resistència de l'aire): per exemple, la potència que arriba a les rodes d'un vehicle sempre és inferior a la que produeix el motor (part es perd en engranatges i coixinets). Per anar d'un punt A a un B més alt, el treball estrictament necessari és la massa per la diferència d'alçada (increment d'Ep), però l'energia que gastarem és més gran perquè hem de vèncer fregaments i resistències. En un sistema complet (un vehicle) hi ha altres rendiments: el **rendiment global** és el producte de tots els rendiments parcials (en un motor de combustió hi ha pèrdues mecàniques i també **tèrmiques** en convertir l'energia química del combustible en treball).

## 5. Màquines simples
Les màquines simples són dispositius mecànics que ens permeten **aplicar una força petita per vèncer una força gran**. El seu principi es basa en la **conservació de l'energia**: la quantitat de treball que es realitza amb una màquina simple és pràcticament la mateixa que sense ella (descomptant el fregament). L'avantatge no és que facin menys treball, sinó que ens permeten **intercanviar força per distància**. Una força d'entrada (Fin, la que fem nosaltres) es converteix en una força de sortida (Fout, la que fa la màquina); l'objectiu és que Fout sigui més gran que Fin, a canvi de moure la força d'entrada una distància més gran que la de sortida. En algunes aplicacions, el que interessa és multiplicar el recorregut, a canvi d'una força d'entrada més gran que la de sortida.

**Avantatge mecànic (AM).** Valor que indica **quantes vegades la màquina ha multiplicat la força** aplicada. Es defineix com la relació entre la força de sortida i la força aplicada: **AM = Fout/Fin**. Si AM > 1, la màquina ens ajuda a multiplicar la força; si AM < 1, hem de fer una força més gran però obtenim més desplaçament a la sortida. Com que el treball es conserva idealment (negligint el fregament), l'AM també es pot calcular a partir de les distàncies recorregudes: **AM = din/dout**.

### 5.1. Palanques
Una palanca és la màquina simple més bàsica. Consisteix en una barra rígida que gira al voltant d'un punt de suport fix, anomenat **fulcre**. L'objectiu primer és utilitzar una força relativament petita (la força aplicada) per vèncer una força més gran (la resistència), però en algunes aplicacions també pot interessar el contrari.

**Principi de funcionament.** Es basa en el principi del **moment d'una força** (o parell). Perquè una palanca estigui en equilibri, els moments que giren en un sentit han de ser iguals als que giren en sentit contrari. La **llei de la palanca** estableix la relació entre les forces i les distàncies: **Fin·din = Fout·dout** (din = distància de la força aplicada al fulcre, el braç de la força; dout = distància de la força de sortida al fulcre, el braç de la resistència). Si augmentem el braç de la força aplicada (din) i/o disminuïm el de sortida (dout), podrem vèncer una gran resistència (Fout) amb una força aplicada (Fin) molt petita.

**Tipus de palanques.** Es classifiquen en **tres gèneres** segons la posició relativa del fulcre, la força aplicada (Fin) i la força de sortida (Fout):
1. **Primer gènere:** el **fulcre es troba entre** la força aplicada i la de sortida. Poden tenir un AM superior, inferior o igual a 1 segons la posició del fulcre: si el fulcre està més a prop de la resistència, AM > 1; si està més a prop de la força aplicada, AM < 1; si es troba al centre, AM = 1. *Exemple:* unes alicates o una pota de cabra.
2. **Segon gènere:** la força de sortida (la resistència) es troba **entre el fulcre i la força aplicada**. Sempre proporcionen un **AM superior a 1**. *Exemple:* una perpalina, un obreampolles, un carretó de mà o un trencanous.
3. **Tercer gènere:** la força aplicada es troba **entre el fulcre i la força de sortida**. L'AM és **sempre inferior a 1**, ja que es guanya en distància o velocitat a costa de la força. *Exemples:* autoescala, braç de retroexcavadora, canya de pescar, pala del kayak.

> 📄 *El manual inclou una figura amb els tres gèneres de palanca (pàg. 30–31) no recollida en el text.*

### 5.2. Pla inclinat
El pla inclinat és una superfície plana que forma un angle amb l'horitzontal (per entendre'ns, una rampa). És una de les màquines simples més antigues i útils, ja que permet moure objectes pesants cap a una alçada superior amb menys força que caldria per aixecar-los verticalment. El seu funcionament es basa en la conservació de l'energia (treball = força · distància): aixecar un objecte pel camí més curt (verticalment) requereix la màxima força (el seu pes); si no volem fer tanta força, hem de fer el mateix treball en més distància. Amb el pla inclinat **bescanviem força per recorregut**.

La relació entre la força aplicada i el pes de l'objecte: **F = P·sin α = P·(h/L)** (F = força necessària per moure l'objecte sense fricció; P = pes = m·g; h = alçada a elevar; L = longitud del pla inclinat, la hipotenusa; α = angle respecte a l'horitzontal). Com que L sempre és més gran que h, la fracció h/L és menor que 1 i la força necessària (F) és menor que el pes (P). L'**avantatge mecànic** és la relació entre la força per aixecar-lo (el pes) i la força que fem realment: **AM = L/h**. Com més llarg és el pla inclinat respecte a la seva alçada, més gran és l'AM i menys força cal aplicar.

Tot això en el món ideal sense fregaments. En el món real, la força necessària per pujar l'objecte pel pla és la de vèncer el pes **més** la de vèncer el fregament; en algun cas extrem, si hi ha molt fregament, pot caldre una força pròxima o superior al pes (per exemple, arrossegar un cotxe embarrancat). **Aplicacions pràctiques:** rampes (per pujar objectes a camions, vehicles o edificis sense grues), i el **vis o cargol** (un pla inclinat enrotllat al voltant d'un eix, que converteix un moviment circular en un de lineal).

*Exemple:* treure un cotxe de 2.000 kg estimbat per un talús de 45° amb el tràctel de 1.500 kgf (15.000 N):
- **(a) rodolant** (cotxe obert i desfrenat, sobre les 4 rodes; resistència al rodolament negligible, només vèncer la component del pes): P = m·g = 2.000·10 = 20.000 N; sin(45°) = √2/2 ≈ 0,7; F = P·sin(45°) = 20.000·0,7 = 14.000 N. No supera els 15.000 N del tràctel, tot i que va just.
- **(b) arrossegant** (cotxe destrossat, pneumàtics rebentats, rodes que no giren; fregament notable amb μ = 0,8): N = P·cos(45°) = 20.000·0,7 = 14.000 N; Ffreg = μ·N = 0,8·14.000 = 11.200 N; Ftot = F + Ffreg = 25.200 N. La força és superior al pes: el pla inclinat ja no aporta cap avantatge (farem menys força aixecant-lo a pes amb una grua, o caldrà un cabestrant més capaç).

### 5.3. Torn
El torn consisteix en un cilindre de radi r, anomenat **tambor**, amb una corda o cable enrotllada al voltant. El cilindre es fa girar amb una manovella o volant, de radi R (normalment R > r). És com una **palanca giratòria**: el radi de la manovella (R) és el braç de la força aplicada i el del tambor (r) és el braç de la resistència. Aplicant les fórmules de la palanca: **Fin·R = Fout·r**, per tant **AM = R/r**. Un **cabestrant (winch)** és un torn motoritzat, en què el parell de força el fa un motor elèctric.

Si la corda o cable s'enrotlla en **diverses capes** (com en el cabestrant), el radi del tambor és diferent per a cada capa: quan el cable està gairebé estirat del tot, el radi és el més petit possible i, per la mateixa força (parell) d'entrada, la **força de sortida és màxima**. La capacitat de tracció nominal dels cabestrants es refereix a la màxima amb la **primera capa**; a mesura que s'enrotllen capes, la força de tracció **disminueix molt** i, a canvi, **augmenta la velocitat**.

### 5.4. Politges (polispast)
Les politges són màquines simples que consisteixen en una roda acanalada per on passa una corda o cable, i pot girar lliurement. El seu objectiu principal és **canviar la direcció** d'una força o, en combinació, **reduir la força** necessària per aixecar una càrrega. Considerant el fregament negligible, la **tensió a la corda és la mateixa** en tota la seva llargada. Es diferencien dos tipus:
1. **Politja fixa:** no es desplaça respecte al terra, només **canvia la direcció** de la corda; no ofereix cap avantatge mecànic (**AM = 1**). La força d'entrada és la tensió de la corda a un costat i la de sortida la tensió a l'altre, que són iguals. Es pot imaginar com una palanca de primer gènere de braços iguals (AM = 1).
2. **Politja mòbil:** es desplaça respecte al terra. Normalment la força d'entrada és la tensió de la corda del costat que estirem, i la de sortida és a l'eix de la politja: ens **duplica la força (AM = 2)**. Es pot imaginar com (a) una palanca de segon gènere, o (b) més fàcilment amb l'equilibri de forces sobre la politja (la suma de forces amunt = suma de forces avall). També es pot fer servir la politja mòbil per **duplicar el recorregut** de sortida, a canvi de fer el doble de força per desplaçar-la (**AM = 0,5**); per exemple, els ascensors hidràulics o el mecanisme d'extensió telescòpica de l'autoescala.

Si combinem politges fixes i mòbils, tenim un **sistema de politges o polispast**, amb què podem multiplicar diverses vegades la força d'entrada: tantes vegades com augmentem la força a la sortida, tantes vegades s'augmenta el recorregut de la corda a l'entrada. En polispastos simples, sabent que la tensió a la corda és la mateixa per tota la corda, és fàcil veure la força resultant mirant de **quants trams de corda penja la càrrega**.

> 📄 *El manual inclou figures de politges i polispastos (pàg. 34–35) no recollides en el text.*

---

## Fórmules i xifres clau

> **Secció derivada del cos de la nota.** És el tema amb **més fórmules de tot el
> temari** — el nucli de l'**eina de tests de fórmules de l'app**. Format fix
> (`Fórmula · Expressió · Variables i unitats · Apartat`). Les marcades amb ⚠️ **no**
> surten al manual 2026 i venen de l'[[#Annex]].

### Geometria — àrees

| Figura | Àrea | Apartat |
|---|---|---|
| **Quadrat** | `A = l²` | §3.1 |
| **Rectangle** | `A = b · h` | §3.1 |
| **Triangle** | `A = (b · h) / 2` | §3.1 |
| **Paral·lelogram** | `A = b · h` | §3.1 |
| **Trapezi** | `A = ((B + b) / 2) · h` | §3.1 |
| **Rombe** | `A = (D · d) / 2` (diagonals) | §3.1 |
| **Cercle** | `A = π · r²` | §3.1 |

### Geometria — volums

| Cos | Volum | Apartat |
|---|---|---|
| **Cub** | `V = l³` | §3.1 |
| **Ortoedre** | `V = a · b · c` | §3.1 |
| **Prisma** | `V = A_base · h` | §3.1 |
| **Cilindre** | `V = π · r² · h` | §3.1 |
| **Piràmide** | `V = (A_base · h) / 3` | §3.1 |
| **Con** | `V = (π · r² · h) / 3` | §3.1 |
| **Esfera** | `V = (4/3) · π · r³` | §3.1 |

### Trigonometria

| Fórmula | Expressió | Notes | Apartat |
|---|---|---|---|
| **Teorema de Pitàgores** | `c² = a² + b²` | **Només triangles rectangles**. c = hipotenusa | §3.2 |
| **Regla del 3-4-5** | Costats 3-4-5 (o múltiples) → angle de **90°** | 6-8-10, 9-12-15… | §3.2 |
| **Sinus** | `sin α = catet oposat / hipotenusa` | — | §3.3 |
| **Cosinus** | `cos α = catet adjacent / hipotenusa` | — | §3.3 |
| **Tangent** | `tan α = catet oposat / catet adjacent` | — | §3.3 |

**Valors a memoritzar:** sin 0°=0 · **sin 30°=0,5** · sin 45°≈0,7 (√2/2) · **sin 60°=0,866** (√3/2) · sin 90°=1.
cos és el mirall: **cos 30°=0,866** · cos 45°≈0,7 · **cos 60°=0,5**. tan 45°=1 · tan 60°≈1,7 · tan 90°=∞.

### Cinemàtica

| Fórmula | Expressió | Variables i unitats | Apartat |
|---|---|---|---|
| **MRU — velocitat** | `v = d / t = (xf − xi) / t` | v (m/s) · d (m) · t (s) | §4.1.2 |
| **MRU — posició** | `xf = xi + v·t` | — | §4.1.2 |
| **MUA — acceleració** | `a = Δv / t = (vf − vi) / t` | a (m/s²) | §4.1.3 |
| **MUA — velocitat final** | `vf = vi + a·t` | — | §4.1.3 |
| **MUA — distància** | `d = vi·t + ½·a·t²` | — | §4.1.3 |
| **MUA — sense temps** | `vf² = vi² + 2·a·d` | La més útil en caigudes | §4.1.3 |
| **Velocitat mitjana** | `vm = d/t = (vi + vf)/2` | — | §4.1.4 |
| **Velocitat angular** | `ω = angle (rad) / t` | ω (rad/s). Un gir = **360° = 2π rad** | §4.1.5 |
| **Acceleració angular** | `α = (ωf − ωi) / t` | Només en MCUA | §4.1.5 |
| **Acceleració centrípeta** | `ac = ω²·r = vt²/r` | **Sempre apunta cap al centre** | §4.1.5 |
| ⚠️ **Tir parabòlic** | Horitzontal MRU + vertical MUA amb `a = g` | **Abast màxim a 45°** | Annex |

### Dinàmica i estàtica

| Fórmula | Expressió | Variables i unitats | Apartat |
|---|---|---|---|
| **2a llei de Newton** | `F = m · a` | F (N) · m (kg) · a (m/s²). **1 N = 1 kg·m/s²** | §4.2.1.2 |
| **Quantitat de moviment** | `p = m · v` | p (kg·m/s). **Magnitud vectorial** | §4.2.2 |
| **Conservació de p** | `Σp_inicial = Σp_final` | En sistema **aïllat** | §4.2.2 |
| **Moment de força** | `M = F · d` | M (N·m). Efecte de **rotació, no de translació** | §2.6.4 |
| **Equilibri (2 condicions)** | `ΣF = 0` **i** `ΣM = 0` | Forces **i** moments nuls | §4.3 |
| **Fregament** | `Ff = μ · FN` | μ **adimensional**; normalment **μs > μd** | §4.4.2.4 |
| ⚠️ **Pes** | `P = m · g` | Pes en **N** (varia amb g) ≠ massa en **kg** (invariable) | Annex |
| ⚠️ **Energia potencial elàstica** | `Ep = ½ · k · x²` | k = constant del ressort | Annex |
| ⚠️ **Component normal** | `N = m·g·cos α` | En pla inclinat | Annex |

### Treball, energia i potència

| Fórmula | Expressió | Variables i unitats | Apartat |
|---|---|---|---|
| **Treball** | `W = F · d` | W (J). Si hi ha angle: **només la component projectada** | §4.4.1 |
| ⚠️ **Treball amb angle** | `W = F · Δx · cos σ` | σ=0°→màxim · σ=90°→**nul** · σ=180°→**negatiu** | Annex |
| **Energia cinètica** | `Ec = ½ · m · v²` | Magnitud **escalar** | §4.4.2.1 |
| **Energia cinètica de rotació** | `Er = ½ · I · ω²` | I = **moment d'inèrcia** (kg·m²) | §4.4.2.1 |
| **Energia potencial gravitatòria** | `Ep = m · g · h` | g = 9,8 m/s² | §4.4.2.2 |
| **Conservació de l'energia** | `E_total = Ec + Ep = constant` | Només amb forces **conservatives** | §4.4.2.3 |
| **Amb forces no conservatives** | `E_inicial + Wnc = E_final` | **Wnc sempre negatiu** | §4.4.2.4 |
| **Potència** | `P = W / t = F · v` | P en **watts (W)** | §4.4.3 |
| **Rendiment** | `η = (útil / consumida) · 100` | Sempre **< 100 %** | §4.4.4 |
| **Rendiment global** | `η_global = η₁ · η₂ · η₃…` | **Producte** dels parcials | §4.4.4 |
| ⚠️ **Teorema de les forces vives** | `W = ΔEc` | El treball resultant = variació d'Ec | Annex |

### Màquines simples

| Fórmula | Expressió | Variables i unitats | Apartat |
|---|---|---|---|
| **Avantatge mecànic** | `AM = Fout / Fin = din / dout` | Adimensional. **AM > 1** multiplica força | §5 |
| **Llei de la palanca** | `Fin · din = Fout · dout` | Equilibri de moments | §5.1 |
| **Pla inclinat — força** | `F = P · sin α = P · (h/L)` | P = pes = m·g | §5.2 |
| **Pla inclinat — AM** | `AM = L / h` | L = longitud (hipotenusa) · h = alçada | §5.2 |
| **Torn** | `Fin · R = Fout · r` → `AM = R / r` | R = radi de la manovella · r = radi del tambor | §5.3 |
| **Politja fixa** | `AM = 1` | **Només canvia la direcció** | §5.4 |
| **Politja mòbil** | `AM = 2` | Duplica la força (o `AM = 0,5` si duplica el recorregut) | §5.4 |
| **Polispast** | AM = **nombre de trams de corda** que sostenen la càrrega | — | §5.4 |
| ⚠️ **Polispast compost** | `AM = 2^(nº politges mòbils)` | Creixement geomètric | Annex |
| ⚠️ **Longitud de corda** | `L = AM · d` | Menys força → més recorregut | Annex |
| ⚠️ **Politja mòbil amb angle** | `F = R / (2·cos(θ/2))` | 0°→×1,00 · 60°→**×1,15** · 90°→×1,41 · **120°→×2,00** | Annex |
| ⚠️ **Càrrega a l'ancoratge** | `F_anc = 2·R·cos(θ/2)` | 0°→2R · **120°→R** · 180°→0 | Annex |
| ⚠️ **Cargol de banc** | `F · 2π·r = R · p` → `AM = 2π·r / p` | p = pas de la rosca | Annex |
| ⚠️ **Relació de transmissió** | `n_e · z_e = n_s · z_s` | n = velocitat de gir · z = nº de dents | Annex |
| ⚠️ **Mòdul d'engranatge** | `mòdul = d_primitiu / z` | Dues rodes engranen **amb el mateix mòdul** | Annex |

### Unitats i equivalències

| Concepte | Valor | Apartat |
|---|---|---|
| **Magnituds fonamentals del SI** | **7**: longitud (m) · massa (kg) · temps (s) · temperatura (K) · corrent (A) · quantitat de substància (mol) · intensitat lluminosa (cd) | §2.1 |
| **Fonamentals de la mecànica** | Les **3 primeres**: longitud, massa i temps | §2.1 |
| **Temps** | 1 min = 60 s · **1 h = 3.600 s** | §2.3 |
| **Temperatura** | `T(K) = T(°C) + 273` | §2.3 |
| **Superfície** | **1 ha = 10.000 m²** | §2.3 |
| **Volum** | 1 L = **0,001 m³** = 1.000 cm³ | §2.3 |
| **Velocitat** | **1 m/s = 3,6 km/h** | §2.3 |
| **Pressió** | 1 bar = 100.000 Pa · 1,02 kg/cm² = 1 bar · **10,2 mca = 1 bar** | §2.3 |
| **Força** | **1 kgf = 9,8 N** (a la pràctica ≈ 10 N) | §2.3 |
| **Potència** | **1 CV = 735,5 W** | §2.3 |
| **Angle** | **1 rad = 57,3°** | §2.3 |
| **Velocitat angular** | 1 rad/s = 9,55 rpm | §2.3 |
| **Gravetat** | **g = 9,8 m/s²** | §4.1.3 |
| **Regla pràctica** | **1 bar ≈ 1 kg/cm² ≈ 10 mca** · **1 kgf ≈ 10 N** · **1 daN ≈ 1 kgf** | §2.3 |
| ⚠️ **Cavall de vapor / HP** | 1 CV ≈ 736 W · **1 HP ≈ 746 W** (no són el mateix) | Annex |
| ⚠️ **kWh** | És **energia**, no potència: **1 kWh = 3,6 MJ** | Annex |

**Prefixos del SI** (§2.4): Giga 10⁹ · Mega 10⁶ · **kilo 10³** · hecto 10² · deca 10¹ ·
deci 10⁻¹ · centi 10⁻² · **mili 10⁻³** · micro 10⁻⁶ · nano 10⁻⁹. ⚠️ La nota vella hi
afegia **Tera 10¹²** i **pico 10⁻¹²**.

> **Convenció d'escriptura** (§2.2): el **nom** de la unitat sempre en **minúscula**
> (newton, joule); el **símbol** en **majúscula només si ve d'un personatge**
> (N, J, W, Pa) i en minúscula la resta (m, s, kg).

---

## Vocabulari

> **Recull els termes que l'examen pot preguntar directament** i les paraules tècniques
> difícils del tema. Format fix (`Terme · Definició · Apartat`). Els termes amb ⚠️ venen
> de l'[[#Annex]].

### Magnituds i vectors

| Terme | Definició | Apartat |
|---|---|---|
| **Magnitud** | Qualsevol propietat d'un cos o fenomen **que es pot mesurar** | §2 |
| **Magnitud fonamental** | Les **7** del SI, base de totes les altres | §2.1 |
| **Magnitud derivada** | S'obté **combinant** les fonamentals (superfície, velocitat, força, pressió…) | §2.2 |
| **Magnitud escalar** | Es defineix **només amb un número i la unitat**: té **mòdul**, no direcció ni sentit (massa, temps, temperatura, **energia**) | §2.6.1 |
| **Magnitud vectorial** | Té **mòdul, direcció i sentit** (força, velocitat, acceleració, **quantitat de moviment**) | §2.6.2 |
| **Mòdul** | El **valor numèric** del vector; la longitud de la fletxa | §2.6.3 |
| **Direcció** | La **recta** sobre la qual actua el vector | §2.6.3 |
| **Sentit** | Cap a **on apunta** la punta de la fletxa | §2.6.3 |
| **Punt d'aplicació** | L'**origen** del vector: on s'aplica exactament | §2.6.3 |
| **Descomposició** | Separar un vector en components perpendiculars (Fx, Fy) que fan **el mateix efecte** | §2.6.4 |
| **Força** | Acció que pot **canviar l'estat de moviment** o **deformar** un objecte. Efecte principal: **translació** | §2.6.4 |
| **Parell de forces** | Dues forces **iguals en mòdul i direcció, de sentit contrari**, en punts diferents. Efecte de **rotació però NO de translació** | §2.6.4 |
| **Moment de força** *(torque)* | `M = F·d`, en **N·m**. Es representa amb fletxa circular (**M** o **T**) | §2.6.4 |
| **Factor de conversió** | Fracció **equivalent a 1** que permet passar d'una unitat a una altra | §2.5 |
| ⚠️ **Magnitud tensorial** | Requereix un **conjunt de valors** que depenen del sistema de coordenades (tensió mecànica, camp electromagnètic) | Annex |
| ⚠️ **Massa vs pes** | **Massa** = quantitat de matèria, **kg**, **invariable** · **Pes** = força de la gravetat, **N**, **depèn de g** | Annex |

### Cinemàtica i dinàmica

| Terme | Definició | Apartat |
|---|---|---|
| **Cinemàtica** | Estudia el moviment **sense tenir en compte les causes** (forces) | §4.1 |
| **Dinàmica** | Estudia el moviment **a partir de les forces que el causen** | §4.2 |
| **Estàtica** | Cas particular de la dinàmica: cossos **en equilibri** (acceleració zero) | §4.3 |
| **MRU** | **Moviment Rectilini Uniforme**: línia recta, **velocitat constant**, **a = 0** | §4.1.2 |
| **MUA** | **Moviment Uniformement Accelerat**: **acceleració constant** | §4.1.3 |
| **Acceleració centrípeta** | La més important del moviment circular; **sempre apunta cap al centre**; és la responsable del **canvi de direcció** | §4.1.5 |
| **Força centrípeta** | La que cal per girar. ⚠️ La "força centrífuga" **no existeix**: la força va **cap al centre** i el que percebem és la reacció. En un vehicle és el **fregament dels pneumàtics** | §4.1.5 |
| **1a llei — inèrcia** | Sense força externa, el cos manté el repòs o el MRU | §4.2.1.1 |
| **2a llei — fonamental** | `F = m·a`: l'acceleració és proporcional a la força i inversa a la massa | §4.2.1.2 |
| **3a llei — acció-reacció** | Cada acció té una reacció **igual i oposada**, aplicades sobre **cossos diferents** | §4.2.1.3 |
| **Quantitat de moviment** | `p = m·v`: "quant" moviment té un objecte. **Vectorial** | §4.2.2 |
| **Sistema aïllat** | Sense forces externes; s'hi conserva la quantitat de moviment | §4.2.2 |
| **Pèndol de Newton** | Demostra visualment la **conservació de la quantitat de moviment** i de l'energia | §4.2.2 |
| **Força resultant** | La força única que **substitueix totes** les altres amb el mateix efecte | §4.3 |
| **Centre de masses** *(de gravetat)* | Punt on es pot considerar **concentrada tota la massa**. Crucial per a l'**estabilitat** | §4.3 |
| **Moment de bolcada / antibolcada** | L'autoescala no bolca mentre **Mb ≤ Ma** i el **CdM caigui dins la base de recolzament** | §4.3 |
| ⚠️ **Tir parabòlic** | Horitzontal MRU + vertical MUA. **Abast màxim amb angle de 45°** | Annex |

### Energia i fregament

| Terme | Definició | Apartat |
|---|---|---|
| **Treball** | **Transferència d'energia** quan una força desplaça un cos. **Si no hi ha desplaçament, no hi ha treball** | §4.4.1 |
| **Treball negatiu** | Quan la força va en **sentit contrari** al moviment (frenar): **treu energia** al sistema | §4.4.1 |
| **Energia** | Capacitat de realitzar treball. Magnitud **escalar**. Unitat: **joule (J)** | §4.4.2 |
| **Moment d'inèrcia (I)** | **Anàleg rotacional de la massa**: resistència a canviar la **velocitat de rotació**. Depèn de com està **distribuïda** la massa respecte a l'eix | §4.4.2.1 |
| **Energia mecànica total** | `Ec + Ep`. Es manté constant **només** sense forces dissipatives | §4.4.2.3 |
| **Força conservativa** | Retorna **íntegrament** l'energia que se li dona: **gravetat** i **força elàstica** | §4.4.2.4 |
| **Força no conservativa** | Fa **treball negatiu** i dissipa energia en calor: **fregament**, **resistència aerodinàmica**, pèrdua de càrrega | §4.4.2.4 |
| **Fregament estàtic vs dinàmic** | **Estàtic**: s'oposa a l'inici del moviment · **Dinàmic**: ja en moviment. **μs > μd** (costa arrancar) | §4.4.2.4 |
| **Força normal (FN)** | La que exerceix l'objecte contra la superfície **perpendicularment** | §4.4.2.4 |
| **Coeficient de fregament (μ)** | Valor **adimensional**; com més gran, més fregament | §4.4.2.4 |
| **Adherència** | Capacitat de dues superfícies de **resistir el lliscament** gràcies a la fricció | §4.4.2.4 |
| **Resistència aerodinàmica** | Depèn de la forma (**Cx**), la superfície frontal, la densitat de l'aire i, sobretot, de la **velocitat al quadrat** (doblar la velocitat → **×4** la resistència) | §4.4.2.4 |
| **Potència** | **Rapidesa** amb què es fa un treball. Mateix treball, menys temps = més potència | §4.4.3 |
| **Rendiment (η)** | Proporció entre energia **útil** i **consumida**. **Sempre < 100 %** | §4.4.4 |
| **Rendiment global** | **Producte** de tots els rendiments parcials | §4.4.4 |
| ⚠️ **Teorema de les forces vives** | El treball de la força resultant = **variació d'energia cinètica** | Annex |

### Màquines simples

| Terme | Definició | Apartat |
|---|---|---|
| **Màquina simple** | Permet aplicar una **força petita per vèncer una de gran**. No fa menys treball: **intercanvia força per distància** | §5 |
| **Avantatge mecànic (AM)** | Quantes vegades la màquina **multiplica la força**. `AM = Fout/Fin` | §5 |
| **Fulcre** | El **punt de suport fix** al voltant del qual gira la palanca | §5.1 |
| **Palanca de 1r gènere** | **Fulcre entre** força i resistència. AM **>, < o = 1** (alicates, pota de cabra) | §5.1 |
| **Palanca de 2n gènere** | **Resistència entre** fulcre i força. **Sempre AM > 1** (perpalina, carretó, trencanous) | §5.1 |
| **Palanca de 3r gènere** | **Força entre** fulcre i resistència. **Sempre AM < 1** — guanya distància/velocitat (**autoescala**, retroexcavadora, canya de pescar) | §5.1 |
| **Pla inclinat** | Bescanvia **força per recorregut**. `AM = L/h` | §5.2 |
| **Vis o cargol** | Un **pla inclinat enrotllat** al voltant d'un eix: converteix moviment circular en lineal | §5.2 |
| **Torn** | **Palanca giratòria**: tambor de radi r + manovella de radi R. `AM = R/r` | §5.3 |
| **Cabestrant** *(winch)* | Un **torn motoritzat** | §5.3 |
| **Efecte de les capes** | En enrotllar-se el cable, el radi creix → la **força de tracció disminueix** i la **velocitat augmenta**. La capacitat nominal és amb la **primera capa** | §5.3 |
| **Politja fixa** | **Només canvia la direcció**. **AM = 1** | §5.4 |
| **Politja mòbil** | Es desplaça amb la càrrega: **AM = 2** (o AM = 0,5 si es fa servir per duplicar recorregut) | §5.4 |
| **Polispast** | Combinació de politges fixes i mòbils. L'AM = **de quants trams de corda penja la càrrega** | §5.4 |
| ⚠️ **Roda boja** | Engranatge intercalat que **iguala els sentits** d'entrada i sortida | Annex |
| ⚠️ **Corona i pinyó** | La roda dentada **gran** és la corona, la **petita** el pinyó | Annex |
| ⚠️ **Volandera Grower** | Anella **oberta i elàstica** que evita que la unió roscada **s'afluixi per vibracions** | Annex |
| ⚠️ **Pas vs avanç** | **Pas** = distància entre dues crestes · **Avanç** = distància axial per **una volta** = pas × nº de filets | Annex |
| ⚠️ **Dextrogir / levogir** | Rosca a la **dreta** (la comuna) / a l'**esquerra** | Annex |
| ⚠️ **Falca** | Màquina simple derivada del pla inclinat | Annex |

---

## Annex

> ⚠️ **Contingut que NO ve del manual oficial MAN.GRAL.003.** Prové de les notes del
> temari anterior [[_Arxiu_Antic/T08_Fisica|T08 — Física]] i
> [[_Arxiu_Antic/T17_Mecanica|T17 — Mecànica]] (2019–2025).
>
> **Per què es conserva:** el temari 2026 encara **no se sap si és tancat**. La nota
> vella advertia que **~40 % de les preguntes oficials d'aquest tema porten càlcul**,
> així que les fórmules absents del manual són especialment rellevants.
>
> **Categories:** **C** = absent al manual però **útil i preguntable** · **D** = detall menor.

### C · Física general

| Contingut | Detall | Cat. |
|---|---|---|
| **Massa vs pes** | 🔴 Molt preguntable. **Massa** = quantitat de matèria, **kg**, **invariable** · **Pes** = força amb què la gravetat atrau la massa, **N**, **depèn de g**. `P = m·g` → 1 kg · 9,81 = **9,81 N** | C |
| **Magnitud tensorial** | Tercer tipus, a més d'escalar i vectorial: requereix un **conjunt de valors** que depenen del sistema de coordenades (tensió mecànica, camp electromagnètic) | C |
| **Fonamental vs derivada (elèctriques)** | El **corrent** és fonamental (**ampere**), però la **càrrega** és derivada (**coulomb**); l'**activitat radioactiva** és derivada (**becquerel**) | C |
| **Prefixos addicionals** | **Tera 10¹²** i **pico 10⁻¹²** (i l'escala fins a Exa 10¹⁸ / Atto 10⁻¹⁸) | C |
| **Tir parabòlic** | Eix horitzontal **MRU** + eix vertical **MUA** amb a = g. 🔴 **L'abast màxim s'obté amb un angle de sortida de 45°** | C |
| **Treball amb angle** | `W = F · Δx · cos σ`. Mateix sentit (0°) → **màxim** · perpendicular (90°) → **nul** · sentit contrari (180°) → **negatiu** | C |
| **Teorema de les forces vives** | El treball de la força resultant és igual a la **variació d'energia cinètica**: `W = ΔEc` | C |
| **Energia potencial elàstica** | `Ep = ½·k·x²`, k = constant del ressort | C |
| **Energia potencial elèctrica** | `Ep = k·Q·q/r`, amb k ≈ 9·10⁹ N·m²/C² | C |
| **Conservació — forma desenvolupada** | `½·m·v²_A + m·g·h_A = ½·m·v²_B + m·g·h_B` | C |
| **CV vs HP** | **1 CV ≈ 736 W** · **1 HP ≈ 746 W** — **no són el mateix** | C |
| **kWh** | És **energia**, no potència: **1 kWh = 3,6 MJ** | C |
| **Unitats derivades del SI** | hertz (s⁻¹) · newton (kg·m·s⁻²) · pascal (kg·m⁻¹·s⁻²) · joule (kg·m²·s⁻²) · watt (kg·m²·s⁻³) · coulomb (A·s) · volt · ohm · **becquerel** (s⁻¹) · **lumen** (cd) · **lux** (m⁻²·cd) | C |
| **Mètodes de suma de vectors** | **Paral·lelogram** i **cap i cua** | C |
| **AM real vs teòric** | L'**AM real sempre és inferior al teòric** (el rendiment mai és del 100 %) | C |

### C · Politges i cordes *(absent del manual, molt operatiu)*

| Contingut | Detall | Cat. |
|---|---|---|
| **Politges amb cordes no paral·leles** | 🔴 Quan les cordes formen un angle **θ**, l'angle **penalitza**. **Mòbil:** `F = R / (2·cos(θ/2))` · **Fixa:** la força segueix sent R, però varia la càrrega a l'**ancoratge**: `F_anc = 2·R·cos(θ/2)` (0°→2R · **120°→R** · 180°→0) | C |
| **Factor per angle** | Sobre R/2: 0°→**1,00** · 30°→1,04 · 60°→**1,15** · 90°→1,41 · **120°→2,00**. A partir de 120° creix ràpidament i **tendeix a infinit a 180°** | C |
| **Polispast simple obert** | **AM = nombre de cordes** que sostenen la càrrega. Per maximitzar-lo: amb nombre **parell** de politges, l'extrem fix a la **càrrega**; amb nombre **senar**, a l'**ancoratge** | C |
| **Polispast compost** | Dos grups (fixes a dalt, mòbils a baix): `AM = 2^(nº politges mòbils)` | C |
| **Longitud de corda** | `L = AM · d` — fer menys força implica recórrer **més distància** | C |
| **Tràctel** | Polispast **simple tancat**, amb sistema de retenció que tracciona | C |

### C · Cargols, rosques i engranatges *(absent del manual)*

| Contingut | Detall | Cat. |
|---|---|---|
| **Volandera Grower** | Anella **oberta i elàstica** que evita que la unió roscada **s'afluixi per vibracions** | C |
| **Tipus de cargol** | Per **cap** (cilíndric, avellanat, hexagonal, rodó) · **funció** (cargol, pern, espàrrec, presoner, autoroscant) · **gir** (**dextrogir** = dreta, el comú; **levogir** = esquerra) · **ranura** (Allen, Phillips, pozidriv) | C |
| **Parts de la rosca** | **Filet · flanc · cresta** (exterior) **· vall/fons** (interior) **· pas · avanç** | C |
| **Pas vs avanç** | **Pas** = distància entre dues crestes consecutives · **Avanç** = distància axial en **una volta** = `pas × nº de filets` (amb un sol filet, avanç = pas) | C |
| **Sistemes de rosca** | 🔴 **Mètrica ISO (M)**: Europa, triangle equilàter, **60°** · **Whitworth (W)**: anglosaxó, isòsceles, **55°** · **Sellers (NC/NF)**: EUA, equilàter **60°** truncat | C |
| **Nomenclatura** | `M 12 × 1,5 × 50`: sistema · diàmetre exterior × pas × longitud · norma **DIN** · acabat · resistència | C |
| **Cargol de banc** | `F · 2π·r = R · p` → `AM = 2π·r / p` (recorregut de la maneta per volta / pas de la rosca) | C |
| **Engranatges** | La **motriu** arrossega la **conduïda**; la gran és **corona**, la petita **pinyó**. Dues rodes contigües giren en **sentit oposat**; una **roda boja** intercalada **iguala els sentits** | C |
| **Mòdul** | `mòdul = d_primitiu / z`. Dues rodes **engranen si tenen el mateix mòdul** | C |
| **Relació de transmissió** | `n_e · z_e = n_s · z_s` (n = velocitat de gir, z = nº de dents) | C |
| **Tipus de dents** | **Rectes** (eixos paral·lels) · **helicoïdals** (silenciosos) · **còniques** (eixos que es tallen) | C |
| **Falca** | Màquina simple derivada del pla inclinat; la nota vella la tractava amb el pla inclinat | C |

### D · Detall menor que el manual omet

| Contingut | Detall | Cat. |
|---|---|---|
| **Màquines eines** | D'**arrencada d'encenall**: **torn** (la peça gira, l'eina fixa; peces de revolució), **trepant** (forats), **fresadora**, polidora, rectificadora. Altres: **premses**. Moviments del torn: **tall** (rotació de la peça), **avanç** i **penetració** | D |
| **Nomenclatura de palanca** | La nota vella deia **braç de potència (Bp)** i **braç de resistència (Br)**: `F·Bp = R·Br` → `AM = Bp/Br` | D |
| **Exemples de palanca** | 1r gènere: balança, tisores, balancí · 2n: carretó, trencanous · 3r: braç humà | D |
| **Definició alternativa d'AM** | La nota vella el definia com `AM = R/F` (resistència / força), equivalent | D |

### ⚠️ Discrepàncies entre el manual 2026 i el temari antic

| Punt | Manual 2026 (MAN.GRAL.003) | Nota vella (T08/T17) |
|---|---|---|
| **Gravetat** | **9,8 m/s²** | **9,81 m/s²** |
| **Cavall de vapor** | **1 CV = 735,5 W** | 1 CV ≈ **736** W · afegeix **HP ≈ 746 W** |
| **MUA** | L'anomena **MUA** | L'anomena **MRUA** |
| **Prefixos** | De Giga (10⁹) a nano (10⁻⁹) | Afegeix **Tera** i **pico** |
| **Politges** | Només cordes **paral·leles** | Inclou el **factor per angle** (fonamental en rescat) |
| **Definició d'AM** | `AM = Fout/Fin` | `AM = R/F` (equivalent) |

> **Criteri:** en cas de conflicte, preval el **manual 2026**. Els valors de la nota
> vella es conserven aquí per si una pregunta antiga els fa servir.

## Preguntes de test

> Les preguntes tipus test d'aquest tema viuen a **`04_Preguntas_IA/P09_Fisica.md`** (banc IA, en revisió). Aquí no se'n manté cap còpia per evitar desincronització.

<!-- REGISTRE DE CANVIS
2026-07-17 · Redacció inicial des del manual MAN.GRAL.003 (V.1, 01/02/2026). Text complet, fórmules reconstruïdes. Inclou màquines simples (velles T08+T17). Després del feedback de Pau: afegides subsubseccions (####) i taules d'àrees/volums.
2026-07-18 · Afegides les tres seccions complementàries (convenció 8 del PLAN): `## Fórmules i xifres clau` — la més extensa del temari, ~70 expressions en 7 taules (geometria, trigonometria, cinemàtica, dinàmica, energia, màquines simples, unitats) —, `## Vocabulari` (~85 termes en 4 taules) i `## Annex` (delta complet des de _Arxiu_Antic/T08 i T17: 33 entrades C + 4 D + 6 discrepàncies). Substitueix l'entrada de PLAN.md §Complement pendent, ara ampliada amb la categoria D (màquines eines). Destacat: el factor per angle de les politges, absent del manual i clau en rescat.
2026-12-09 · Errates (feedback Pau): §4.4.1 afegit bloc ➕ sobre com es calcula el producte escalar (W = F·d·cos θ).
-->



