---
tema: 14
nom: Cartografia i orientació
temari: "[[T14_Cartografia]]"
estat: esborrany
voltes: 3
preguntes: 96
ultima_volta: "01/12/2026"
---

# P14 · Tests de Cartografia i orientació

> **Banc de preguntes IA del tema (en revisió).** Preguntes tipus test (4 opcions) generades a partir del temari `T14_Cartografia.md` (manual **MAN.GRAL.008**). La resposta correcta i el desenvolupament són a la línia *Solució*. Cada pregunta cita l'apartat del temari.
>
> ✅ **Format d'examen de `REGLES.md` §2.0**: opcions en majúscula amb punt final i **8 preguntes del motlle CORRECTA/INCORRECTA** (~15 %).
>
> **Dificultat:** 🟢 **Bàsic** · 🟡 **Mitjà** · 🔴 **Avançat** · ⚫ **Molt difícil**. Ordenades de menys a més dins de cada bloc.
>
> **ID:** `P14-<BLOC>-<núm>` (ESC *(càlcul)* · PROJ · COOR · MAPA · ORI · GNSS · COE · SIG).
>
> ⚠️ **1a volta: no s'ha generat res de l'`## Annex`** (escala en superfícies, pendent i el 100 % = 45°, azimut vs rumb amb declinació, taula d'equidistàncies per escala, simbologia). ⬜ **Pendent de Pau**: són ~15 preguntes més, i la taula d'**equidistàncies segons l'escala** està marcada com a molt preguntable.
>
> ⚫ **2a volta — Molt difícil (21/11/2026): +5 preguntes ⚫** (ESC-05 · COOR-09 · ORI-10 · COE-13 · COE-14). Nivell per sobre de 🔴, definit a `REGLES.md` §3: creuen apartats, CORRECTA/INCORRECTA amb dues dades per opció, càlculs de més d'un pas o condicions simultànies.
>
> 🆕 **3a volta — Ampliació de difícils (01/12/2026): +21 🔴 · +10 ⚫.** **Propòsit:** endurir els simulacres (nou repartiment de Pau: 0 % 🟢 · 10 % 🟡 · 50 % 🔴 · 40 % ⚫) sense que es repeteixin: les ⚫ passen de 5 a 15 per tema i les 🔴 arriben a un mínim de 30. A les noves, la correcta **no** és l'opció més llarga (la llargada delatava la resposta, Simulacre 3). IDs: ESC-06 · ESC-07 · ESC-08 · PROJ-05 · PROJ-06 · COOR-10 · COOR-11 · COOR-12 · COOR-13 · COOR-14 · MAPA-11 · MAPA-12 · MAPA-13 · MAPA-14 · ORI-11 · ORI-12 · ORI-13 · ORI-14 · GNSS-09 · GNSS-10 · COE-15 · ESC-09 · ORI-15 · ORI-16 · ORI-17 · MAPA-15 · GNSS-11 · GNSS-12 · COE-16 · COE-17 · SIG-06.
>
> ### 🔁 Historial de voltes
>
> | Volta | Data | Noves | Acumulat |
> |---|---|---|---|
> | **1a** | 01/08/2026 | 60 | 60 |
> | **2a · ⚫** | 21/11/2026 | +5 | 65 |
> | **3a · 🔴⚫** | 01/12/2026 | +31 | **96** |
>
> *Terra de `REGLES.md` §6: **50 per tema**.* ✅ **Assolit.**
>
> **Revisió (Pau).** A cada pregunta hi ha `> **PAU** — ⬜ pendent · Feedback:`. Canvia `⬜ pendent` per **✅ aprovada** (va al banc oficial) o **❌ descartada**, i escriu-hi el que vulguis. No toco cap pregunta fins que m'avisis.

## Càlcul

### 1. Escala i distàncies *(§2.2.2 · §2.3.2)*

**P14-ESC-01 · 🟢 Bàsic**
En un mapa a escala 1:25.000, a quina distància real equivalen 1 cm del mapa?
- A) 25 m.
- B) 250 m.
- C) 2.500 m.
- D) 25.000 m.

*Solució:* **B)** — 1 cm al mapa = 25.000 cm al terreny = **250 m**. El parany és quedar-se als **25.000** sense convertir els **centímetres a metres**. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-02 · 🟡 Mitjà**
Dos punts estan separats per 6 cm en un mapa a escala 1:50.000. Quina distància real hi ha entre ells?
- A) 300 m.
- B) 30 km.
- C) 3 km.
- D) 3.000 km.

*Solució:* **C)** — a 1:50.000, 1 cm = 50.000 cm = **500 m**. Per tant 6 · 500 = **3.000 m = 3 km**. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-03 · 🟡 Mitjà**
Quina de les dues escales següents és **més gran** i què implica?
- A) La 1:50.000, perquè el número és més gran; representa més detall.
- B) Totes dues són iguals: el que canvia és la mida del paper.
- C) L'escala numèrica no permet comparar el detall de dos mapes.
- D) La 1:10.000, perquè el mapa està reduït menys vegades; té **molt detall però poca àrea**.

*Solució:* **D)** — una **escala gran** és un mapa reduït **poques** vegades, i per tant amb més detall i menys territori. El parany és el número: 50.000 és un número més gran, però l'escala 1:50.000 és **més petita** que la 1:10.000. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-04 · 🔴 Avançat**
Un parc és a la coordenada UTM (425.000, 4.594.000) i un altre a (428.000, 4.598.000). Quina distància en línia recta els separa?
- A) 5.000 m.
- B) 7.000 m.
- C) 3.000 m.
- D) 4.000 m.

*Solució:* **A)** — la gran virtut de l'UTM és que és una quadrícula **en metres**, així que s'hi aplica **Pitàgores** directament: ΔX = 3.000 m, ΔY = 4.000 m → d = √(3.000² + 4.000²) = √25.000.000 = **5.000 m** (el triangle 3-4-5). El distractor «7.000 m» és **sumar** els dos increments en comptes d'aplicar Pitàgores. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-05 · ⚫ Molt difícil**
Dos punts estan separats **6 cm** en un mapa a escala **1:25.000**. Quina distància real els separa, quants centímetres els separarien en un mapa **1:50.000**, i quin dels dos mapes té l'escala **més gran**?
- A) 15 km; 3 cm; el mapa 1:50.000.
- B) 1,5 km; 12 cm; el mapa 1:25.000.
- C) 1,5 km; 3 cm; el mapa 1:50.000.
- D) 1,5 km; 3 cm; el mapa 1:25.000.

*Solució:* **D)** — a 1:25.000, 1 cm són 250 m: 6 · 250 = **1.500 m = 1,5 km**. A 1:50.000, 1 cm són 500 m, de manera que la mateixa distància ocupa 1.500 / 500 = **3 cm**. I l'escala **gran** és la que redueix **menys** el terreny (més detall, menys àrea): la **1:25.000**. Els paranys: equivocar-se en un factor 10 en passar de centímetres a quilòmetres (15 km); creure que en un mapa de denominador més gran la distància ocupa més centímetres (12 cm); i pensar que un denominador més gran és una escala més gran. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-06 · 🔴 Avançat**
En un mapa a escala 1:50.000, quants centímetres ocupa una distància real de 3 km?
- A) 6 cm.
- B) 60 cm.
- C) 0,6 cm.
- D) 15 cm.

*Solució:* **A)** — a 1:50.000, 1 cm del mapa són 50.000 cm = **500 m**; per tant **3 km = 3.000 m ÷ 500 m/cm = 6 cm**. Els 60 cm i els 0,6 cm surten d'equivocar-se en un zero; els 15 cm, de fer servir l'escala 1:20.000. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-07 · 🔴 Avançat**
Un camí fa 8 cm en un mapa a escala 1:25.000. Quina és la seva longitud real?
- A) 20 km.
- B) 200 m.
- C) 3,125 km.
- D) 2 km.

*Solució:* **D)** — a 1:25.000, 1 cm = 25.000 cm = **250 m**; **8 cm × 250 m = 2.000 m = 2 km**. Els 20 km i els 200 m són errors d'un zero; els 3,125 km surten de dividir 25.000 entre 8. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-08 · 🔴 Avançat**
Per què l'escala numèrica té poc sentit en un mapa digital?
- A) Perquè depèn de la mida de la pantalla; s'usa el zoom i una escala gràfica que s'ajusta.
- B) Perquè els mapes digitals són sempre vectorials i no guarden cap proporció amb el terreny.
- C) Perquè els mapes digitals sempre estan a escala 1:25.000, com la COE impresa.
- D) Perquè la llei obliga a fer servir només coordenades geogràfiques a la pantalla.

*Solució:* **A)** — en un mapa digital la relació depèn de la **mida de la pantalla**, per això s'usa el concepte de **zoom o capes de zoom** i solen incorporar una petita **escala gràfica que s'ajusta automàticament**. Un mapa vectorial sí que guarda la proporció amb el terreny. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-09 · ⚫ Molt difícil**
En un mapa de la COE (1:25.000), la cantonada inferior esquerra d'un quadrat de la quadrícula és X = 425.000, Y = 4.594.000. Un punt és 1,4 cm a la dreta i 2,2 cm amunt d'aquesta cantonada. Quines coordenades té?
- A) X = 425.550, Y = 4.594.350.
- B) X = 425.035, Y = 4.594.055.
- C) X = 426.400, Y = 4.596.200.
- D) X = 425.350, Y = 4.594.550.

*Solució:* **D)** — a 1:25.000, **1 cm = 250 m**: 1,4 cm → **350 m** cap a l'est i 2,2 cm → **550 m** cap al nord, que se sumen a l'origen del quadrat: **(425.350, 4.594.550)**. Girar-les dona (425.550, 4.594.350); comptar 1 cm = 25 m o 1 cm = 1 km dona les altres dues. *(§2.3.2 · §5.2.5)*

> **PAU** — ⬜ pendent · Feedback:

## Teòrics

### 2. Projeccions i datum *(§2.1 · §2.2.3)*

**P14-PROJ-01 · 🟢 Bàsic**
Per a què serveixen les **projeccions cartogràfiques**?
- A) Per representar la superfície esfèrica de la Terra sobre un mapa pla.
- B) Per ampliar o reduir un mapa sense perdre proporció.
- C) Per determinar l'altitud d'un punt del terreny.
- D) Per orientar el mapa respecte al nord magnètic.

*Solució:* **A)** — el símil del manual: és com posar una bombeta al centre de la Terra i projectar la superfície sobre una pantalla. Segons la forma i la posició d'aquesta "pantalla" s'obtenen projeccions diferents, **cadascuna amb les seves distorsions**: no n'hi ha cap de perfecta. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-02 · 🟡 Mitjà**
Quin és el principal inconvenient de la projecció **cilíndrica normal** de Mercator?
- A) Que no serveix per a la navegació marítima.
- B) Que no permet representar els meridians.
- C) Que la distorsió és molt gran a les zones allunyades de l'equador.
- D) Que només cobreix l'hemisferi nord.

*Solució:* **C)** — el principal inconvenient és que la **distorsió és molt gran a les zones allunyades de l'equador**. La va proposar **Gerardus Mercator** al **segle XVI**, pensada precisament per a la navegació oceànica (o sigui que «Que no serveix per a la navegació marítima» és fals). La **transversal de Mercator** és la variant que ho corregeix: en comptes d'un sol cilindre vertical, disposa **diversos cilindres d'eix horitzontal** girats entre si, de manera que a cadascun només s'hi projecta la porció que millor hi encaixa. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-03 · 🟡 Mitjà**
Què és el **datum**?
- A) L'escala de referència a la qual s'ha dibuixat un mapa.
- B) El sistema de referència que defineix la posició i l'orientació d'un sistema de coordenades.
- C) El conjunt de símbols que apareixen a la llegenda.
- D) L'equidistància entre corbes de nivell.

*Solució:* **B)** — i té una conseqüència pràctica important: **una mateixa coordenada pot situar punts diferents segons el datum**, i un mateix punt pot tenir coordenades diferents. Fer servir un datum incorrecte és una de les **fonts d'error** dels receptors GNSS. *(§2.2.3 · §4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-04 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** sobre l'evolució dels datums a Espanya i Europa:
- A) L'ED50 i el WGS84 donen sempre exactament les mateixes coordenades.
- B) El WGS84 és el datum oficial adoptat per la UE des del 1989.
- C) Espanya i Europa feien servir l'**ED50** i la navegació per satèl·lit el **WGS84**, amb diferències de fins a **200 m**; la UE va adoptar l'**ETRS89**, gairebé idèntic al WGS84.
- D) L'ETRS89 va substituir el WGS84 a tot el món.

*Solució:* **C)** — aquella diferència de fins a **200 m** és la que provocava desajustos entre mapes i GPS. L'**ETRS89** (1989) és avui l'oficial **a Europa** —no a tot el món, per això «L'ETRS89 va substituir el WGS84 a tot el món» és fals— i encara circulen mapes antics amb altres datums. *(§2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-05 · 🔴 Avançat**
Què aporta la projecció transversal de Mercator respecte de la cilíndrica normal?
- A) Un sol cilindre vertical, tangent a l'equador, que elimina del tot la distorsió als pols.
- B) Diversos cilindres d'eix horitzontal, girats, i cadascun projecta només una porció.
- C) Una projecció sobre un con, pensada per a la navegació aèria de llarg recorregut.
- D) La mateixa projecció que la normal, però amb el meridià de Greenwich al centre.

*Solució:* **B)** — la **transversal** disposa **varis cilindres amb l'eix horitzontal, girats entre si**, i en cada un només s'hi projecta la porció que millor hi coincideix: així **minimitza les distorsions**. La **cilíndrica normal** de Mercator (segle XVI, navegació oceànica) té una distorsió molt gran lluny de l'equador. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-06 · 🔴 Avançat**
Qui va proposar la projecció cilíndrica normal i amb quina finalitat?
- A) L'exèrcit dels EUA, als anys 1940, per als mapes militars.
- B) L'ICGC, per a la cartografia topogràfica de tot el territori català.
- C) Gerardus Mercator, al segle XVI, per a la navegació oceànica.
- D) L'IGN, per numerar els fulls del Mapa Topogràfic Nacional.

*Solució:* **C)** — la **projecció cilíndrica normal** la va proposar **Gerardus Mercator al segle XVI**, pensada per a la **navegació oceànica**. L'exèrcit dels EUA va definir als anys 1940 el sistema **UTM**, basat en la variant transversal. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

### 3. Coordenades *(§2.2.1 · §2.2.2)*

**P14-COOR-01 · 🟢 Bàsic**
Què mesuren els **paral·lels** i els **meridians**?
- A) Els paral·lels mesuren la latitud i els meridians la longitud.
- B) Els paral·lels mesuren la longitud i els meridians la latitud.
- C) Tots dos mesuren l'altitud sobre el nivell del mar.
- D) Els paral·lels mesuren distàncies i els meridians angles.

*Solució:* **A)** — els **paral·lels** són cercles concèntrics i paral·lels a l'equador i donen la **latitud** (angle respecte a l'equador); els **meridians** uneixen els dos pols i donen la **longitud** (angle respecte al **meridià de Greenwich**, el meridià 0). *(§2.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-02 · 🟢 Bàsic**
En quants **fusos** es divideix la Terra en el sistema UTM i de quina amplada són?
- A) 24 fusos de 15°.
- B) 30 fusos de 12°.
- C) 20 fusos de 8°.
- D) 60 fusos de 6°.

*Solució:* **D)** — **60 fusos de 6°**, numerats de l'1 al 60. No s'han de confondre amb les **20 zones** en què es divideix cada fus, identificades amb lletres de la **C a la X** (excloent la **I** i la **O** per no confondre-les amb números). *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-03 · 🟡 Mitjà**
Quin valor s'assigna a la coordenada **X** del meridià central de cada fus, i per què?
- A) X = 0, perquè és l'origen del fus.
- B) X = 1.000.000 m, per unificar-lo amb la coordenada Y.
- C) X = 500.000 m, per no haver de treballar amb valors negatius.
- D) X = 100.000 m, per limitar el nombre de xifres.

*Solució:* **C)** — al meridià central de cada fus se li assigna **X = 500.000 m**, justament **per no haver de treballar amb valors negatius** a l'oest del meridià. El mateix criteri s'aplica a la **Y** a l'hemisferi **sud**: l'equador hi val **Y = 10.000.000 m** i decreix cap al sud, també per evitar negatius. A l'hemisferi **nord**, en canvi, l'equador és **Y = 0** i creix cap amunt. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-04 · 🟡 Mitjà**
En quina zona UTM es troba tot el territori de **Catalunya**?
- A) A la zona 30S.
- B) A la zona 31T.
- C) A les zones 29, 30 i 31 alhora.
- D) A la zona 31N.

*Solució:* **B)** — tot el territori de Catalunya és dins de la zona UTM **31T**, i per això en l'ús operatiu normalment no cal especificar-la. Els **tres fusos (29, 30 i 31)** són els que calen per cobrir la **resta de la Península**. Recorda també que la **lletra indica l'hemisferi**: a partir de la **N** són zones de l'hemisferi **nord**. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-05 · 🟡 Mitjà**
Quantes xifres tenen les coordenades UTM a Catalunya expressades en metres?
- A) 6 per a la X i 7 per a la Y.
- B) 7 per a la X i 6 per a la Y.
- C) 6 per a totes dues.
- D) 7 per a totes dues.

*Solució:* **A)** — a Catalunya la **X té 6 xifres** i la **Y, 7**, i és un truc pràctic per **detectar errors de transcripció**: (425888, 459482) té la Y amb una xifra de menys, i (4594842, 425888) té la X i la Y **girades**. Una parella com (425, 4594) està expressada en **quilòmetres**, no en metres. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-06 · 🟡 Mitjà**
Per què cal indicar sempre el **fus i la zona** juntament amb unes coordenades UTM?
- A) Perquè així ho exigeix el datum ETRS89.
- B) Perquè el fus determina l'escala del mapa.
- C) Perquè sense ells no es pot calcular l'altitud.
- D) Perquè una mateixa parella (X,Y) es pot repetir en fusos i hemisferis diferents.

*Solució:* **D)** — perquè una mateixa parella **(X,Y) es pot repetir en fusos i hemisferis diferents**: sense el fus i la zona, la coordenada és ambigua. Cada fus té la seva pròpia quadrícula ortogonal que comença a comptar de nou, així que la coordenada sola **no és inequívoca**. Aquest és precisament el preu que paga l'UTM a canvi de treballar en metres i poder aplicar Pitàgores. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-07 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** sobre les coordenades **geogràfiques**:
- A) Són molt pràctiques per a mapes terrestres perquè permeten calcular distàncies amb facilitat.
- B) Cobreixen tota la Terra i són les habituals en navegació aèria i marítima, en mapes globals d'internet i per defecte als GPS.
- C) Es mesuren en metres respecte del meridià central del fus.
- D) Només s'utilitzen a l'hemisferi nord.

*Solució:* **B)** — les coordenades **geogràfiques** cobreixen **tota la Terra** i són les habituals en **navegació aèria i marítima**, en els mapes globals d'internet i **per defecte als GPS**. ⚠️ En canvi, la seva representació en **mapes terrestres és poc pràctica**: són poc intuïtives i els càlculs de distàncies hi són complexos, de manera que afirmar el contrari inverteix el que diu el manual. El que es mesura **en metres** respecte del meridià central del fus és l'**UTM**, no les geogràfiques, i aquestes no es limiten a cap hemisferi. *(§2.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-08 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre el sistema UTM:
- A) El va definir l'exèrcit dels EUA a la dècada de 1940.
- B) Es basa en la projecció transversa de Mercator.
- C) Cada fus es divideix en 20 zones entre els paral·lels −80° i 84°.
- D) Inclou els casquets polars, cosa que el fa vàlid per a tota la superfície terrestre.

*Solució:* **D)** — és fals que l'UTM inclogui els **casquets polars**: precisament **s'exclouen**, i per això les zones van només **dels −80° als 84°** de latitud. La resta és correcte: el va definir l'**exèrcit dels EUA** a la **dècada de 1940**, es basa en la **projecció transversa de Mercator** i cada fus es divideix en **20 zones**, identificades amb lletres de la **C a la X** començant des del **sud**. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-09 · ⚫ Molt difícil**
Un punt A té coordenades UTM **(425.000, 4.594.000)** i un punt B, **(428.000, 4.598.000)**, tots dos en el fus 31. Quina distància en línia recta els separa i on queda B respecte d'A?
- A) 7 km; B queda al nord-est d'A.
- B) 5 km; B queda al sud-oest d'A.
- C) 5 km; B queda al nord-est d'A.
- D) 25 km; B queda al nord-oest d'A.

*Solució:* **C)** — la diferència en X és 428.000 − 425.000 = **3.000 m** (cap a l'**est**, perquè la X creix d'oest a est) i en Y, 4.598.000 − 4.594.000 = **4.000 m** (cap al **nord**, perquè a l'hemisferi nord la Y creix cap al nord). Per **Pitàgores**: √(3² + 4²) = **5 km**, i B queda al **nord-est**. Els paranys: sumar les dues diferències en lloc d'aplicar Pitàgores (7 km); llegir les coordenades a l'inrevés (sud-oest); o oblidar l'arrel quadrada (3² + 4² = 25). *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-10 · 🔴 Avançat**
Com s'identifiquen els 20 trossos en què es divideix cada fus UTM?
- A) Amb números de l'1 al 20, començant des del pol Nord.
- B) Amb lletres de la C a la X des del sud, sense la I ni la O.
- C) Amb lletres de l'A a la T, començant des de l'equador.
- D) Amb lletres de la C a la X des del nord, sense la N ni la S.

*Solució:* **B)** — cada fus es divideix en **20 trossos** (entre −80° i 84°) identificats amb **lletres de la C a la X començant des del Sud**, i s'exclouen la **I** i la **O** per no confondre-les amb números. Els números de l'1 al 60 són els **fusos**. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-11 · 🔴 Avançat**
Quin valor té la coordenada Y de l'equador a l'hemisferi sud en el sistema UTM?
- A) Y = 0 m, i creix cap al sud.
- B) Y = 500.000 m, com el meridià central.
- C) Y = −10.000.000 m, i decreix cap al sud.
- D) Y = 10.000.000 m, i decreix cap al sud.

*Solució:* **D)** — a l'**hemisferi sud** l'equador és **Y = 10.000.000 m** i **decreix cap al sud**, per evitar valors negatius. A l'hemisferi nord l'equador és Y = 0 i creix cap al nord; els 500.000 m són la **X** del meridià central. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-12 · 🔴 Avançat**
Quina d'aquestes coordenades UTM d'un punt de Catalunya està probablement en metres però amb la X i la Y girades?
- A) (425, 4594).
- B) (4594842, 425888).
- C) (425888, 459482).
- D) (425888, 4594842).

*Solució:* **B)** — a Catalunya la **X té 6 xifres i la Y, 7**: a **(4594842, 425888)** la primera té 7 i la segona 6, o sigui que estan **girades**. (425, 4594) està en **quilòmetres**; a (425888, 459482) a la Y **li falta una xifra**; i (425888, 4594842) és correcta. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-13 · 🔴 Avançat**
En el sistema UTM, a partir de quina lletra de zona som a l'hemisferi nord?
- A) A partir de la C.
- B) A partir de la T.
- C) A partir de la M.
- D) A partir de la N.

*Solució:* **D)** — la zona indica l'hemisferi: **a partir de la lletra N** són zones de l'**hemisferi nord**. Catalunya, per exemple, és a la **31T**. La C és la primera lletra des del sud. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-14 · 🔴 Avançat**
El Parc de Cerdanyola és a (425888, 4594842) i el de Manresa a (404540, 4621680). Quina afirmació és correcta?
- A) Cerdanyola és 21.348 m més a l'est i Manresa, 26.838 m més al nord.
- B) Cerdanyola és 26.838 m més a l'est i Manresa, 21.348 m més al nord.
- C) Manresa és 21.348 m més a l'est i Cerdanyola, 26.838 m més al nord.
- D) Manresa és 21.348 m més a l'oest i també 26.838 m més al sud.

*Solució:* **A)** — la **X** creix cap a l'est: 425.888 − 404.540 = **21.348 m**, i Cerdanyola té la X més gran, per tant és **més a l'est**. La **Y** creix cap al nord: 4.621.680 − 4.594.842 = **26.838 m**, i Manresa té la Y més gran, per tant és **més al nord**. La distància en línia recta seria la hipotenusa (Pitàgores). *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

### 4. El mapa *(§2.3)*

**P14-MAPA-01 · 🟢 Bàsic**
Què són les **corbes de nivell**?
- A) Les línies que uneixen tots els punts del terreny amb la mateixa cota o altitud.
- B) Les línies que separen els diferents usos del sòl.
- C) Les línies que marquen els límits administratius.
- D) Les línies que indiquen la direcció dels cursos d'aigua.

*Solució:* **A)** — també s'anomenen **isohipses**. Representen la morfologia 3D del terreny sobre un pla 2D: és com tallar el terreny a **llesques horitzontals** i dibuixar el contorn de cada llesca. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-02 · 🟢 Bàsic**
Què és l'**equidistància** d'un mapa?
- A) La distància horitzontal entre dues corbes de nivell consecutives.
- B) La separació entre les línies de la quadrícula UTM.
- C) La separació **vertical** entre corbes de nivell consecutives.
- D) La distància entre el mapa i el terreny segons l'escala.

*Solució:* **C)** — l'**equidistància** és la separació **vertical** entre corbes de nivell consecutives. És la separació **en altitud**, i **ha de venir indicada al mapa**. Està relacionada amb l'escala per no sobrecarregar-lo: a la COE, que és 1:25.000, l'equidistància és de **10 m**. El parany és «La distància horitzontal entre dues corbes de nivell consecutives»: la distància **horitzontal** entre corbes no és constant — és justament el que indica el pendent. *(§2.3.3 · §5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-03 · 🟡 Mitjà**
Com s'interpreta el **pendent** a partir de les corbes de nivell?
- A) Corbes molt juntes indiquen pendent pronunciat; corbes molt espaiades, pendent suau.
- B) Corbes molt juntes indiquen terreny pla.
- C) El pendent només es pot deduir de les corbes mestres.
- D) La separació entre corbes no té relació amb el pendent.

*Solució:* **A)** — com que l'equidistància vertical és constant, si les corbes es dibuixen molt properes vol dir que aquell salt d'altitud es guanya en molt poca distància horitzontal: pendent fort. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-04 · 🟡 Mitjà**
Cada quantes corbes es dibuixa una **corba mestra** i com es representa?
- A) Cada 2 corbes, amb traç discontinu.
- B) Cada 10 corbes, en color blau.
- C) Cada 5 corbes, amb traç més gruixut i sovint amb la cota altimètrica.
- D) No hi ha cap regla: depèn de cada cartògraf.

*Solució:* **C)** — les corbes normals es representen amb línia **fina de color marró**; les **mestres**, cada **5**, amb traç gruixut. En zones planes s'hi poden afegir **corbes auxiliars** amb traç **discontinu**, que és el que descriu (a mitges) el distractor «Cada 2 corbes, amb traç discontinu». *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-05 · 🟡 Mitjà**
Com creuen les corbes de nivell els **cursos d'aigua naturals**?
- A) Paral·lelament, seguint la mateixa cota.
- B) Perpendicularment, perquè l'aigua segueix la línia de màxim pendent.
- C) En diagonal constant de 45°.
- D) No les creuen mai.

*Solució:* **B)** — i és una pista de lectura molt útil: allà on comencen és el punt **més alt**, i s'ajunten avall; identificant el curs principal i els afluents es dedueix el **sentit del pendent**. ⚠️ Els **canals artificials no ho fan**, perquè no segueixen la gravetat lliurement. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-06 · 🟡 Mitjà**
Quin avantatge té l'**escala gràfica** sobre la numèrica?
- A) Que és més precisa en distàncies llargues.
- B) Que indica també l'equidistància.
- C) Que permet calcular superfícies directament.
- D) Que si el mapa s'amplia o es redueix, es **redimensiona amb ell** i manté la relació amb la realitat.

*Solució:* **D)** — l'avantatge de l'**escala gràfica** és que si el mapa **s'amplia o es redueix es redimensiona amb ell** i manté la relació amb la realitat, cosa que la numèrica no fa. Una fotocòpia ampliada o un mapa digital fan que l'escala **numèrica** deixi de ser certa, però la barra gràfica creix o s'encongeix amb el dibuix. Per això als mapes digitals l'escala numèrica no té gaire sentit (depèn de la mida de la pantalla) i s'hi fa servir el concepte de **zoom** més una escala gràfica que s'ajusta automàticament. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-07 · 🟡 Mitjà**
Quina diferència hi ha entre un mapa **ràster** i un de **vectorial**?
- A) El ràster és una imatge, ocupa més memòria i es **pixel·la** en fer zoom; el vectorial es basa en entitats geomètriques, ocupa menys i **no es pixel·la**.
- B) El ràster només existeix en paper i el vectorial només en digital.
- C) El vectorial es pixel·la i el ràster no.
- D) El ràster és sempre offline i el vectorial sempre online.

*Solució:* **A)** — el **ràster** és una **imatge**: ocupa més memòria i **es pixel·la** en fer zoom. El **vectorial** es basa en **entitats geomètriques**, ocupa menys i **no perd qualitat**. Les **ortofotos** (fotografies aèries o de satèl·lit georeferenciades) són un tipus de mapa **ràster**, molt útils per orientar-se. El vectorial es genera al dispositiu, per això admet zoom sense degradar-se. *(§2.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-08 · 🟡 Mitjà**
Segons la seva naturalesa, com poden ser els elements representats en un mapa?
- A) Naturals, artificials i administratius.
- B) Puntuals, lineals, àrees i text.
- C) Ràster, vectorials i mixtos.
- D) Principals, secundaris i auxiliars.

*Solució:* **B)** — **puntuals** (cims, punts quilomètrics, pous), **lineals** (rius, camins, carreteres, ferrocarrils), **àrees** (mar, llacs, tipus de terreny, construccions) i **text** (topònims). La clau per desxifrar-los és la **llegenda**, que tot mapa hauria de tenir tot i que no sempre hi és o costa de localitzar. *(§2.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-09 · 🟡 Mitjà**
Què és l'**ombrejat** d'un mapa?
- A) La representació de les zones de vegetació densa.
- B) La marca de les zones sense cobertura de dades.
- C) L'enfosquiment d'àrees com si el terreny estigués il·luminat des d'una direcció, per crear sensació tridimensional.
- D) La representació de les zones d'ombra reals segons l'hora del dia.

*Solució:* **C)** — l'**ombrejat** és l'enfosquiment d'àrees com si el terreny estigués **il·luminat des d'una direcció**, per crear **sensació tridimensional**. La font de llum se situa generalment al **nord-oest**, però ⚠️ aquesta orientació és **totalment arbitrària** i no correspon a cap posició real del sol: l'únic objectiu és que el relleu es llegeixi bé. Per això «La representació de les zones d'ombra reals segons l'hora del dia» és fals. *(§2.3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-10 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre els mapes:
- A) Un mapa és un model abstracte de la realitat, amb la informació que el cartògraf hi ha posat segons la finalitat.
- B) Els mapes impresos no necessiten dispositiu ni energia, però poden quedar obsolets.
- C) Els mapes offline són útils en zones sense cobertura, però ocupen espai i s'han d'anar actualitzant.
- D) Existeix un estàndard estricte que fixa com s'ha de representar cada element del mapa.

*Solució:* **D)** — el manual diu explícitament que **no hi ha un estàndard estricte**: el cartògraf tria traços i colors segons la finalitat del document. D'aquí que la **llegenda** sigui imprescindible per interpretar-lo. *(§2.3 · §2.3.1 · §2.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-11 · 🔴 Avançat**
Com es representen les corbes auxiliars i on s'afegeixen?
- A) Amb traç més gruixut, cada 5 corbes, a les zones de muntanya.
- B) Amb traç discontinu, a les zones planes.
- C) En color blau, als marges dels cursos d'aigua.
- D) Amb la cota escrita, al voltant dels cims.

*Solució:* **B)** — les **corbes auxiliars** s'afegeixen **en zones planes** i es dibuixen amb **traç discontinu**. La de traç més gruixut cada 5 corbes és la **corba mestra**. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-12 · 🔴 Avançat**
Què indica un camí que discorre paral·lel a una corba de nivell?
- A) Que té un pendent molt fort, perquè segueix la màxima pendent.
- B) Que és un curs d'aigua artificial, com un canal.
- C) Que és molt horitzontal: no guanya ni perd alçada.
- D) Que travessa una vall en forma de V.

*Solució:* **C)** — un camí **paral·lel** a una corba de nivell és **molt horitzontal**: no guanya ni perd alçada. El que **creua** corbes té pendent; i qui segueix la línia de màxim pendent són els **cursos d'aigua naturals**, que creuen les corbes perpendicularment. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-13 · 🔴 Avançat**
Què són les ortofotos?
- A) Mapes vectorials que no es pixel·len en fer zoom.
- B) Fotografies aèries o de satèl·lit georeferenciades.
- C) Mapes de relleu amb ombrejat il·luminat des del nord-oest.
- D) Mapes temàtics fets només amb punts, línies i polígons.

*Solució:* **B)** — les **ortofotos** són **fotografies aèries o de satèl·lit georeferenciades**: un tipus de mapa **ràster**, molt útil per orientar-se. Punts, línies i polígons són la base dels mapes **vectorials**. *(§2.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-14 · 🔴 Avançat**
Quin avantatge i quin inconvenient tenen els mapes offline?
- A) Són els més actualitzats, però necessiten connexió a Internet per funcionar.
- B) No depenen de cap dispositiu, però no es poden ampliar.
- C) Funcionen sense cobertura, però ocupen espai i cal actualitzar-los.
- D) No es pixel·len en fer zoom, però no es poden carregar al mòbil.

*Solució:* **C)** — els mapes **offline** es descarreguen abans: són útils **en zones sense cobertura**, però **ocupen espai** i **s'han d'anar actualitzant**. Els **online** són més actualitzats però demanen connexió; qui no depèn de cap dispositiu és el mapa **imprès**. *(§2.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-15 · ⚫ Molt difícil**
Quina combinació de trets permet identificar una vall en un mapa topogràfic?
- A) Corbes en forma de V punxeguda, amb un curs d'aigua que les creua perpendicularment.
- B) Corbes en forma de V punxeguda, amb un curs d'aigua que hi discorre paral·lel.
- C) Corbes tancades sobre si mateixes, amb un curs d'aigua que les creua perpendicularment.
- D) Corbes en forma de U ampla i separades, sense cap curs d'aigua dibuixat.

*Solució:* **A)** — les línies en **«V» més punxegudes** solen ser **valls** (per l'erosió de l'aigua) i normalment hi ve dibuixat el **curs d'aigua**, que **creua les corbes perpendicularment** perquè segueix la màxima pendent. Les corbes tancades sobre si mateixes són turons o clots; un curs paral·lel a les corbes seria un canal artificial. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

### 5. Orientació *(§3)*

**P14-ORI-01 · 🟢 Bàsic**
Què indica l'agulla imantada d'una brúixola?
- A) El nord geogràfic exacte.
- B) L'azimut de l'objectiu apuntat.
- C) La direcció del pendent màxim.
- D) El nord magnètic.

*Solució:* **D)** — el nord **magnètic** no coincideix exactament amb el geogràfic: hi ha una desviació que varia amb el lloc i els anys i que sol venir indicada al mapa. A Catalunya és molt petita, **no arriba als 2°**, i a efectes pràctics es fa coincidir el nord del mapa amb l'agulla. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-02 · 🟡 Mitjà**
Quines precaucions cal tenir en fer servir una brúixola?
- A) Mantenir-la horitzontal i allunyada d'altres camps magnètics i objectes metàl·lics.
- B) Mantenir-la inclinada uns 45° per alliberar l'agulla.
- C) Recalibrar-la cada vegada amb el GPS.
- D) Fer-la servir sempre amb el mapa plegat en vertical.

*Solució:* **A)** — si s'inclina massa, **l'agulla es trava**. I cal allunyar-la de torres elèctriques, cotxes, dispositius electrònics i estructures d'acer o formigó armat, que li falsegen la lectura. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-03 · 🟡 Mitjà**
Què és l'**azimut** i quina tècnica permet localitzar un objectiu llunyà a partir d'ell?
- A) L'angle respecte al pendent; la tècnica és la nivellació.
- B) L'angle respecte al nord; la tècnica és la **triangulació**.
- C) La distància fins a l'objectiu; la tècnica és la trilateració.
- D) L'altura de l'objectiu; la tècnica és la visual directa.

*Solució:* **B)** — l'**azimut** és l'**angle respecte al nord**, i la tècnica que permet localitzar un objectiu llunyà a partir d'ell és la **triangulació**. Si diversos observadors prou separats, des de **posicions conegudes**, determinen l'azimut d'un mateix objectiu (per exemple una columna de fum), la posició queda al **punt on es creuen les visuals**. Calen **mínim dos** observadors, i com més, més precís. ⚠️ No confondre-ho amb la **trilateració**, que és el que fa el GNSS i treballa amb **distàncies**, no amb angles. *(§3.1.1 · §4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-04 · 🟡 Mitjà**
A l'hora **solar**, on és el sol a les 12:00 h i cap on apunta l'ombra d'una estaca?
- A) Al sud, i l'ombra apunta cap al nord.
- B) Al nord, i l'ombra apunta cap al sud.
- C) A l'est, i l'ombra apunta cap a l'oest.
- D) Al zenit, i no projecta ombra.

*Solució:* **A)** — a l'hora **solar**, a les 12:00 h el sol és al **sud** i l'ombra d'una estaca apunta cap al **nord**. De manera aproximada, la resta del dia: **6:00 h** a l'est · **9:00 h** al SE · **15:00 h** al SO · **18:00 h** a l'oest. ⚠️ Tot això és en **hora solar**, no oficial: a l'estiu cal **restar 2 hores** a l'oficial i a l'hivern, **1 hora**. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-05 · 🟡 Mitjà**
Quants dies l'any surt el sol exactament per l'est?
- A) Cada dia de l'any.
- B) Només durant l'estiu.
- C) Dos: els equinoccis (21 de març i 23 de setembre), i només en terreny pla.
- D) Quatre: els dos equinoccis i els dos solsticis.

*Solució:* **C)** — el sol surt exactament per l'est només **dos dies l'any**, els **equinoccis** (21 de març i 23 de setembre), i només en **terreny pla**: la resta de l'any és aproximat, i la diferència arriba a ser de fins a **90°**: al **solstici d'estiu (~22 de juny)** surt pel **NE** i es pon pel **NO**; al **solstici d'hivern (22 de desembre)**, surt pel **SE** i es pon pel **SO**. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-06 · 🟡 Mitjà**
Com s'orienta amb un rellotge de manetes?
- A) S'apunta el 12 cap al sol i la maneta de les hores marca el nord.
- B) Es posa l'hora oficial i s'apunta el 6 cap al sol.
- C) S'apunta la maneta dels minuts cap al sol i el 12 marca l'est.
- D) Amb l'**hora solar**, s'apunta la maneta de les **hores** cap al sol; la **bisectriu** entre aquesta maneta i el **12** assenyala el **sud**.

*Solució:* **D)** — dos detalls que el tribunal pot canviar: ha de ser **hora solar** (no oficial) i el que apunta al sol és la maneta de les **hores** (no el 12 ni els minuts). El rellotge s'aguanta **horitzontalment**. *(§3.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-07 · 🟡 Mitjà**
Com es localitza l'**Estrella Polar** a partir de l'Ossa Major?
- A) És l'estrella més brillant de la constel·lació.
- B) Les dues estrelles de l'extrem de la "cullera" hi apunten, a una distància **quatre vegades** superior a la que les separa.
- C) És la que tanca el mànec del "Carro".
- D) Cal esperar que es posi l'Ossa Major per veure-la.

*Solució:* **B)** — les **dues estrelles de l'extrem de la «cullera»** hi apunten, a una distància **quatre vegades** superior a la que les separa. La Polar assenyala directament el **nord geogràfic** (no el magnètic) i resta fixa. És de **segona magnitud**, o sigui **no gaire brillant** —per això «És l'estrella més brillant de la constel·lació» és fals—, però es reconeix bé perquè al voltant no hi ha altres estels brillants. Si l'Ossa Major no és visible, la **bisectriu** de qualsevol dels dos angles de la "W" de **Cassiopea** hi apunta aproximadament. *(§3.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-08 · 🟡 Mitjà**
Què indica la Lluna sobre l'orientació?
- A) En fase creixent el cantó il·luminat assenyala l'**oest**, i en minvant, l'**est**.
- B) En fase creixent assenyala l'est, i en minvant, l'oest.
- C) La Lluna no permet cap aproximació als punts cardinals.
- D) La Lluna sempre surt exactament per l'est.

*Solució:* **A)** — en fase **creixent** el cantó il·luminat assenyala l'**oest**, i en **minvant**, l'**est**. A més, unint imaginàriament els dos extrems de la Lluna i allargant la línia fins a l'horitzó, el punt d'intersecció marca aproximadament el **sud**. Són referències **aproximades**, com la molsa dels troncs (Nord), els anells de creixement més junts (Nord), l'altar de les esglésies (Est) o les plaques solars (Sud). *(§3.2.3 · §3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-09 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** sobre l'orientació del mapa:
- A) El mapa sempre s'ha de llegir amb el nord cap amunt i els textos drets.
- B) Un mapa orientat és aquell l'escala del qual coincideix amb la del terreny.
- C) La bona pràctica és orientar el nord del mapa cap al nord veritable i situar-se encarat cap on es vol anar, **encara que el mapa quedi del revés i els textos girats**.
- D) Sense brúixola és impossible orientar un mapa.

*Solució:* **C)** — el risc de llegir-lo sempre amb el nord amunt és que, si estem encarats al sud, **el terreny està girat 180° respecte al mapa** i és facilíssim equivocar-se. I sense brúixola també es pot orientar: agafant referències properes del terreny (un turó, l'orientació de la carretera, una edificació, la forma d'un camp) i girant el mapa fins que coincideixin. *(§3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-10 · ⚫ Molt difícil**
El **10 d'agost** a les **11:00 hora oficial**, sense brúixola, et vols orientar amb un rellotge de manetes. Quina hora hi has de posar, on assenyala el sud i en quina direcció aproximada és el sol?
- A) Les 9:00; el sud és a la bisectriu entre la maneta de les hores, apuntada al sol, i el 12; el sol és aproximadament al sud-est.
- B) Les 10:00; el sud és a la bisectriu entre la maneta de les hores, apuntada al sol, i el 12; el sol és aproximadament a l'est.
- C) Les 9:00; el nord és a la bisectriu entre la maneta de les hores, apuntada al sol, i el 12; el sol és aproximadament al sud-est.
- D) Les 13:00; el sud és a la bisectriu entre la maneta dels minuts, apuntada al sol, i el 12; el sol és aproximadament al sud-oest.

*Solució:* **A)** — a l'agost és **horari d'estiu**, i a l'hora oficial cal **restar-hi dues hores**: 11:00 − 2 = **9:00 solars**. S'apunta la **maneta de les hores cap al sol** i la **bisectriu** entre aquesta maneta i el **12** assenyala el **sud**. A les 9:00 solars el sol és, aproximadament, al **sud-est**. Els paranys: restar només una hora, que és la correcció de l'horari d'hivern; creure que la bisectriu marca el nord; i sumar les hores en lloc de restar-les, fent servir la maneta dels minuts. *(§3.2.1 · §3.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-11 · 🔴 Avançat**
Segons el manual, quina desviació hi ha entre el nord magnètic i el geogràfic?
- A) Una desviació petita, que no arriba als 2°.
- B) Exactament 0°: a la península coincideixen.
- C) Uns 10°, que cal corregir sempre abans de prendre un azimut.
- D) Uns 6°, la mateixa amplada d'un fus UTM.

*Solució:* **A)** — el nord magnètic **no coincideix exactament** amb el geogràfic: la desviació varia amb el lloc i els anys (ve indicada al mapa), però és molt petita, **no arriba als 2°**, i a efectes pràctics fem coincidir el nord del mapa amb l'agulla. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-12 · 🔴 Avançat**
Per on surt i per on es pon el sol al solstici d'hivern?
- A) Surt pel NE i es pon pel NO.
- B) Surt exactament per l'est i es pon per l'oest.
- C) Surt pel SE i es pon pel SO.
- D) Surt pel SO i es pon pel SE.

*Solució:* **C)** — al **solstici d'hivern (22 de desembre)** el recorregut és molt curt: surt pel **SE** i es pon pel **SO**. Al d'estiu surt pel NE i es pon pel NO; exactament per l'est i l'oest només als **equinoccis**. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-13 · 🔴 Avançat**
On és aproximadament el sol a les 15:00 hores solars?
- A) Al sud-est.
- B) Al sud.
- C) A l'oest.
- D) Al sud-oest.

*Solució:* **D)** — de manera aproximada, en hores solars: **6:00 a l'est**, **9:00 al SE**, **12:00 al sud**, **15:00 al SO** i **18:00 a l'oest**. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-14 · 🔴 Avançat**
Si l'Ossa Major no és visible, com es pot trobar l'Estrella Polar?
- A) Seguint la línia que uneix els dos extrems de la Lluna.
- B) Per la bisectriu d'un dels dos angles de la W de Cassiopea.
- C) Buscant l'estrella més brillant del cel del nord.
- D) Allargant quatre vegades la línia de la cua de l'Ossa Major cap al sud.

*Solució:* **B)** — si l'Ossa Major no és visible, la Polar es troba a partir de **Cassiopea**: la **bisectriu de qualsevol dels dos angles de la «W»** apunta aproximadament cap a ella. La Polar és de **segona magnitud**, no gaire brillant, i els dos extrems de la Lluna serveixen per trobar el **sud**. *(§3.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-15 · ⚫ Molt difícil**
El 15 de juliol, a les 14:00 hora oficial, on és aproximadament el sol?
- A) Al sud-oest, perquè són les 13:00 solars.
- B) A l'oest, perquè l'hora solar i l'oficial coincideixen.
- C) Al sud, perquè són les 12:00 solars.
- D) Al sud-est, perquè són les 10:00 solars.

*Solució:* **C)** — el juliol és **horari d'estiu**: cal **restar dues hores** a l'oficial, de manera que les 14:00 oficials són les **12:00 solars**, quan el sol és exactament **al sud**. Restar-ne només una (horari d'hivern) donaria les 13:00, entre el sud i el sud-oest. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-16 · ⚫ Molt difícil**
L'1 de febrer a les 13:00 hora oficial, cap on apunta l'ombra d'una estaca clavada en un terreny pla?
- A) Cap al nord-oest, perquè són les 11:00 solars.
- B) Cap al nord, perquè són les 12:00 solars.
- C) Cap al sud, perquè el sol és al nord a migdia.
- D) Cap a l'est, perquè són les 15:00 solars.

*Solució:* **B)** — el febrer és **horari d'hivern**: es **resta una hora**, i les 13:00 oficials són les **12:00 solars**; aleshores el sol és al **sud** i l'ombra de l'estaca apunta cap al **nord**. Restar-ne dues (horari d'estiu) donaria les 11:00 solars, amb el sol entre el SE i el S. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-17 · ⚫ Molt difícil**
Assenyala la resposta CORRECTA sobre l'orientació amb la Lluna i els estels:
- A) En fase creixent, el cantó il·luminat assenyala l'est; la Polar és de primera magnitud.
- B) En fase minvant, el cantó il·luminat assenyala l'oest; la Polar indica el nord magnètic.
- C) En fase minvant, el cantó il·luminat assenyala l'est; la Polar és de segona magnitud.
- D) En fase creixent, el cantó il·luminat assenyala l'oest; la Polar és a dues vegades la distància.

*Solució:* **C)** — en fase **minvant** el cantó il·luminat assenyala cap a l'**est** (en creixent, cap a l'oest), i la Polar és de **segona magnitud**. La Polar indica el **nord geogràfic**, no el magnètic, i es troba a **quatre vegades** la distància entre les dues estrelles de l'extrem de l'Ossa Major. *(§3.2.3)*

> **PAU** — ⬜ pendent · Feedback:

### 6. GNSS i navegació *(§4)*

**P14-GNSS-01 · 🟢 Bàsic**
Quants satèl·lits com a mínim calen per obtenir una posició en **3D**?
- A) 2.
- B) 3.
- C) 4.
- D) 6.

*Solució:* **C)** — calen **4 satèl·lits** com a mínim per a una posició en **3D** —tres donarien només la 2D i el quart resol l'error de rellotge del receptor—, i el càlcul es fa per **trilateració** (com la triangulació, però amb **distàncies** en comptes d'angles), a partir del temps que tarda el senyal a arribar des de cada satèl·lit. Per a la precisió és crucial que els rellotges dels satèl·lits i del receptor estiguin perfectament **sincronitzats**. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-02 · 🟢 Bàsic**
En quins tres segments s'estructura un sistema GNSS?
- A) Espacial, de control i d'usuari.
- B) Satèl·lits, antenes i mapes.
- C) Emissor, repetidor i receptor.
- D) Orbital, atmosfèric i terrestre.

*Solució:* **A)** — el **segment espacial** és la constel·lació de satèl·lits; el **de control**, la xarxa de bases terrestres que n'ajusten les òrbites i sincronitzen els **rellotges atòmics**; i el **d'usuari**, els receptors. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-03 · 🟡 Mitjà**
Quin d'aquests sistemes GNSS és el de la **Unió Europea**?
- A) GLONASS.
- B) BeiDou.
- C) QZSS.
- D) Galileo.

*Solució:* **D)** — **Galileo** és el de la UE, principalment per a ús civil i amb cobertura global. Els altres: **GPS** (EUA, el més antic, d'origen militar), **GLONASS** (Rússia), **BeiDou** (Xina), **QZSS** (Japó, millora la precisió a l'Àsia-Pacífic) i **NavIC** (Índia). La majoria de receptors moderns en poden fer servir diversos alhora. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-04 · 🟡 Mitjà**
Què és l'efecte **multicamí** com a font d'error del GNSS?
- A) Que el receptor calcula diverses rutes possibles alhora.
- B) Que el senyal rebota en superfícies properes i arriba per camins més llargs, desplaçant la posició.
- C) Que el receptor rep senyal de diversos sistemes GNSS alhora.
- D) Que el senyal travessa la ionosfera i la troposfera.

*Solució:* **B)** — l'efecte **multicamí** és que el senyal **rebota en superfícies properes** i arriba al receptor **per camins més llargs**, cosa que desplaça la posició calculada. Que el senyal **travessi la ionosfera i la troposfera** és una font d'error diferent: la **propagació atmosfèrica**. Les altres del manual: **geometria dels satèl·lits** (cal que estiguin ben repartits, no tots al mateix costat), **ocultació** (edificis, barrancs, túnels, coves), **errors del receptor** (calibratge, programari o **datum incorrecte**) i l'**error intencionat** en zones de conflicte. *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-05 · 🟡 Mitjà**
El senyal GNSS depèn de la cobertura de telefonia mòbil?
- A) Sí: sense cobertura no hi ha posició.
- B) Sí, però només en dispositius dedicats.
- C) No: el senyal GNSS és **independent** de la cobertura mòbil; sense dades s'obté posició, però només funcionen els mapes descarregats en local.
- D) No, i tampoc calen mapes descarregats per veure el mapa.

*Solució:* **C)** — **no**: el senyal GNSS és **independent** de la cobertura mòbil. Sense dades s'obté posició, però **només funcionen els mapes descarregats**. És una distinció que confon molt: el que es perd sense cobertura **no és la posició, sinó el mapa**. D'aquí la importància dels **mapes offline** en zones sense cobertura. *(§4.4.1 · §2.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-06 · 🟡 Mitjà**
Què és un **waypoint** i què és un **track**?
- A) El waypoint és un punt d'interès que l'usuari guarda com a referència; el track és l'enregistrament del recorregut.
- B) El waypoint és el recorregut i el track el punt de destinació.
- C) Tots dos són sinònims de ruta calculada.
- D) El waypoint és la posició del satèl·lit i el track la seva òrbita.

*Solució:* **A)** — el **track** és una seqüència de posicions gravades per temps o distància. Amb tots dos, l'aparell pot fer **navegació cap a un waypoint** (direcció i distància en línia recta), **seguiment de rutes descarregades** i **estadístiques** del recorregut. *(§4.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-07 · 🟡 Mitjà**
Quina diferència hi ha entre un programari **visor de mapes** i un **navegador**?
- A) El visor només mostra mapes i posició; el navegador hi afegeix cerca de destinació, càlcul de la ruta òptima, guiatge pas a pas i recàlcul si ens desviem.
- B) El visor funciona sense GNSS i el navegador no.
- C) El navegador només existeix integrat als vehicles.
- D) Són el mateix producte amb dos noms comercials.

*Solució:* **A)** — el navegador és **un pas més enllà**: mapes digitals + GPS + programari que calcula i guia. Hi afegeix informació en temps real (hora d'arribada, límits de velocitat, embussos) i guiatge per pantalla, veu o realitat augmentada. Els **navegadors de vehicles** en són el cas integrat, però no l'únic — per això «El navegador només existeix integrat als vehicles» és fals. *(§3 · §4.4.1 · §4.4.2 · §4.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-08 · 🔴 Avançat**
Què és la funció **RTH/RTL** d'un dron i què és un **geofence**?
- A) RTH és el registre del vol; el geofence, l'alçada màxima permesa.
- B) RTH és el retorn automàtic al punt d'enlairament; el geofence, un perímetre virtual perquè el dron no surti d'una àrea.
- C) Totes dues són sistemes de comunicació amb el pilot.
- D) RTH és la ruta programada; el geofence, la velocitat màxima.

*Solució:* **B)** — el **RTH (Return To Home)** o **RTL** s'activa en cas de pèrdua de senyal, bateria baixa o ordre. Els límits geogràfics d'operació poden ser de dos tipus: **geofence o gàbia** (perquè **no surti** d'una àrea) i **àrees restringides** (perquè **no entri** on no és permès: aeroports, zones militars). *(§4.4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-09 · 🔴 Avançat**
Per què es diu que el GNSS calcula la posició per trilateració?
- A) Perquè fa servir distàncies als satèl·lits, a partir del temps que tarda el senyal.
- B) Perquè necessita tres observadors a terra que mesurin l'azimut del receptor.
- C) Perquè el sistema s'organitza en tres segments: l'espacial, el de control i el d'usuari.
- D) Perquè mesura angles respecte a tres satèl·lits geoestacionaris fixos.

*Solució:* **A)** — la **trilateració** és com la triangulació però **amb distàncies**: el receptor calcula la distància a cada satèl·lit pel **temps que tarda el senyal** a arribar, i calen com a mínim **quatre satèl·lits** per a una posició en 3D. Els tres segments són l'arquitectura del sistema, no el mètode de càlcul. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-10 · 🔴 Avançat**
Quin sistema GNSS millora la precisió a la regió Àsia-Pacífic?
- A) El NavIC, de l'Índia.
- B) El GLONASS, de Rússia.
- C) El BeiDou, de la Xina.
- D) El QZSS, del Japó.

*Solució:* **D)** — el **QZSS (Japó)** millora la precisió a l'**Àsia-Pacífic** i està previst que esdevingui global. El NavIC cobreix l'Índia i regions veïnes; GLONASS i BeiDou tenen cobertura global. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-11 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre les fonts d'error del GNSS:
- A) Si els satèl·lits són tots al mateix costat o cap a l'horitzó, la geometria empitjora la precisió.
- B) Fer servir un datum incorrecte al receptor és una font d'error de la posició.
- C) La falta de cobertura de telefonia mòbil degrada el senyal dels satèl·lits.
- D) Els rebots del senyal en superfícies properes desplacen la posició calculada.

*Solució:* **C)** — és falsa perquè el senyal GNSS és **independent de la cobertura mòbil**: sense dades hi ha posició, i només deixen de funcionar els mapes que no són en local. Sí que són fonts d'error la **geometria dels satèl·lits**, el **datum incorrecte** (error del receptor) i l'**efecte multicamí** dels rebots. *(§4.2 · §4.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-12 · ⚫ Molt difícil**
Quina parella de sistema GNSS i origen és correcta?
- A) GLONASS, de la Xina; NavIC, de l'Índia i les regions veïnes.
- B) Galileo, de la Unió Europea; QZSS, de l'Índia.
- C) BeiDou, de Rússia; GPS, dels Estats Units.
- D) Galileo, de la Unió Europea; BeiDou, de la Xina.

*Solució:* **D)** — **Galileo** és de la **Unió Europea** (principalment per a ús civil) i **BeiDou (BDS)**, de la **Xina**. El GLONASS és de **Rússia** i el QZSS, del **Japó**; el GPS sí que és dels EUA i el NavIC, de l'Índia, però cada distractor té una de les dues parelles equivocada. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

### 7. Cartografia Operativa d'Emergències *(§5)*

**P14-COE-01 · 🟢 Bàsic**
Quines són l'escala i l'equidistància de la **COE**?
- A) Escala 1:50.000 i equidistància 20 m.
- B) Escala 1:25.000 i equidistància 10 m.
- C) Escala 1:10.000 i equidistància 5 m.
- D) Escala 1:25.000 i equidistància 20 m.

*Solució:* **B)** — la COE cobreix **tot Catalunya**, a **1:25.000**, amb equidistància de **10 m**, **doble sistema de coordenades** (UTM i geogràfiques), datum **ETRS89** i el **codi SOC** com a sistema de posicionament complementari. Es distribueix en **paper** i també en digital al SIG-Bombers. *(§5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-02 · 🟢 Bàsic**
Quin organisme proporciona la **base cartogràfica** sobre la qual es desplega la COE?
- A) L'Institut Cartogràfic i Geològic de Catalunya (ICGC).
- B) L'Instituto Geográfico Nacional (IGN).
- C) El Servei Meteorològic de Catalunya.
- D) La pròpia Direcció General de Prevenció, Extinció d'Incendis i Salvaments.

*Solució:* **A)** — la base cartogràfica de la COE la proporciona l'**Institut Cartogràfic i Geològic de Catalunya (ICGC)**, l'organisme oficial de la informació geogràfica i cartogràfica del territori, que aporta corbes de nivell, cursos d'aigua, xarxa viària i topònims. Sobre aquesta base, Bombers hi afegeix les seves **capes pròpies** (pistes principals, hidrants, punts de risc, benzineres). ⚠️ L'**IGN** apareix al tema, però per una altra cosa: la numeració dels fulls **MTN**. *(§5.1 · §5.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-03 · 🟡 Mitjà**
Quina amplada mínima ha de tenir un camí perquè es classifiqui com a **primari** a la COE?
- A) 3 m.
- B) 4 m.
- C) 6 m.
- D) 8 m.

*Solució:* **C)** — el criteri de fons és el **creuament de dos vehicles pesats (BRP) amb seguretat en qualsevol punt**, i això exigeix una amplada mínima de **6 m**. Es representa amb línia **groga contínua**. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-04 · 🟡 Mitjà**
Què caracteritza un camí **secundari** a la COE?
- A) Que el creuament és possible en qualsevol punt.
- B) Que el creuament és possible en alguns sobreamples, cada 100–150 m, amb amplada de 3 a 5 m.
- C) Que no és accessible a vehicles pesats.
- D) Que no s'han revisat les seves característiques.

*Solució:* **B)** — es representa amb línia **groga amb puntejat verd** (més groc que verd). El **primari** és el de categoria superior; el **terciari** (creuament segur **impossible**, amplada mínima **3 m**, alternança de groc i verd fosc) i la «Que no s'han revisat les seves característiques», els **no classificats** (traç **negre continu**, cal revisar-los abans d'entrar-hi). *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-05 · 🟡 Mitjà**
Com es distingeix a la COE un camí **pavimentat** d'un que no ho està?
- A) Pel gruix del traç central.
- B) Pel color de les vores: **verdes** si no està pavimentat i **negre** el lateral si ho està.
- C) Els pavimentats es representen sempre en blau.
- D) No es distingeixen: només es classifiquen per amplada.

*Solució:* **B)** — es distingeix pel **color de les vores**: **verdes** si **no** està pavimentat i **negre** el lateral si **sí** que ho està. I en els **primaris** pavimentats el traç central canvia de **groc a marró**. En els **no accessibles a BRP** les vores són **vermelles**, amb traç discontinu vermell sobre blanc. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-06 · 🟡 Mitjà**
Quina capacitat mínima ha de tenir un **PAIF** (punt d'aigua per a incendis forestals)?
- A) Superior a 100 m³.
- B) Superior a 500 m³.
- C) Superior a 200 m³ (també els construïts sota l'antic criteri de 120 m³).
- D) Superior a 50 m³.

*Solució:* **C)** — un **PAIF** ha de tenir una capacitat **superior a 200 m³**, i també s'hi compten els construïts sota l'antic criteri de **120 m³**. A més de la capacitat, ha de ser accessible per mitjans **aeris i terrestres** d'extinció i disposar de **mecanismes de manteniment**. Es simbolitzen a part de la resta de punts d'aigua (basses, piscines i dipòsits). *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-07 · 🟡 Mitjà**
Què indica una **aspa** sobre el símbol d'un hidrant a la COE?
- A) Que l'hidrant està fora de servei amb seguretat.
- B) Que és un hidrant d'arqueta.
- C) Que és d'ús exclusiu de bombers.
- D) Que fa temps que no s'ha revisat, cosa que **no és garantia de funcionament**.

*Solució:* **D)** — una **aspa** indica que **fa temps que no s'ha revisat**, i per tant **no és garantia de funcionament**. El matís importa operativament: l'aspa **no diu que no funcioni**, diu que **no se sap**. Els hidrants es classifiquen en de **columna** (visibles), d'**arqueta** (difícils de localitzar) i **no classificats**. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-08 · 🟡 Mitjà**
Com es representen les carreteres a la COE?
- A) En blau les autopistes i autovies, i en vermell les nacionals, comarcals i locals.
- B) Seguint exactament la simbologia de l'ICGC.
- C) Totes en negre, per no confondre-les amb els camins.
- D) En verd les autovies i en groc la resta.

*Solució:* **A)** — en **blau** les autopistes i autovies, i en **vermell** les nacionals, comarcals i locals. És una representació **específica de bombers** que **no segueix** la de l'ICGC (per això «Seguint exactament la simbologia de l'ICGC» és fals). La simplificació de colors té una raó operativa: facilitar la lectura de les **pistes i camins forestals**, que són el que de debò condiciona l'aproximació. *(§5.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-09 · 🟡 Mitjà**
Quines d'aquestes infraestructures incorpora la COE?
- A) Només els punts d'aigua i la xarxa de camins.
- B) Franges de baixa càrrega de combustible, punts de guaita, parcs de bombers, torres i línies elèctriques, estacions de servei, heliports, repetidors de la xarxa Rescat, punts de cobertura 112 i DEA.
- C) Únicament els elements que ja apareixen a la base de l'ICGC.
- D) Els límits administratius i la toponímia, i res més.

*Solució:* **B)** — la COE hi incorpora **franges de baixa càrrega de combustible, punts de guaita, parcs de bombers, torres i línies elèctriques**: són les **capes pròpies** que Bombers afegeix sobre la base de l'ICGC, i és justament el que converteix un mapa topogràfic en cartografia **operativa**: tot allò que condiciona una intervenció. *(§5.2.3 · §5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-10 · 🟡 Mitjà**
Com s'obté la coordenada UTM d'un punt sobre un mapa de la COE?
- A) Llegint directament les coordenades geogràfiques de les vores, que coincideixen amb la quadrícula.
- B) Només es pot obtenir amb un GPS: el mapa no ho permet.
- C) Mesurant la distància en X i Y a la **cantonada inferior esquerra** del quadrat i sumant-la als valors de l'origen del quadrat.
- D) Comptant el nombre de quadrats des del marge esquerre del full.

*Solució:* **C)** — es mesura la distància en **X i Y a la cantonada inferior esquerra** del quadrat i se suma als **valors de l'origen** del quadrat. La quadrícula sobreimpresa coincideix amb les **coordenades UTM quilomètriques**, i a la vora exterior hi ha la coordenada en metres de cada línia. Un truc pràctic: dividir el quadrat en **10 parts**, de manera que una desena són **100 m**. ⚠️ Les **coordenades geogràfiques** també hi són a les vores, però **no coincideixen amb cap quadrícula**, per això «Llegint directament les coordenades geogràfiques de les vores, que coincideixen amb la quadrícula» és fals. *(§5.2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-11 · 🔴 Avançat**
Com s'estructura el **codi SOC**?
- A) En un quadrant de 10×10 km i seccions de 2×2 km.
- B) En un quadrant de 5×5 km identificat amb **2 números i 2 lletres**, subdividit en **25 seccions d'1×1 km** numerades de l'1 al 25.
- C) En fulls de 3 xifres dividits en 4 parts.
- D) En coordenades geogràfiques abreujades.

*Solució:* **B)** — al **quadrant**, els **números creixen d'oest a est** i les **lletres de nord a sud**; les **seccions** es numeren igualment d'oest a est i de nord a sud, i coincideixen amb les **coordenades UTM quilomètriques**. La coordenada SOC és la unió de tots dos (p. ex. **22AP06**). Al mapa, el quadrant va en **vermell** i la secció en **gris**. El sistema de fulls **MTN** és una altra cosa, i el gestiona l'IGN. *(§5.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-12 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre la identificació dels mapes de la COE:
- A) Fa servir el codi amb què l'IGN numera el Mapa Topográfico Nacional a escala 1:25.000.
- B) El territori espanyol es divideix en fulls a escala 1:50.000 identificats amb un número de 3 xifres.
- C) Cada full 1:50.000 es divideix en 4 parts per als mapes 1:25.000.
- D) Els mapes s'identifiquen només pel número, mai per un topònim.

*Solució:* **D)** — també s'identifiquen pel **topònim de la població més representativa**: el 522-1 és el **Mapa 522 full 1**, conegut com a **Tortosa**. Les quatre parts es numeren de l'**1 al 4**, d'esquerra a dreta i de dalt a baix. *(§5.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-13 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre la xarxa de camins de la Cartografia Operativa d'Emergències:
- A) Un camí primari permet el creuament de dos vehicles pesats en qualsevol punt, té una amplada mínima de 6 m i es representa amb una línia groga contínua.
- B) Un camí terciari no permet el creuament segur de dos vehicles pesats, té una amplada mínima de 3 m i es representa alternant groc i verd fosc.
- C) Els camins no classificats es representen amb un traç negre continu i, com que formen part de la base cartogràfica, s'hi pot entrar sense revisar-los.
- D) Un camí secundari té sobreamples cada 100 a 150 m, una amplada d'entre 3 i 5 m, i es representa amb una línia groga amb puntejat verd.

*Solució:* **C)** — la falsa és la dels camins **no classificats**: sí que es dibuixen amb **traç negre continu**, però són camins **no revisats**, dels quals no es coneixen les característiques, i **cal revisar-los abans d'entrar-hi**. Les altres són certes: el **primari** permet el creuament de dues BRP **en qualsevol punt**, amb **6 m** d'amplada mínima i **groc continu**; el **terciari** no permet el creuament segur, té **3 m** mínim i alterna **groc i verd fosc**; i el **secundari** té sobreamples **cada 100 a 150 m**, **3 a 5 m** d'amplada i **groc amb puntejat verd**. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-14 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre la COE i el codi SOC:
- A) En el codi SOC, els números del quadrant creixen de nord a sud i les lletres d'oest a est.
- B) Cada quadrant SOC es divideix en 25 seccions d'1 × 1 km, numerades de l'1 al 25 de sud a nord.
- C) La COE impresa fa servir els fulls del Mapa Topográfico Nacional a escala 1:50.000, identificats amb un número de 4 xifres.
- D) La COE té escala 1:25.000 i equidistància de 10 m, i treballa amb el datum ETRS89.

*Solució:* **D)** — la COE cobreix tot Catalunya a **1:25.000**, amb **equidistància de 10 m**, doble sistema de coordenades (UTM i geogràfiques) i **datum ETRS89**. Els paranys: en el SOC, els **números** creixen d'**oest a est** i les **lletres** de **nord a sud** (no a l'inrevés); les **25 seccions** d'1 × 1 km es numeren d'**oest a est i de nord a sud**; i els fulls de l'MTN a 1:50.000 s'identifiquen amb un número de **3 xifres**. *(§5 · §5.3.1 · §5.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-15 · 🔴 Avançat**
Què indica una T sobre el símbol d'un punt d'aigua de la COE?
- A) Que hi poden accedir helicòpters.
- B) Que és un dipòsit tancat i cobert.
- C) Que fa temps que no s'ha revisat.
- D) Que és un punt d'aigua d'ús públic.

*Solució:* **A)** — una **T** sobre el símbol indica que el punt d'aigua és **accessible per helicòpters**; l'**ús públic** es marca amb **fons groc**. L'**aspa** és la marca dels hidrants que fa temps que no s'han revisat. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-16 · ⚫ Molt difícil**
Quina d'aquestes reserves d'aigua es pot simbolitzar a la COE com a PAIF?
- A) Una bassa de 250 m³, accessible per mitjans aeris i terrestres i amb mecanismes de manteniment.
- B) Una bassa de 250 m³, amb mecanismes de manteniment, però accessible només per mitjans aeris d'extinció.
- C) Un dipòsit nou de 180 m³, accessible per mitjans aeris i terrestres i amb manteniment.
- D) Una bassa de 300 m³, accessible per mitjans aeris i terrestres, però sense cap manteniment.

*Solució:* **A)** — un **PAIF** ha de complir les tres condicions alhora: capacitat **superior a 200 m³** (o construït sota l'antic criteri de 120 m³), accessible per **mitjans aeris i terrestres** d'extinció i amb **mecanismes de manteniment**. Cada distractor en falla una: accés només aeri, 180 m³ amb criteri nou, o sense manteniment. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-17 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre la llegenda de la COE:
- A) Està formada per dues llegendes: la genèrica i l'operativa.
- B) Els punts d'aigua d'ús públic es marquen amb el fons groc.
- C) La xarxa de carreteres segueix la mateixa simbologia de l'ICGC.
- D) Les autopistes i autovies es pinten en blau i les nacionals, en vermell.

*Solució:* **C)** — és falsa perquè la **xarxa de carreteres** té una representació **específica de bombers que no segueix l'ICGC**: **blau** per a autopistes i autovies i **vermell** per a nacionals, comarcals i locals, una simplificació que facilita llegir pistes i camins. La llegenda és doble (**genèrica + operativa**) i el **fons groc** marca l'ús públic. *(§5.2.2 · §5.2.4)*

> **PAU** — ⬜ pendent · Feedback:

### 8. Sistemes d'informació geogràfica *(§6)*

**P14-SIG-01 · 🟢 Bàsic**
Què és un **SIG**?
- A) Un tipus de receptor GNSS d'alta precisió.
- B) Un format de mapa vectorial.
- C) El sistema de numeració dels fulls del mapa topogràfic.
- D) Una eina informàtica que recull, emmagatzema, analitza i representa informació geogràfica.

*Solució:* **D)** — un **SIG** és una eina informàtica que **recull, emmagatzema, analitza i representa** informació geogràfica. Combina **dades cartogràfiques** (mapes, coordenades, imatges de satèl·lit) amb **dades descriptives** (població, usos del sòl, infraestructures). En emergències, la seva arquitectura interconnectada permet el **treball col·laboratiu i simultani** i construir una **consciència situacional comuna**. *(§6)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-02 · 🟡 Mitjà**
Què és un **mapa base** en un SIG?
- A) El mapa en paper de referència a partir del qual es digitalitza la informació.
- B) La capa d'elements puntuals amb els seus atributs associats.
- C) El mapa oficial de l'ICGC, únic admès pel sistema.
- D) El mapa sobre el qual es carreguen les diferents capes d'informació, escollible entre una gran varietat segons les necessitats de cada moment.

*Solució:* **D)** — el SIG permet **triar** el mapa base (topogràfic, ortofoto, etc.) i adaptar-lo a la necessitat, i és sobre ell que s'hi munten les **capes temàtiques**. *(§6.1 · §6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-03 · 🟡 Mitjà**
Com s'organitza la informació en un SIG?
- A) En una única base de dades plana, sense jerarquia.
- B) Per fulls, igual que la cartografia en paper.
- C) En **capes temàtiques** que es poden activar o desactivar i configurar segons el nivell de zoom.
- D) Per ordre cronològic d'introducció de les dades.

*Solució:* **C)** — la informació s'organitza en **capes temàtiques**, que es poden **activar o desactivar** i configurar segons el **nivell de zoom**. Cada capa conté un fenomen o element (hidrografia, xarxa de camins, posicionament dels vehicles). Aquest model **jeràrquic i modular** és el que dona la flexibilitat: activar només el que cal **redueix la complexitat visual** i evita sobrecarregar la pantalla. *(§6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-04 · 🟡 Mitjà**
Quin inconvenient assenyala el manual sobre els SIG?
- A) Que no permeten el treball simultani de diversos usuaris.
- B) Que generen una elevada **dependència del sistema**.
- C) Que no es poden fer servir als centres de comandament.
- D) Que no admeten conversions entre sistemes de coordenades.

*Solució:* **B)** — són una font essencial d'informació georeferenciada **en condicions ordinàries (amb comunicacions)**, i justament per això la dependència és el risc. Enllaça amb la idea del §1: el domini del **mapa i la brúixola** segueix sent vital **especialment en situacions de fallada tecnològica**. *(§6 · §1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-05 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** sobre les eines d'un SIG:
- A) Només permeten consultar informació, mai editar-la.
- B) La funció de rastre calcula la ruta òptima fins a la destinació.
- C) Els atributs són el nom que rep cada capa temàtica.
- D) Permeten editar elements gràfics sobre el mapa (maniobres, accessos, zones d'evacuació) que altres usuaris poden consultar i actualitzar de forma **simultània**.

*Solució:* **D)** — les eines d'un SIG permeten **editar elements gràfics sobre el mapa** —maniobres, accessos, zones d'evacuació— que **altres usuaris poden consultar i actualitzar de forma simultània**. Aquesta dimensió **col·laborativa** és el gran avantatge en emergències. La resta d'eines: cerca d'actuacions urgents, **seguiment en temps real** d'unitats, **rastre** (registra els moviments —no calcula rutes, per això «La funció de rastre calcula la ruta òptima fins a la destinació» és fals), **conversions de coordenades**, **filtres de gestió de flotes** i **anàlisi de població**. Els **atributs** són la informació addicional associada als **elements puntuals**, no el nom de les capes. *(§6.3 · §6.4 · §6.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-06 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre els SIG:
- A) Les capes temàtiques es poden activar o desactivar i mostrar-se a partir d'un cert zoom.
- B) Els elements puntuals poden portar atributs amb informació addicional.
- C) Els elements gràfics editats els pot actualitzar i consultar un sol usuari alhora.
- D) La seva disponibilitat pot generar una elevada dependència del sistema.

*Solució:* **C)** — és falsa perquè un dels principals avantatges dels SIG és que els **elements gràfics** editats (maniobres, accessos, zones d'evacuació) es poden actualitzar i consultar **de forma simultània per diferents usuaris**. La resta és literal: capes **activables** i visibles segons el zoom, elements puntuals amb **atributs** i el risc de **dependència del sistema**. *(§6)*

> **PAU** — ⬜ pendent · Feedback:
