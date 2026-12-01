---
tema: 14
titol: Cartografia i orientació
bloc: "D · Instal·lacions i entorn físic"
font: "[[Tema-14-MAN.GRAL.002.pdf]]"
font_codi: MAN.GRAL.002 (V.1, 2026)
estat: revisat
revisat: "2026-07-27 (V1 ✅ Pau — reproducció del manual oficial; cobertura de bases verificada)"
preguntes: "[[P14_Cartografia]]"
generat: 2026-07-17 (des del manual oficial New)
manual_versio: "01"
manual_data_versio: 2026-02-01
manual_canvis: Redacció inicial del document
fidelitat: molt alta (text complet del manual; només netejat d'artefactes d'extracció)
---

| | Significat |
|:--:|---|
| 🔴 | Alt rendiment: això cau |
| ⚠️ | Parany / matís que enganya |
| 🔑 | Clau d'examen (amb ID) |
| ⚖️ | Discrepància entre fonts |
| 🔥 | Definició estrella |

# T14 · Cartografia i orientació

> Reproducció **completa** del manual operatiu bàsic de cartografia i orientació **MAN.GRAL.002**
> (Versió 01, 01/02/2026): tot el text, exemples inclosos. Només s'han netejat els artefactes
> d'extracció. Font: [[Tema-14-MAN.GRAL.002.pdf]]. Fronteres a [[_Fronteres]].

## Índex
1. [[#1. Introducció]]
    - [[#1.1. Objectius del manual]]
2. [[#2. La cartografia]]
    - [[#2.1. Les projeccions cartogràfiques]]
    - [[#2.2. Sistemes de coordenades i Datum]]
    - [[#2.3. El mapa]]
3. [[#3. L'orientació]]
    - [[#3.1. Orientar el mapa]]
    - [[#3.2. Altres formes d'orientació]]
    - [[#3.3. Altres referències aproximatives d'orientació]]
4. [[#4. El GNSS i els mapes digitals: la navegació moderna]]
    - [[#4.1. Principis de funcionament]]
    - [[#4.2. Fonts d'error]]
    - [[#4.3. Els sistemes existents]]
    - [[#4.4. Aparells i dispositius receptors]]
    - [[#4.5. Funcions d'un aparell GNSS]]
5. [[#5. Cartografia Operativa d'Emergències (COE)]]
    - [[#5.1. Base cartogràfica]]
    - [[#5.2. Elements específics]]
    - [[#5.3. Codificació de mapes]]
6. [[#6. SIG – Sistemes d'informació geogràfica]]
    - [[#6.1. Mapes base]]
    - [[#6.2. Capes]]
    - [[#6.3. Elements puntuals i maniobres]]
    - [[#6.4. Edició d'elements gràfics]]
    - [[#6.5. Eines disponibles]]

*Seccions complementàries (no numerades, derivades o alienes al manual):*
- [[#Fórmules i xifres clau]] · [[#Vocabulari]] · [[#Annex]]

## 1. Introducció
En l'àmbit de les emergències i les operacions de seguretat, la capacitat de localitzar-se i navegar amb precisió és una competència fonamental. A mesura que la tecnologia avança, les eines d'orientació digitals (GPS, mapes electrònics) han esdevingut indispensables. No obstant això, una comprensió sòlida dels principis de la cartografia i el domini de les eines tradicionals (mapa i brúixola) segueix sent vital per garantir una navegació segura i efectiva, **especialment en situacions de fallada tecnològica**.

### 1.1. Objectius del manual
Capacitar el personal en les habilitats d'orientació i navegació:
- Comprendre els fonaments de la cartografia (escala, corbes de nivell, sistemes de coordenades).
- Conèixer l'ús del mapa i la brúixola per orientar-se i planificar rutes.
- Utilitzar els dispositius GPS per obtenir i interpretar la posició.
- Integrar les diferents eines (mapa, brúixola, GPS) per a una navegació segura i precisa.
- Aplicar els coneixements en el context dels sistemes de localització del Cos de Bombers.

## 2. La cartografia
La cartografia és la ciència que s'ocupa de la **representació gràfica de la superfície de la Terra** o de parts d'aquesta. L'objectiu és crear i utilitzar **mapes**, que són models abstractes de la realitat. Un mapa no és la realitat, sinó una representació on la informació se selecciona i es prioritza: només hi ha la informació que el cartògraf (autor) hi ha posat d'acord amb la finalitat del document.

### 2.1. Les projeccions cartogràfiques
Per representar la superfície esfèrica de la Terra en un mapa pla, s'utilitzen les **projeccions cartogràfiques**. De forma senzilla, és com posar una bombeta al centre de la Terra i projectar els elements de la superfície sobre una pantalla; segons la forma i posició d'aquesta "pantalla" obtenim diferents projeccions, cadascuna amb les seves distorsions.
- Al **segle XVI**, **Gerardus Mercator** va proposar la **projecció cilíndrica normal**, pensada per a la navegació oceànica. El principal inconvenient és que la distorsió en zones allunyades de l'equador és molt gran.
- La **projecció transversal de Mercator** és una variant: en lloc d'un sol cilindre vertical, es disposen varis cilindres amb l'eix horitzontal, girats entre si, de manera que en cada cilindre només s'hi projecta una porció de la superfície (la que millor coincideix), minimitzant les distorsions.

### 2.2. Sistemes de coordenades i Datum
Les coordenades permeten definir de manera **inequívoca** la posició d'un punt sobre la superfície terrestre o el mapa.

#### 2.2.1. Coordenades geogràfiques
El sistema més conegut, basat en una graella de línies imaginàries: meridians i paral·lels.
- Els **paral·lels** són cercles concèntrics i paral·lels a l'equador. Serveixen per mesurar la **latitud** (angle respecte a l'equador).
- Els **meridians** uneixen el pol Nord amb el pol Sud, perpendiculars als paral·lels. Serveixen per mesurar la **longitud** (angle respecte al **Meridià de Greenwich**, el meridià 0).

Aquest sistema (en graus decimals o graus, minuts i segons) és molt utilitzat per a la navegació aèria i marítima (cobreix tota la Terra), en mapes globals d'internet (Google Maps, OpenStreetMap), aplicacions del mòbil i els aparells GPS per defecte. La seva representació en mapes terrestres és poc pràctica (poc intuïtiva i càlculs de distàncies complexos).

#### 2.2.2. Coordenades UTM
En la dècada de 1940, l'exèrcit dels EUA va definir el sistema **UTM (Universal Transverse Mercator)**, basat en la projecció transversa de Mercator. La superfície de la Terra es va segmentar en **60 porcions de 6° cada una** (numerades de l'1 al 60), anomenades **fusos**. Cada fus es divideix en 20 trossos (entre els paral·lels −80° i 84°; els casquets polars s'exclouen), identificats amb **lletres de la C a la X** començant des del Sud (s'exclouen la **I** i la **O** per no confondre amb números). Sobre cada fus es construeix una quadrícula ortogonal, assignant a cada punt una coordenada **X i Y** en metres (posició del vèrtex inferior esquerre d'un quadrat de 1×1 m):
- **Coordenada X:** distància al **meridià central del fus** (direcció Est-Oest). Al meridià central se li assigna **X = 500.000 m** (per no tenir valors negatius).
- **Coordenada Y:** distància a l'**equador** (direcció Nord-Sud). A l'hemisferi nord, l'equador és **Y = 0** i creix cap al nord; a l'hemisferi sud, l'equador és **Y = 10.000.000 m** i decreix cap al sud (per evitar negatius).

Una mateixa coordenada (X,Y) pot repetir-se en diferents fusos i hemisferis, de manera que cal indicar el **fus, la zona i les coordenades**. A **Catalunya** tot el territori és dins la zona **31T** (normalment no cal especificar-la); a la resta de la Península hi ha **tres fusos (29, 30 i 31)**. La zona indica l'hemisferi: **a partir de la lletra N** són zones de l'hemisferi nord. A Catalunya les coordenades UTM tenen sempre **6 xifres per a la X i 7 per a la Y**, cosa que permet detectar errors:
- (425, 4594) està en **quilòmetres**.
- (425888, 459482) probablement en metres, però a la Y li falta un número.
- (4594842, 425888) probablement en metres amb Y i X **girades**.

Com que és una quadrícula en metres, és molt fàcil fer càlculs de distància (per exemple, amb el **teorema de Pitàgores**). Entre el Parc de Cerdanyola (425888, 4594842) i el de Manresa (404540, 4621680): Cerdanyola és 21.348 m més a l'est, Manresa 26.838 m més al nord, i en línia recta els separa la hipotenusa (Pitàgores).

#### 2.2.3. El Datum
El **datum** és el sistema de referència que defineix la posició i orientació d'un sistema de coordenades. Una mateixa coordenada pot situar punts diferents segons el datum, i un mateix punt pot tenir coordenades diferents segons el datum. Històricament cada país feia servir el seu: **ED50** a Espanya i Europa, mentre que la navegació per satèl·lit usava el **WGS84**; la diferència entre tots dos (fins a **200 m**) provocava desajustos entre mapes i GPS. Per unificar criteris, la UE va adoptar l'**ETRS89 (1989)**, gairebé idèntic al WGS84, avui el sistema oficial a Europa (tot i que encara circulen mapes antics amb altres datums).

### 2.3. El mapa
Hi ha mapes de molts tipus segons la finalitat: polítics (fronteres), geològics (tipus de sòl), temàtics, climàtics, històrics, etc. En aquest manual ens centrem en el **mapa topogràfic**, el que s'utilitza per a la navegació i l'orientació, que busca representar el territori amb fidelitat. Normalment hi trobarem: el relleu i les altituds; elements naturals (cims, rius, llacs, boscos); infraestructures (carreteres, camins, ferrocarril, edificacions); límits administratius (municipis, comarques); toponímia (noms de llocs).

#### 2.3.1. Tipus de mapes
Segons el **suport**:
- **Mapes impresos** (paper): no necessiten cap dispositiu ni energia; però només hi ha el que es veu, no es poden modificar ni actualitzar i poden quedar obsolets.
- **Mapes digitals** (pantalla): permeten zoom i tenir diversos mapes al mateix dispositiu; però depenen de la tecnologia i les bateries.

Segons el **format i com es generen**:
- **Mapes ràster:** format d'imatge (fotografia o escaneig). Ocupen més memòria, representació rica en detalls; en fer zoom es **pixel·len** i no es poden modificar fàcilment.
- **Mapes vectorials:** representen la informació amb entitats geomètriques (punts, línies, polígons, text). Ocupen menys espai, més possibilitats i **no es pixel·len** en fer zoom (es generen al dispositiu). Un tipus de "mapa" ràster són les **ortofotos** (fotografies aèries o de satèl·lit georeferenciades), molt útils per orientar-se.

Segons la **disponibilitat**:
- **Mapes online:** requereixen connexió a Internet; informació més actualitzada, però problemes en zones sense cobertura.
- **Mapes offline:** descarregats prèviament; útils en zones sense cobertura, però ocupen espai i s'han d'anar actualitzant.

#### 2.3.2. Escala del mapa
L'escala és la **proporció constant** entre una distància al mapa i la distància real al terreny. Dues formes d'expressar-la:
- **Escala numèrica:** fracció o ràtio (p. ex. **1:25.000**): 1 unitat al mapa equival a 25.000 de la mateixa unitat al terreny (1 cm al mapa = 25.000 cm = **250 m** al terreny). Una **escala gran** és un mapa reduït poques vegades: **molt detall però poca àrea** (un 1:10.000 està a escala més gran que un 1:50.000).
- **Escala gràfica:** una línia dibuixada al mapa, dividida en segments, que indica directament les distàncies. El seu avantatge és que si el mapa s'amplia o es redueix (fotocòpia, mapa digital) es **redimensiona amb ell**, mantenint la relació amb la realitat.

En els mapes digitals l'escala numèrica no té gaire sentit (depèn de la mida de la pantalla); s'usa el concepte de **zoom o capes de zoom**, i solen incorporar una petita escala gràfica que s'ajusta automàticament, més funcions per mesurar distàncies i superfícies.

#### 2.3.3. Corbes de nivell
Les **corbes de nivell (o isohipses)** són les línies imaginàries que connecten tots els punts del terreny que tenen la **mateixa cota o altitud** sobre el nivell del mar. Representen la morfologia del terreny (3D) sobre un pla (2D). Imaginant que tallem el terreny a **llesques horitzontals**, el contorn de cada llesca és la corba de nivell. La separació vertical entre talls és l'**equidistància** (ha de venir indicada al mapa); està relacionada amb l'escala per no sobrecarregar-lo. Es representen amb una línia fina de color **marró**; cada cert nombre (generalment cada **5 corbes**) es dibuixa una **corba mestra** amb traç més gruixut (a vegades amb la cota altimètrica). En zones planes es poden afegir **corbes auxiliars** amb traç discontinu.

**Com s'interpreten:**
- **Pendent:** on les línies estan molt **juntes**, el pendent és pronunciat; on estan molt **espaiades**, el pendent és suau (terreny pla).
- **Turons i cims:** cal identificar les corbes que es tanquen sobre si mateixes (poden ser clots o turons; probablement turons). Si veiem superfícies d'aigua (mar, llacs), al voltant **puja**.
- **Carenes i valls:** línies amb forma de "V" o "U". Les més **punxegudes** solen ser valls (erosió de l'aigua), i normalment hi venen dibuixats els cursos d'aigua.
- **Cursos d'aigua naturals** (rierols i rius): creuen les corbes de nivell **perpendicularment** (l'aigua segueix la línia de màxim pendent; els canals artificials no). Allà on comencen és el punt més alt, i s'ajunten seguint avall; identificant el curs principal i els afluents es dedueix el sentit del pendent.
- Un camí **paral·lel** a una corba de nivell és molt horitzontal (no guanya ni perd alçada); un que **creua** corbes té pendent.

#### 2.3.4. Elements del mapa
A part de les corbes de nivell, un mapa topogràfic conté molta informació gràfica. No hi ha un estàndard estricte: el cartògraf tria com representar cada element (traços, colors) segons la finalitat. Els més habituals: **relleu i altituds** (corbes de nivell), **elements naturals** (cims, rius, llacs, boscos), **infraestructures** (carreteres, camins, ferrocarrils, edificacions), **límits administratius** i **toponímia**. Segons la naturalesa, els elements poden ser:
- **Puntuals:** cims, punts quilomètrics, pous.
- **Lineals:** rius, camins, carreteres, ferrocarrils.
- **Àrees:** mar, llacs, tipus de terreny, construccions.
- **Text:** topònims.

Per interpretar la informació, tot mapa hauria de tenir una **llegenda** (la clau per entendre el mapa), tot i que no sempre hi és o no és fàcil de localitzar (especialment en digitals).

#### 2.3.5. L'ombrejat
L'**ombrejat** consisteix a enfosquir àrees del mapa com si el terreny estigués il·luminat per una font de llum (generalment del **nord-oest**), creant una sensació tridimensional que facilita visualitzar el relleu. L'orientació d'aquest "sol" és **totalment arbitrària** i no sempre correspon a una posició real; l'objectiu és la que faci més fàcil visualitzar el relleu.

## 3. L'orientació
L'orientació és l'habilitat de saber la nostra posició i com desplaçar-nos eficaçment a un altre punt. Ens permet respondre dues preguntes: **On soc?** (determinar la ubicació) i **Com arribo a...?** (planificar i executar una ruta). Les eines principals són:
- **El mapa:** representació gràfica del terreny; ens permet anticipar el que trobarem més enllà del que veiem.
- **La brúixola:** determina el Nord magnètic i orienta el mapa.
- **El GPS:** dispositiu que, mitjançant satèl·lits, dona una posició precisa amb coordenades.
- **Mapes digitals:** informació dels mapes en pantalla, normalment amb la posició del GPS integrada.
- **Navegadors:** un pas més enllà (mapes digitals + GPS + programari) que calculen la ruta òptima i guien la navegació.

### 3.1. Orientar el mapa
Un principi fonamental és tenir el mapa **ben orientat**: que la seva orientació es correspongui amb el terreny. Si mirem el mapa amb el nord cap amunt però estem encarats cap al sud, tot el terreny està girat 180° respecte al mapa i és molt fàcil equivocar-se. Una bona pràctica és **orientar el nord del mapa cap al nord veritable** i situar-nos encarats cap allà on volem anar (encara que el mapa quedi "del revés" i els textos girats). La manera clàssica és amb la brúixola; sense brúixola, es pot orientar agafant referències properes del terreny (un turó, l'orientació de la carretera, una edificació, la forma d'un camp) i girant el mapa fins que coincideixi.

#### 3.1.1. La brúixola
La brúixola indica el **Nord magnètic** mitjançant una **agulla imantada** que s'alinea amb el camp magnètic de la Terra. Per usar amb un mapa, les més adequades són les **planes i transparents**, amb una fletxa de direcció a la base, regles per mesurar distàncies i un cercle graduat giratori (**limbe**).

**Orientar el mapa amb brúixola:**
1. Col·loca el mapa horitzontalment.
2. Situa la brúixola sobre el mapa, orientant la fletxa de direcció cap al nord del mapa.
3. Gira el mapa i la brúixola junts fins que l'agulla s'alineï amb el nord de la brúixola. El mapa estarà orientat.

El Nord magnètic **no coincideix exactament** amb el geogràfic (hi ha una petita desviació que varia amb el lloc i els anys, indicada al mapa), però és molt petita (**no arriba als 2°**) i, a efectes pràctics, fem coincidir el nord del mapa amb l'agulla. Cal mantenir la **horitzontalitat** (si la inclinem massa, l'agulla es trava) i **allunyar-la d'altres camps magnètics i objectes metàl·lics** (torres elèctriques, cotxes, dispositius electrònics, estructures d'acer i formigó armat).

**Tirar visuals (obtenció d'un azimut):** per determinar la direcció d'un punt llunyà (una columna de fum) es mesura l'**azimut**, l'angle respecte al nord. La tècnica més eficaç per localitzar-lo és la **triangulació**: si diversos observadors prou separats, des de posicions conegudes, determinen l'azimut d'un mateix objectiu, la posició es determina on es creuen les visuals (mínim dos observadors; com més, més precís). Per prendre una visual cap a un objecte: (1) apunta la fletxa de direcció cap a l'objecte; (2) gira el limbe fins que l'agulla s'alineï amb el nord del limbe; (3) l'angle al limbe és l'azimut. I a l'inrevés, si ens donen un rumb: (1) gira el limbe fins que la fletxa coincideixi amb el rumb; (2) gira la brúixola fins que l'agulla apunti al nord del limbe; (3) la fletxa apunta el rumb buscat.

### 3.2. Altres formes d'orientació

#### 3.2.1. Orientació a partir del sol
**Hora oficial vs. hora solar.** L'hora oficial espanyola no coincideix amb la solar: en horari **d'estiu** cal restar **dues hores** a l'oficial; en horari **d'hivern**, **una hora** (p. ex. 10 d'agost, 15:30 oficial → **13:30 solar**). *(L'horari d'estiu va de l'últim diumenge de març a l'últim d'octubre.)*

**Punts de sortida i posta del sol.** El sol només surt exactament per l'est i es pon per l'oest **dos dies l'any, en els equinoccis (21 de març i 23 de setembre)** i només en terreny pla; la resta de l'any és aproximat. A l'estiu el recorregut és molt llarg: el **solstici d'estiu (~22 de juny)** surt aproximadament pel **NE** i es pon pel **NO**; a l'hivern és molt curt: el **solstici d'hivern (22 de desembre)** surt pel **SE** i es pon pel **SO** (diferència de fins a 90°).

**Posició del sol a determinades hores** (hores solars): a les **12:00 h** el sol és exactament sobre el **sud** (una estaca clavada projectaria l'ombra cap al **nord**). De manera aproximada: a les 6:00 h a l'**est**, a les 9:00 h al **SE**, a les 15:00 h al **SO**, a les 18:00 h a l'**oest**.

#### 3.2.2. Orientació amb un rellotge de manetes
Un rellotge convencional pot trobar els punts cardinals. Primer cal posar-hi l'**hora solar**; després s'aguanta horitzontalment i s'apunta la **maneta de les hores cap al Sol**. La **bisectriu** entre la maneta de les hores i la xifra **12** assenyala cap al **Sud**.

#### 3.2.3. Orientació a partir dels estels
**L'Estrella Polar** resta fixa i assenyala directament cap al **nord geogràfic**. Per localitzar-la, busca l'**Ossa Major ("El Carro")**: les dues estrelles de l'extrem de la "cullera" assenyalen cap a la Polar, a una distància **quatre vegades** superior a la que les separa. La Polar és de **segona magnitud** (no molt brillant), però fàcil de reconèixer perquè al voltant no hi ha altres estels brillants. Si l'Ossa Major no és visible, es troba a partir de **Cassiopea**: la bisectriu de qualsevol dels dos angles de la "W" apunta aproximadament cap a la Polar.

**La Lluna** dona una aproximació dels cardinals: en fase **creixent**, el cantó il·luminat assenyala cap a l'**Oest**; en fase **minvant**, cap a l'**Est**. A més, unint imaginàriament els dos extrems de la Lluna i allargant la línia fins a l'horitzó, el punt d'intersecció marca aproximadament el **sud**.

### 3.3. Altres referències aproximatives d'orientació
Elements que poden ajudar de manera molt bàsica quan no disposem de cap eina:
- **Molsa al tronc d'un arbre:** creix a les zones més ombrívoles i humides (normalment cap al **Nord**).
- **Anells de creixement:** en soques tallades, més junts cap al cantó que rebia menys sol (normalment cap al **Nord**).
- **Esglésies i ermites:** l'altar sol assenyalar cap on surt el sol (cap a l'**Est**).
- **Plaques solars:** els panells fotovoltaics estan gairebé sempre orientats cap al **Sud**.
- **Mètode de l'ombra:** observant el desplaçament de l'ombra d'un pal es determina aproximadament l'eix Oest–Est i, per perpendicular, el Nord–Sud.

## 4. El GNSS i els mapes digitals: la navegació moderna
Un **Global Navigation Satellite System (GNSS)** utilitza satèl·lits per determinar la posició geogràfica, l'altitud i la velocitat d'un receptor. El més conegut és el **GPS**.

### 4.1. Principis de funcionament
Es basa en una arquitectura de **tres segments**:
- **Segment espacial:** una constel·lació de satèl·lits que orbiten la Terra, transmetent senyals de ràdio amb la seva posició i l'hora exacta.
- **Segment de control:** una xarxa de bases terrestres que monitoritzen els satèl·lits per ajustar-ne les òrbites i sincronitzar-ne els **rellotges atòmics**.
- **Segment d'usuari:** els receptors GNSS (mòbils, dispositius dedicats).

El càlcul de la posició es fa per **trilateració** (com la triangulació però amb distàncies), a partir del temps que tarda el senyal a viatjar des de diversos satèl·lits (un **mínim de quatre** per a una posició en 3D). Per a la precisió, és crucial que els rellotges dels satèl·lits i del receptor estiguin perfectament **sincronitzats**.

### 4.2. Fonts d'error
- **Errors de propagació atmosfèrica:** els senyals s'afecten en travessar la ionosfera i la troposfera.
- **Geometria dels satèl·lits:** cal que estiguin ben repartits per l'espai damunt nostre (no tots al mateix costat o cap a l'horitzó).
- **Ocultació del senyal:** edificis, barrancs o interiors (túnels, coves) bloquegen o debiliten el senyal.
- **Rebots (efecte multicamí):** el senyal rebota en superfícies properes i arriba per camins més llargs, i la posició queda desplaçada.
- **Errors del receptor:** calibratge, programari o l'ús d'un **datum incorrecte**.
- **Error intencionat:** en zones de conflicte, el senyal es pot degradar per a ús civil.

### 4.3. Els sistemes existents
El terme GNSS engloba diversos sistemes. El més antic i conegut és el **GPS (EUA)**, nascut amb finalitats militars i obert després a l'ús civil. Altres:
- **GLONASS:** Rússia, cobertura global.
- **Galileo:** Unió Europea, principalment per a ús civil, cobertura global.
- **BeiDou (BDS):** Xina, cobertura global.
- **QZSS:** Japó, millora la precisió a l'Àsia-Pacífic (previst esdevenir global).
- **NavIC:** Índia, cobreix l'Índia i regions veïnes.

La majoria de receptors moderns poden usar diversos sistemes alhora, millorant cobertura i precisió.

### 4.4. Aparells i dispositius receptors

#### 4.4.1. Aparells GPS dedicats
Robustos i fiables, ideals per a activitats a l'aire lliure exigents, amb funcions avançades (cartografia digital, sensors). Els **rellotges amb GPS** són més lleugers, resistents a l'aigua, amb funcions de salut. Els **telèfons, tauletes i ordinadors** han democratitzat la navegació (potència, pantalles grans), tot i que amb menys autonomia i robustesa. El programari pot ser de **visors de mapes** o de **navegadors** (guia pas a pas). El senyal GNSS és **independent de la cobertura mòbil**: sense dades encara obtenim posició, però només funcionen els mapes descarregats en local.

#### 4.4.2. Navegadors de vehicles
Integrats en vehicles, usen GNSS i mapes digitals per donar indicacions de ruta, trànsit en temps real, estimacions de temps i llocs d'interès.

#### 4.4.3. Drons i altres vehicles autònoms
El GNSS és fonamental per a la navegació de drons i altres vehicles (pilotats remotament o autònoms), habilitant:
- **Rutes programades:** seguir una trajectòria de forma autònoma.
- **Retorn automàtic al punt de sortida (RTH o RTL):** en cas de pèrdua de senyal, bateria baixa o ordre, tornar al punt d'enlairament.
- **Límits geogràfics d'operació:** un perímetre virtual, que pot ser **geofence o gàbia** (perquè no surti d'una àrea) o **àrees restringides** (perquè no entri on no és permès: aeroports, zones militars).

### 4.5. Funcions d'un aparell GNSS
Funcions bàsiques:
- **Adquisició de la posició:** mostra la ubicació actual (coordenades i altitud). Un **"waypoint"** és un punt d'interès que l'usuari guarda com a referència.
- **Velocitat:** es calcula a partir de la diferència entre posicions en el temps.
- **Gravació de la ruta ("track"):** enregistra el recorregut (seqüència de posicions, per temps o distància).
- **Navegació cap a un waypoint:** guia amb direcció i distància en línia recta.
- **Seguiment de rutes descarregades:** carregar rutes o tracks d'altres usuaris.
- **Estadístiques del recorregut:** distància, temps, desnivell acumulat...

Si inclou **visor de mapes digitals**: visualització de mapes i ortofotomapes (amb la posició real sobre el mapa); càlculs de distàncies, desnivells (si té un **model d'elevació digital, DEM**) i superfícies. Els **navegadors** afegeixen: cerca de la destinació, càlcul de la ruta òptima, visualització esquemàtica, guiatge pas a pas (pantalla, veu, realitat augmentada), recàlcul si ens desviem, i informació en temps real (hora d'arribada, límits de velocitat, embussos).

## 5. Cartografia Operativa d'Emergències (COE)
La cartografia és una eina fonamental per a un cos d'emergències, tant per a la intervenció com per a la prevenció. El Cos de Bombers de la Generalitat de Catalunya ha desplegat la seva pròpia cartografia, la **Cartografia Operativa d'Emergències (COE)**, que permet l'aproximació, l'anàlisi i el treball durant l'emergència, i l'inventari d'infraestructures d'extinció (camins forestals, punts d'aigua). Permet obtenir una visió global de l'escenari, analitzar els riscos i necessitats, i millorar la coordinació compartint un mateix llenguatge operatiu. Es distribueix en **format paper** (també digital al SIG-Bombers). Característiques:
- Cobertura de **tot el territori de Catalunya**.
- **Escala 1:25.000**.
- **Equidistància 10 m**.
- **Doble sistema de coordenades:** UTM i geogràfiques.
- **Datum ETRS89**.
- Sistema de posicionament complementari, el **codi SOC**.
- Representació clara de les infraestructures operatives.

### 5.1. Base cartogràfica
La COE es desplega a partir de la base cartogràfica de l'**Institut Cartogràfic i Geològic de Catalunya (ICGC)**, l'organisme oficial encarregat de la informació geogràfica i cartogràfica del territori. Sobre aquesta base (corbes de nivell, cursos d'aigua, xarxa viària, topònims), Bombers complementa la COE amb **capes pròpies** (xarxa de pistes principals, hidrants, punts de risc, benzineres...).

### 5.2. Elements específics

#### 5.2.1. Xarxa de camins
Es consideren **camins** els elements de la xarxa viària que no són carretera, autopista, carrer ni corriol. Es classifiquen en primaris, secundaris, terciaris o no accessibles a **BRP (Bomba Rural Pesada)**:
- **Primari:** possible el creuament de dos vehicles pesats (BRP) amb seguretat en **qualsevol punt** (amplada mínima **6 m**). Es representa amb línia **groga contínua**.
- **Secundari:** creuament possible en alguns punts amb sobreample, no molt separats (**cada 100 a 150 m**); amplada entre **3 i 5 m**. Línia **groga amb puntejat verd** (més groc que verd).
- **Terciari:** **no** és possible el creuament segur de dos vehicles pesats; amplada mínima **3 m**. S'han de considerar d'un sol sentit o amb control de circulació. Traç amb **alternança de groc i verd fosc**.
- **No accessibles a BRP:** vies que per amplada o altres condicions (pendent, corbes, ferm) no són aptes per a un camió (sí per a vehicle lleuger). Traç **discontinu vermell** sobre blanc.
- **No classificades:** la resta de camins de la base cartogràfica dels quals no es coneixen les característiques (no revisats); cal revisar-los abans d'entrar-hi. Traç **negre continu**.

Si **no** estan pavimentats, les vores del traç són **verdes** (vermelles les no accessibles a BRP); si estan **pavimentats**, el lateral és **negre**, i les primàries canvien el traç central de groc a **marró**.

#### 5.2.2. Punts d'aigua
Es considera **punt d'aigua** qualsevol lloc on es pugui omplir el camió. Per una banda, basses, piscines i dipòsits (naturals o artificials); a la llegenda es diferencien segons siguin bassa/piscina, punt natural o dipòsit cobert, si són accessibles per **helicòpters** (una **T** sobre el símbol) i d'**ús públic** (fons groc). Es simbolitzen a part els **punts d'aigua per a incendis forestals (PAIF)**, reserves que compleixen: capacitat **superior a 200 m³** (també els construïts sota l'antic criteri de 120 m³), accessibles per mitjans **aeris i terrestres** d'extinció, i amb mecanismes de manteniment. Per altra banda, els **hidrants**: de **columna** (visibles), d'**arqueta** (difícils de localitzar) o **no classificats**; una **aspa** al damunt indica que fa temps que no s'ha revisat (no és garantia de funcionament).

#### 5.2.3. Altres infraestructures
La COE també incorpora: franges de baixa càrrega de combustible, punts de guaita, parcs de bombers, torres/línies/subestacions elèctriques, estacions de servei, heliports i bases, repetidors de la **xarxa Rescat**, punts de cobertura **112** i **DEA**.

#### 5.2.4. Llegenda
La llegenda és extensa i formada per **dues**: la **genèrica** (símbols del mapa topogràfic de base de l'ICGC i altres elements incorporats) i l'**operativa** (símbols de les infraestructures operatives: xarxa de camins, punts d'aigua, hidrants...). També s'inclou la **xarxa de carreteres** amb representació específica de bombers (no segueix l'ICGC): en **blau** les autopistes i autovies, en **vermell** les nacionals, comarcals i locals (la simplificació de colors facilita la lectura de pistes i camins forestals).

#### 5.2.5. Sistema de coordenades
Sobreimpresa al mapa hi ha una quadrícula ortogonal coincident amb les **coordenades UTM quilomètriques**; a la vora exterior, per cada línia hi ha la coordenada UTM en metres. Per conèixer la coordenada d'un punt, es mesura la distància en X i Y a la cantonada inferior esquerra del quadrat i es fa el càlcul amb l'escala (o dividint el quadrat en 10 parts: una desena = 100 m), sumant els valors de l'origen del quadrat. També es poden trobar les **coordenades geogràfiques** a les vores, però no coincideixen amb cap quadrícula.

### 5.3. Codificació de mapes

#### 5.3.1. Identificació del mapa
La COE impresa s'organitza en una col·lecció, cadascun amb un codi que fa servir l'**Instituto Geográfico Nacional (IGN)** per numerar el **Mapa Topográfico Nacional (MTN)** a escala **1:25.000**. Tot el territori espanyol està dividit en **fulls a escala 1:50.000**, identificats amb un número de **3 xifres**; cada full es divideix en **4 parts** per als mapes 1:25.000 (número de l'1 al 4, d'esquerra a dreta i de dalt a baix). Per referir-nos a un mapa cal dir el codi MTN 1:25.000: p. ex. el 522-1 s'anomena **Mapa 522 full 1**, també identificat pel topònim de la població més representativa (en aquest cas, **Tortosa**).

#### 5.3.2. El codi SOC
El **Sistema d'Orientació Cartogràfica (SOC)** és un sistema de coordenades propi de la COE, per localitzar una posició de forma **ràpida i intuïtiva**, sobreposat a la quadrícula quilomètrica UTM. S'estructura en dos nivells:
- **Quadrant:** un reticle de **5×5 km**, amb **dos números i dues lletres**. Els números creixen d'**oest a est** i les lletres de **nord a sud**.
- **Secció:** cada quadrant es subdivideix en **25 quadrats d'1×1 km**, numerats de l'**1 al 25** (d'oest a est i de nord a sud), coincidents amb les coordenades UTM quilomètriques.

La **coordenada SOC** és la unió del codi del quadrant i la secció (p. ex. Montanissell és **22AP06**; la masia cal Pere Joan, **28BJ09**). Al mapa, el quadrant es representa al centre de la quadrícula de 5 km en **vermell** i la secció al centre de la quadrícula quilomètrica en **gris**.

## 6. SIG – Sistemes d'informació geogràfica
Els **SIG** són eines informàtiques que permeten recollir, emmagatzemar, analitzar i representar informació geogràfica. Combinen dades cartogràfiques (mapes, coordenades, imatges de satèl·lit) amb dades descriptives (població, usos del sòl, infraestructures) per entendre millor la relació entre el territori i la informació. En condicions ordinàries (amb comunicacions), són una font essencial d'informació georeferenciada, tant al camp com als centres de comandament; aquesta disponibilitat pot generar, però, una elevada **dependència del sistema**. La seva arquitectura, basada en la interconnexió i interoperabilitat, facilita el **treball col·laboratiu i simultani** de múltiples usuaris en temps real, essencial en emergències per construir una **consciència situacional comuna**.

### 6.1. Mapes base
Els SIG permeten escollir entre una gran varietat de **mapes base** sobre els quals carregar les diferents capes d'informació, adaptant-los a les necessitats de cada moment.

### 6.2. Capes
La informació es gestiona i representa mitjançant **capes temàtiques**, cadascuna amb dades d'un fenomen o element (hidrografia, xarxa de camins, posicionament dels vehicles). Aquest model estructura la informació de manera **jeràrquica i modular**. Les capes es poden **activar o desactivar** segons les necessitats (redueix la complexitat visual) i configurar-ne la visualització (que només es mostrin a partir d'un nivell de zoom, evitant sobrecàrrega). Aquesta organització confereix als SIG una gran flexibilitat.

### 6.3. Elements puntuals i maniobres
Les capes d'**elements puntuals** permeten representar punts concrets amb interès específic (hidrants, fàbriques, túnels, urbanitzacions), que poden incorporar informació addicional mitjançant **atributs** associats, facilitant la consulta i la presa de decisions.

### 6.4. Edició d'elements gràfics
Un dels principals avantatges dels SIG és la capacitat per compartir informació a través de l'**edició d'elements gràfics** sobre el mapa (maniobres, punts d'interès, accessos, zones d'evacuació), que poden ser actualitzats i consultats de forma **simultània** per diferents usuaris. Aquesta dimensió col·laborativa és especialment rellevant en emergències, on la rapidesa i la coordinació resulten determinants.

### 6.5. Eines disponibles
Els SIG incorporen un ampli ventall d'eines: la **cerca d'actuacions urgents** a la zona visualitzada; el **seguiment en temps real** d'unitats i recursos; la funció de **rastre** (registra els moviments); les **conversions de coordenades** (compatibilitat entre sistemes de referència); els **filtres per a la gestió de flotes** (visualitzar només els recursos seleccionats); i les **eines d'anàlisi de població** (planificar segons la distribució i densitat demogràfica).

---

## Fórmules i xifres clau

> **Secció derivada del cos de la nota.** Tema de **moltes xifres memoritzables** (escales,
> equidistàncies, fusos, codis). Les entrades amb ⚠️ venen de l'[[#Annex]].

### Fórmules i càlculs

| Fórmula | Expressió | Notes | Apartat |
|---|---|---|---|
| **Escala numèrica** | `1:N` → 1 unitat al mapa = N unitats al terreny | **1:25.000** → 1 cm = **250 m** | §2.3.2 |
| **Distància entre 2 punts UTM** | **Pitàgores**: `d = √(ΔX² + ΔY²)` | ΔX i ΔY en metres | §2.2.2 |
| ⚠️ **Escala en superfícies** | S'aplica **2 vegades** (magnitud quadrada) | Trampa habitual | Annex |
| ⚠️ **Pendent** | `desnivell / distància horitzontal` | En % o angle. 🔴 **100 % = 45°** | Annex |
| ⚠️ **Azimut** | `azimut = rumb ± declinació` | Rumb (D↔NM) · azimut (D↔NG) | Annex |

### Xifres del manual 2026

| Concepte | Valor | Apartat |
|---|---|---|
| **Fusos UTM** | **60 fusos de 6°** cada un (numerats 1–60) | §2.2.2 |
| **Zones UTM** | **20**, entre els paral·lels **−80° i 84°**, lletres **C a X** (⚠️ **sense I ni O**) | §2.2.2 |
| **Meridià central del fus** | **X = 500.000 m** (per evitar negatius) | §2.2.2 |
| **Equador** | **Y = 0** a l'hemisferi nord · **Y = 10.000.000 m** a l'hemisferi sud | §2.2.2 |
| **Catalunya** | Zona **31T** · a la resta de la Península, **fusos 29, 30 i 31** | §2.2.2 |
| **Xifres a Catalunya** | **6 xifres per a la X**, **7 per a la Y** (permet detectar errors) | §2.2.2 |
| **Hemisferi nord** | **A partir de la lletra N** | §2.2.2 |
| **Diferència ED50 ↔ WGS84** | Fins a **200 m** | §2.2.3 |
| **ETRS89** | Adoptat per la UE el **1989**; oficial a Europa | §2.2.3 |
| **Corba mestra** | Cada **5 corbes** | §2.3.3 |
| **Projecció de Mercator** | **Segle XVI**, **Gerardus Mercator** | §2.1 |
| **UTM — origen** | Definit per l'**exèrcit dels EUA** als anys **1940** | §2.2.2 |
| **Declinació magnètica a Catalunya** | **No arriba als 2°** | §3.1.1 |
| **GNSS — satèl·lits mínims** | 🔴 **Mínim 4** per a una posició **3D** (per **trilateració**) | §4.1 |
| **Equinoccis** | **21 de març** i **23 de setembre** (únics dies que el sol surt exactament per l'est) | §3.2.1 |
| **Solstici d'estiu** | **~22 de juny**: surt pel **NE**, es pon pel **NO** | §3.2.1 |
| **Solstici d'hivern** | **22 de desembre**: surt pel **SE**, es pon pel **SO** | §3.2.1 |
| **Hora solar** | Estiu: **restar 2 h** a l'oficial · Hivern: **restar 1 h** | §3.2.1 |
| **Estrella Polar** | A **4 vegades** la distància entre les dues estrelles de l'extrem de l'Ossa Major. **Segona magnitud** | §3.2.3 |

### COE — Cartografia Operativa d'Emergències *(§5, molt preguntable)*

| Característica | Valor |
|---|---|
| **Escala** | **1:25.000** |
| **Equidistància** | **10 m** |
| **Datum** | **ETRS89** |
| **Coordenades** | **Doble sistema**: UTM i geogràfiques |
| **Base cartogràfica** | **ICGC** |
| **Codi complementari** | **SOC** |
| **Camí primari** | Creuament de 2 BRP **en qualsevol punt** · amplada mín. **6 m** · línia **groga contínua** |
| **Camí secundari** | Sobreamples **cada 100–150 m** · amplada **3–5 m** · groga amb **puntejat verd** |
| **Camí terciari** | **No** hi ha creuament segur · amplada mín. **3 m** · alternança **groc i verd fosc** |
| **No accessible a BRP** | Traç **discontinu vermell** sobre blanc |
| **No classificat** | Traç **negre continu** — cal revisar-lo abans d'entrar |
| **PAIF** | Capacitat **> 200 m³** (antic criteri **120 m³**), accessible per mitjans **aeris i terrestres** |
| **Carreteres a la COE** | **Blau** = autopistes i autovies · **Vermell** = nacionals, comarcals i locals |
| **MTN** | Fulls **1:50.000** amb **3 xifres**, dividits en **4 parts** per als **1:25.000** |
| **SOC — quadrant** | Reticle **5×5 km**, **2 números + 2 lletres**. Números **oest→est**, lletres **nord→sud** |
| **SOC — secció** | **25 quadrats d'1×1 km**, numerats **1–25** (oest→est, nord→sud) |
| **SOC — representació** | Quadrant en **vermell** (centre de la quadrícula de 5 km) · secció en **gris** |

### ⚠️ Equidistàncies segons l'escala *(de l'Annex — molt preguntable)*

| Escala | Equidistància |
|---|---|
| 1:250.000 | **100 m** |
| 1:50.000 | **20 m** |
| **1:25.000** | **10 m** |
| 1:10.000 | **5 m** |

---

## Vocabulari

> **Recull els termes que l'examen pot preguntar directament** i les paraules tècniques
> difícils del tema. Format fix (`Terme · Definició · Apartat`). Els termes amb ⚠️ venen
> de l'[[#Annex]].

### Cartografia i coordenades

| Terme | Definició | Apartat |
|---|---|---|
| **Cartografia** | Ciència de la **representació gràfica** de la superfície terrestre | §2 |
| **Projecció cilíndrica normal** | La de **Mercator** (s. XVI), per a navegació oceànica. ⚠️ Gran distorsió **lluny de l'equador** | §2.1 |
| **Projecció transversal de Mercator** | Varis cilindres amb **eix horitzontal**; cada un projecta **una porció**, minimitzant distorsions | §2.1 |
| **Paral·lels** | Cercles **concèntrics i paral·lels a l'equador**. Mesuren la **latitud** | §2.2.1 |
| **Meridians** | Uneixen **pol Nord i pol Sud**. Mesuren la **longitud** (origen: **Greenwich**) | §2.2.1 |
| **UTM** | *Universal Transverse Mercator*. **60 fusos de 6°** + zones per lletres | §2.2.2 |
| **Fus** | Cadascuna de les **60 porcions de 6°** | §2.2.2 |
| **Datum** | Sistema de referència que **defineix la posició i orientació** del sistema de coordenades. ⚠️ Una **mateixa coordenada pot situar punts diferents** segons el datum | §2.2.3 |
| **ED50 / WGS84 / ETRS89** | Espanya-Europa antic / satèl·lit / **oficial a Europa** (gairebé idèntic al WGS84) | §2.2.3 |
| **Mapa ràster** | Format d'**imatge**. Ocupa més, **es pixel·la** en fer zoom, difícil de modificar | §2.3.1 |
| **Mapa vectorial** | Entitats geomètriques. Ocupa menys i 🔴 **NO es pixel·la** (es genera al dispositiu) | §2.3.1 |
| **Ortofoto** | Fotografia aèria o de satèl·lit **georeferenciada** (un tipus de ràster) | §2.3.1 |
| **Escala gran** | Mapa reduït **poques vegades**: **molt detall, poca àrea**. 🔴 **1:10.000 és escala més gran que 1:50.000** | §2.3.2 |
| **Escala gràfica** | Línia dibuixada al mapa. Avantatge: **es redimensiona amb el mapa** si s'amplia o redueix | §2.3.2 |
| **Corbes de nivell** *(isohipses)* | Línies que uneixen punts de la **mateixa cota**. Color **marró** | §2.3.3 |
| **Equidistància** | **Separació vertical** entre corbes. Ha de venir indicada al mapa | §2.3.3 |
| **Corba mestra** | Cada **5 corbes**, amb traç **més gruixut** | §2.3.3 |
| **Corbes auxiliars** | Traç **discontinu**, en zones planes | §2.3.3 |
| **Lectura del pendent** | Línies **juntes** = pendent **pronunciat** · **espaiades** = suau | §2.3.3 |
| **Cursos d'aigua** | 🔴 Creuen les corbes **PERPENDICULARMENT** (línia de màxim pendent). Els **canals artificials no** | §2.3.3 |
| **Ombrejat** | Enfosquiment com si el terreny s'il·luminés (generalment del **nord-oest**). ⚠️ L'orientació és **totalment arbitrària** | §2.3.5 |
| ⚠️ **Geoide vs el·lipsoide** | **Geoide** = forma **real** (superfície equipotencial, nivell mitjà del mar) · **El·lipsoide** = forma **geomètrica** aproximada. **Per representar la Terra s'usa l'el·lipsoide** | Annex |
| ⚠️ **Geodèsia** | Estudia la **forma i dimensions** de la Terra | Annex |
| ⚠️ **Projecció conforme** | Manté **angles i formes** (la **UTM** ho és, i Lambert) | Annex |
| ⚠️ **Projecció equivalent** | Manté **àrees** (Peters) | Annex |
| ⚠️ **Projecció afilàctica** | **No manté res** (les minimitza): Robinson | Annex |
| ⚠️ **Obaga / solana** | Vessant **N** (ombra i humitat) / vessant **S** (més sol) | Annex |
| ⚠️ **Coll** | Part **baixa entre dos cims** | Annex |
| ⚠️ **MGRS** | Sistema simplificat en quadrícules de **100 km** | Annex |

### Orientació

| Terme | Definició | Apartat |
|---|---|---|
| **Orientar el mapa** | Fer coincidir l'orientació del mapa amb el terreny | §3.1 |
| **Limbe** | **Cercle graduat giratori** de la brúixola | §3.1.1 |
| **Azimut** | **Angle respecte al nord** d'un punt llunyà | §3.1.1 |
| **Triangulació** | Diversos observadors **separats** prenen l'azimut del **mateix objectiu**; la posició és **on es creuen les visuals**. **Mínim 2** | §3.1.1 |
| **Precaucions de la brúixola** | Mantenir-la **horitzontal** (si s'inclina, l'agulla es trava) i **allunyar-la de metalls i camps magnètics** | §3.1.1 |
| **Sol a les 12:00 solars** | Exactament al **SUD** (l'ombra apunta al **NORD**) | §3.2.1 |
| **Rellotge de manetes** | Amb **hora solar**: apuntar la **maneta de les hores al Sol**; la **bisectriu** amb el **12** assenyala el **SUD** | §3.2.2 |
| **Estrella Polar** | Assenyala el **nord geogràfic**. Es troba a **4 vegades** la distància de les dues estrelles de l'extrem de l'Ossa Major | §3.2.3 |
| **Cassiopea** | Si no es veu l'Ossa Major: la **bisectriu** de qualsevol dels dos angles de la "W" apunta a la Polar | §3.2.3 |
| **Lluna** | **Creixent** → el cantó il·luminat assenyala l'**Oest** · **minvant** → l'**Est** | §3.2.3 |
| **Molsa i anells** | Creixen cap al cantó **més ombrívol** → normalment el **Nord** | §3.3 |
| **Plaques solars** | Orientades gairebé sempre al **Sud** | §3.3 |
| ⚠️ **Nord magnètic / geogràfic / de projecció** | **NM** (brúixola) · **NG** (pol nord, meridians) · **NP** (quadrícula del mapa) | Annex |
| ⚠️ **Declinació magnètica** | Angle **NG ↔ NM** | Annex |
| ⚠️ **Convergència** | Angle **NG ↔ NP** | Annex |
| ⚠️ **Rumb vs azimut** | **Rumb** = D↔**NM** · **Azimut** = D↔**NG** = `rumb ± declinació` | Annex |

### GNSS, COE i SIG

| Terme | Definició | Apartat |
|---|---|---|
| **GNSS** | *Global Navigation Satellite System*. El **GPS** n'és un | §4 |
| **Tres segments** | **Espacial** (satèl·lits) · **de control** (bases terrestres, **rellotges atòmics**) · **d'usuari** (receptors) | §4.1 |
| **Trilateració** | Com la triangulació però **amb distàncies**. 🔴 **Mínim 4 satèl·lits** per a 3D | §4.1 |
| **Efecte multicamí** | El senyal **rebota** en superfícies properes i arriba per camins més llargs → posició desplaçada | §4.2 |
| **Sistemes GNSS** | **GPS** (EUA) · **GLONASS** (Rússia) · **Galileo** (UE, civil) · **BeiDou** (Xina) · **QZSS** (Japó) · **NavIC** (Índia) | §4.3 |
| **Independència de la cobertura** | 🔴 El senyal GNSS és **independent de la cobertura mòbil**: sense dades **sí** hi ha posició, però només els **mapes descarregats** | §4.4.1 |
| **RTH / RTL** | *Return To Home/Launch*: retorn automàtic del dron al punt d'enlairament | §4.4.3 |
| **Geofence** | **Perímetre virtual**: **gàbia** (que no surti) o **àrees restringides** (que no entri) | §4.4.3 |
| **Waypoint** | Punt d'interès que l'usuari **guarda com a referència** | §4.5 |
| **Track** | **Gravació del recorregut** (seqüència de posicions) | §4.5 |
| **DEM** | *Model d'Elevació Digital*, per calcular **desnivells** | §4.5 |
| **COE** | **Cartografia Operativa d'Emergències** del Cos de Bombers | §5 |
| **ICGC** | **Institut Cartogràfic i Geològic de Catalunya**, base de la COE | §5.1 |
| **BRP** | **Bomba Rural Pesada** (referència per classificar els camins) | §5.2.1 |
| **PAIF** | **Punt d'Aigua per a Incendis Forestals**: **> 200 m³**, accessible per mitjans **aeris i terrestres** | §5.2.2 |
| **Hidrant de columna / d'arqueta** | **Visibles** / **difícils de localitzar**. ⚠️ Una **aspa** indica que **fa temps que no s'ha revisat** | §5.2.2 |
| **Doble llegenda** | **Genèrica** (mapa topogràfic base ICGC) + **operativa** (infraestructures de bombers) | §5.2.4 |
| **MTN** | *Mapa Topográfico Nacional* de l'**IGN**. Fulls 1:50.000 de **3 xifres**, dividits en **4** per als 1:25.000 | §5.3.1 |
| **SOC** | **Sistema d'Orientació Cartogràfica**: **quadrant** (5×5 km) + **secció** (1×1 km, 1–25) | §5.3.2 |
| **SIG** | **Sistema d'Informació Geogràfica**. ⚠️ Genera **dependència del sistema** | §6 |
| **Capes temàtiques** | Informació **jeràrquica i modular**, activable/desactivable | §6.2 |
| **Consciència situacional comuna** | L'objectiu del treball **col·laboratiu i simultani** en emergències | §6 |
| **Rastre** | Funció del SIG que **registra els moviments** de les unitats | §6.5 |
| ⚠️ **Ortofotomapa** | Ortofotos **rectificades** a escala uniforme, **georeferenciades**, amb toponímia i cotes. **Més precís que l'ortofoto sola** | Annex |
| ⚠️ **Isòbara / isòbata / isohieta / isoterma** | Línies d'igual **pressió** / **profunditat marina** / **pluja** / **temperatura** | Annex |
| ⚠️ **Vèrtex geodèsic** | Punt de referència de la xarxa geodèsica (**~4.500 a Catalunya**) | Annex |

---

## Annex

> ⚠️ **Contingut que NO ve del manual oficial MAN.GRAL.002.** Prové de la nota del temari
> anterior [[_Arxiu_Antic/T29_Cartografia|T29 — Cartografia]] (2019–2025).
>
> El manual 2026 és **més operatiu** (hi guanya tota la COE, el codi SOC i el SIG, que la
> nota vella no tenia) però **més fluix en teoria cartogràfica**: hi falten el geoide/el·lipsoide,
> la classificació de projeccions, els tres nords i el vocabulari d'isolínies.
>
> **Categories:** **C** = absent al manual però **útil i preguntable** · **D** = detall menor.

### C · Teoria cartogràfica *(absent del manual)*

| Contingut | Detall | Cat. |
|---|---|---|
| **Geodèsia** | Ciència que estudia la **forma i dimensions** de la Terra (la **cartografia** la representa) | C |
| **Geoide vs el·lipsoide** | 🔴 **Geoide** = forma **REAL**, superfície irregular **equipotencial** (nivell mitjà del mar) · **El·lipsoide** = forma **geomètrica** aproximada. **Per representar la Terra s'usa l'EL·LIPSOIDE** | C |
| **El·lipsoide d'Hayford** | Semieix major **6.378.388 m**, aplatament **1/297** | C |
| **Datum — definició completa** | El·lipsoide **+ punt on és tangent al geoide**. **ETRS89** oficial a Espanya des del **2015** (el·lipsoide **GRS80**) | C |
| **Vèrtexs geodèsics** | **~4.500 a Catalunya** | C |
| **Els tres nords** | 🔴 **Magnètic (NM)** = brúixola · **Geogràfic (NG)** = pol nord, direcció dels meridians · **De projecció (NP)** = quadrícula del mapa | C |
| **Declinació, convergència, rumb, azimut** | **Declinació** = NG↔NM · **Convergència** = NG↔NP · **Rumb** = D↔NM · **Azimut** = D↔NG = **rumb ± declinació** · **Orientació** = D↔NP | C |
| **Classificació de projeccions** | 🔴 **Conformes** (mantenen **angles i formes**): **UTM**, Lambert · **Equivalents** (àrees): Peters · **Equidistants** (distància): azimutal · **Afilàctiques** (**res**): Robinson. **No es poden mantenir formes, angles i distàncies alhora** | C |
| **Projeccions per figura** | **Azimutals/planes** · **còniques** (Lambert) · **cilíndriques** (UTM, Peters) | C |
| **UTM — límits** | **No s'usa sobre 84° N ni sota 80° S**; es complementa amb la **UPS** polar | C |
| **UTM — precisió per xifres** | 7 = km · 9 = hm · 11 = dam · **13 = m** | C |
| **MGRS** | Sistema simplificat en quadrícules de **100 km** | C |
| **Coordenades geogràfiques — detall** | **Longitud** 0–180° E/O · **latitud** 0–90° N/S. **1° = 60' = 3.600''**. **Antípodes**: 180° de longitud, latitud simètrica (~20.000 km) | C |
| **Meridians vs paral·lels** | **Meridians**: línies **N-S**, **semicercles de 180°** · **Paral·lels**: línies **E-O**, **cercles de 360°**; l'**Equador** és el major | C |

### C · Escales, altimetria i relleu *(detall absent)*

| Contingut | Detall | Cat. |
|---|---|---|
| **Classificació d'escales** | 🔴 **Petita** > 100.000 (països, continents) · **Mitjana** 10.000–100.000 (comarques) · **Gran** < 10.000 (pobles) | C |
| **Escala en superfícies** | 🔴 **S'aplica DUES vegades** (magnitud quadrada) — trampa habitual | C |
| **Escala textual** | "1 cm = 500 cm" (tercer tipus, a més de numèrica i gràfica) | C |
| **Parts de l'escala gràfica** | **Cos** i **taló** | C |
| **Altimetria** | Mesura l'altitud. 🔴 **Referència: nivell mitjà del mar a ALACANT** | C |
| **Cota** | Xifra de l'**altitud** d'un punt | C |
| **Equidistància per escala** | 1:250.000 → **100 m** · 1:50.000 → **20 m** · **1:25.000 → 10 m** · 1:10.000 → **5 m** | C |
| **Corba mestra — proporció** | **4 normals + 1 mestra** | C |
| **Isolínies** | **Isohipsa** (altitud) · **isòbara** (pressió) · **isòbata** (profunditat marina) · **isohieta** (pluja) · **isoterma** (temperatura) · **isotaca** (vent) · **isògona** (angle) | C |
| **Formes de relleu** | **Cim** (corbes concèntriques) · **coll** (part baixa entre dos cims) · **fons de vall** (corbes en **"V"** amb el vèrtex cap a les **cotes altes** = curs d'aigua) · **carena** (forma de **"U"**, divisòria d'aigües) · **congost/cingleres** (corbes **superposades**) | C |
| **Tipus de distàncies** | **Natural** (real, amb irregularitats) · **geomètrica** (recta) · **reduïda** (al mapa) | C |
| **Pendent** | `desnivell / distància horitzontal`. 🔴 **100 % = 45°** | C |
| **Obaga vs solana** | Vessant **N** (ombra, humitat) vs vessant **S** (més sol) | C |
| **Moviments de la Terra** | **Rotació** (dia/nit) · **translació** (**365,25 dies**, estacions) | C |

### C · Simbologia i tipus de mapa *(absent del manual)*

| Contingut | Detall | Cat. |
|---|---|---|
| **Colors de l'ICGC** | 🔴 **Marró** (terreny/relleu) · **blau** (aigua) · **negre** (elements humans) · **verd** (vegetació) · **blanc** (bosc caminable) · **groc** (zones sense vegetació) | C |
| **Parts d'un mapa (IGN)** | **Llegenda · escala · projecció · sistema de coordenades** | C |
| **Ortofotomapa vs ortofoto** | L'**ortofotomapa** és l'ortofoto **ajustada a una xarxa geodèsica** amb toponímia i cotes: **més precís** | C |
| **Fotografia aèria vs ortofoto** | La **fotografia aèria** és una projecció **perspectiva** i **té distorsions**; l'**ortofoto** està **rectificada** | C |
| **Tipus de fotografia aèria** | **Vertical · obliqua · horitzontal** | C |

### D · Detall menor que el manual omet

| Contingut | Detall | Cat. |
|---|---|---|
| **Escala adimensional** | L'escala **no té unitats** i és **constant per a tot el mapa** | D |
| **Tipus d'escala numèrica** | **Reducció** (1:10.000) · **ampliació** (50:1) · **natural** (1:1) | D |
| **Simbologia per forma** | **Línies** (vies) · **punts** (elements concrets) · **àrees** (zones) | D |
| **Tipus de mapa** | **General/topogràfic** · **temàtic/físic** · **polític** | D |

### ⚠️ Discrepàncies entre el manual 2026 i el temari antic

| Punt | Manual 2026 (MAN.GRAL.002) | Nota vella (T29) |
|---|---|---|
| **Zones UTM** | **20 trossos** entre −80° i 84°, lletres C–X | **20 zones de 8° de latitud**, lletres C→X |
| **Escala gran/petita** | Ho explica amb un exemple (1:10.000 > 1:50.000) | Dona la **classificació numèrica** (gran < 10.000 · mitjana 10.000–100.000 · petita > 100.000) |
| **ETRS89** | Adoptat per la UE el **1989** | Oficial a Espanya des del **2015** |
| **Corba mestra** | "generalment cada 5 corbes" | **4 normals + 1 mestra** |
| **Carenes i valls** | Les **punxegudes** solen ser **valls** | **"V"** = vall · **"U"** = carena |
| **Teoria cartogràfica** | Molt reduïda | Geoide, el·lipsoide, tipus de projecció, tres nords |
| **COE, SOC i SIG** | **Bloc sencer nou** | No hi eren |

> **Criteri:** en cas de conflicte, preval el **manual 2026**. Nota: en aquest tema el manual
> nou **aporta molt** (tota la part operativa de Bombers), però **perd teoria** que sí que
> s'havia preguntat.

---

## Preguntes de test

> Les preguntes tipus test d'aquest tema viuen a **`04_Preguntas_IA/P14_Cartografia.md`** (banc IA, en revisió). Aquí no se'n manté cap còpia per evitar desincronització.

<!-- REGISTRE DE CANVIS
2026-07-17 · Redacció inicial des del manual MAN.GRAL.002 (V.1, 01/02/2026). Reproducció completa del text (cartografia, coordenades UTM/geogràfiques, datum, corbes de nivell, orientació, GNSS, COE, codi SOC, SIG); netejats artefactes d'extracció pypdf. Fronteres afegides a _Fronteres.md.
2026-07-18 · Afegides les tres seccions complementàries (convenció 8 del PLAN): `## Fórmules i xifres clau` (5 fórmules + xifres del manual + taula COE + equidistàncies per escala), `## Vocabulari` (~75 termes en 3 taules) i `## Annex` (delta des de _Arxiu_Antic/T29: 34 entrades C + 4 D + 7 discrepàncies). Cas particular d'aquest tema: el manual nou APORTA molt (COE, codi SOC, SIG, GNSS modern) però PERD teoria cartogràfica preguntable (geoide/el·lipsoide, classificació de projeccions, els tres nords, isolínies, classificació d'escales, referència altimètrica d'Alacant).
-->
