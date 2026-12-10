---
tema: 13
titol: Hidràulica i bombes
bloc: "D · Instal·lacions i entorn físic"
font: "[[Tema-13-MAN.GRAL.009.pdf]]"
font_codi: MAN.GRAL.009 (V.2, 2026)
estat: revisat
revisat: "2026-07-27 (V1 ✅ Pau — reproducció del manual oficial; cobertura de bases verificada)"
preguntes: "[[P13_Hidraulica_i_bombes]]"
generat: 2026-07-17 (des del manual oficial New)
manual_versio: "02"
manual_data_versio: 2026-06-26
manual_canvis: "V01 (01/02/2026) redacció inicial · V02 (26/06/2026) afegit l'últim apartat d'instal·lacions"
fidelitat: molt alta (text complet del manual; només netejat d'artefactes d'extracció i fórmules reconstruïdes)
---

| | Significat |
|:--:|---|
| 🔴 | Alt rendiment: això cau |
| ⚠️ | Parany / matís que enganya |
| 🔑 | Clau d'examen (amb ID) |
| ⚖️ | Discrepància entre fonts |
| 🔥 | Definició estrella |

# T13 · Hidràulica i bombes

> Reproducció **completa** del manual operatiu bàsic sobre hidràulica, bombes i instal·lacions
> **MAN.GRAL.009** (Versió 02, 26/06/2026): tot el text, exemples inclosos. Només s'han netejat els
> artefactes d'extracció i reconstruït les fórmules. Font: [[Tema-13-MAN.GRAL.009.pdf]]. Les
> **unitats de pressió** també es tracten a [[T09_Fisica|T9]]; fronteres a [[_Fronteres]].

## Índex
1. [[#1. Introducció]]
2. [[#2. Propietats físiques dels líquids]]
    - [[#2.1. Densitat]]
    - [[#2.2. Viscositat dinàmica (η)]]
    - [[#2.3. Pressió de vapor (Pv)]]
    - [[#2.4. Tensió superficial]]
    - [[#2.5. Capil·laritat]]
3. [[#3. Hidrostàtica]]
    - [[#3.1. Pressió]]
    - [[#3.2. Principi fonamental de la hidrostàtica (Llei de Stevin)]]
    - [[#3.3. Principi de Pascal]]
    - [[#3.4. Principi d'Arquímedes]]
4. [[#4. Hidrodinàmica]]
    - [[#4.1. Circulació de fluids]]
    - [[#4.2. El cabal i l'equació de la continuïtat]]
    - [[#4.3. L'equació de Bernoulli i l'energia del fluid]]
    - [[#4.4. Pèrdues de càrrega]]
    - [[#4.5. Aplicacions de Bernoulli]]
    - [[#4.6. Cop d'ariet]]
    - [[#4.7. Cavitació]]
5. [[#5. Bombes]]
    - [[#5.1. Bombes centrífugues]]
    - [[#5.2. Bombes volumètriques o de desplaçament positiu]]
    - [[#5.3. Corbes característiques]]
6. [[#6. Instal·lacions]]
    - [[#6.1. Mànegues]]
    - [[#6.2. Manegots]]
    - [[#6.3. Llances]]

*Seccions complementàries (no numerades, derivades o alienes al manual):*
- [[#Fórmules i xifres clau]] · [[#Vocabulari]] · [[#Annex]]

## 1. Introducció
La mecànica de fluids és la branca de la física que estudia el comportament dels fluids i les forces que actuen sobre ells. Un **fluid** és una substància que flueix i es deforma contínuament sota l'acció d'una força, per petita que sigui. Els fluids no tenen forma pròpia, sinó que s'adapten al recipient que els conté. Els fluids inclouen líquids i gasos. En aquest manual ens centrarem en la **hidràulica**, que és l'aplicació de la mecànica de fluids als líquids. L'estudi de la hidràulica es divideix en dues grans àrees:
- **Hidrostàtica:** s'ocupa de l'estudi dels fluids en equilibri, és a dir, en repòs.
- **Hidrodinàmica:** s'ocupa dels fluids en moviment.

## 2. Propietats físiques dels líquids
A diferència dels gasos, els líquids es consideren **incompressibles**, és a dir, conserven el seu volum fins i tot encara que se'ls apliquin grans forces. Aquesta propietat és clau en hidràulica: el fet que l'aigua sigui incompressible fa que la transmissió de la pressió sigui **gairebé instantània i homogènia**. Això permet aplicar sistemes hidràulics eficients (premses hidràuliques, sistemes d'impulsió de bombers) i facilita el càlcul de pressions i velocitats, ja que el volum es manté constant.

### 2.1. Densitat
La densitat d'un fluid és la quantitat de massa que conté per unitat de volum. Es mesura en **kg/m³** o en **g/cm³**. En el cas de l'aigua, la densitat a 4 °C és de **1.000 kg/m³ (1 g/cm³)**; a efectes pràctics, a temperatura ambient també. La densitat de l'**aigua de mar** (amb sals dissoltes) és una mica superior, aproximadament **1.025 kg/m³**. La **densitat relativa** compara la densitat d'una substància amb la de l'aigua dolça; no té unitats. És útil per saber d'un cop d'ull si un cos flotarà (densitat relativa menor a 1) o s'enfonsarà (densitat relativa major que 1). Per exemple, el gasoil té una densitat relativa de **0,85** (sura); la mel, d'aproximadament **1,4** (s'enfonsa).

### 2.2. Viscositat dinàmica (η)
La viscositat és la mesura de la resistència interna d'un líquid a fluir: com més viscós és un fluid, més dificultat té per desplaçar-se. En el SI es mesura en **Pa·s**. L'aigua té una viscositat dinàmica molt baixa, de **0,001 Pa·s**; un oli vegetal pot estar entre 0,065 i 0,1 Pa·s; la mel pot arribar a més de 5 Pa·s. La viscositat varia amb la temperatura: **en els líquids disminueix quan augmenta la temperatura**; en els gasos és a l'inrevés. No s'ha de confondre densitat i viscositat: són conceptes diferents i no tenen per què estar relacionats (l'oli és molt viscós i poc dens).

### 2.3. Pressió de vapor (Pv)
La pressió de vapor d'un líquid, a una temperatura determinada, és la pressió que fan les molècules del líquid que s'escapen des de la superfície i es converteixen en vapor. Cada líquid té la seva pròpia, que **augmenta a mesura que la temperatura puja**. El **punt d'ebullició** és la temperatura a la qual la pressió de vapor s'iguala a la pressió de l'ambient. Per exemple, a nivell del mar (1 bar) l'aigua bull a 100 °C, però a 3.000 m d'altitud (menys pressió atmosfèrica) bull a uns 90 °C; en una caldera a pressió bull a més de 100 °C. A temperatura ambient la pressió de vapor de l'aigua és de només **0,0316 bar** (per això no bull), però si dins d'un recipient fem el buit per sota de 0,0316 bar, l'aigua començarà a bullir.

### 2.4. Tensió superficial
És la força que manté unides les molècules en la superfície d'un líquid. Per això l'aigua pot formar gotes o un insecte pot caminar-hi a sobre sense enfonsar-se. Amb additius **humectants i tensioactius (sabons)** podem reduir la tensió superficial de l'aigua per fer que penetri més fàcilment en materials sòlids porosos, o per la formació de bombolles (escumes d'extinció).

### 2.5. Capil·laritat
És la capacitat d'un líquid d'ascendir o descendir per un tub molt estret (un capil·lar), gràcies a la combinació de la tensió superficial i l'adhesió a les parets. En entorns bomberils pot observar-se en materials molt porosos o teixits, o en les primeres fases de propagació del foc quan el líquid penetra en un substrat (benzina en cartró, etc.).

## 3. Hidrostàtica

### 3.1. Pressió
La pressió es defineix com la **força exercida per unitat de superfície**:

**P = F / S**

- **P** és la pressió, en pascals (Pa).
- **F** és la força, en newtons (N).
- **S** és la superfície o àrea, en m².

*Exemple:* una persona recolzada sobre un sol peu exerceix una pressió més gran que sobre els dos, i encara menys si porta esquís (reparteix el pes sobre una superfície més gran).

#### 3.1.1. Unitats de pressió
Tot i que la unitat del SI és el **pascal (Pa)**, aquest és molt petit per a l'ús pràctic. Habitualment es fan servir altres unitats:

| Unitat | Equivalència aproximada |
|---|---|
| 1 pascal (Pa) | 1 N/m² |
| 1 bar | 100.000 Pa |
| 1 atmosfera (atm) | 101.325 Pa = 1,013 bar |
| 1 kg/cm² | 100.000 Pa = 0,98 bar |
| 1 m.c.a. (metres de columna d'aigua) | 9,80665 kPa (per aigua) |
| 1 mmHg (mil·límetres de mercuri) | 133,3 Pa |
| 1 psi (pounds per square inch) | 6.895 Pa |

> ⚠️ **Errada al temari oficial:** el manual diu «1 kg/cm² = 100.000 Pa = 0,98 bar»; el correcte és **1 kg/cm² = 98.066,5 Pa ≈ 0,98 bar** (atmosfera tècnica: 1 kgf = 9,80665 N). Els **100.000 Pa** són **1 bar**.

Per simplicitat en entorns operatius de bombers, sovint es considera: **1 bar = 1 kg/cm² = 1 atm**. En operacions habituals, una pressió de treball estàndard ronda els **7–15 bar** (en pascals serien 700.000–1.500.000 Pa, poc pràctic). **Cas pràctic:** per saber fins a quina alçada es pot impulsar l'aigua amb una pressió determinada s'aplica directament **1 bar = 10 metres de columna d'aigua**; així, si l'aigua surt a 8 bar des de la bomba, pot pujar fins a uns 80 metres (de forma ideal i sense pèrdues).

#### 3.1.2. Pressió atmosfèrica
L'atmosfera que envolta la Terra està formada per una barreja de gasos (principalment oxigen i nitrogen), té una alçada de més de 60 km i el seu pes exerceix una força sobre la Terra. Aquesta **pressió atmosfèrica** és d'**1 atm a nivell del mar**, i es pot expressar també com **1 atm = 760 mmHg = 1,033 kg/cm²**. L'experiment de **Torricelli** ho demostra amb una columna de mercuri dins d'un tub capgirat: el pes de la columna s'equilibra amb la pressió atmosfèrica exterior. Amb l'altitud, la pressió atmosfèrica **disminueix** (menys aire per damunt): per cada 100 metres d'ascens decreix aproximadament **0,129 m.c.a.**, fet molt rellevant en aspiració.

#### 3.1.3. Pressió absoluta i pressió relativa
Cal distingir el punt de referència:
- **Pressió absoluta:** la pressió total exercida per un fluid, mesurada des del **buit absolut** (pressió 0). Inclou la pressió atmosfèrica. Sempre és positiva.
- **Pressió relativa (o manomètrica):** la diferència entre la pressió real i la pressió atmosfèrica del lloc; és la que llegim en els manòmetres convencionals. Pot ser **negativa** si fem el buit.

**P absoluta = P relativa + P atmosfèrica**

#### 3.1.4. Manòmetres
Un **manòmetre** és l'instrument per mesurar la pressió d'un fluid. El més habitual és el de tipus **Bourdon**, un tub metàl·lic corbat que s'estira a mesura que augmenta la pressió; el moviment es transmet a una agulla. Com que l'exterior del tub està envoltat de la pressió atmosfèrica, la mesura és la **pressió relativa**. Un **vacuòmetre** mesura el buit o depressió (per sota de la pressió atmosfèrica). També hi ha aparells digitals (**transductors de pressió**). A Bombers fem servir manòmetres de pressió relativa (pressió d'impulsió de la bomba, aire dels ERA, coixins d'elevació...). A l'aspiració de la bomba tenim un **manovacuòmetre**, que mesura tant pressió com depressió, molt important en operacions d'aspiració (cal crear una depressió dins dels manegots per aprofitar la pressió atmosfèrica i fer entrar l'aigua).

### 3.2. Principi fonamental de la hidrostàtica (Llei de Stevin)
La pressió en un punt qualsevol d'un fluid en repòs és **directament proporcional a la profunditat** a la qual es troba:

**P = ρ · g · h**

- **P** és la pressió relativa (Pa).
- **ρ** (rho) és la densitat del líquid (kg/m³).
- **g** és la gravetat (9,8 m/s²).
- **h** és la profunditat o alçada de la columna líquida (m).

Aquesta és la **pressió hidrostàtica**, deguda a la columna de líquid que té per sobre. Si el líquid està en un recipient tancat i a pressió, cal sumar-hi la pressió del recipient. La llei ens diu que:
- Com més profund és un punt dins d'un líquid, més pressió suporta.
- La pressió **no depèn del volum** ni de la forma del recipient, sinó només de l'altura de la columna i de la densitat.
- A igual profunditat, la pressió és la mateixa en qualsevol punt horitzontal del líquid.

### 3.3. Principi de Pascal
"La pressió exercida en un punt qualsevol d'un líquid tancat i en repòs es transmet amb la mateixa intensitat i en totes les direccions a tots els punts del líquid i a les parets del recipient." A diferència dels sòlids (que transmeten força en una direcció), els líquids distribueixen la pressió de manera uniforme, de manera que un esforç aplicat en un punt pot generar grans forces en altres punts.

*Exemple (gat hidràulic):* dos èmbols de diàmetres diferents units per un circuit tancat ple d'oli. Si l'èmbol petit té 1 cm² i s'hi aplica 500 N, i el gran té 100 cm², la força al gran és **F = P · S = (500 N/cm²) · 100 cm² = 50.000 N**: hem multiplicat la força per 100, la relació de superfícies.

### 3.4. Principi d'Arquímedes
Un cos, total o parcialment submergit en un fluid, experimenta una **empenta vertical cap amunt** igual al pes del fluid que desplaça:

**E = ρ · g · V**

- **E** és la força o empenta hidrostàtica (N).
- **ρ** és la densitat del líquid (kg/m³).
- **g** és la gravetat (9,8 m/s²).
- **V** és el volum de líquid desplaçat pel cos (m³).

Això explica la **flotabilitat**: un objecte sura si la seva densitat mitjana és menor que la del fluid. Un vaixell d'acer sura perquè, gràcies a la seva forma buida, el volum d'aigua que desallotja pesa exactament igual que el vaixell; un tros d'acer massís s'enfonsa perquè no desallotja prou aigua. Cal tenir-ho en compte en recuperar objectes submergits (p. ex. un vehicle): el **pes aparent** sota l'aigua és menor que el real a l'aire, i a mesura que emergeix cada vegada "pesarà" més.

## 4. Hidrodinàmica
La hidrodinàmica estudia el comportament dels líquids incompressibles **en moviment**. Es basa en la conservació de la massa i de l'energia, i és fonamental per entendre com es comporta l'aigua en conduccions, mànegues, bombes i altres equips d'intervenció.

### 4.1. Circulació de fluids
La circulació pot ser amb superfície lliure (rius, canals...) o per dins d'un sistema de conduccions (mànegues, canonades, tubs). El que ens interessa és com es comporta l'aigua en conduccions.

#### 4.1.1. Circulació lliure o forçada
Segons la força motriu:
- **Circulació lliure:** el fluid es mou per **gravetat**, sense impuls mecànic (p. ex. un dipòsit elevat que descarrega cap a una planta baixa). Poc habitual en emergències.
- **Circulació forçada:** el líquid és impulsat per una **bomba**. És el tipus més comú en bombers, ja que permet impulsar l'aigua a grans distàncies i superar desnivells.

#### 4.1.2. Règim laminar i turbulent
- **Flux laminar:** moviment ordenat en què les partícules es desplacen en capes paral·leles sense barrejar-se. Apareix a velocitat baixa, sense remolins. Poc freqüent en sistemes de bombers.
- **Flux turbulent:** el més habitual en intervenció. Es dona a velocitat elevada, amb remolins i moviment desordenat; l'energia es dissipa més ràpidament i, per tant, hi ha **més pèrdues d'energia**.

### 4.2. El cabal i l'equació de la continuïtat

#### 4.2.1. El cabal
El **cabal (Q)** és la quantitat d'aigua que travessa una secció (S) d'una conducció en un temps determinat. Aquesta aigua circula a una velocitat (v); com més gran la velocitat per una mateixa secció, més cabal:

**Q = V / t = S · v**

- **Q** és el cabal (m³/s), **V** el volum (m³), **t** el temps (s), **S** la secció de pas (m²), **v** la velocitat del fluid (m/s).

Cal mantenir coherència d'unitats. Tot i que el SI expressa el cabal en m³/s, en el dia a dia dels bombers s'usen més el **litre per minut (l/min o lpm)** i el **metre cúbic per hora (m³/h)**.

*Exercici pràctic (cabal segons diàmetre, a 2,5 m/s):*

| Mànega | Cabal |
|---|---|
| Ø25 mm | 73,6 l/min |
| Ø45 mm | 238,6 l/min |
| Ø70 mm | 577,3 l/min |

Com més gran el diàmetre, més secció i més cabal a la mateixa velocitat. A la pràctica, a les mànegues de Ø25 l'aigua acostuma a circular més ràpid (fins a 6 m/s o més) per compensar la menor secció; a les de Ø70 la velocitat és més moderada (sovint ~4 m/s).

#### 4.2.2. L'equació de continuïtat
Es basa en la **conservació de la massa**. En un fluid incompressible, el cabal és constant en qualsevol punt d'una conducció: el que entra per un extrem és el mateix que surt per l'altre.

**Q = S₁ · v₁ = S₂ · v₂**

Això significa que **si l'àrea disminueix, la velocitat ha d'augmentar** per mantenir el mateix cabal. Si la conducció es bifurca, la suma de cabals de sortida és igual al cabal d'entrada, però el repartiment a cada branca pot no ser igual (dependrà de com siguin les conduccions després de la bifurcació).

### 4.3. L'equació de Bernoulli i l'energia del fluid
Amb un dipòsit i tubs verticals, amb l'aixeta tancada la superfície del líquid està a la mateixa alçada (principi dels **vasos comunicants**). En obrir la vàlvula, el líquid es posa en moviment i la pressió (indicada per la columna d'aigua o pels manòmetres) **baixa**, i baixa més com més gran és la velocitat. Això s'explica perquè un fluid incompressible que circula té **tres formes d'energia**:
- **Energia de pressió:** l'emmagatzemada per la pressió a què està sotmès. **E_pres = P · V**
- **Energia cinètica:** la que té per la seva velocitat. **E_c = ½ · m · v² = ½ · V · ρ · v²**
- **Energia potencial:** la deguda a la seva alçada (cota vertical). **E_p = m · g · h = V · ρ · g · h**

Suposant que no hi ha frecs (viscositat = 0), la conservació de l'energia diu que l'energia total (suma de les tres) és **constant** al llarg de la conducció:

**E_tot = P·V + ½·V·ρ·v² + V·ρ·g·h**

Dividint per el volum (V) obtenim l'**equació de Bernoulli** (amb dimensions de pressió, en Pa):

**P + ½·ρ·v² + ρ·g·h = constant**

- **P** és la pressió estàtica (la que mesurem amb els manòmetres).
- **½·ρ·v²** és la **pressió dinàmica**, associada a la velocitat del fluid.
- **ρ·g·h** és la **pressió potencial o gravitatòria**, associada a estar a una determinada alçada.

En un tram horitzontal l'alçada no varia (el terme potencial no canvia); el que canvia és la velocitat, i això explica la davallada de pressió estàtica, que en part es transforma en pressió dinàmica quan l'aigua es posa en moviment. En una canonada horitzontal on canvia el diàmetre: on el líquid es frena (secció més gran), l'energia cinètica es transforma en pressió (baixa la dinàmica, puja l'estàtica); on s'accelera (secció més estreta), a l'inrevés; però la **pressió (energia) total sempre es manté constant**. Si la secció no varia (velocitat constant, pressió dinàmica constant) i el tub puja, la pressió estàtica **disminueix** (es bescanvia per energia potencial); si baixa, augmenta. La pressió estàtica que es perd en pujar es recupera en tornar a baixar a la mateixa cota.

Amb les mànegues de bombers (Ø70, Ø45, Ø25) i els cabals de treball, les velocitats estan **per sota de 10 m/s** habitualment. El terme de pressió dinàmica per diferents velocitats és:

| Velocitat | Pressió dinàmica (½·ρ·v² amb ρ = 1.000) |
|---|---|
| 6 m/s | 500 · 6² = 18.000 Pa = **0,18 bar** |
| 10 m/s | 500 · 10² = 50.000 Pa = **0,5 bar** |
| 15 m/s | 500 · 15² = 112.500 Pa = **1,125 bar** |

Amb cabals normals (6 m/s) la davallada de pressió per posar en moviment l'aigua és **insignificant**. El que sí que fa variar molt la pressió són **els desnivells**, a raó d'**1 bar per cada 10 m de desnivell** (P_potencial = ρ·g·h = 1.000 · 10 · 10 = 100.000 Pa = 1 bar).

Una altra manera de treballar amb Bernoulli és dividir l'expressió pel pes específic (ρ·g), obtenint l'equació amb dimensions de **metres**, o **càrrega (H)** (energia per unitat de pes, alçada equivalent en metres de columna d'aigua):

**H_total = H_pressió + H_velocitat + H_alçada = P/(ρ·g) + v²/(2·g) + h = constant**

On h és l'alçada de la conducció respecte a una cota de referència (normalment el punt més baix). A Bombers, com que tenim manòmetres i treballem amb aigua, sempre pensem en pressions en bar, amb la transposició directa d'1 bar per cada 10 m de desnivell.

### 4.4. Pèrdues de càrrega
En el món real hi ha frecs inevitables que treuen energia al fluid, així que anem perdent energia al llarg de la conducció. Podem reformular Bernoulli com que la càrrega inicial ha de ser igual a la final més les pèrdues:

**H₁ = H₂ + ΔH**

Amb un fluid viscós, en una conducció horitzontal de secció constant anirem perdent **pressió estàtica** al llarg del tub (la dinàmica es manté, associada a la velocitat constant). Si hi ha canvis d'alçada, a més hi haurà bescanvis entre pressió i alçada. Hi ha dos tipus de pèrdues:
- **Pèrdues de càrrega lineals o primàries:** per la fricció del fluid amb les parets de la canonada. Proporcionals a la longitud, a la velocitat al quadrat i a la rugositat interior, i **inversament proporcionals al diàmetre**. Són la component principal en canonades llargues i rectes. Es calculen amb l'equació de **Darcy-Weisbach**:

**ΔH_L = f · (L/D) · (v²/2g) = f · 8·L·Q² / (π²·g·D⁵)**

On **f** és el coeficient de fricció de Darcy (depèn de la rugositat, la turbulència i la viscositat), **L** la longitud, **D** el diàmetre intern, **v** la velocitat mitjana, **Q** el cabal i **g** la gravetat.

- **Pèrdues de càrrega singulars o secundàries:** per canvis en la geometria o components addicionals (colzes, bifurcacions, vàlvules, ràcords, ampliacions i reduccions). No depenen de la longitud, sinó de la velocitat i del tipus de component:

**ΔH_S = K · v²/2g**

On **K** és un coeficient experimental per a cada tipus de component.

La pèrdua total és la suma: **ΔH = ΔH_L + ΔH_S**. Més enllà de les fórmules (que no apliquem en l'operativa), la idea clau és que les pèrdues de càrrega:
- Són **directament proporcionals a la longitud** de la instal·lació.
- Són **directament proporcionals al quadrat de la velocitat** (i, per tant, al quadrat del cabal).
- Són **inversament proporcionals a la 5a potència del diàmetre** (augmentar una mica el diàmetre redueix molt les pèrdues lineals).

Les pèrdues singulars, en general, són petites comparades amb les lineals quan les instal·lacions són llargues i els components ben dissenyats, i sovint es poden negligir; però certs accessoris poden produir pèrdues molt notables (bifurcacions en T, una vàlvula mig oberta o un **escanyament/plec** en una mànega flexible).

**Pèrdues de càrrega en mànegues.** A la pràctica fem servir instal·lacions de mànegues iguals unides una darrere l'altra. Tenim gràfiques de les pèrdues de càrrega de cada tipus (25, 28, 45 i 70 mm) en bars; coneixent el cabal obtenim la pèrdua per tram, la multipliquem pel nombre de mànegues, i sumant o restant el desnivell trobem la diferència de pressió entre l'inici i el final. Com que les mànegues són elàstiques i varien el diàmetre amb la pressió, poden tenir corbes a diferents pressions o una de promig. *Exemple:* a 8 bar i 700 l/min, una mànega de 45 mm té una pèrdua de gairebé **1,8 bar**, mentre que una de 70 mm poc més de **0,2 bar** (entre 8 i 9 vegades menys). Connectar mànegues una darrere l'altra és posar-les **en sèrie** (la pèrdua total és la suma); connectar-les **en paral·lel** (estesa doble entre dos punts) fa baixar dràsticament les pèrdues i gairebé duplica el cabal (p. ex. dues mànegues de 70 mm amb 600 l/min cadascuna: 0,16 bar de pèrdua per mànega passant 1.200 l/min en total, davant dels 0,56 bar que tindria una sola mànega).

> 📄 *El manual inclou diverses figures i les gràfiques de pèrdues de càrrega per tipus de mànega (pàg. 19–24) no recollides en el text.*

### 4.5. Aplicacions de Bernoulli

#### 4.5.1. Efecte Venturi
L'efecte Venturi es produeix quan un fluid circula per un conducte tancat que **s'estreny**: augmenta la velocitat i **disminueix la pressió**. Aplicant continuïtat i Bernoulli en dos punts: la relació de velocitats és la relació d'àrees, i el que es guanya en pressió dinàmica és el que disminueix la pressió estàtica. Es pot dissenyar perquè la pressió a l'estretament sigui **negativa** (per sota de l'atmosfèrica) i produeixi una **succió**. S'utilitza en:
- **Carburadors:** a l'estret, l'aire accelera i la baixa pressió aspira el combustible.
- **Mesuradors de cabal:** els tubs de Venturi mesuren el cabal registrant la caiguda de pressió.
- **Ejectors i bombes de buit:** aprofiten la baixa pressió per crear succió.
- **Premescladors en línia:** generen una succió que aspira l'escumogen i l'introdueix en el flux d'aigua principal.

#### 4.5.2. Teorema de Torricelli
El teorema de Torricelli relaciona la velocitat de sortida d'un líquid per un forat amb l'alçada de líquid que hi ha per sobre del forat. Aplicant Bernoulli entre la superfície lliure (punt 1, en repòs, a pressió atmosfèrica) i el forat (punt 2, també a pressió atmosfèrica): el punt 1 només té energia potencial, que es transforma en energia cinètica en el punt 2. La fórmula només aplica amb superfície lliure en contacte amb la pressió atmosfèrica i pèrdues de càrrega negligibles. **La velocitat de sortida no depèn de la mida del forat, només de l'alçada de columna de líquid.**

#### 4.5.3. Aspiració
En la maniobra d'aspiració volem fer pujar aigua des d'una cota inferior creant una **depressió** dins de la conducció, com quan xuclem amb una canyeta. En realitat no és el buit que "estira" el líquid, sinó la **pressió atmosfèrica que empeny**. En una situació ideal (buit perfecte, a nivell del mar) l'alçada màxima es podria calcular amb Bernoulli en pressions absolutes, però a la pràctica **no es pot arribar a més de 7 o 8 metres** d'aspiració amb les nostres bombes, per diverses raons que sumades limiten la capacitat:
- **Variació de la pressió atmosfèrica:** si és més baixa (major altitud o condicions meteorològiques), hi ha menys pressió que empeny (a 1.000 m d'altitud ja hem perdut ~1,29 m, a raó de 0,129 m.c.a. per 100 m).
- **Impossibilitat del buit absolut:** sempre queden restes d'aire, que mantenen la pressió per sobre del buit absolut. També hi influeixen la temperatura de l'aigua i la pressió de vapor (si baixem molt la pressió es forma vapor).
- **Conversió d'energia en velocitat:** en moure l'aigua, part de l'energia es transforma en energia cinètica, reduint l'alçada màxima.
- **Pèrdues de càrrega:** la fricció amb les parets i altres elements (connexions, colzes, vàlvules, filtres) redueix la pressió efectiva disponible.

La **densitat** també afecta (l'aigua de mar pesa més i costa més de fer pujar). Com més alçada hi hagi entre la bomba i la superfície lliure de l'aigua, menys energia disponible per moure l'aigua i, per tant, menys cabal.

### 4.6. Cop d'ariet
El cop d'ariet és un fenomen de **sobrepressió** que es produeix per **reduccions brusques de cabal**. Quan un fluid en moviment (amb energia cinètica) es troba de sobte amb una vàlvula que es tanca, l'energia cinètica es transforma en energia de pressió, creant una **ona de xoc** que es propaga a gran velocitat per la canonada; aquesta sobrepressió pot ser diverses vegades superior a la pressió de treball normal. *Símil:* gent corrent per un passadís; si tanquem la porta de cop, els del davant frenen en sec però els de darrere segueixen empenyent. Es manifesta amb un soroll de cop de martell repetit i pot causar:
- **Ruptura de canonades:** l'excés de pressió pot trencar canonades o unions.
- **Dany a bombes i vàlvules:** les ones de xoc poden danyar vàlvules de retenció, de seguretat o els impulsors.
- **Desplaçament de mànegues:** poden desplaçar-se o aixecar-se i causar cops o caigudes del personal.

Amb les **vàlvules de rosca** no hi ha problema (es triga prou a tancar-les). On cal cura és en les **vàlvules de bola**, que s'han de tancar **lenta i progressivament**, sobretot com més gran és el cabal (uns **8 segons en mànegues de 70 mm**). Les vàlvules motoritzades s'han de regular perquè el tancament sigui prou lent.

### 4.7. Cavitació
La cavitació es produeix quan, en una zona del circuit, **la pressió del líquid baixa tant que es formen bombolles de vapor d'aigua**. Quan aquestes bombolles arriben a una zona de pressió més alta, **col·lapsen bruscament**, produint petits impactes i oscil·lacions de pressió que poden: arrancar material de les superfícies (danyant components), generar vibracions i soroll, i reduir el rendiment hidràulic. Es dona especialment en **operacions d'aspiració**; el lloc més probable és **l'entrada axial de la bomba i el dors dels àleps del rodet**, on s'assoleixen les pressions més baixes; a mesura que el fluid avança pel rodet, la pressió augmenta i les bombolles imploden i danyen el rodet. Per evitar-la cal assegurar una bona estanquitat, evitar alçades d'aspiració elevades i no forçar la bomba.

## 5. Bombes
Les bombes hidràuliques transformen **energia mecànica en energia hidràulica** (pressió, velocitat o alçada). Així com en les canonades perdem càrrega per frecs, quan el fluid passa per la bomba **guanya càrrega**. Es classifiquen en dos grans tipus: **centrífugues** i **volumètriques**.

### 5.1. Bombes centrífugues
Transformen l'energia mecànica en energia cinètica i pressió. Són **les més utilitzades pels bombers**. Consten d'una **entrada axial**, un **rodet** i un **col·lector amb sortida tangencial**. El líquid entra pel centre del rodet i, per la força centrífuga, és impulsat cap a l'exterior. Entre el rodet i la carcassa **no hi ha estanquitat**. Passos de funcionament:
1. Arriba l'aigua per l'entrada axial provinent del tub d'aspiració.
2. L'aigua entra al rodet que, amb les seves pales, la impulsa cap a l'exterior a gran velocitat (la centrifuga).
3. L'aigua és recollida per un col·lector (o **voluta**) que, per la velocitat que porta, la transforma en energia de pressió.

Si es tanca la sortida, el rodet pot seguir girant i aportant energia (només en forma de pressió, no de velocitat), però hi ha una gran agitació del fluid que es converteix en calor i acaba escalfant-lo. Si es vol més pressió, l'aigua que surt d'un rodet es fa passar a l'entrada axial d'un altre: **bomba de dues etapes**, i es pot repetir (**bombes multietapa o multicel·lulars**). Un rodet amb més amplada axial (mateix diàmetre) dona més cabal. El disseny dels rodets influeix en el rendiment:
- **Rodet obert:** més senzill i econòmic, adequat per a líquids amb sediments.
- **Rodet tancat:** més eficient, millor rendiment, però més car.

La **voluta** és el col·lector que recull l'aigua a la sortida del rodet; la seva forma corba afavoreix la transformació d'energia cinètica en pressió. Les bombes centrífugues són **senzilles i robustes**, fàcils i econòmiques de fabricar i mantenir, i donen **grans cabals a pressions moderades**.

#### 5.1.1. Turbobomba
La turbobomba és un cas particular de bomba centrífuga. A diferència de les que són accionades per motors de combustió o elèctrics, és **accionada per un motor hidràulic amb aigua**.
- És **submergible** i, per tant, no li cal encebament ni la condicionen les limitacions de l'alçada d'aspiració.
- La bomba centrífuga rep l'aigua pel centre (a sota) i l'expulsa per centrifugació cap a la perifèria.
- La **turbina motora** (motor hidràulic) treballa a l'inrevés que el rodet d'impulsió: l'aigua entra per la perifèria i surt pel centre.
- El moviment de la turbina motora acciona el rodet d'impulsió a partir d'un **eix comú**.
- Les turbobombes habituals són per a esgotament d'aigua, optimitzades per a **grans cabals a poca alçada d'impulsió**.

### 5.2. Bombes volumètriques o de desplaçament positiu
Generen pressió mitjançant la compressió o desplaçament d'un **volum fix** de líquid en cada cicle. A diferència de les centrífugues, agafen una porció de líquid i apliquen força per fer-lo avançar costi el que costi, contra la pressió del circuit de sortida. Solen ser més complexes constructivament, però poden donar **pressions molt elevades**, són **autocebants** i algunes reversibles. El cabal està directament relacionat amb la velocitat d'accionament. Si es tanca la sortida, a diferència de les centrífugues, s'aturen o han de tenir un dispositiu que alliberi la pressió (**by-pass o vàlvula de sobrepressió**), ja que si no la pressió augmentaria infinitament.

#### 5.2.1. Bombes volumètriques rotatives
- **Bombes d'engranatges:** la rotació d'engranatges que engranen entre si desplaça el fluid, atrapat entre les dents i la carcassa, des de l'entrada fins a la sortida. Poden ser d'engranatges exteriors o interiors.
- **Bombes de lòbuls:** semblants a les d'engranatges.
- **Bombes de paletes:** un rotor amb paletes que es mouen radialment dins d'una carcassa; les paletes es mantenen en contacte amb la paret per força centrífuga o molles, i el fluid queda atrapat entre les paletes i la carcassa. També n'hi ha amb rotor flexible que es deforma en girar.
- **Bomba peristàltica:** uns rodets premen una mànega flexible per desplaçar el fluid ("munyint" la mànega). Molt precises i higièniques, ja que el fluid només toca la paret interior del tub; útils per a líquids agressius, corrosius o perillosos (al furgó de risc químic en portem una), indústria alimentària i sanitat.

#### 5.2.2. Bombes volumètriques o de moviment alternatiu
Utilitzen un **pistó o membrana** que es desplaça linealment. El funcionament és cíclic: aspira el fluid en un sentit i l'impulsa en el contrari. Generalment calen **vàlvules antiretorn** d'entrada i sortida. El flux és **polsant** (es pot mitigar amb diversos pistons). L'estanquitat de la cambra sol ser molt bona, amb pressions molt elevades.
- **Bombes de membrana:** no hi ha parts amb lliscament en contacte amb el fluid (sense contaminació per desgast), poden treballar amb fluids agressius química i físicament, i toleren funcionar en sec. La pressió i el volum estan limitats per les dimensions i resistència de la membrana. S'usen en indústria alimentària, farmacèutica i química (al furgó de risc químic en portem dues).
- **Bombes de pistó:** més llibertat de disseny (diàmetres, curses, estanquitat, materials). S'usen en hidronetejadores d'alta pressió, bombes oleohidràuliques o el depressor de pistons de les bombes Godiva. L'accionament pot ser lineal (palanques manuals, mitjans hidràulics o pneumàtics) o amb motors transformant rotació a lineal (cigonyal, manovelles, lleves).

Un tipus molt utilitzat en oleohidràulica és la **bomba de pistons axials**: els pistons estan disposats axialment al voltant de l'eix dins un rotor (com el barrilet d'un revòlver), en contacte amb un **pla inclinat** que força el vaivé a mesura que gira el rotor (l'angle del pla determina la cursa); no té vàlvules (l'entrada i sortida es fa per **lluernes**). Una evolució és la de **desplaçament variable** (**plat oscil·lant**): a 0° (perpendicular) el cabal és zero; com més s'inclina, més desplaçament i més cabal; fins i tot es pot inclinar en sentit contrari (angles negatius) per invertir el sentit del fluid. S'usa en transmissions hidrostàtiques amb control molt precís de la velocitat (excavadores, maquinària agrícola i forestal, grues, premses); la transmissió hidrostàtica de la bomba d'extinció del **BRP Scania** de Bombers de la Generalitat també en porta.

### 5.3. Corbes característiques
La **corba característica** és un gràfic que mostra la relació entre dues variables del sistema hidràulic, generalment **pressió i cabal**. Són essencials per entendre com es comportarà el sistema i per seleccionar el component adequat. Podem tenir la corba de la bomba (la dona el fabricant), la de la instal·lació o la d'un hidrant.

#### 5.3.1. Corba característica d'una bomba centrífuga
La corba P/Q d'una bomba centrífuga té l'aspecte: **a més cabal, menys pressió, i viceversa**. Hi ha una corba diferent per cada velocitat de gir del rodet (entremig s'interpola). Exemples de lectura d'una gràfica típica:
- A cabal zero (sortides tancades), a 1.800 rpm tindrem 30 bar, però a la que obrim una sortida la pressió comença a davallar notablement.
- A 1.800 rpm no arribarem mai als 350 l/min.
- A 2.400 rpm amb 300 l/min tindrem 20 bar; si el cabal puja a 400 l/min, la pressió cau a 10 bar.
- Per mantenir 20 bar amb 400 l/min, cal augmentar a 2.800 rpm.
- Per tenir 300 l/min a 30 bar, cal gairebé 3.000 rpm.
- A 3.600 rpm es pot mantenir 40 bar entre 0 i gairebé 400 l/min.

Les gràfiques dels fabricants (p. ex. una **Godiva 2010** de baixa pressió) tenen molta informació: cal fixar-se només en les corbes P/Q (blau) a diferents velocitats de gir i alçades d'aspiració. Normalment alimentem des de cisterna o hidrant (que ja donen una petita càrrega a l'entrada), així que ens quedem amb les corbes d'aspiració a 1,5 m.

> 📄 *El manual inclou les corbes característiques (bomba centrífuga, Godiva 2010, hidrant, bomba volumètrica, punt de funcionament) a les pàg. 34–38, no recollides en el text.*

#### 5.3.2. Corba característica d'un hidrant
Un hidrant pot estar alimentat per un dipòsit elevat o per un grup de pressió, per tant la seva corba és de l'estil de les centrífugues (**a més pressió, menys cabal**), però només en tenim **una** (no hi ha diferents velocitats de gir). D'un hidrant ens interessa sobretot la seva **capacitat de proveir cabal**; la pressió no tant (ja l'aconseguirem amb les nostres bombes). *Un hidrant que doni molta pressió en estàtic no implica que sigui bo.* Exemple: un hidrant que en estàtic dona més de 5 bar però, en demanar aigua, la pressió cau en picat i no dona més de 500 l/min (canonada petita o llarga, moltes pèrdues); un altre que dona menys pressió estàtica però pot subministrar fins a 2.500 l/min (canonades ben dimensionades).

#### 5.3.3. Corba característica d'una bomba volumètrica
La corba P/Q d'una bomba volumètrica és molt diferent: el desplaçament positiu fa que el **cabal sigui gairebé constant independentment de la pressió**, així que la corba és gairebé una **línia recta vertical**. La pressió augmenta fins a un límit (vàlvula de sobrepressió o trencament d'un component). El cabal es manté gairebé constant, excepte una lleugera disminució a pressions molt altes per les **fuites internes**.

#### 5.3.4. Punt de funcionament
Podem construir la **corba resistent** de tota la instal·lació (suma de les pèrdues de càrrega —mànegues, ràcords, llança...— més el desnivell a superar). El **punt de funcionament** és la **intersecció** entre la corba característica de la bomba i la corba resistent de la instal·lació: el cabal i la pressió que dona la bomba s'igualen amb els que el sistema necessita. És el punt de treball real de la bomba en aquella instal·lació. Exemples:
- Instal·lació horitzontal, bomba a 2.400 rpm: punt de funcionament **17 bar i 340 l/min**.
- Amb 100 m de desnivell (10 bar de pressió estàtica a vèncer), el nou punt **no** és 10 bar per sobre: a 27 bar la bomba dona molt menys cabal (~180 l/min) i, amb tant poc cabal, les pèrdues disminueixen; s'equilibra en **22 bar i 270 l/min**.
- Si augmentem la velocitat de gir (de 2.400 a 2.800 rpm) amb la mateixa instal·lació: nou punt **26 bar i 325 l/min** (augmenta la pressió **i** el cabal).

Si es modifiquen les condicions (règim de gir, alçada d'aspiració, nombre de mànegues, canvi de llança), canvia la corba corresponent i el punt de funcionament es mou.

## 6. Instal·lacions
Per portar l'aigua des de l'origen fins al punt on la necessitem fem servir conjunts de conductes connectats un a continuació de l'altre fins a formar una instal·lació (o **línia**):
- **Línies d'alimentació:** porten l'aigua des d'un punt de subministrament (dipòsit, bassa, hidrant...) cap a la bomba o cisterna.
- **Línies d'atac o extinció:** porten l'aigua des de la bomba cap al foc.
- **Instal·lacions d'esgotament:** porten l'aigua des de la bomba cap a un desguàs (clavegueram, riera...) en buidar un recinte inundat.

### 6.1. Mànegues
Les mànegues de Bombers són **flexibles, lleugeres, de fàcil manipulació i plegat**, en trams de **20 metres** normalment, dotades de **ràcords Barcelona** d'alumini als extrems. Es poden fabricar en altres longituds (30 o 40 m per a autoescales, 5 o 10 m per a l'alimentació d'autobombes des de l'hidrant). El **ràcord Barcelona** és lleuger, senzill i robust, **simètric** (qualsevol ràcord de la mateixa mida es connecta amb un altre), ràpid d'acoblar i desacoblar sense eines, estanc gràcies a la junta de goma, i **sota pressió no es pot desconnectar**. Les mànegues tenen certa elasticitat i augmenten molt lleugerament el diàmetre a pressions elevades (a part de reduir una mica la pèrdua de càrrega, acumulen energia elàstica que notarem en forma de pressió). Estan formades per **4 capes**:
- **Capes 1a i 3a** (vermell): impermeables i flexibles, donen un acabat llis a l'interior per a l'estanquitat i mínimes pèrdues de càrrega.
- **2a capa:** de fibres sintètiques d'alta resistència; dona la resistència per suportar les pressions de treball.
- **Capa exterior** (groc, per ser més visible): protegeix de talls i abrasió i facilita el lliscament pel terra (estries longitudinals); és resistent als productes químics, al contacte amb la flama i les altes temperatures.

Habitualment treballem amb tres diàmetres: **25, 45 i 70 mm**.

#### 6.1.1. Mànegues de 25 mm
Les més lleugeres i manejables. S'utilitzen per extingir focs forestals o urbans amb poca càrrega de combustible, amb cabals baixos. Poden usar-se en bombes d'alta pressió (**pressió de treball de 40 bars**). Per la seva poca secció tenen **grans pèrdues de càrrega** i només permeten cabals baixos. Es plegen en rotlle simple, rotlle doble (per a motxilles) o en madeixa. Hi cap aproximadament **mig litre d'aigua per metre lineal** (**10 litres per mànega de 20 m**).

#### 6.1.2. Mànegues de 45 mm
Més feixugues que les de 25 mm però permeten cabals superiors. S'utilitzen en incendis industrials amb gran càrrega de combustible. S'usen amb bombes de baixa pressió (**pressió de prova de 20 bars**). Les pèrdues de càrrega són menors que les de 25 mm, però encara massa elevades per a l'alimentació de cisternes. Es pleguen en rotlle simple i es despleguen per llançament o per tracció. Hi cap aproximadament **1,5 litres per metre lineal** (**30 litres per mànega de 20 m**).

#### 6.1.3. Mànegues de 70 mm
Les més utilitzades per **alimentar cisternes i monitors**. El seu pes i poca maniobrabilitat les fan poc adequades per a línies d'atac amb llança, però s'usen per fer les aproximacions en focs d'indústria. **Pressió de prova de 18 bars.** Es pleguen en rotlle simple i es despleguen per tracció. Hi caben gairebé **4 litres per metre lineal** (**77 litres per mànega de 20 m**). Un cop plenes són molt pesades i difícils de manipular.

#### 6.1.4. Accessoris per acoblar a les mànegues
Per complementar les instal·lacions disposem de diversos accessoris acoblables als ràcords: **vàlvules de bola, derivacions en T, reduccions, bifurcacions i trifurcacions, peus d'hidrant** i **llances** (vegeu 6.3).

### 6.2. Manegots
Les mànegues flexibles només poden treballar amb pressió: si la pressió baixa per sota de l'atmosfèrica (pressió relativa negativa) **col·lapsen**. En les maniobres d'aspiració treballem amb els **manegots**, conduccions **semirígides** formades per capes impermeables que envolten espires de fil d'acer, que mantenen la secció circular alhora que permeten la curvatura. Per treballar amb depressió el ràcord Barcelona no és adequat (no garanteix l'estanquitat amb pressions relatives negatives); amb els manegots fem servir **ràcords Storz**, que requereixen 2 claus de ganxo per acoblar-los. Tenim manegots de **110 mm per a les autobombes** i de **80 mm per a les motobombes**. A l'extrem d'entrada es connecta la **vàlvula de peu o "pinya"**, que fa de **filtre** (evita l'entrada d'objectes) i de **vàlvula antiretorn** (evita que es buidi la columna d'aigua i calgui tornar a cebar cada vegada que aturem la bomba).

### 6.3. Llances
Si a l'extrem de sortida no hi posem res, per molta pressió que tinguem sortirà un doll compacte que arribarà a poca distància. La **llança** té la funció fonamental de **donar velocitat al flux d'aigua** per aconseguir major distància de projecció. La més senzilla és un con amb un forat petit a la sortida (com posar el dit a la mànega de jardí). Les llances modernes tenen més prestacions: variar la forma i obertura del raig, variar el cabal, formar gotes de la mida adequada per millorar l'extinció per refredament, i tancar el flux; a més de ser ergonòmiques, lleugeres i robustes, i poder-se autonetejar les impureses.

#### 6.3.1. Tipus de raig
- **Raig tens:** surt en línia recta i pràcticament no augmenta la secció. Màxima distància de projecció i força d'impacte; útil per arribar lluny, penetrar en el combustible i remoure'l. Abasta poca àrea i pot escampar el combustible i el foc.
- **Con d'atac:** el raig s'eixampla formant un con, fins a uns **50°** d'obertura. Abasta més superfície però menys distància; s'utilitza per atacar incendis a curta distància i és la forma en què **s'absorbeix més calor** de l'incendi.
- **Cortina de protecció** (ventall o pantalla): con molt obert, a partir dels **50° fins a la màxima obertura (120°–130°)**. S'utilitza per protegir persones, béns o zones de l'efecte de la radiació del foc.

#### 6.3.2. Reacció del raig
La velocitat de l'aigua en sortir genera una força en sentit contrari al del raig: la **reacció del raig**, que ha de controlar el bomber que subjecta la llança. Per una mateixa llança, depèn de:
- **Pressió:** a més pressió, més velocitat i més reacció.
- **Cabal:** a més cabal, més massa d'aigua en moviment i més reacció.
- **Forma del raig:** amb un con molt obert la reacció és sensiblement menor que amb raig tens. Amb raig tens tota la força va cap endavant (reacció màxima); amb un raig polvoritzat molt obert, les components transversals es contraresten i el bomber només aguanta la component longitudinal.

La pressió i la mida de l'orifici determinen el cabal; per això les llances es classifiquen pel seu **cabal nominal**, referit habitualment a una pressió de **6 bar** (si la pressió real és superior, el cabal efectiu serà més gran). Les llances de 25 mm, en condicions habituals, poden ser maniobrades per **un sol bomber** (el segon ha d'estar preparat per ajudar si la reacció augmenta); les de més de 25 mm solen requerir el **suport del segon bomber** del binomi.

#### 6.3.3. Tipus de llances
A més de per la mida del ràcord (25 mm o 45 mm), les llances es diferencien pel **sistema de regulació del cabal**:
- **a) Llança de cabal variable:** un únic mecanisme de regulació; en girar el capçal es modifiquen **simultàniament** el cabal i la forma del raig. Des del tancament, obrint una mica hi ha poc cabal amb raig tens; obrint més, més cabal i el con es va obrint, fins a la màxima obertura (màxim cabal i cortina de protecció). Poden tenir o no vàlvula de bola per al tancament. *(Bombers de la Generalitat va desenvolupar-ne una específica per a incendis forestals, que en el primer tram regulava finament cabals molt baixos i tenia un salt notable de cabal.)*
- **b) Llança selectora de cabal:** permet regular de manera **independent** el cabal i la forma del raig. Sol tenir tres comandaments: una **vàlvula de bola** (obrir/tancar), un **capçal giratori** (forma del raig: tens o polvoritzat) i un **selector de cabal** (anell giratori amb els cabals nominals, normalment a 6 bar). La majoria tenen una posició **FLUSH** de màxima obertura (no és cabal de treball; serveix per expulsar partícules o brutícia).
- **c) Llança automàtica:** evolució de la selectora, incorpora un mecanisme de **regulació de pressió** que manté la pressió a la punta constant (dins d'uns límits). El gran avantatge és l'**estabilitat i consistència del con d'atac** encara que variïn la pressió o el cabal.

#### 6.3.4. Monitors
Un cas especial de "llança" són els **monitors**, per a grans cabals quan la reacció és massa elevada per controlar-la manualment. Un monitor és un **suport orientable** sobre el qual es munta una llança; habitualment amb mànegues de 45 o 70 mm. Poden ser **fixos** (vehicles, instal·lacions industrials) o **portàtils** (al final d'una estesa). Permeten orientar el raig horitzontalment i verticalment (manualment, amb volants o, en alguns, amb accionament elèctric i control remot). Alguns tenen **sistema d'oscil·lació** (moviment continu de costat a costat entre dos límits, accionat per una turbina moguda per la mateixa aigua). Es poden configurar amb diferents tipus de llança. Els portàtils **han d'estar ancorats** a un punt fix o estaca abans de posar-los en servei; el moviment vertical està limitat i **no poden treballar per sota d'un determinat angle** respecte a l'horitzontal (habitualment **30°–35°**), ja que per sobre d'aquest límit la component vertical de la reacció empeny el monitor contra el terra i el fregament evita que llisqui enrere.

#### 6.3.5. Llances d'escuma
Un altre cas especial: per la mànega arriba l'**escumant** (barreja d'aigua + escumogen) i en la mateixa llança s'hi afegeix aire per generar l'escuma. N'hi ha de diferents mides (25, 45 i 70 mm) i es classifiquen segons el **grau d'expansió** de l'escuma:
- **Baixa expansió:** incorpora poca quantitat d'aire; major distància de projecció (però menys que amb aigua sola) i bona adherència sobre superfícies verticals.
- **Mitja expansió:** incorpora més aire; genera molt més volum d'escuma, però menys distància de projecció.

Per obtenir una escuma de qualitat és imprescindible treballar amb la **pressió d'entrada a la llança recomanada pel fabricant**, ja que condiciona la correcta incorporació d'aire.

---

## Fórmules i xifres clau

> **Secció derivada del cos de la nota.** Recull les expressions i els valors numèrics
> del tema perquè l'**eina de tests de fórmules de l'app** els pugui llegir. Format fix
> (`Fórmula · Expressió · Variables i unitats · Apartat`). Les fórmules marcades amb
> ⚠️ **no** surten al manual 2026 i venen de l'[[#Annex]].

### Fórmules

| Fórmula | Expressió | Variables i unitats | Apartat |
|---|---|---|---|
| **Pressió** | `P = F / S` | P: pressió (Pa) · F: força (N) · S: superfície (m²) | §3.1 |
| **Pressió absoluta** | `P_abs = P_rel + P_atm` | Totes en Pa (o bar) | §3.1.3 |
| **Força sobre un èmbol** (Pascal) | `F = P · S` | F: força (N) · P: pressió (Pa) · S: superfície (m²) | §3.3 |
| **Llei de Stevin** (hidrostàtica) | `P = ρ · g · h` | P: pressió relativa (Pa) · ρ: densitat (kg/m³) · g = 9,8 m/s² · h: profunditat (m) | §3.2 |
| **Principi d'Arquimedes** | `E = ρ · g · V` | E: empenta (N) · ρ: densitat del líquid (kg/m³) · V: volum desplaçat (m³) | §3.4 |
| **Cabal** | `Q = V / t = S · v` | Q: cabal (m³/s) · V: volum (m³) · t: temps (s) · S: secció (m²) · v: velocitat (m/s) | §4.2.1 |
| **Equació de continuïtat** | `Q = S₁ · v₁ = S₂ · v₂` | S: secció (m²) · v: velocitat (m/s) | §4.2.2 |
| **Energia de pressió** | `E_pres = P · V` | E: energia (J) · P: pressió (Pa) · V: volum (m³) | §4.3 |
| **Energia cinètica** | `E_c = ½ · m · v² = ½ · V · ρ · v²` | m: massa (kg) · v: velocitat (m/s) | §4.3 |
| **Energia potencial** | `E_p = m · g · h = V · ρ · g · h` | h: alçada (m) | §4.3 |
| **Energia total del fluid** | `E_tot = P·V + ½·V·ρ·v² + V·ρ·g·h` | En joules (J) | §4.3 |
| **Bernoulli** (en pressió) | `P + ½·ρ·v² + ρ·g·h = constant` | Tots els termes en Pa. P: estàtica · ½ρv²: dinàmica · ρgh: potencial | §4.3 |
| **Bernoulli** (en càrrega) | `H = P/(ρ·g) + v²/(2·g) + h = constant` | H: càrrega (m.c.a.) — energia per unitat de pes | §4.3 |
| **Pressió dinàmica** | `P_din = ½ · ρ · v²` | Pa. Amb ρ = 1.000 → `500 · v²` | §4.3 |
| **Balanç amb pèrdues** | `H₁ = H₂ + ΔH` | En m.c.a. | §4.4 |
| **Darcy-Weisbach** (pèrdues lineals) | `ΔH_L = f · (L/D) · (v²/2g)` <br> `= f · 8·L·Q² / (π²·g·D⁵)` | f: coef. de fricció (adim.) · L: longitud (m) · D: diàmetre intern (m) · v: velocitat (m/s) · Q: cabal (m³/s) | §4.4 |
| **Pèrdues singulars** | `ΔH_S = K · v²/2g` | K: coeficient experimental del component (adim.) | §4.4 |
| **Pèrdua de càrrega total** | `ΔH = ΔH_L + ΔH_S` | En m.c.a. o bar | §4.4 |
| ⚠️ **Teorema de Torricelli** | `v = √(2 · g · h)` | v: velocitat de sortida (m/s) · h: alçada de columna sobre el forat (m). **No depèn** de la densitat ni del diàmetre del forat | §4.5.2 · Annex |
| ⚠️ **Premsa hidràulica** | `F₁ / S₁ = F₂ / S₂` | Multiplica la força; el **treball es conserva** | §3.3 · Annex |
| ⚠️ **Pes aparent** | `Pes aparent = Pes real − E` | En N | §3.4 · Annex |
| ⚠️ **Nombre de Reynolds** | `Re = (ρ · v · D) / μ = (v · D) / ν` | Adimensional. μ: visc. dinàmica (Pa·s) · ν: visc. cinemàtica (m²/s) | §4.1.2 · Annex |
| ⚠️ **Pes específic** | `γ = ρ · g` | γ en N/m³ | §2.1 · Annex |
| ⚠️ **Viscositat cinemàtica** | `ν = μ / ρ` | ν en m²/s | §2.2 · Annex |
| ⚠️ **Cabal per pressió** (llances) | `Q = K · √P` | K: factor hidràulic del fabricant | §4.2.1 · Annex |
| ⚠️ **Volum d'una mànega** | `V = (π · D² / 4) · L` | V: volum (m³) · D: diàmetre (m) · L: longitud (m) | §6.1 · Annex |
| ⚠️ **Factor de fricció laminar** | `f = 64 / Re` | Només en règim laminar (Re < 2.000) | §4.4 · Annex |
| ⚠️ **Alçada manomètrica** | `H = H_geomètrica + ΔH_totals + P_llança` | En m.c.a. | §5 · Annex |
| ⚠️ **Potència hidràulica** | `P_hidr = ρ · g · Q · H` <br> `P_eix = P_hidr / η` | En W. η: rendiment (adim.) | §5 · Annex |
| ⚠️ **Cop d'ariet — Jukovski** (tanc. ràpid) | `Δp = ρ · a · Δv` | a: celeritat de l'ona (m/s). Aplica si `t < 2L/a` | §4.6 · Annex |
| ⚠️ **Cop d'ariet — Michaud** (tanc. lent) | `Δh = (2 · L · v) / (g · t)` | t: temps de tancament (s). Aplica si `t > 2L/a` | §4.6 · Annex |
| ⚠️ **Temps crític del cop d'ariet** | `t_crític = 2L / a` | Temps d'anada i tornada de l'ona | §4.6 · Annex |

### Constants i equivalències a memoritzar

| Magnitud | Valor |
|---|---|
| Densitat de l'aigua (4 °C) | **1.000 kg/m³** = 1 g/cm³ |
| Densitat de l'aigua de mar | **1.025 kg/m³** |
| Viscositat dinàmica de l'aigua | **0,001 Pa·s** |
| Pressió de vapor de l'aigua (T. ambient) | **0,0316 bar** |
| Gravetat | **9,8 m/s²** (9,80665 exacte) |
| **Regla d'or** | **1 bar = 10 m.c.a.** = 1 kg/cm² ≈ 1 atm |
| 1 bar | 100.000 Pa |
| 1 atm | 101.325 Pa = 1,013 bar = 760 mmHg = 1,033 kg/cm² |
| 1 mmHg | 133,3 Pa |
| 1 psi | 6.895 Pa |
| Caiguda de P. atmosfèrica | **0,129 m.c.a. per cada 100 m** d'ascens |
| Alçada d'aspiració pràctica | **7–8 m** (⚠️ teòrica 10,33 m → Annex) |
| Pressió de treball habitual | 7–15 bar |
| Tancament segur d'una vàlvula de bola (Ø70) | **~8 segons** |

### Dades numèriques de les mànegues

| Ø | Cabal a 2,5 m/s | Litres per metre | Litres per tram de 20 m | Pressió |
|---|---|---|---|---|
| **25 mm** | 73,6 l/min | ~0,5 L | **10 L** | 40 bar (treball, alta pressió) |
| **45 mm** | 238,6 l/min | ~1,5 L | **30 L** | 20 bar (prova) |
| **70 mm** | 577,3 l/min | ~4 L | **77 L** | 18 bar (prova) |

---

## Vocabulari

> **Recull els termes que l'examen pot preguntar directament** i les paraules tècniques
> difícils del tema. Format fix (`Terme · Definició · Apartat`) perquè l'**eina de
> vocabulari de l'app** la pugui llegir.

| Terme | Definició | Apartat |
|---|---|---|
| **Fluid** | Substància que **flueix i es deforma contínuament** sota una força, per petita que sigui; no té forma pròpia. Inclou líquids i gasos | §1 |
| **Hidràulica** | Aplicació de la mecànica de fluids **als líquids** | §1 |
| **Hidrostàtica** | Estudi dels fluids **en equilibri / repòs** | §1 |
| **Hidrodinàmica** | Estudi dels fluids **en moviment** | §1 |
| **Densitat relativa** | Compara la densitat d'una substància amb la de l'**aigua dolça**; **sense unitats**. < 1 sura · > 1 s'enfonsa | §2.1 |
| **Viscositat dinàmica (η)** | Resistència interna d'un líquid a fluir (**Pa·s**). En els **líquids disminueix** quan puja la temperatura; en els **gasos augmenta** | §2.2 |
| **Pressió de vapor (Pv)** | Pressió de les molècules que s'escapen de la superfície i es fan vapor. **Augmenta amb la temperatura** | §2.3 |
| **Punt d'ebullició** | Temperatura a la qual la **pressió de vapor s'iguala a la pressió ambient** | §2.3 |
| **Tensió superficial** | Força que manté unides les molècules de la superfície d'un líquid; es **redueix** amb humectants i tensioactius | §2.4 |
| **Capil·laritat** | Capacitat d'un líquid d'**ascendir o descendir per un tub molt estret**, per tensió superficial + adhesió | §2.5 |
| **m.c.a.** | **Metres de columna d'aigua**; 1 m.c.a. = 9,80665 kPa. **1 bar = 10 m.c.a.** | §3.1.1 |
| **Pressió absoluta** | Mesurada des del **buit absolut**; inclou l'atmosfèrica. **Sempre positiva** | §3.1.3 |
| **Pressió relativa** *(manomètrica)* | Diferència respecte de l'atmosfèrica; la que llegim als manòmetres. **Pot ser negativa** | §3.1.3 |
| **Manòmetre de Bourdon** | Tub metàl·lic **corbat** que s'estira amb la pressió i mou una agulla. Mesura pressió **relativa** | §3.1.4 |
| **Vacuòmetre** | Mesura el **buit o depressió** (per sota de l'atmosfèrica) | §3.1.4 |
| **Manovacuòmetre** | Mesura **pressió i depressió alhora**; és el de l'**aspiració de la bomba** | §3.1.4 |
| **Transductor de pressió** | Aparell **digital** de mesura de pressió | §3.1.4 |
| **Llei de Stevin** | La pressió en un fluid en repòs és **directament proporcional a la profunditat**; **no depèn del volum ni de la forma** del recipient | §3.2 |
| **Principi de Pascal** | La pressió en un líquid **tancat i en repòs** es transmet **igual i en totes direccions** a tot el líquid i a les parets | §3.3 |
| **Principi d'Arquimedes** | Empenta vertical **cap amunt** igual al **pes del fluid desplaçat** | §3.4 |
| **Pes aparent** | Pes d'un cos submergit, **menor que el real**; augmenta a mesura que emergeix | §3.4 |
| **Circulació lliure** | El fluid es mou per **gravetat**, sense impuls mecànic | §4.1.1 |
| **Circulació forçada** | El fluid és impulsat per una **bomba**; la més comuna a bombers | §4.1.1 |
| **Flux laminar** | Moviment **ordenat en capes paral·leles** sense barrejar-se; a velocitat baixa. Poc freqüent a bombers | §4.1.2 |
| **Flux turbulent** | Moviment **desordenat amb remolins**; a velocitat elevada, **més pèrdues d'energia**. El més habitual en intervenció | §4.1.2 |
| **Cabal (Q)** | Quantitat d'aigua que travessa una secció per unitat de temps | §4.2.1 |
| **Equació de continuïtat** | Conservació de la massa: **si l'àrea disminueix, la velocitat augmenta** | §4.2.2 |
| **Vasos comunicants** | Amb l'aixeta tancada, la superfície del líquid queda **a la mateixa alçada** | §4.3 |
| **Pressió estàtica** | La que mesurem amb els **manòmetres** | §4.3 |
| **Pressió dinàmica** | Associada a la **velocitat** del fluid (½·ρ·v²) | §4.3 |
| **Càrrega (H)** | Energia per unitat de **pes**; alçada equivalent en **metres** de columna d'aigua | §4.3 |
| **Pèrdua de càrrega lineal** *(primària)* | Per **fricció amb les parets**. ∝ longitud, ∝ v², **inversament ∝ D⁵** | §4.4 |
| **Pèrdua de càrrega singular** *(secundària)* | Per **canvis de geometria** (colzes, vàlvules, ràcords). **No depèn de la longitud** | §4.4 |
| **Escanyament / plec** | Estrangulament d'una mànega flexible; produeix pèrdues singulars **molt notables** | §4.4 |
| **Mànegues en sèrie** | Connectades una darrere l'altra: la pèrdua total és la **suma** | §4.4 |
| **Mànegues en paral·lel** | Estesa doble entre dos punts: **redueix dràsticament** les pèrdues i gairebé **duplica el cabal** | §4.4 |
| **Efecte Venturi** | En un **estretament**, la velocitat **augmenta** i la pressió **disminueix**; pot arribar a ser negativa i produir **succió** | §4.5.1 |
| **Premesclador en línia** | Aplicació del Venturi: la succió **aspira l'escumogen** cap al flux d'aigua | §4.5.1 |
| **Teorema de Torricelli** | La velocitat de sortida per un forat **només depèn de l'alçada** de columna, **no de la mida del forat** | §4.5.2 |
| **Aspiració** | No és el buit que estira: és la **pressió atmosfèrica que empeny**. Màxim pràctic **7–8 m** | §4.5.3 |
| **Cop d'ariet** | **Sobrepressió** per **reducció brusca del cabal**; ona de xoc que pot trencar canonades. Cura amb les **vàlvules de bola** | §4.6 |
| **Cavitació** | La pressió baixa tant que es formen **bombolles de vapor** que després **col·lapsen**, arrancant material. Zona crítica: **entrada axial i dors dels àleps del rodet** | §4.7 |
| **Bomba centrífuga** | Transforma energia mecànica en cinètica i pressió. **La més usada pels bombers**. Entrada axial + rodet + col·lector tangencial. **Sense estanquitat** entre rodet i carcassa | §5.1 |
| **Rodet** | Peça amb pales que **centrifuga** l'aigua cap a l'exterior. **Obert** (econòmic, admet sediments) o **tancat** (més eficient, més car) | §5.1 |
| **Voluta** | **Col·lector de forma corba** que recull l'aigua del rodet i transforma **velocitat en pressió** | §5.1 |
| **Bomba multietapa** *(multicel·lular)* | L'aigua de sortida d'un rodet entra a l'axial d'un altre, per obtenir **més pressió** | §5.1 |
| **Turbobomba** | Bomba centrífuga **accionada per un motor hidràulic d'aigua**; **submergible**, no cal encebament. Per a **grans cabals a poca alçada** | §5.1.1 |
| **Bomba volumètrica** *(desplaçament positiu)* | Desplaça un **volum fix** per cicle. Dona **pressions molt elevades**, és **autocebant**; necessita **by-pass** si es tanca la sortida | §5.2 |
| **Bomba peristàltica** | Uns rodets **premen una mànega flexible** ("munyint-la"). El fluid només toca el tub → líquids **corrosius o perillosos** (furgó de risc químic) | §5.2.1 |
| **Bomba de membrana** | Sense parts amb lliscament en contacte amb el fluid; **tolera funcionar en sec** | §5.2.2 |
| **Bomba de pistons axials** | Pistons al voltant de l'eix (com el barrilet d'un revòlver) contra un **pla inclinat**; **sense vàlvules**, entrada/sortida per **lluernes** | §5.2.2 |
| **Plat oscil·lant** | Desplaçament **variable**: a 0° cabal zero; més inclinació, més cabal; angle negatiu **inverteix el sentit** | §5.2.2 |
| **Corba característica** | Gràfic **pressió/cabal**. En una **centrífuga**: a més cabal, **menys pressió**. En una **volumètrica**: cabal gairebé **constant** (recta vertical) | §5.3 |
| **Corba resistent** | Suma de les **pèrdues de càrrega** de la instal·lació **més el desnivell** a vèncer | §5.3.4 |
| **Punt de funcionament** | **Intersecció** entre la corba de la bomba i la corba resistent: el cabal i la pressió **reals** de treball | §5.3.4 |
| **Ràcord Barcelona** | Ràcord **simètric** d'alumini, sense eines, estanc per junta de goma; **sota pressió no es pot desconnectar** | §6.1 |
| **Ràcord Storz** | El dels **manegots**; cal **2 claus de ganxo**. S'usa perquè el Barcelona **no és estanc a pressions negatives** | §6.2 |
| **Manegot** | Conducció **semirígida** amb **espires de fil d'acer**, per a **aspiració** (les mànegues flexibles col·lapsarien). **110 mm** autobombes · **80 mm** motobombes | §6.2 |
| **Vàlvula de peu** *("pinya")* | A l'extrem del manegot: fa de **filtre** i de **vàlvula antiretorn** (evita haver de tornar a cebar) | §6.2 |
| **Llança** | Dona **velocitat al flux** per augmentar la distància de projecció | §6.3 |
| **Raig tens** | Línia recta, **màxima distància i força d'impacte**; poca àrea, pot escampar el combustible | §6.3.1 |
| **Con d'atac** | Con de fins a **50°**; és la forma en què **s'absorbeix més calor** | §6.3.1 |
| **Cortina de protecció** | Con molt obert, de **50° fins a 120°–130°**; protegeix de la **radiació** | §6.3.1 |
| **Reacció del raig** | Força en **sentit contrari** al raig. Augmenta amb la pressió i el cabal; **menor** amb con obert | §6.3.2 |
| **Cabal nominal** | Cabal amb què es classifica una llança, referit habitualment a **6 bar** | §6.3.2 |
| **Llança de cabal variable** | **Un sol** mecanisme: cabal i forma del raig canvien **simultàniament** | §6.3.3 |
| **Llança selectora** | Regula cabal i forma **independentment**: vàlvula de bola + capçal giratori + selector | §6.3.3 |
| **FLUSH** | Posició de màxima obertura per **expulsar brutícia**; **no és cabal de treball** | §6.3.3 |
| **Llança automàtica** | Manté la **pressió a la punta constant** → con d'atac **estable** | §6.3.3 |
| **Monitor** | Suport **orientable** per a grans cabals. Els portàtils **han d'anar ancorats** i no treballen per sota de **30°–35°** | §6.3.4 |
| **Escumant** | Barreja d'**aigua + escumogen**; a la llança s'hi afegeix **aire** per fer l'escuma | §6.3.5 |
| **Grau d'expansió** | Aire incorporat a l'escuma: **baixa** (més distància, bona adherència) · **mitja** (més volum, menys distància) | §6.3.5 |

---

## Annex

> ⚠️ **Contingut que NO ve del manual oficial MAN.GRAL.009.** Prové de la nota del
> temari anterior [[_Arxiu_Antic/T12_Hidraulica|T12 — Hidràulica (2019–2025)]], que
> estava construïda contra les preguntes reals dels exàmens.
>
> **Per què es conserva:** el temari 2026 encara **no se sap si és tancat**. Si ho fos,
> aquesta secció es pot ignorar per a l'examen. Mentre no se sàpiga, tot el que s'ha
> preguntat històricament i el manual nou no recull queda aquí.
>
> **Categories:** **C** = absent al manual però **útil i preguntable** · **D** = detall
> menor que el manual omet. La columna *Examen* cita la pregunta real que ho justificava.

### C · Contingut absent del manual i preguntable

| Contingut | Detall | Cat. | Examen |
|---|---|---|---|
| **Nombre de Reynolds** | `Re = ρvD/μ = vD/ν`. **Laminar < 2.000** · transitori 2.000–4.000 · **turbulent > 4.000**. Hi influeixen velocitat, diàmetre, densitat i viscositat (i la temperatura, indirectament). El manual nou parla de laminar/turbulent **sense mencionar Reynolds** | C | — |
| **Torricelli (fórmula)** | `v = √(2·g·h)`. Depèn de **g i h**; **no** de la densitat, el diàmetre del forat ni la rugositat. El manual nou el descriu però **no dona la fórmula** | C | 81/19.2#95 |
| **Alçada d'aspiració teòrica** | **10,33 m** a nivell del mar (760 mmHg); pràctica ≈ 7 m. L'efectiva és **sempre inferior** a la teòrica. En aspiració, el manovacuòmetre marca dècimes de bar negatives = metres que puja l'aigua (−0,3 bar ≈ 3 m) | C | — |
| **Cop d'ariet — fórmules** | **Jukovski/Zhukovsky** (tancament ràpid, `t < 2L/a`): `Δp = ρ·a·Δv` · **Michaud** (lent, `t > 2L/a`): `Δh = 2Lv/(g·t)`. Temps crític **2L/a** | C | 81/21#11 · 81/23#79 · 81/24#64 |
| **Cop d'ariet — dependències** | Directament ∝ velocitat/cabal, densitat i longitud. **Inversament** ∝ temps de tancament i ∝ elasticitat (**més elàstica = menys cop**). ⚠️ **No és exclusiu dels líquids** (també gasos i vapor). **No depèn del punt d'ebullició** | C | 81/21#11 · 81/23#79 · 81/24#64 |
| **Pèrdues de càrrega — factors** | Hi influeixen també la **rugositat (ε)** i la **viscositat/densitat** (via Reynolds i f). **No** hi influeix la pressió de treball en conducció **rígida**; en **flexible** el diàmetre s'eixampla amb la pressió i les PdC **disminueixen** | C | 81/19.2#17 · 81/24#15 |
| **Factor de fricció** | `f` depèn del **nombre de Reynolds** i de la **rugositat relativa ε/D** → **diagrama de Moody**. En règim laminar, **f = 64/Re** | C | — |
| **Taula de densitats** | Mercuri 13.600 · àcid sulfúric 1.840 · aigua de mar 1.025 · aigua 1.000 · oli ≈915 · alcohol etílic 789 · gasolina 680–750 · aire 1,2 (kg/m³) | C | 81/23#4 |
| **Pes específic (γ)** | `γ = ρ · g` [N/m³] | C | — |
| **Viscositat cinemàtica (ν)** | `ν = μ/ρ` [m²/s]. Unitats CGS: **poise** (1 Pa·s = 10 poise) i **stokes** (1 m²/s = 10⁴ St). La pressió **augmenta** lleugerament la viscositat dels líquids | C | 81/24#40 |
| **Unitats NO vàlides de pressió** | El **watt (W)**, el **joule (J)** i el **newton (N)** sols **no** són unitats de pressió. Sí ho són Pa, bar, atm, mmHg, PSI, kg/cm² | C | *(recurrent)* |
| **Baròmetre** | Mesura la **pressió atmosfèrica** (absoluta). El manual nou llista manòmetre, vacuòmetre i manovacuòmetre, **però no el baròmetre** | C | — |
| **Pressió relativa mínima** | ≈ **−1 bar**, perquè l'absoluta no pot baixar de 0 i l'atmosfèrica val com a màxim ≈ 1 bar | C | — |
| **Premsa hidràulica** | `F₁/S₁ = F₂/S₂`. Multiplica la força, però el **treball es conserva**: l'èmbol petit recorre **més distància** | C | — |
| **Paradoxa hidrostàtica** | A la mateixa profunditat i amb el mateix fluid, la pressió és igual **sigui quina sigui la forma** del recipient | C | — |
| **Pes aparent** | `Pes aparent = Pes real − E`. Taula: E > Pes → sura · E = Pes → flota en equilibri · E < Pes → s'enfonsa | C | — |
| **Tub de Pitot** | Mesura la **pressió total** del fluid en circulació; amb la pressió estàtica permet deduir la **dinàmica** i la velocitat | C | — |
| **Cabal en funció de la pressió** | `Q = K · √P`, amb **K** = factor hidràulic (constant del fabricant). Per a llances i ruixadors | C | — |
| **Volum d'una mànega** | `V = (π·D²/4)·L`. Trams de 20 m: **Ø25 → 9,8 L · Ø45 → 31,8 L · Ø70 → 77,0 L · Ø100 → 157,1 L**. ⚠️ El manual nou arrodoneix a 10 / 30 / 77 L i **no inclou el Ø100** | C | — |
| **Alçada manomètrica (H)** | `H = H_geomètrica + PdC_totals + P_requerida_llança` [m.c.a.] | C | — |
| **Potència de la bomba** | `P_hidràulica = ρ·g·Q·H` [W] · `P_eix = P_hidràulica / η` | C | — |
| **NPSH** | *Net Positive Suction Head*. Cal **NPSH disponible > NPSH requerit** per evitar cavitació. L'alçada d'aspiració disminueix amb l'**altitud** i amb la **temperatura** de l'aigua | C | — |
| **Taula de conversió de pressions** | Matriu completa atm/bar/kg/cm²/Pa/PSI/mmHg. **1 N/mm² = 1 MPa = 10 bar = 10⁶ Pa = 145 PSI**. L'**1 kg/cm²** és l'*atmosfera tècnica* (98.066,5 Pa) i **no** coincideix amb l'atm estàndard (101.325 Pa) | C | — |
| **Fluid ideal** | El que es considera **incompressible i sense viscositat** ni fregament (base dels càlculs teòrics) | C | — |
| **Velocitat màxima d'una línia** | És a la **punta de llança oberta**, on la secció és mínima (continuïtat) | C | — |
| **Pressió a la llança** | `P_llança = P_bomba − PdC_fregament − PdC_alçada`. Amb la llança **oberta** actuen les PdC per fregament; **tancada**, només les d'alçada | C | — |

### D · Detall menor que el manual omet

| Contingut | Detall | Cat. |
|---|---|---|
| **Cabal ∝ radi²** | Com que S = π·r², el cabal creix **amb el quadrat del radi** (i del diàmetre) | D |
| **Diferència de pressió entre 2 punts** | `P₂ − P₁ = ρ·g·(h₂ − h₁)` · amb superfície oberta: `P₂ = ρ·g·h + P_atm` | D |
| **Corba resistent ∝ Q²** | La corba resistent de la instal·lació és **creixent amb Q** i proporcional a **Q²** | D |
| **Protecció del cop d'ariet** | Vàlvules de **tancament progressiu** (comporta), mànegues **flexibles**, **calderins** i gots d'expansió | D |
| **Gravetat** | La nota vella usava **g = 9,81 m/s²**; el manual 2026 usa **9,8** | D |
| **Longitud equivalent** | Mètode alternatiu al coeficient **K** per calcular les pèrdues singulars | D |

### ⚠️ Discrepàncies entre el manual 2026 i el temari antic

| Punt | Manual 2026 (MAN.GRAL.009) | Nota vella (T12) |
|---|---|---|
| Volum mànega Ø25 (20 m) | **10 L** (~0,5 L/m) | **9,8 L** (càlcul exacte) |
| Volum mànega Ø45 (20 m) | **30 L** (~1,5 L/m) | **31,8 L** (càlcul exacte) |
| Gravetat | 9,8 m/s² | 9,81 m/s² |
| Equipament de bombes | **Inclòs** a §5 | Derivat a l'antic T19 |

> **Criteri:** en cas de conflicte, preval el **manual 2026** (és la font oficial del
> temari vigent). Els valors exactes de la nota vella es conserven aquí per si una
> pregunta antiga els fa servir.

---

## Preguntes de test

> Les preguntes tipus test d'aquest tema viuen a **`04_Preguntas_IA/P13_Hidraulica_i_bombes.md`** (banc IA, en revisió). Aquí no se'n manté cap còpia per evitar desincronització.

<!-- REGISTRE DE CANVIS
2026-07-17 · Redacció inicial des del manual MAN.GRAL.009 (V.2, 26/06/2026). Reproducció completa del text (hidrostàtica, hidrodinàmica, bombes, instal·lacions de mànegues/llances); netejats artefactes d'extracció pypdf i reconstruïdes totes les fórmules (P=F/S, Stevin, Pascal, Arquimedes, continuïtat, Bernoulli en pressió i en càrrega, Darcy-Weisbach, pèrdues singulars). Figures i gràfiques (Bernoulli, corbes característiques) marcades amb 📄. Fronteres afegides a _Fronteres.md (unitats de pressió → també T9; instal·lacions elèctriques/aigua d'edifici → T12).
2026-07-18 · Afegides les tres seccions noves (pilot del nou template, decidit amb Pau): `## Fórmules i xifres clau` (30 expressions + constants + dades de mànegues, per a l'eina de tests de fórmules de l'app), `## Vocabulari` (75 termes, format `Terme · Definició · Apartat`) i `## Annex` (delta complet vell→nou des de _Arxiu_Antic/T12: 26 entrades C + 6 D + taula de discrepàncies). Es conserven les referències a les preguntes d'examen que justificaven cada punt de la nota vella.
2026-12-09 · Errates (feedback Pau): §3.1.1 bloc ⚠️ Errada a la taula d'unitats (1 kg/cm² = 98.066,5 Pa ≈ 0,98 bar, no 100.000 Pa).
-->
