---
tema: 14
nom: Cartografia i orientació
temari: "[[T14_Cartografia]]"
estat: esborrany
voltes: 4
preguntes: 111
ultima_volta: "08/12/2026"
---

# P14 · Tests de Cartografia i orientació

> **Banc de preguntes IA del tema (en revisió).** Preguntes tipus test (4 opcions) generades a partir del temari `T14_Cartografia.md` (manual **MAN.GRAL.002**). La resposta correcta i el desenvolupament són a la línia *Solució*. Cada pregunta cita l'apartat del temari.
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
> 🔁 **4a volta — Revisió completa (08/12/2026, feedback de Ferran):** etiquetes baixades un nivell (antic ⚫→🔴, 🔴→🟡, 🟡→🟢); les antigues 🟢 reescrites com a 🟢 Bàsic de dues dades; auditoria amb `REGLES.md` §2.0.3 (registre tècnic, enunciat autosuficient, sense 2a persona, sense negreta a la correcta, explicacions que justifiquen la correcta). **+15 ⚫** noves: ESC-10 · ESC-11 · ESC-12 · PROJ-07 · COOR-15 · COOR-16 · MAPA-16 · MAPA-17 · ORI-18 · ORI-19 · GNSS-13 · COE-18 · COE-19 · COE-20 · SIG-07.
>
> ### 🔁 Historial de voltes
>
> | Volta | Data | Noves | Acumulat |
> |---|---|---|---|
> | **1a** | 01/08/2026 | 60 | 60 |
> | **2a · ⚫** | 21/11/2026 | +5 | 65 |
> | **3a · 🔴⚫** | 01/12/2026 | +31 | 96 |
> | **4a · revisió completa** | 08/12/2026 | +15 ⚫ | **111** |
>
> *Terra de `REGLES.md` §6: **50 per tema**.* ✅ **Assolit.**
>
> **Revisió (Pau).** A cada pregunta hi ha `> **PAU** — ⬜ pendent · Feedback:`. Canvia `⬜ pendent` per **✅ aprovada** (va al banc oficial) o **❌ descartada**, i escriu-hi el que vulguis. No toco cap pregunta fins que m'avisis.
>
> 🧹 **Errates del temari (09/12/2026):** cap pregunta treta; «trossos» (de latitud UTM) → «zones» a COOR-02 i COOR-10 (enunciats, opcions i solucions).
>
> ⚖️ **Passada impugnador (10/12/2026):** 9 corregides · 0 tretes.

## Càlcul

### 1. Escala i distàncies *(§2.2.2 · §2.3.2)*

**P14-ESC-01 · 🟢 Bàsic**
En un mapa de la Cartografia Operativa d'Emergències (COE), a l'escala pròpia d'aquesta cartografia, un tram de pista mesura 4 cm. Quina longitud real té?
- A) 100 m.
- B) 2 km.
- C) 10 km.
- D) 1 km.

*Solució:* **D)** — la COE és a escala **1:25.000**: 1 cm del mapa = 25.000 cm = **250 m** del terreny, i 4 × 250 m = **1.000 m = 1 km**. Cal saber dues coses: l'escala de la COE i la conversió de centímetres a metres. Els 2 km surten d'aplicar l'escala 1:50.000 dels fulls MTN; els 100 m i els 10 km, d'equivocar-se en un zero. *(§2.3.2 · §5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-02 · 🟢 Bàsic**
Dos punts estan separats per 6 cm en un mapa a escala 1:50.000. Quina distància real hi ha entre ells?
- A) 300 m.
- B) 30 km.
- C) 3 km.
- D) 3.000 km.

*Solució:* **C)** — a 1:50.000, 1 cm = 50.000 cm = **500 m**. Per tant 6 · 500 = **3.000 m = 3 km**. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-03 · 🟢 Bàsic**
Entre un mapa a escala 1:10.000 i un altre a escala 1:50.000, quin té l'escala més gran i què implica?
- A) El 1:50.000, perquè té el denominador més gran; representa més detall i menys àrea.
- B) Tots dos tenen la mateixa escala; només canvia la mida del paper imprès.
- C) El 1:50.000, perquè redueix més el terreny; representa més àrea amb menys detall.
- D) El 1:10.000, perquè redueix menys vegades el terreny; té molt més detall i menys àrea.

*Solució:* **D)** — l'escala **1:10.000** és la més gran: una **escala gran** és un mapa reduït **poques vegades**, amb **molt detall però poca àrea**. El parany és el número: 50.000 és un denominador més gran, però l'escala 1:50.000 és **més petita**; abasta més àrea, però precisament per això no és l'escala gran. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-04 · 🟡 Mitjà**
Un parc de bombers és a la coordenada UTM (402.000, 4.610.000) i un punt d'aigua a (408.000, 4.618.000), tots dos al mateix fus. Quina distància en línia recta els separa?
- A) 10.000 m.
- B) 14.000 m.
- C) 2.000 m.
- D) 100.000 m.

*Solució:* **A)** — l'UTM és una quadrícula **en metres**, així que s'hi aplica **Pitàgores** directament: ΔX = 6.000 m i ΔY = 8.000 m → d = √(6.000² + 8.000²) = √100.000.000 = **10.000 m**. Els 14.000 m surten de **sumar** els increments; els 2.000 m, de restar-los; i els 100.000 m, d'oblidar l'arrel quadrada (6² + 8² = 100). *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-05 · 🔴 Avançat**
Dos punts estan separats **6 cm** en un mapa a escala **1:25.000**. Quina distància real els separa, quants centímetres els separarien en un mapa **1:50.000**, i quin dels dos mapes té l'escala **més gran**?
- A) 15 km; 3 cm; el mapa 1:50.000.
- B) 1,5 km; 12 cm; el mapa 1:25.000.
- C) 1,5 km; 3 cm; el mapa 1:50.000.
- D) 1,5 km; 3 cm; el mapa 1:25.000.

*Solució:* **D)** — a 1:25.000, 1 cm són 250 m: 6 · 250 = **1.500 m = 1,5 km**. A 1:50.000, 1 cm són 500 m, de manera que la mateixa distància ocupa 1.500 / 500 = **3 cm**. I l'escala **gran** és la que redueix **menys** el terreny (més detall, menys àrea): la **1:25.000**. Els paranys: equivocar-se en un factor 10 en passar de centímetres a quilòmetres (15 km); creure que en un mapa de denominador més gran la distància ocupa més centímetres (12 cm); i pensar que un denominador més gran és una escala més gran. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-06 · 🟡 Mitjà**
En un mapa a escala 1:50.000, quants centímetres ocupa una distància real de 3 km?
- A) 6 cm.
- B) 60 cm.
- C) 0,6 cm.
- D) 15 cm.

*Solució:* **A)** — a 1:50.000, 1 cm del mapa són 50.000 cm = **500 m**; per tant **3 km = 3.000 m ÷ 500 m/cm = 6 cm**. Els 60 cm i els 0,6 cm surten d'equivocar-se en un zero; els 15 cm, de fer servir l'escala 1:20.000. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-07 · 🟡 Mitjà**
Un camí fa 8 cm en un mapa a escala 1:25.000. Quina és la seva longitud real?
- A) 20 km.
- B) 200 m.
- C) 3,125 km.
- D) 2 km.

*Solució:* **D)** — a 1:25.000, 1 cm = 25.000 cm = **250 m**; **8 cm × 250 m = 2.000 m = 2 km**. Els 20 km i els 200 m són errors d'un zero; els 3,125 km surten de dividir 25.000 entre 8. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-08 · 🟡 Mitjà**
Per què l'escala numèrica té poc sentit en un mapa digital?
- A) Perquè depèn de la mida de la pantalla; s'usa el zoom i una escala gràfica que s'ajusta.
- B) Perquè els mapes digitals són vectorials i no guarden proporció amb el terreny.
- C) Perquè els mapes digitals estan a escala 1:25.000, com la COE impresa.
- D) Perquè la llei obliga a fer servir només coordenades geogràfiques a la pantalla.

*Solució:* **A)** — en un mapa digital la relació depèn de la **mida de la pantalla**, per això s'usa el concepte de **zoom o capes de zoom** i solen incorporar una petita **escala gràfica que s'ajusta automàticament**. Un mapa vectorial sí que guarda la proporció amb el terreny. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-09 · 🔴 Avançat**
En un mapa de la COE (1:25.000), la cantonada inferior esquerra d'un quadrat de la quadrícula és X = 425.000, Y = 4.594.000. Un punt és 1,4 cm a la dreta i 2,2 cm amunt d'aquesta cantonada. Quines coordenades té?
- A) X = 425.550, Y = 4.594.350.
- B) X = 425.035, Y = 4.594.055.
- C) X = 426.400, Y = 4.596.200.
- D) X = 425.350, Y = 4.594.550.

*Solució:* **D)** — a 1:25.000, **1 cm = 250 m**: 1,4 cm → **350 m** cap a l'est i 2,2 cm → **550 m** cap al nord, que se sumen a l'origen del quadrat: **(425.350, 4.594.550)**. Girar-les dona (425.550, 4.594.350); comptar 1 cm = 25 m o 1 cm = 1 km dona les altres dues. *(§2.3.2 · §5.2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-10 · ⚫ Molt difícil**
En un mapa de la Cartografia Operativa d'Emergències (COE), un tram de pista mesura 4 cm i, pujant, creua 6 corbes de nivell consecutives, comptant la de sortida i la d'arribada. Quina longitud horitzontal té el tram i quin desnivell salva?
- A) 1 km i 50 m.
- B) 1 km i 60 m.
- C) 100 m i 50 m.
- D) 4 km i 50 m.

*Solució:* **A)** — la COE és a escala **1:25.000** (1 cm = **250 m**) i té una **equidistància de 10 m**. Longitud: 4 × 250 m = **1.000 m = 1 km**. Desnivell: 6 corbes consecutives delimiten **5 intervals** de 10 m, és a dir **50 m**. Els paranys: multiplicar el nombre de corbes en lloc del d'intervals (60 m); equivocar-se en un zero en convertir els centímetres (100 m); i prendre 1 cm per 1 km (4 km). *(§2.3.2 · §2.3.3 · §5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-11 · ⚫ Molt difícil**
Un mapa topogràfic a escala 1:25.000 es fotocopia ampliant-ne totes les distàncies al doble. Sobre la còpia, dos punts són a 8 cm. Quina distància real els separa i quina de les escales impreses al mapa original continua sent vàlida sobre la còpia?
- A) 500 m; continua sent vàlida l'escala gràfica.
- B) 2 km; continua sent vàlida l'escala gràfica.
- C) 1 km; continua sent vàlida l'escala numèrica.
- D) 1 km; continua sent vàlida l'escala gràfica.

*Solució:* **D)** — els 8 cm de la còpia equivalen a **4 cm** del mapa original, i a 1:25.000 (1 cm = 250 m) són 4 × 250 = **1.000 m = 1 km**. L'**escala gràfica** és una línia dibuixada al mapa i, en ampliar-lo, **es redimensiona amb ell**, de manera que continua sent vàlida; la **numèrica** (1:25.000) deixa de ser certa sobre la còpia. Els paranys: aplicar l'escala original als 8 cm de la còpia (2 km) o dividir dues vegades per l'ampliació (500 m). *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ESC-12 · ⚫ Molt difícil**
Un punt A té coordenades UTM (431.000, 4.606.000) i un punt B, (422.000, 4.594.000), tots dos al fus 31. Quants centímetres els separen en línia recta en un mapa de la COE i on queda B respecte d'A?
- A) 60 cm; B queda al sud-oest d'A.
- B) 84 cm; B queda al sud-oest d'A.
- C) 60 cm; B queda al nord-est d'A.
- D) 6 cm; B queda al sud-oest d'A.

*Solució:* **A)** — primer, **Pitàgores** sobre la quadrícula UTM en metres: ΔX = 9.000 m (B té la X més petita, per tant és a l'**oest**) i ΔY = 12.000 m (B té la Y més petita, per tant és al **sud**) → d = √(9.000² + 12.000²) = **15.000 m**. Després, l'escala de la COE, **1:25.000** (1 cm = 250 m): 15.000 / 250 = **60 cm**, amb B al **sud-oest**. Els paranys: sumar els increments (21 km → 84 cm); llegir el sentit a l'inrevés (nord-est); i prendre 1 cm per 2,5 km (6 cm). *(§2.2.2 · §2.3.2 · §5)*

> **PAU** — ⬜ pendent · Feedback:

## Teòrics

### 2. Projeccions i datum *(§2.1 · §2.2.3)*

**P14-PROJ-01 · 🟢 Bàsic**
Pel que fa a les projeccions cartogràfiques, quina afirmació és correcta?
- A) Passen la superfície esfèrica de la Terra a un pla, i la transversal de Mercator no té cap distorsió.
- B) Passen la superfície esfèrica de la Terra a un pla, i cadascuna té les seves pròpies distorsions.
- C) Passen un mapa pla a una superfície esfèrica, i cadascuna té les seves pròpies distorsions.
- D) Passen la superfície esfèrica de la Terra a un pla, i la cilíndrica normal no distorsiona lluny de l'equador.

*Solució:* **B)** — les **projeccions cartogràfiques** representen la superfície esfèrica de la Terra sobre un mapa pla, i segons la forma i la posició de la «pantalla» de projecció se n'obtenen de diferents, **cadascuna amb les seves distorsions**. La **transversal de Mercator** les **minimitza**, però no les elimina; la **cilíndrica normal** és justament la que té una distorsió molt gran lluny de l'equador. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-02 · 🟢 Bàsic**
Quin és el principal inconvenient de la projecció **cilíndrica normal** de Mercator?
- A) Que no és útil per a la navegació oceànica, per a la qual no va ser pensada.
- B) Que la distorsió és molt gran a les zones properes a l'equador.
- C) Que la distorsió és molt gran a les zones allunyades de l'equador.
- D) Que només permet representar l'hemisferi nord del planeta.

*Solució:* **C)** — el principal inconvenient és que la **distorsió és molt gran a les zones allunyades de l'equador**. La va proposar **Gerardus Mercator** al **segle XVI**, pensada precisament per a la navegació oceànica. La distorsió creix com més lluny de l'equador, no a prop. La **transversal de Mercator** és la variant que ho corregeix: en comptes d'un sol cilindre vertical, disposa **diversos cilindres d'eix horitzontal** girats entre si, de manera que a cadascun només s'hi projecta la porció que millor hi encaixa. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-03 · 🟢 Bàsic**
Què és el datum en cartografia?
- A) L'escala de referència a la qual s'ha dibuixat un mapa topogràfic i que ha de constar a la llegenda.
- B) El sistema de referència que defineix la posició i l'orientació d'un sistema de coordenades.
- C) El conjunt de símbols de la llegenda que permeten interpretar els elements del mapa.
- D) La separació vertical entre dues corbes de nivell consecutives, indicada al marge del mapa.

*Solució:* **B)** — el **datum** és el **sistema de referència que defineix la posició i l'orientació** d'un sistema de coordenades. Conseqüència pràctica: una mateixa coordenada pot situar punts diferents segons el datum, i un mateix punt pot tenir coordenades diferents; per això un **datum incorrecte** és una de les fonts d'error dels receptors GNSS. L'escala, la llegenda i l'equidistància són altres elements del mapa. *(§2.2.3 · §4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-04 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** sobre l'evolució dels datums a Espanya i Europa:
- A) L'ED50 i el WGS84 donen sempre exactament les mateixes coordenades.
- B) El WGS84 és el datum oficial adoptat per la Unió Europea des del 1989, en lloc de l'ED50.
- C) L'ED50 i el WGS84 diferien fins a 200 m; la UE va adoptar l'ETRS89.
- D) L'ETRS89 va substituir el WGS84 a tot el món, també per a la navegació per satèl·lit.

*Solució:* **C)** — l'**ED50** (Espanya i Europa) i el **WGS84** (navegació per satèl·lit) diferien **fins a 200 m**, i per unificar criteris la UE va adoptar l'**ETRS89**. Aquella diferència és la que provocava desajustos entre mapes i GPS. L'**ETRS89** (1989) és avui l'oficial **a Europa** —no a tot el món, per això «L'ETRS89 va substituir el WGS84 a tot el món» és fals— i encara circulen mapes antics amb altres datums. *(§2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-05 · 🟡 Mitjà**
Què aporta la projecció transversal de Mercator respecte de la cilíndrica normal?
- A) Un sol cilindre vertical, tangent a l'equador, que elimina del tot la distorsió als pols.
- B) Diversos cilindres d'eix horitzontal, girats entre si, i cadascun projecta només una porció.
- C) Una projecció sobre un con, pensada per a la navegació aèria de llarg recorregut.
- D) La mateixa projecció que la normal, però amb el meridià de Greenwich al centre.

*Solució:* **B)** — la **transversal** disposa **varis cilindres amb l'eix horitzontal, girats entre si**, i en cada un només s'hi projecta la porció que millor hi coincideix: així **minimitza les distorsions**. La **cilíndrica normal** de Mercator (segle XVI, navegació oceànica) té una distorsió molt gran lluny de l'equador. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-06 · 🟡 Mitjà**
Qui va proposar la projecció cilíndrica normal i amb quina finalitat?
- A) L'exèrcit dels EUA, als anys 1940, per als mapes militars.
- B) L'ICGC, per a la cartografia topogràfica de tot el territori català.
- C) Gerardus Mercator, al segle XVI, per a la navegació oceànica.
- D) L'IGN, per numerar els fulls del Mapa Topogràfic Nacional.

*Solució:* **C)** — la **projecció cilíndrica normal** la va proposar **Gerardus Mercator al segle XVI**, pensada per a la **navegació oceànica**. L'exèrcit dels EUA va definir als anys 1940 el sistema **UTM**, basat en la variant transversal. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-PROJ-07 · ⚫ Molt difícil**
Un equip de bombers introdueix en un receptor GNSS configurat en ETRS89 unes coordenades llegides d'un mapa antic en ED50, sense convertir-les. Quina afirmació és correcta segons el manual?
- A) La posició pot quedar desplaçada fins a uns 200 m, i és un error del receptor per datum incorrecte.
- B) La posició pot quedar desplaçada fins a uns 200 m, i és un error de propagació atmosfèrica.
- C) No hi ha cap desplaçament, perquè un mateix punt té les mateixes coordenades en tots els datums.
- D) La posició pot quedar desplaçada fins a uns 2 km, i és un error del receptor per datum incorrecte.

*Solució:* **A)** — un mateix punt pot tenir **coordenades diferents segons el datum**: entre l'**ED50** i el **WGS84** la diferència arriba **fins a 200 m**, i l'**ETRS89** és gairebé idèntic al WGS84. El manual classifica l'ús d'un **datum incorrecte** entre els **errors del receptor**. La propagació atmosfèrica és l'efecte de la ionosfera i la troposfera sobre el senyal, i els 2 km multipliquen per deu la diferència real. *(§2.2.3 · §4.2)*

> **PAU** — ⬜ pendent · Feedback:

### 3. Coordenades *(§2.2.1 · §2.2.2)*

**P14-COOR-01 · 🟢 Bàsic**
En el sistema de coordenades geogràfiques, respecte a quina referència es mesura la longitud i quines línies la materialitzen?
- A) Respecte a l'equador; la materialitzen els paral·lels.
- B) Respecte al meridià de Greenwich; la materialitzen els paral·lels.
- C) Respecte al meridià central del fus; la materialitzen els meridians.
- D) Respecte al meridià de Greenwich; la materialitzen els meridians.

*Solució:* **D)** — la **longitud** és l'angle respecte al **meridià de Greenwich** (el meridià 0) i es mesura amb els **meridians**, les línies que uneixen el pol Nord amb el pol Sud. Els **paral·lels**, cercles paral·lels a l'equador, mesuren la **latitud** (angle respecte a l'equador). El meridià central del fus és la referència de la **X** de l'UTM, no de les geogràfiques. *(§2.2.1 · §2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-02 · 🟢 Bàsic**
En el sistema UTM, quants fusos hi ha, de quina amplada són i en quantes zones de latitud es divideix cada fus?
- A) 20 fusos de 6°, cadascun dividit en 60 zones.
- B) 60 fusos de 8°, cadascun dividit en 20 zones.
- C) 60 fusos de 6°, cadascun dividit en 20 zones.
- D) 60 fusos de 6°, cadascun dividit en 24 zones.

*Solució:* **C)** — la Terra es divideix en **60 fusos de 6°** (numerats de l'1 al 60), i cada fus en **20 zones** entre els paral·lels −80° i 84°, identificades amb lletres de la **C a la X** (sense la I ni la O). Intercanviar el 60 i el 20 és confondre els fusos amb les zones de latitud. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-03 · 🟢 Bàsic**
Quin valor s'assigna a la coordenada **X** del meridià central de cada fus, i per què?
- A) X = 0, perquè és l'origen del fus.
- B) X = 1.000.000 m, per unificar-lo amb la coordenada Y.
- C) X = 500.000 m, per no haver de treballar amb valors negatius.
- D) X = 100.000 m, per limitar el nombre de xifres.

*Solució:* **C)** — al meridià central de cada fus se li assigna **X = 500.000 m**, justament **per no haver de treballar amb valors negatius** a l'oest del meridià. El mateix criteri s'aplica a la **Y** a l'hemisferi **sud**: l'equador hi val **Y = 10.000.000 m** i decreix cap al sud, també per evitar negatius. A l'hemisferi **nord**, en canvi, l'equador és **Y = 0** i creix cap amunt. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-04 · 🟢 Bàsic**
En quina zona UTM es troba tot el territori de **Catalunya**?
- A) A la zona 30T.
- B) A la zona 31T.
- C) A les zones 29, 30 i 31 alhora.
- D) A la zona 31S.

*Solució:* **B)** — tot el territori de Catalunya és dins de la zona UTM **31T**, i per això en l'ús operatiu normalment no cal especificar-la. Els **tres fusos (29, 30 i 31)** són els que calen per cobrir la **resta de la Península**. La **lletra** de la zona indica la franja de latitud (a partir de la **N**, hemisferi **nord**): Catalunya és a la franja **T** del fus **31**, no al fus 30 ni a la franja S. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-05 · 🟢 Bàsic**
Quantes xifres tenen les coordenades UTM a Catalunya expressades en metres?
- A) 6 per a la X i 7 per a la Y.
- B) 7 per a la X i 6 per a la Y.
- C) 6 per a totes dues.
- D) 7 per a totes dues.

*Solució:* **A)** — a Catalunya la **X té 6 xifres** i la **Y, 7**, i és un truc pràctic per **detectar errors de transcripció**: (425888, 459482) té la Y amb una xifra de menys, i (4594842, 425888) té la X i la Y **girades**. Una parella com (425, 4594) està expressada en **quilòmetres**, no en metres. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-06 · 🟢 Bàsic**
Per què cal indicar sempre el **fus i la zona** juntament amb unes coordenades UTM?
- A) Perquè així ho exigeix el datum ETRS89 per a totes les coordenades oficials.
- B) Perquè el fus i la zona determinen l'escala a la qual s'ha de llegir el mapa imprès.
- C) Perquè sense el fus i la zona no es pot calcular l'altitud del punt.
- D) Perquè una mateixa parella (X,Y) es pot repetir en fusos i hemisferis diferents.

*Solució:* **D)** — perquè una mateixa parella **(X,Y) es pot repetir en fusos i hemisferis diferents**: sense el fus i la zona, la coordenada és ambigua. Cada fus té la seva pròpia quadrícula ortogonal que comença a comptar de nou, així que la coordenada sola **no és inequívoca**. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-07 · 🟢 Bàsic**
Assenyala la resposta **CORRECTA** sobre les coordenades **geogràfiques**:
- A) Són molt pràctiques per a mapes terrestres perquè permeten calcular distàncies amb facilitat.
- B) Cobreixen tota la Terra i són les que fan servir per defecte els aparells GPS.
- C) Es mesuren en metres respecte del meridià central del fus.
- D) Només s'utilitzen a l'hemisferi nord.

*Solució:* **B)** — les coordenades **geogràfiques** cobreixen **tota la Terra** i són les habituals en **navegació aèria i marítima**, en els mapes globals d'internet i **per defecte als GPS**. ⚠️ En canvi, la seva representació en **mapes terrestres és poc pràctica**: són poc intuïtives i els càlculs de distàncies hi són complexos, de manera que afirmar el contrari inverteix el que diu el manual. El que es mesura **en metres** respecte del meridià central del fus és l'**UTM**, no les geogràfiques, i aquestes no es limiten a cap hemisferi. *(§2.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-08 · 🟡 Mitjà**
Indica la resposta **INCORRECTA** sobre el sistema UTM:
- A) El va definir l'exèrcit dels EUA a la dècada de 1940.
- B) Es basa en la projecció transversa de Mercator.
- C) Cada fus es divideix en 20 zones de latitud entre els paral·lels −80° i 84°.
- D) Inclou els casquets polars i és vàlid per a tota la Terra.

*Solució:* **D)** — és fals que l'UTM inclogui els **casquets polars**: precisament **s'exclouen**, i per això les zones van només **dels −80° als 84°** de latitud. La resta és correcte: el va definir l'**exèrcit dels EUA** a la **dècada de 1940**, es basa en la **projecció transversa de Mercator** i cada fus es divideix en **20 zones**, identificades amb lletres de la **C a la X** començant des del **sud**. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-09 · 🔴 Avançat**
Un punt A té coordenades UTM **(425.000, 4.594.000)** i un punt B, **(428.000, 4.598.000)**, tots dos en el fus 31. Quina distància en línia recta els separa i on queda B respecte d'A?
- A) 7 km; B queda al nord-est d'A.
- B) 5 km; B queda al sud-oest d'A.
- C) 5 km; B queda al nord-est d'A.
- D) 25 km; B queda al nord-oest d'A.

*Solució:* **C)** — la diferència en X és 428.000 − 425.000 = **3.000 m** (cap a l'**est**, perquè la X creix d'oest a est) i en Y, 4.598.000 − 4.594.000 = **4.000 m** (cap al **nord**, perquè a l'hemisferi nord la Y creix cap al nord). Per **Pitàgores**: √(3² + 4²) = **5 km**, i B queda al **nord-est**. Els paranys: sumar les dues diferències en lloc d'aplicar Pitàgores (7 km); llegir les coordenades a l'inrevés (sud-oest); o oblidar l'arrel quadrada (3² + 4² = 25). *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-10 · 🟡 Mitjà**
Com s'identifiquen les 20 zones en què es divideix cada fus UTM?
- A) Amb números de l'1 al 20, començant des del pol Nord.
- B) Amb lletres de la C a la X començant des del sud, sense la I ni la O.
- C) Amb lletres de l'A a la T, començant des de l'equador.
- D) Amb lletres de la C a la X des del nord, sense la N ni la S.

*Solució:* **B)** — cada fus es divideix en **20 zones** (entre −80° i 84°) identificades amb **lletres de la C a la X començant des del Sud**, i s'exclouen la **I** i la **O** per no confondre-les amb números. Els números de l'1 al 60 són els **fusos**. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-11 · 🟡 Mitjà**
Quin valor té la coordenada Y de l'equador a l'hemisferi sud en el sistema UTM?
- A) Y = 0 m, i creix cap al sud.
- B) Y = 500.000 m, com el meridià central.
- C) Y = −10.000.000 m, i decreix cap al sud.
- D) Y = 10.000.000 m, i decreix cap al sud.

*Solució:* **D)** — a l'**hemisferi sud** l'equador és **Y = 10.000.000 m** i **decreix cap al sud**, per evitar valors negatius. A l'hemisferi nord l'equador és Y = 0 i creix cap al nord; els 500.000 m són la **X** del meridià central. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-12 · 🟡 Mitjà**
Quina d'aquestes coordenades UTM d'un punt de Catalunya està probablement en metres però amb la X i la Y girades?
- A) (425, 4594).
- B) (4594842, 425888).
- C) (425888, 459482).
- D) (425888, 4594842).

*Solució:* **B)** — a Catalunya la **X té 6 xifres i la Y, 7**: a **(4594842, 425888)** la primera té 7 i la segona 6, o sigui que estan **girades**. (425, 4594) està en **quilòmetres**; a (425888, 459482) a la Y **li falta una xifra**; i (425888, 4594842) és correcta. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-13 · 🟡 Mitjà**
En el sistema UTM, a partir de quina lletra de zona som a l'hemisferi nord?
- A) A partir de la C.
- B) A partir de la T.
- C) A partir de la M.
- D) A partir de la N.

*Solució:* **D)** — la zona indica l'hemisferi: **a partir de la lletra N** són zones de l'**hemisferi nord**. Catalunya, per exemple, és a la **31T**. La C és la primera lletra des del sud. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-14 · 🟡 Mitjà**
El Parc de Cerdanyola és a (425888, 4594842) i el de Manresa a (404540, 4621680). Quina afirmació és correcta?
- A) Cerdanyola és 21.348 m més a l'est i Manresa, 26.838 m més al nord.
- B) Cerdanyola és 26.838 m més a l'est i Manresa, 21.348 m més al nord.
- C) Manresa és 21.348 m més a l'est i Cerdanyola, 26.838 m més al nord.
- D) Manresa és 21.348 m més a l'oest i també 26.838 m més al sud.

*Solució:* **A)** — la **X** creix cap a l'est: 425.888 − 404.540 = **21.348 m**, i Cerdanyola té la X més gran, per tant és **més a l'est**. La **Y** creix cap al nord: 4.621.680 − 4.594.842 = **26.838 m**, i Manresa té la Y més gran, per tant és **més al nord**. La distància en línia recta seria la hipotenusa (Pitàgores). *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-15 · ⚫ Molt difícil**
Un parc és a la coordenada UTM (425.000, 4.594.000) i la central comunica un incendi a Catalunya com a (430, 4.582). Quina afirmació és correcta?
- A) La coordenada està en metres, i el foc és a 13 km al sud-est del parc.
- B) La coordenada està en quilòmetres, i el foc és a 13 km al sud-est del parc.
- C) La coordenada està en quilòmetres, i el foc és a 17 km al sud-est del parc.
- D) La coordenada està en quilòmetres, i el foc és a 13 km al nord-oest del parc.

*Solució:* **B)** — a Catalunya la UTM en metres té **6 xifres a la X i 7 a la Y**; una parella com (430, 4.582) està en **quilòmetres**, i en metres és (430.000, 4.582.000). Respecte del parc: ΔX = +5.000 m (cap a l'**est**) i ΔY = −12.000 m (cap al **sud**), i per **Pitàgores** d = √(5.000² + 12.000²) = **13.000 m = 13 km**, al **sud-est**. Els paranys: sumar els increments (17 km) i llegir el sentit a l'inrevés (nord-oest). *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COOR-16 · ⚫ Molt difícil**
Una coordenada UTM porta la zona 31T i una Y de 4.594.000 m. Quina afirmació és correcta?
- A) El punt és a l'hemisferi nord, a 4.594 km al nord de l'equador.
- B) El punt és a l'hemisferi sud, a 5.406 km al sud de l'equador.
- C) El punt és a l'hemisferi nord, a 4.594 km al nord del meridià de Greenwich.
- D) El punt és a l'hemisferi sud, a 4.594 km al sud de l'equador.

*Solució:* **A)** — la lletra de la zona indica l'hemisferi: **a partir de la N** són zones de l'**hemisferi nord**, i la **T** hi és. A l'hemisferi nord l'equador és **Y = 0** i la Y creix cap al nord, de manera que Y = 4.594.000 m vol dir **4.594 km al nord de l'equador**. Els 5.406 km surten d'aplicar el criteri de l'hemisferi sud (equador a Y = 10.000.000 m); i la Y mesura la distància a l'**equador**, no al meridià de Greenwich. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

### 4. El mapa *(§2.3)*

**P14-MAPA-01 · 🟢 Bàsic**
Com s'anomenen també les corbes de nivell d'un mapa topogràfic i com es representen?
- A) Isohipses, amb una línia fina de color blau.
- B) Corbes mestres, amb una línia fina de color marró.
- C) Isohipses, amb una línia fina de color marró.
- D) Equidistàncies, amb una línia gruixuda de color negre.

*Solució:* **C)** — les **corbes de nivell** també s'anomenen **isohipses**: uneixen tots els punts amb la **mateixa cota o altitud** i es representen amb una **línia fina de color marró**. Les **corbes mestres** en són una part (generalment una de cada 5, amb traç més gruixut), i l'**equidistància** és la separació vertical entre corbes, no les corbes mateixes. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-02 · 🟢 Bàsic**
Què és l'equidistància d'un mapa topogràfic i quin valor té a la Cartografia Operativa d'Emergències (COE)?
- A) La separació horitzontal entre dues corbes de nivell consecutives; 10 m.
- B) La separació vertical entre dues corbes de nivell consecutives; 20 m.
- C) La separació entre les línies de la quadrícula UTM quilomètrica; 1 km.
- D) La separació vertical entre dues corbes de nivell consecutives; 10 m.

*Solució:* **D)** — l'**equidistància** és la separació **vertical** (en altitud) entre corbes de nivell consecutives; ha de venir indicada al mapa i està relacionada amb l'escala per no sobrecarregar-lo. A la COE, que és **1:25.000**, és de **10 m**. La separació **horitzontal** entre corbes no és constant: és justament el que indica el pendent. *(§2.3.3 · §5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-03 · 🟢 Bàsic**
Com s'interpreta el pendent del terreny a partir de la separació de les corbes de nivell?
- A) Corbes molt juntes indiquen pendent pronunciat; corbes molt espaiades, pendent suau.
- B) Corbes molt juntes indiquen terreny pla; corbes molt espaiades, pendent pronunciat.
- C) El pendent només es pot deduir de les corbes mestres, no de les corbes normals.
- D) La separació entre corbes no depèn del pendent, sinó de l'escala del mapa.

*Solució:* **A)** — on les corbes són molt **juntes** el pendent és **pronunciat**, i on són molt **espaiades**, **suau**. Com que l'equidistància vertical és constant, corbes properes volen dir que aquell desnivell es guanya en molt poca distància horitzontal. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-04 · 🟢 Bàsic**
Amb quina freqüència es dibuixa la corba mestra en un mapa topogràfic i com es distingeix?
- A) Cada 2 corbes, amb traç discontinu.
- B) Generalment cada 5 corbes, amb traç més gruixut.
- C) Cada 10 corbes, amb traç de color blau.
- D) Generalment cada 5 corbes, amb traç discontinu.

*Solució:* **B)** — la **corba mestra** es dibuixa **generalment cada 5 corbes**, amb **traç més gruixut** (a vegades amb la cota altimètrica). Les corbes normals són una línia **fina de color marró**; el **traç discontinu** és el de les **corbes auxiliars**, que s'afegeixen en zones planes. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-05 · 🟢 Bàsic**
Com creuen les corbes de nivell els cursos d'aigua naturals i per què?
- A) Paral·lelament, perquè l'aigua circula seguint una mateixa cota.
- B) Perpendicularment, perquè l'aigua segueix la línia de màxim pendent.
- C) Perpendicularment, perquè així ho fan també tots els canals artificials.
- D) En diagonal, perquè l'erosió desvia el curs respecte del pendent.

*Solució:* **B)** — els **cursos d'aigua naturals** creuen les corbes **perpendicularment**, perquè l'aigua segueix la **línia de màxim pendent**. Allà on comencen és el punt **més alt**, i identificant el curs principal i els afluents es dedueix el sentit del pendent. ⚠️ Els **canals artificials no** ho fan. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-06 · 🟢 Bàsic**
Quin avantatge té l'**escala gràfica** sobre la numèrica?
- A) Que és més precisa en distàncies llargues.
- B) Que indica també l'equidistància.
- C) Que permet calcular superfícies directament.
- D) Que es redimensiona amb el mapa.

*Solució:* **D)** — l'avantatge de l'**escala gràfica** és que si el mapa **s'amplia o es redueix es redimensiona amb ell** i manté la relació amb la realitat, cosa que la numèrica no fa. Una fotocòpia ampliada o un mapa digital fan que l'escala **numèrica** deixi de ser certa, però la barra gràfica creix o s'encongeix amb el dibuix. Per això als mapes digitals l'escala numèrica no té gaire sentit (depèn de la mida de la pantalla) i s'hi fa servir el concepte de **zoom** més una escala gràfica que s'ajusta automàticament. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-07 · 🟢 Bàsic**
Quina diferència hi ha entre un mapa **ràster** i un de **vectorial**?
- A) El ràster és una imatge que es pixel·la; el vectorial, no.
- B) El ràster existeix en paper i el vectorial, en format digital.
- C) El vectorial es pixel·la i el ràster no.
- D) El ràster és sempre offline i el vectorial sempre online.

*Solució:* **A)** — el **ràster** és una **imatge**: ocupa més memòria i **es pixel·la** en fer zoom. El **vectorial** es basa en **entitats geomètriques**, ocupa menys i **no perd qualitat**. Les **ortofotos** (fotografies aèries o de satèl·lit georeferenciades) són un tipus de mapa **ràster**, molt útils per orientar-se. El vectorial es genera al dispositiu, per això admet zoom sense degradar-se. *(§2.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-08 · 🟢 Bàsic**
Segons la seva naturalesa, com poden ser els elements representats en un mapa?
- A) Naturals, artificials i administratius.
- B) Puntuals, lineals, àrees i text.
- C) Ràster, vectorials i mixtos.
- D) Principals, secundaris i auxiliars.

*Solució:* **B)** — **puntuals** (cims, punts quilomètrics, pous), **lineals** (rius, camins, carreteres, ferrocarrils), **àrees** (mar, llacs, tipus de terreny, construccions) i **text** (topònims). La clau per desxifrar-los és la **llegenda**, que tot mapa hauria de tenir tot i que no sempre hi és o costa de localitzar. *(§2.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-09 · 🟢 Bàsic**
Què és l'**ombrejat** d'un mapa?
- A) La representació de les zones de vegetació densa.
- B) La marca de les zones sense cobertura de dades.
- C) L'enfosquiment com si una llum vingués d'una direcció, per donar relleu.
- D) La representació de les zones d'ombra reals segons l'hora del dia i l'estació.

*Solució:* **C)** — l'**ombrejat** és l'enfosquiment d'àrees com si el terreny estigués **il·luminat des d'una direcció**, per crear **sensació tridimensional**. La font de llum se situa generalment al **nord-oest**, però ⚠️ aquesta orientació és **totalment arbitrària** i no correspon a cap posició real del sol: l'únic objectiu és que el relleu es llegeixi bé. Per això «La representació de les zones d'ombra reals segons l'hora del dia» és fals. *(§2.3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-10 · 🟡 Mitjà**
Indica la resposta **INCORRECTA** sobre els mapes:
- A) Un mapa és un model abstracte de la realitat, amb la informació que el cartògraf hi ha posat segons la finalitat.
- B) Els mapes impresos no necessiten dispositiu ni energia, però poden quedar obsolets.
- C) Els mapes offline són útils en zones sense cobertura, però ocupen espai i s'han d'anar actualitzant.
- D) Existeix un estàndard estricte que fixa com s'ha de representar cada element del mapa.

*Solució:* **D)** — el manual diu explícitament que **no hi ha un estàndard estricte**: el cartògraf tria traços i colors segons la finalitat del document. D'aquí que la **llegenda** sigui imprescindible per interpretar-lo. *(§2.3 · §2.3.1 · §2.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-11 · 🟡 Mitjà**
Com es representen les corbes auxiliars i on s'afegeixen?
- A) Amb traç més gruixut, cada 5 corbes, a les zones de muntanya.
- B) Amb traç discontinu, a les zones planes.
- C) En color blau, als marges dels cursos d'aigua.
- D) Amb la cota escrita, al voltant dels cims.

*Solució:* **B)** — les **corbes auxiliars** s'afegeixen **en zones planes** i es dibuixen amb **traç discontinu**. La de traç més gruixut cada 5 corbes és la **corba mestra**. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-12 · 🟡 Mitjà**
Què indica un camí que discorre paral·lel a una corba de nivell?
- A) Que té un pendent molt fort, perquè segueix la màxima pendent.
- B) Que és un curs d'aigua artificial, com un canal.
- C) Que és molt horitzontal: no guanya ni perd alçada.
- D) Que travessa una vall en forma de V.

*Solució:* **C)** — un camí **paral·lel** a una corba de nivell és **molt horitzontal**: no guanya ni perd alçada. El que **creua** corbes té pendent; i qui segueix la línia de màxim pendent són els **cursos d'aigua naturals**, que creuen les corbes perpendicularment. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-13 · 🟡 Mitjà**
Què són les ortofotos?
- A) Mapes vectorials que no es pixel·len en fer zoom.
- B) Fotografies aèries o de satèl·lit georeferenciades, de tipus ràster.
- C) Mapes de relleu amb ombrejat il·luminat des del nord-oest.
- D) Mapes temàtics fets només amb punts, línies i polígons.

*Solució:* **B)** — les **ortofotos** són **fotografies aèries o de satèl·lit georeferenciades**: un tipus de mapa **ràster**, molt útil per orientar-se. Punts, línies i polígons són la base dels mapes **vectorials**. *(§2.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-14 · 🟡 Mitjà**
Quin avantatge i quin inconvenient tenen els mapes offline?
- A) Són els més actualitzats, però necessiten connexió a Internet per funcionar.
- B) No depenen de cap dispositiu, però no es poden ampliar.
- C) Funcionen sense cobertura, però ocupen espai i cal actualitzar-los.
- D) No es pixel·len en fer zoom, però no es poden carregar al mòbil.

*Solució:* **C)** — els mapes **offline** es descarreguen abans: són útils **en zones sense cobertura**, però **ocupen espai** i **s'han d'anar actualitzant**. Els **online** són més actualitzats però demanen connexió; qui no depèn de cap dispositiu és el mapa **imprès**. *(§2.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-15 · 🔴 Avançat**
Quina combinació de trets permet identificar una vall en un mapa topogràfic?
- A) Corbes en forma de V punxeguda, amb un curs d'aigua que les creua perpendicularment.
- B) Corbes en forma de V punxeguda, amb un curs d'aigua que hi discorre paral·lel.
- C) Corbes tancades sobre si mateixes, amb un curs d'aigua que les creua perpendicularment.
- D) Corbes en forma de U ampla i separades, sense cap curs d'aigua dibuixat.

*Solució:* **A)** — les línies en **«V» més punxegudes** solen ser **valls** (per l'erosió de l'aigua) i normalment hi ve dibuixat el **curs d'aigua**, que **creua les corbes perpendicularment** perquè segueix la màxima pendent. Les corbes tancades sobre si mateixes són turons o clots; un curs d'aigua natural no discorre paral·lel a les corbes (els canals artificials no segueixen aquesta regla). *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-16 · ⚫ Molt difícil**
Un equip treballa en una vall sense cobertura de telefonia mòbil amb una tauleta que té un receptor GNSS i un mapa ràster descarregat. Quina afirmació és correcta?
- A) No tindrà posició, perquè el receptor GNSS necessita cobertura mòbil per calcular-la.
- B) Veurà la seva posició sobre el mapa descarregat, que no es pixel·larà en fer zoom.
- C) Veurà la seva posició sobre els mapes online, perquè són els més actualitzats.
- D) Veurà la seva posició sobre el mapa descarregat, que es pixel·larà si amplia molt.

*Solució:* **D)** — el senyal GNSS és **independent de la cobertura mòbil**: sense dades hi ha posició, però només funcionen els **mapes descarregats en local**. I un mapa **ràster** és una imatge que **es pixel·la** en fer zoom; els que no es pixel·len són els **vectorials**. Els mapes **online** requereixen connexió a Internet. *(§2.3.1 · §4.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-MAPA-17 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre la lectura de les corbes de nivell d'un mapa topogràfic:
- A) Les corbes molt juntes indiquen pendent pronunciat, i un camí paral·lel a una corba no guanya ni perd alçada.
- B) Les corbes tancades sobre si mateixes poden ser clots o turons, i si hi ha aigua al voltant el terreny puja.
- C) Els cursos d'aigua naturals creuen les corbes perpendicularment, i on comencen és el punt més baix.
- D) Les formes en V més punxegudes solen ser valls, i les corbes auxiliars es dibuixen amb traç discontinu.

*Solució:* **C)** — és falsa perquè allà on **comencen** els cursos d'aigua naturals és el punt **més alt**, no el més baix (des d'allà s'ajunten seguint avall); la primera meitat sí que és certa: creuen les corbes **perpendicularment**, seguint la línia de màxim pendent. La resta és literal del manual: corbes **juntes** = pendent pronunciat i camí **paral·lel** = horitzontal; corbes **tancades** = clots o turons, i al voltant de l'aigua el terreny **puja**; **V punxegudes** = valls, i les **auxiliars** van amb traç **discontinu**. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

### 5. Orientació *(§3)*

**P14-ORI-01 · 🟢 Bàsic**
Quin tipus de brúixola és la més adequada per treballar sobre un mapa i com s'anomena el seu cercle graduat giratori?
- A) Plana i transparent; el cercle s'anomena azimut.
- B) Plana i transparent; el cercle s'anomena limbe.
- C) Opaca i de butxaca; el cercle s'anomena limbe.
- D) Esfèrica de vehicle; el cercle s'anomena rumb.

*Solució:* **B)** — per treballar amb un mapa, les més adequades són les brúixoles **planes i transparents**, amb una fletxa de direcció a la base, regles per mesurar distàncies i un cercle graduat giratori anomenat **limbe**. L'**azimut** és l'angle respecte al nord que es llegeix al limbe, no el cercle. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-02 · 🟢 Bàsic**
Quines precaucions cal tenir en fer servir una brúixola?
- A) Mantenir-la horitzontal i allunyada d'altres camps magnètics i dels objectes metàl·lics.
- B) Mantenir-la inclinada uns 45° perquè l'agulla quedi lliure i no es travi.
- C) Recalibrar-la amb el GPS abans de cada lectura i corregir-ne la declinació.
- D) Recolzar-la sobre el capó del vehicle o una barana metàl·lica perquè quedi horitzontal.

*Solució:* **A)** — cal mantenir-la **horitzontal** (si s'inclina massa, **l'agulla es trava**) i **allunyada d'altres camps magnètics i objectes metàl·lics**: torres elèctriques, cotxes, dispositius electrònics i estructures d'acer o formigó armat, que li falsegen la lectura. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-03 · 🟢 Bàsic**
Què és l'**azimut** i quina tècnica permet localitzar un objectiu llunyà a partir d'ell?
- A) L'angle respecte al pendent; la tècnica és la nivellació.
- B) L'angle respecte al nord; la tècnica és la triangulació de visuals.
- C) La distància fins a l'objectiu; la tècnica és la trilateració.
- D) L'altura de l'objectiu; la tècnica és la visual directa.

*Solució:* **B)** — l'**azimut** és l'**angle respecte al nord**, i la tècnica que permet localitzar un objectiu llunyà a partir d'ell és la **triangulació**. Si diversos observadors prou separats, des de **posicions conegudes**, determinen l'azimut d'un mateix objectiu (per exemple una columna de fum), la posició queda al **punt on es creuen les visuals**. Calen **mínim dos** observadors, i com més, més precís. ⚠️ No confondre-ho amb la **trilateració**, que és el que fa el GNSS i treballa amb **distàncies**, no amb angles. *(§3.1.1 · §4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-04 · 🟢 Bàsic**
A l'hora **solar**, on és el sol a les 12:00 h i cap on apunta l'ombra d'una estaca?
- A) Al sud, i l'ombra apunta cap al nord.
- B) Al nord, i l'ombra apunta cap al sud.
- C) A l'est, i l'ombra apunta cap a l'oest.
- D) Al zenit, i no projecta ombra.

*Solució:* **A)** — a l'hora **solar**, a les 12:00 h el sol és al **sud** i l'ombra d'una estaca apunta cap al **nord**. De manera aproximada, la resta del dia: **6:00 h** a l'est · **9:00 h** al SE · **15:00 h** al SO · **18:00 h** a l'oest. ⚠️ Tot això és en **hora solar**, no oficial: a l'estiu cal **restar 2 hores** a l'oficial i a l'hivern, **1 hora**. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-05 · 🟢 Bàsic**
Quants dies l'any surt el sol exactament per l'est?
- A) Cap: sempre surt una mica desviat cap al nord-est o cap al sud-est.
- B) Un: el del solstici d'estiu (~22 de juny), i només en terreny pla.
- C) Dos: els equinoccis (21 de març i 23 de setembre), i només en terreny pla.
- D) Quatre: els dos equinoccis i els dos solsticis, i només en terreny pla.

*Solució:* **C)** — el sol surt exactament per l'est només **dos dies l'any**, els **equinoccis** (21 de març i 23 de setembre), i només en **terreny pla**: la resta de l'any és aproximat, i la diferència arriba a ser de fins a **90°**: al **solstici d'estiu (~22 de juny)** surt pel **NE** i es pon pel **NO**; al **solstici d'hivern (22 de desembre)**, surt pel **SE** i es pon pel **SO**. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-06 · 🟢 Bàsic**
Com s'orienta amb un rellotge de manetes?
- A) S'apunta el 12 cap al sol i la maneta de les hores marca el nord.
- B) Es posa l'hora oficial i s'apunta el 6 cap al sol.
- C) S'apunta la maneta dels minuts cap al sol, en hora oficial, i la bisectriu amb el 12 és l'est.
- D) S'apunta la maneta de les hores al sol, en hora solar, i la bisectriu amb el 12 és el sud.

*Solució:* **D)** — amb el rellotge en **hora solar**, s'apunta la **maneta de les hores** cap al Sol i la **bisectriu** entre aquesta maneta i el 12 assenyala el **sud**. Dos detalls que el tribunal pot canviar: ha de ser **hora solar** (no oficial) i el que apunta al sol és la maneta de les **hores** (no el 12 ni els minuts). El rellotge s'aguanta **horitzontalment**. *(§3.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-07 · 🟢 Bàsic**
Com es localitza l'**Estrella Polar** a partir de l'Ossa Major?
- A) És l'estrella més brillant de la constel·lació.
- B) Les dues estrelles de l'extrem de la «cullera» hi apunten, a quatre vegades la distància que les separa.
- C) És l'estrella que tanca el mànec de l'Ossa Major (el "Carro").
- D) Cal esperar que es posi l'Ossa Major per veure-la sobre l'horitzó del nord, de nit.

*Solució:* **B)** — les **dues estrelles de l'extrem de la «cullera»** hi apunten, a una distància **quatre vegades** superior a la que les separa. La Polar assenyala directament el **nord geogràfic** (no el magnètic) i resta fixa. És de **segona magnitud**, o sigui **no gaire brillant** —per això «És l'estrella més brillant de la constel·lació» és fals—, però es reconeix bé perquè al voltant no hi ha altres estels brillants. Si l'Ossa Major no és visible, la **bisectriu** de qualsevol dels dos angles de la "W" de **Cassiopea** hi apunta aproximadament. *(§3.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-08 · 🟢 Bàsic**
Què indica la Lluna sobre l'orientació?
- A) En fase creixent el cantó il·luminat assenyala l'oest, i en minvant, l'est.
- B) En fase creixent el cantó il·luminat assenyala l'est, i en minvant, l'oest.
- C) En qualsevol fase, el cantó il·luminat assenyala sempre cap al sud.
- D) En fase creixent el cantó il·luminat assenyala el nord, i en minvant, el sud.

*Solució:* **A)** — en fase **creixent** el cantó il·luminat assenyala l'**oest**, i en **minvant**, l'**est**. A més, unint imaginàriament els dos extrems de la Lluna i allargant la línia fins a l'horitzó, el punt d'intersecció marca aproximadament el **sud**. Són referències **aproximades**, com la molsa dels troncs (Nord), els anells de creixement més junts (Nord), l'altar de les esglésies (Est) o les plaques solars (Sud). *(§3.2.3 · §3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-09 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** sobre l'orientació del mapa:
- A) El mapa sempre s'ha de llegir amb el nord cap amunt i els textos drets.
- B) Un mapa orientat és aquell l'escala del qual coincideix amb la del terreny.
- C) Cal orientar el nord del mapa al nord real, encara que quedi del revés.
- D) Sense brúixola és impossible orientar un mapa de manera fiable sobre el terreny.

*Solució:* **C)** — cal orientar el **nord** del mapa cap al **nord** real i encarar-se cap on es vol anar, **encara que** el mapa **quedi del revés**. El risc de llegir-lo sempre amb el nord amunt és que, si estem encarats al sud, **el terreny està girat 180° respecte al mapa** i és facilíssim equivocar-se. I sense brúixola també es pot orientar: agafant referències properes del terreny (un turó, l'orientació de la carretera, una edificació, la forma d'un camp) i girant el mapa fins que coincideixin. *(§3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-10 · 🔴 Avançat**
El **10 d'agost** a les **11:00 hora oficial**, un bomber sense brúixola s'orienta amb un rellotge de manetes. Quina hora hi ha de posar, on assenyala el sud i en quina direcció aproximada és el sol?
- A) Les 9:00; el sud és a la bisectriu entre la maneta de les hores, apuntada al sol, i el 12; el sol és aproximadament al sud-est.
- B) Les 10:00; el sud és a la bisectriu entre la maneta de les hores, apuntada al sol, i el 12; el sol és aproximadament a l'est.
- C) Les 9:00; el nord és a la bisectriu entre la maneta de les hores, apuntada al sol, i el 12; el sol és aproximadament al sud-est.
- D) Les 13:00; el sud és a la bisectriu entre la maneta dels minuts, apuntada al sol, i el 12; el sol és aproximadament al sud-oest.

*Solució:* **A)** — a l'agost és **horari d'estiu**, i a l'hora oficial cal **restar-hi dues hores**: 11:00 − 2 = **9:00 solars**. S'apunta la **maneta de les hores cap al sol** i la **bisectriu** entre aquesta maneta i el **12** assenyala el **sud**. A les 9:00 solars el sol és, aproximadament, al **sud-est**. Els paranys: restar només una hora, que és la correcció de l'horari d'hivern; creure que la bisectriu marca el nord; i sumar les hores en lloc de restar-les, fent servir la maneta dels minuts. *(§3.2.1 · §3.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-11 · 🟡 Mitjà**
Segons el manual, quina desviació hi ha entre el nord magnètic i el geogràfic?
- A) Una desviació petita, que no arriba als 2°.
- B) Exactament 0°: a la península coincideixen.
- C) Uns 10°, que cal corregir sempre abans de prendre un azimut.
- D) Uns 6°, la mateixa amplada d'un fus UTM.

*Solució:* **A)** — el nord magnètic **no coincideix exactament** amb el geogràfic: la desviació varia amb el lloc i els anys (ve indicada al mapa), però és molt petita, **no arriba als 2°**, i a efectes pràctics fem coincidir el nord del mapa amb l'agulla. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-12 · 🟡 Mitjà**
Per on surt i per on es pon el sol al solstici d'hivern?
- A) Surt pel NE i es pon pel NO.
- B) Surt exactament per l'est i es pon per l'oest.
- C) Surt pel SE i es pon pel SO.
- D) Surt pel SO i es pon pel SE.

*Solució:* **C)** — al **solstici d'hivern (22 de desembre)** el recorregut és molt curt: surt pel **SE** i es pon pel **SO**. Al d'estiu surt pel NE i es pon pel NO; exactament per l'est i l'oest només als **equinoccis**. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-13 · 🟡 Mitjà**
On és aproximadament el sol a les 15:00 hores solars?
- A) Al sud-est.
- B) Al sud.
- C) Al nord-oest.
- D) Al sud-oest.

*Solució:* **D)** — de manera aproximada, en hores solars: **6:00 a l'est**, **9:00 al SE**, **12:00 al sud**, **15:00 al SO** i **18:00 a l'oest**. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-14 · 🟡 Mitjà**
Si l'Ossa Major no és visible, com es pot trobar l'Estrella Polar?
- A) Seguint la línia que uneix els dos extrems de la Lluna.
- B) Per la bisectriu d'un dels dos angles de la W de Cassiopea.
- C) Buscant l'estrella més brillant del cel del nord.
- D) Allargant quatre vegades la línia de la cua de l'Ossa Major cap al sud.

*Solució:* **B)** — si l'Ossa Major no és visible, la Polar es troba a partir de **Cassiopea**: la **bisectriu de qualsevol dels dos angles de la «W»** apunta aproximadament cap a ella. La Polar és de **segona magnitud**, no gaire brillant, i els dos extrems de la Lluna serveixen per trobar el **sud**. *(§3.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-15 · 🔴 Avançat**
El 15 de juliol, a les 14:00 hora oficial, on és aproximadament el sol?
- A) Al sud-oest, perquè són les 13:00 solars.
- B) A l'oest, perquè l'hora solar i l'oficial coincideixen.
- C) Al sud, perquè són les 12:00 solars.
- D) Al sud-est, perquè són les 10:00 solars.

*Solució:* **C)** — el juliol és **horari d'estiu**: cal **restar dues hores** a l'oficial, de manera que les 14:00 oficials són les **12:00 solars**, quan el sol és exactament **al sud**. Restar-ne només una (horari d'hivern) donaria les 13:00, entre el sud i el sud-oest. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-16 · 🔴 Avançat**
L'1 de febrer a les 13:00 hora oficial, cap on apunta l'ombra d'una estaca clavada en un terreny pla?
- A) Cap al nord-oest, perquè són les 11:00 solars.
- B) Cap al nord, perquè són exactament les 12:00 solars.
- C) Cap al sud, perquè el sol és al nord a migdia.
- D) Cap a l'est, perquè són les 15:00 solars.

*Solució:* **B)** — el febrer és **horari d'hivern**: es **resta una hora**, i les 13:00 oficials són les **12:00 solars**; aleshores el sol és al **sud** i l'ombra de l'estaca apunta cap al **nord**. Restar-ne dues (horari d'estiu) donaria les 11:00 solars, amb el sol entre el SE i el S. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-17 · 🔴 Avançat**
Assenyala la resposta CORRECTA sobre l'orientació amb la Lluna i els estels:
- A) En fase creixent, el cantó il·luminat assenyala l'est; la Polar és de primera magnitud.
- B) En fase minvant, el cantó il·luminat assenyala l'oest; la Polar indica el nord magnètic.
- C) En fase minvant, el cantó il·luminat assenyala l'est; la Polar és de segona magnitud.
- D) En fase creixent, el cantó il·luminat assenyala l'oest; la Polar és a dues vegades la distància.

*Solució:* **C)** — en fase **minvant** el cantó il·luminat assenyala cap a l'**est** (en creixent, cap a l'oest), i la Polar és de **segona magnitud**. La Polar indica el **nord geogràfic**, no el magnètic, i es troba a **quatre vegades** la distància entre les dues estrelles de l'extrem de l'Ossa Major. *(§3.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-18 · ⚫ Molt difícil**
El 3 de juliol a les 17:00 hora oficial, un bomber clava un bastó en un terreny pla. Cap on apunta aproximadament l'ombra del bastó?
- A) Cap al nord-est, perquè a les 15:00 solars el sol és al sud-oest.
- B) Cap al sud-oest, perquè a les 15:00 solars el sol és al sud-oest.
- C) Cap a l'est, perquè a les 18:00 solars el sol és a l'oest.
- D) Cap al nord-oest, perquè a les 15:00 solars el sol és al sud-est.

*Solució:* **A)** — el juliol és **horari d'estiu**: a l'hora oficial cal **restar dues hores**, i les 17:00 oficials són les **15:00 solars**. A aquesta hora el sol és aproximadament al **sud-oest**, i l'ombra va en sentit contrari, cap al **nord-est** (igual que a les 12:00 solars, amb el sol al sud, l'ombra apunta al nord). Els paranys: confondre la direcció del sol amb la de l'ombra; sumar una hora en lloc de restar-ne dues; i situar el sol de la tarda al sud-est. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-ORI-19 · ⚫ Molt difícil**
Segons el manual, quines condicions s'han de complir alhora per localitzar una columna de fum per triangulació?
- A) Dos o més observadors junts en un mateix punt conegut, que prenen l'azimut del mateix objectiu.
- B) Dos o més observadors prou separats, en posicions conegudes, que mesuren la distància al mateix objectiu.
- C) Un sol observador en una posició coneguda, que pren l'azimut del mateix objectiu dues vegades.
- D) Dos o més observadors prou separats, en posicions conegudes, que prenen l'azimut del mateix objectiu.

*Solució:* **D)** — la **triangulació** demana diversos observadors (**mínim dos**; com més, més precís), **prou separats**, des de **posicions conegudes**, que determinen l'**azimut** d'un mateix objectiu: la posició és on es creuen les visuals. Cada distractor en falla una: observadors junts (les visuals no es creuen), distàncies en lloc d'angles (això és la **trilateració** del GNSS) i un sol observador. *(§3.1.1 · §4.1)*

> **PAU** — ⬜ pendent · Feedback:

### 6. GNSS i navegació *(§4)*

**P14-GNSS-01 · 🟢 Bàsic**
Quants satèl·lits calen com a mínim perquè un receptor GNSS doni una posició en 3D, i quina condició és crucial per a la precisió?
- A) Tres, i que els rellotges dels satèl·lits i del receptor estiguin sincronitzats.
- B) Quatre, i que el receptor tingui cobertura de telefonia mòbil o de dades.
- C) Quatre, i que els rellotges dels satèl·lits i del receptor estiguin sincronitzats.
- D) Dos, i que els satèl·lits estiguin tots junts al mateix costat del cel.

*Solució:* **C)** — calen **un mínim de quatre** satèl·lits per a una posició en **3D**, calculada per **trilateració** a partir del temps que tarda el senyal; i per a la precisió és crucial que els **rellotges dels satèl·lits i del receptor estiguin perfectament sincronitzats**. El senyal GNSS és independent de la cobertura mòbil, i tenir els satèl·lits tots al mateix costat empitjora la geometria. *(§4.1 · §4.2 · §4.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-02 · 🟢 Bàsic**
Quin segment d'un sistema GNSS sincronitza els rellotges atòmics dels satèl·lits i des d'on ho fa?
- A) El segment espacial, des dels mateixos satèl·lits de la constel·lació.
- B) El segment de control, des d'una xarxa de bases terrestres.
- C) El segment d'usuari, des dels receptors mòbils i dedicats.
- D) El segment de control, des dels receptors dels usuaris.

*Solució:* **B)** — el **segment de control** és una **xarxa de bases terrestres** que monitoritza els satèl·lits per ajustar-ne les òrbites i sincronitzar-ne els **rellotges atòmics**. El **segment espacial** és la constel·lació, que transmet la posició i l'hora; el **d'usuari**, els receptors (mòbils, dispositius dedicats). *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-03 · 🟢 Bàsic**
Quin d'aquests sistemes GNSS és el de la **Unió Europea**?
- A) GLONASS.
- B) BeiDou.
- C) QZSS.
- D) Galileo.

*Solució:* **D)** — **Galileo** és el de la UE, principalment per a ús civil i amb cobertura global. Els altres: **GPS** (EUA, el més antic, d'origen militar), **GLONASS** (Rússia), **BeiDou** (Xina), **QZSS** (Japó, millora la precisió a l'Àsia-Pacífic) i **NavIC** (Índia). La majoria de receptors moderns en poden fer servir diversos alhora. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-04 · 🟢 Bàsic**
Què és l'efecte **multicamí** com a font d'error del GNSS?
- A) Que el receptor calcula diverses rutes possibles alhora i en tria la més curta.
- B) Que el senyal rebota en superfícies properes i arriba per camins més llargs.
- C) Que el receptor combina senyals de diversos sistemes GNSS i els barreja malament.
- D) Que el senyal s'afecta en travessar la ionosfera i la troposfera abans d'arribar al receptor.

*Solució:* **B)** — l'efecte **multicamí** és que el senyal **rebota en superfícies properes** i arriba al receptor **per camins més llargs**, cosa que desplaça la posició calculada. Que el senyal **travessi la ionosfera i la troposfera** és una font d'error diferent: la **propagació atmosfèrica**. Les altres del manual: **geometria dels satèl·lits** (cal que estiguin ben repartits, no tots al mateix costat), **ocultació** (edificis, barrancs, túnels, coves), **errors del receptor** (calibratge, programari o **datum incorrecte**) i l'**error intencionat** en zones de conflicte. *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-05 · 🟢 Bàsic**
El senyal GNSS depèn de la cobertura de telefonia mòbil?
- A) Sí: sense cobertura no hi ha posició.
- B) Sí, però només en dispositius dedicats.
- C) No: és independent, però sense dades només hi ha mapes descarregats.
- D) No, i tampoc calen mapes descarregats per veure el mapa sense cobertura.

*Solució:* **C)** — **no**: el senyal GNSS és **independent** de la cobertura mòbil. Sense dades s'obté posició, però **només funcionen els mapes descarregats**. És una distinció que confon molt: el que es perd sense cobertura **no és la posició, sinó el mapa**. D'aquí la importància dels **mapes offline** en zones sense cobertura. *(§4.4.1 · §2.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-06 · 🟢 Bàsic**
Què és un **waypoint** i què és un **track**?
- A) El waypoint és un punt d'interès guardat i el track, el recorregut gravat.
- B) El waypoint és el recorregut i el track el punt de destinació.
- C) Tots dos són sinònims de ruta calculada.
- D) El waypoint és la posició del satèl·lit i el track la seva òrbita.

*Solució:* **A)** — un **waypoint** és un **punt d'interès** que l'usuari **guarda** com a referència, i el **track** és el **recorregut gravat**: una seqüència de posicions enregistrades per temps o distància. Amb tots dos, l'aparell pot fer **navegació cap a un waypoint** (direcció i distància en línia recta), **seguiment de rutes descarregades** i **estadístiques** del recorregut. *(§4.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-07 · 🟢 Bàsic**
Quina diferència hi ha entre un programari **visor de mapes** i un **navegador**?
- A) El navegador hi afegeix destinació, ruta òptima i guiatge.
- B) El visor calcula la ruta òptima i el navegador només mostra la posició.
- C) El navegador només existeix integrat als vehicles.
- D) Són el mateix producte comercialitzat amb dos noms diferents.

*Solució:* **A)** — el **navegador** hi afegeix la cerca de la **destinació**, el càlcul de la **ruta òptima** i el **guiatge** pas a pas: és **un pas més enllà** del visor, mapes digitals + GPS + programari que calcula i guia. Hi afegeix informació en temps real (hora d'arribada, límits de velocitat, embussos) i guiatge per pantalla, veu o realitat augmentada. Els **navegadors de vehicles** en són el cas integrat, però no l'únic — per això «El navegador només existeix integrat als vehicles» és fals. *(§3 · §4.4.1 · §4.4.2 · §4.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-08 · 🟡 Mitjà**
Què és la funció **RTH/RTL** d'un dron i què és un **geofence**?
- A) RTH és el registre automàtic del vol; el geofence, l'alçada màxima permesa.
- B) RTH és el retorn al punt d'enlairament; el geofence, una gàbia de la qual no surt.
- C) Totes dues són sistemes de comunicació amb el pilot.
- D) RTH és la ruta programada; el geofence, la velocitat màxima.

*Solució:* **B)** — el **RTH (Return To Home)** o **RTL** és el **retorn automàtic al punt d'enlairament**, i s'activa en cas de pèrdua de senyal, bateria baixa o ordre. Els límits geogràfics d'operació poden ser de dos tipus: **geofence o gàbia** (perquè **no surti** d'una àrea) i **àrees restringides** (perquè **no entri** on no és permès: aeroports, zones militars). *(§4.4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-09 · 🟡 Mitjà**
Per què es diu que el GNSS calcula la posició per trilateració?
- A) Perquè fa servir distàncies als satèl·lits, a partir del temps que tarda el senyal.
- B) Perquè necessita tres observadors a terra que mesurin l'azimut del receptor.
- C) Perquè el sistema s'organitza en tres segments: l'espacial, el de control i el d'usuari.
- D) Perquè mesura angles respecte a tres satèl·lits geoestacionaris fixos.

*Solució:* **A)** — la **trilateració** és com la triangulació però **amb distàncies**: el receptor calcula la distància a cada satèl·lit pel **temps que tarda el senyal** a arribar, i calen com a mínim **quatre satèl·lits** per a una posició en 3D. Els tres segments són l'arquitectura del sistema, no el mètode de càlcul. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-10 · 🟡 Mitjà**
Quin sistema GNSS millora la precisió a la regió Àsia-Pacífic?
- A) El NavIC, de l'Índia.
- B) El GLONASS, de Rússia.
- C) El BeiDou, de la Xina.
- D) El QZSS, del Japó.

*Solució:* **D)** — el **QZSS (Japó)** millora la precisió a l'**Àsia-Pacífic** i està previst que esdevingui global. El NavIC cobreix l'Índia i regions veïnes; GLONASS i BeiDou tenen cobertura global. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-11 · 🔴 Avançat**
Indica la resposta INCORRECTA sobre les fonts d'error del GNSS:
- A) Si els satèl·lits són tots al mateix costat o cap a l'horitzó, la geometria empitjora la precisió.
- B) Fer servir un datum incorrecte al receptor és una font d'error de la posició.
- C) La falta de cobertura de telefonia mòbil degrada el senyal dels satèl·lits.
- D) Els rebots del senyal en superfícies properes desplacen la posició calculada.

*Solució:* **C)** — és falsa perquè el senyal GNSS és **independent de la cobertura mòbil**: sense dades hi ha posició, i només deixen de funcionar els mapes que no són en local. Sí que són fonts d'error la **geometria dels satèl·lits**, el **datum incorrecte** (error del receptor) i l'**efecte multicamí** dels rebots. *(§4.2 · §4.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-12 · 🔴 Avançat**
Quina parella de sistema GNSS i origen és correcta?
- A) GLONASS, de la Xina; NavIC, de l'Índia i les regions veïnes.
- B) Galileo, de la Unió Europea; QZSS, de l'Índia.
- C) BeiDou, de Rússia; GPS, dels Estats Units.
- D) Galileo, de la Unió Europea; BeiDou, de la Xina.

*Solució:* **D)** — **Galileo** és de la **Unió Europea** (principalment per a ús civil) i **BeiDou (BDS)**, de la **Xina**. El GLONASS és de **Rússia** i el QZSS, del **Japó**; el GPS sí que és dels EUA i el NavIC, de l'Índia, però cada distractor té una de les dues parelles equivocada. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-GNSS-13 · ⚫ Molt difícil**
Un dron ha de tornar sol al punt d'enlairament si perd l'enllaç i, a més, no ha d'entrar a l'espai d'un aeroport proper. Quines funcions basades en GNSS ho garanteixen?
- A) Retorn automàtic (RTH o RTL) i un geofence o gàbia al voltant de l'aeroport.
- B) Retorn automàtic (RTH o RTL) i una àrea restringida al voltant de l'aeroport.
- C) Una ruta programada i una àrea restringida al voltant de l'aeroport.
- D) La gravació del track i una àrea restringida al voltant de l'aeroport.

*Solució:* **B)** — el **retorn automàtic** al punt de sortida (**RTH o RTL**) s'activa per pèrdua de senyal, bateria baixa o ordre; i perquè el dron **no entri** on no és permès (aeroports, zones militars) cal una **àrea restringida**. El **geofence o gàbia** fa el contrari: impedeix que **surti** d'una àrea. La ruta programada i el track no limiten on pot entrar. *(§4.4.3 · §4.5)*

> **PAU** — ⬜ pendent · Feedback:

### 7. Cartografia Operativa d'Emergències *(§5)*

**P14-COE-01 · 🟢 Bàsic**
Quin datum i quins sistemes de coordenades fa servir la Cartografia Operativa d'Emergències (COE)?
- A) Datum ED50; coordenades UTM i geogràfiques.
- B) Datum ETRS89; només coordenades UTM.
- C) Datum WGS84; només coordenades geogràfiques.
- D) Datum ETRS89; coordenades UTM i geogràfiques.

*Solució:* **D)** — la COE treballa amb el **datum ETRS89** i un **doble sistema de coordenades**, **UTM i geogràfiques**, a més del **codi SOC** com a sistema de posicionament complementari. L'**ED50** és el datum antic d'Espanya i Europa, i el **WGS84**, el de la navegació per satèl·lit. *(§5 · §2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-02 · 🟢 Bàsic**
Quin organisme aporta la base cartogràfica de la COE i quin aporta el codi amb què se'n numeren els fulls impresos?
- A) L'IGN aporta la base cartogràfica i l'ICGC, el codi dels fulls.
- B) L'ICGC aporta tots dos: la base cartogràfica i el codi dels fulls.
- C) L'ICGC aporta la base cartogràfica i l'IGN, el codi dels fulls.
- D) L'IGN aporta tots dos: la base cartogràfica i el codi dels fulls.

*Solució:* **C)** — la base cartogràfica és la de l'**Institut Cartogràfic i Geològic de Catalunya (ICGC)** (corbes de nivell, cursos d'aigua, xarxa viària, topònims), sobre la qual Bombers afegeix capes pròpies. La COE impresa, en canvi, s'identifica amb el codi que fa servir l'**Instituto Geográfico Nacional (IGN)** per numerar el **Mapa Topográfico Nacional (MTN)** a 1:25.000. *(§5.1 · §5.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-03 · 🟢 Bàsic**
Quina amplada mínima ha de tenir un camí perquè es classifiqui com a **primari** a la COE?
- A) 3 m.
- B) 4 m.
- C) 6 m.
- D) 8 m.

*Solució:* **C)** — el criteri de fons és el **creuament de dos vehicles pesats (BRP) amb seguretat en qualsevol punt**, i això exigeix una amplada mínima de **6 m**. Es representa amb línia **groga contínua**. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-04 · 🟢 Bàsic**
Què caracteritza un camí **secundari** a la COE?
- A) Que el creuament és possible en qualsevol punt.
- B) Que el creuament es fa en sobreamples cada 100–150 m.
- C) Que no és accessible a vehicles pesats ni a autobombes forestals.
- D) Que no s'han revisat les seves característiques.

*Solució:* **B)** — el camí **secundari** permet el creuament només en **sobreamples** no gaire separats (**cada 100 a 150 m**) i té una amplada d'entre **3 i 5 m**; es representa amb línia **groga amb puntejat verd** (més groc que verd). El creuament en qualsevol punt és el del **primari**; els camins de característiques no revisades són els **no classificats** (traç **negre continu**, cal revisar-los abans d'entrar-hi). *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-05 · 🟢 Bàsic**
Com es distingeix a la COE un camí **pavimentat** d'un que no ho està?
- A) Pel gruix del traç central, més ample si el camí està pavimentat.
- B) Per les vores: verdes si no està pavimentat i lateral negre si ho està.
- C) Pel color: els camins pavimentats es pinten sempre en blau.
- D) No es distingeixen: els camins només es classifiquen per amplada.

*Solució:* **B)** — es distingeix pel **color de les vores**: **verdes** si **no** està pavimentat i **negre** el lateral si **sí** que ho està. I en els **primaris** pavimentats el traç central canvia de **groc a marró**. En els **no accessibles a BRP** les vores són **vermelles**, amb traç discontinu vermell sobre blanc. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-06 · 🟢 Bàsic**
Segons el criteri vigent, quina capacitat ha de superar un **PAIF** (punt d'aigua per a incendis forestals)?
- A) Superior a 100 m³.
- B) Superior a 500 m³.
- C) Superior a 200 m³.
- D) Superior a 50 m³.

*Solució:* **C)** — un **PAIF** ha de tenir una capacitat **superior a 200 m³**, i també s'hi compten els construïts sota l'antic criteri de **120 m³**. A més de la capacitat, ha de ser accessible per mitjans **aeris i terrestres** d'extinció i disposar de **mecanismes de manteniment**. Es simbolitzen a part de la resta de punts d'aigua (basses, piscines i dipòsits). *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-07 · 🟢 Bàsic**
Què indica una **aspa** sobre el símbol d'un hidrant a la COE?
- A) Que l'hidrant està fora de servei i no s'hi pot connectar.
- B) Que és un hidrant d'arqueta.
- C) Que és d'ús exclusiu de bombers.
- D) Que fa temps que no s'ha revisat.

*Solució:* **D)** — una **aspa** indica que **fa temps que no s'ha revisat**, i per tant **no és garantia de funcionament**. El matís importa operativament: l'aspa **no diu que no funcioni**, diu que **no se sap**. Els hidrants es classifiquen en de **columna** (visibles), d'**arqueta** (difícils de localitzar) i **no classificats**. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-08 · 🟢 Bàsic**
Com es representen les carreteres a la COE?
- A) En blau les autopistes i autovies, i en vermell les nacionals, comarcals i locals.
- B) Seguint exactament la simbologia de carreteres de la base de l'ICGC.
- C) Totes en negre continu, per no confondre-les amb els camins forestals.
- D) En vermell les autopistes i autovies, i en blau les nacionals, comarcals i locals.

*Solució:* **A)** — en **blau** les autopistes i autovies, i en **vermell** les nacionals, comarcals i locals. És una representació **específica de bombers** que **no segueix** la de l'ICGC (per això és fals que en segueixi la simbologia). La simplificació de colors té una raó operativa: facilitar la lectura de les **pistes i camins forestals**, que són el que de debò condiciona l'aproximació. *(§5.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-09 · 🟢 Bàsic**
Quines d'aquestes infraestructures incorpora la COE?
- A) Punts d'aigua, xarxa de camins i parcs de bombers, però no les línies elèctriques ni els DEA.
- B) Franges de baixa càrrega, punts de guaita, parcs, línies elèctriques, heliports i DEA.
- C) Només les capes de la base de l'ICGC: corbes de nivell, cursos d'aigua, xarxa viària i topònims.
- D) Franges de baixa càrrega i punts de guaita, però no els heliports ni els repetidors de la xarxa Rescat.

*Solució:* **B)** — la COE incorpora **franges de baixa càrrega de combustible, punts de guaita, parcs de bombers, torres i línies elèctriques**, subestacions, estacions de servei, **heliports** i bases, repetidors de la xarxa Rescat, punts de cobertura 112 i **DEA**. Bombers afegeix aquestes infraestructures sobre la base de l'ICGC, i és justament el que converteix un mapa topogràfic en cartografia **operativa**: tot allò que condiciona una intervenció. *(§5.2.3 · §5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-10 · 🟢 Bàsic**
Com s'obté la coordenada UTM d'un punt sobre un mapa de la COE?
- A) Llegint les coordenades geogràfiques de les vores, alineades amb la quadrícula.
- B) No es pot: el mapa imprès no permet obtenir coordenades i cal un receptor GPS.
- C) Mesurant X i Y des de la cantonada inferior esquerra del quadrat i sumant-ho a l'origen.
- D) Comptant els quadrats des del marge esquerre del full i multiplicant per l'escala.

*Solució:* **C)** — es mesura la distància en **X i Y a la cantonada inferior esquerra** del quadrat i se suma als **valors de l'origen** del quadrat. La quadrícula sobreimpresa coincideix amb les **coordenades UTM quilomètriques**, i a la vora exterior hi ha la coordenada en metres de cada línia. Un truc pràctic: dividir el quadrat en **10 parts**, de manera que una desena són **100 m**. ⚠️ Les **coordenades geogràfiques** també hi són a les vores, però **no coincideixen amb cap quadrícula**, per això no es poden llegir directament sobre la quadrícula. *(§5.2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-11 · 🟡 Mitjà**
Com s'estructura el **codi SOC**?
- A) Quadrant de 10×10 km identificat amb 4 xifres, i seccions de 2×2 km numerades.
- B) Quadrant de 5×5 km amb 2 números i 2 lletres, i 25 seccions d'1×1 km.
- C) En fulls de 3 xifres dividits en 4 parts.
- D) En coordenades geogràfiques abreujades.

*Solució:* **B)** — el **quadrant** és un reticle de **5×5 km** identificat amb **2 números i 2 lletres**, i es divideix en **25 seccions d'1×1 km**. Al quadrant, els **números creixen d'oest a est** i les **lletres de nord a sud**; les **seccions** es numeren igualment d'oest a est i de nord a sud, i coincideixen amb les **coordenades UTM quilomètriques**. La coordenada SOC és la unió de tots dos (p. ex. **22AP06**). Al mapa, el quadrant va en **vermell** i la secció en **gris**. El sistema de fulls **MTN** és una altra cosa, i el gestiona l'IGN. *(§5.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-12 · 🟡 Mitjà**
Indica la resposta **INCORRECTA** sobre la identificació dels mapes de la COE:
- A) Fa servir el codi amb què l'IGN numera el Mapa Topográfico Nacional a escala 1:25.000.
- B) El territori espanyol es divideix en fulls a escala 1:50.000 identificats amb un número de 3 xifres.
- C) Cada full 1:50.000 es divideix en 4 parts per als mapes 1:25.000.
- D) Els mapes s'identifiquen només pel número, mai per un topònim.

*Solució:* **D)** — també s'identifiquen pel **topònim de la població més representativa**: el 522-1 és el **Mapa 522 full 1**, conegut com a **Tortosa**. Les quatre parts es numeren de l'**1 al 4**, d'esquerra a dreta i de dalt a baix. *(§5.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-13 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre la xarxa de camins de la Cartografia Operativa d'Emergències:
- A) Un camí primari permet el creuament de dos vehicles pesats en qualsevol punt, té una amplada mínima de 6 m i es representa amb una línia groga contínua.
- B) Un camí terciari no permet el creuament segur de dos vehicles pesats, té una amplada mínima de 3 m i es representa alternant groc i verd fosc.
- C) Els camins no classificats es representen amb un traç negre continu i, com que formen part de la base cartogràfica, s'hi pot entrar sense revisar-los.
- D) Un camí secundari té sobreamples cada 100 a 150 m, una amplada d'entre 3 i 5 m, i es representa amb una línia groga amb puntejat verd.

*Solució:* **C)** — la falsa és la dels camins **no classificats**: sí que es dibuixen amb **traç negre continu**, però són camins **no revisats**, dels quals no es coneixen les característiques, i **cal revisar-los abans d'entrar-hi**. Les altres són certes: el **primari** permet el creuament de dues BRP **en qualsevol punt**, amb **6 m** d'amplada mínima i **groc continu**; el **terciari** no permet el creuament segur, té **3 m** mínim i alterna **groc i verd fosc**; i el **secundari** té sobreamples **cada 100 a 150 m**, **3 a 5 m** d'amplada i **groc amb puntejat verd**. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-14 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** sobre la COE i el codi SOC:
- A) En el codi SOC, els números del quadrant creixen de nord a sud i les lletres d'oest a est.
- B) Cada quadrant SOC es divideix en 25 seccions d'1 × 1 km, numerades de l'1 al 25 de sud a nord.
- C) La COE impresa fa servir els fulls del Mapa Topográfico Nacional a escala 1:50.000, identificats amb un número de 4 xifres.
- D) La COE té escala 1:25.000 i equidistància de 10 m, i treballa amb el datum ETRS89.

*Solució:* **D)** — la COE cobreix tot Catalunya a **1:25.000**, amb **equidistància de 10 m**, doble sistema de coordenades (UTM i geogràfiques) i **datum ETRS89**. Els paranys: en el SOC, els **números** creixen d'**oest a est** i les **lletres** de **nord a sud** (no a l'inrevés); les **25 seccions** d'1 × 1 km es numeren d'**oest a est i de nord a sud**; i els fulls de l'MTN a 1:50.000 s'identifiquen amb un número de **3 xifres**. *(§5 · §5.3.1 · §5.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-15 · 🟡 Mitjà**
Què indica una T sobre el símbol d'un punt d'aigua de la COE?
- A) Que hi poden accedir els helicòpters.
- B) Que és un dipòsit tancat i cobert.
- C) Que fa temps que no s'ha revisat.
- D) Que és un punt d'aigua d'ús públic.

*Solució:* **A)** — una **T** sobre el símbol indica que el punt d'aigua és **accessible per helicòpters**; l'**ús públic** es marca amb **fons groc**. L'**aspa** és la marca dels hidrants que fa temps que no s'han revisat. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-16 · 🔴 Avançat**
Quina d'aquestes reserves d'aigua es pot simbolitzar a la COE com a PAIF?
- A) Una bassa de 250 m³, accessible per mitjans aeris i terrestres i amb mecanismes de manteniment.
- B) Una bassa de 250 m³, amb mecanismes de manteniment, però accessible per mitjans aeris i no terrestres.
- C) Un dipòsit nou de 180 m³, accessible per mitjans aeris i terrestres i amb manteniment.
- D) Una bassa de 300 m³, accessible per mitjans aeris i terrestres, però sense cap manteniment.

*Solució:* **A)** — un **PAIF** ha de complir les tres condicions alhora: capacitat **superior a 200 m³** (o construït sota l'antic criteri de 120 m³), accessible per **mitjans aeris i terrestres** d'extinció i amb **mecanismes de manteniment**. Cada distractor en falla una: accés només aeri, 180 m³ amb criteri nou, o sense manteniment. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-17 · 🔴 Avançat**
Indica la resposta INCORRECTA sobre la llegenda de la COE:
- A) Està formada per dues llegendes: la genèrica i l'operativa.
- B) Els punts d'aigua d'ús públic es marquen amb el fons groc.
- C) La xarxa de carreteres segueix la mateixa simbologia de l'ICGC.
- D) Les autopistes i autovies es pinten en blau i les nacionals, en vermell.

*Solució:* **C)** — és falsa perquè la **xarxa de carreteres** té una representació **específica de bombers que no segueix l'ICGC**: **blau** per a autopistes i autovies i **vermell** per a nacionals, comarcals i locals, una simplificació que facilita llegir pistes i camins. La llegenda és doble (**genèrica + operativa**) i el **fons groc** marca l'ús públic. *(§5.2.2 · §5.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-18 · ⚫ Molt difícil**
Una pista forestal no pavimentada té 4 m d'amplada i només permet que dues BRP es creuin en sobreamples situats cada 120 m. Com es representa a la COE?
- A) Amb línia groga amb puntejat verd i amb les vores verdes.
- B) Amb línia groga contínua i les vores verdes.
- C) Amb alternança de groc i verd fosc i les vores verdes.
- D) Amb línia groga amb puntejat verd i el lateral negre.

*Solució:* **A)** — creuament només en **sobreamples cada 100 a 150 m** i amplada entre **3 i 5 m**: és un camí **secundari**, que es dibuixa amb **línia groga amb puntejat verd**. Com que **no està pavimentat**, les **vores** del traç són **verdes**. La línia groga contínua és la del **primari** (creuament en qualsevol punt, 6 m); l'alternança de groc i verd fosc, la del **terciari**; i el **lateral negre** correspon als camins **pavimentats**. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-19 · ⚫ Molt difícil**
En un quadrant del codi SOC, quin número de secció correspon al quadrat d'1×1 km situat a la tercera columna començant per l'oest i a la quarta fila començant pel nord?
- A) 14.
- B) 8.
- C) 12.
- D) 18.

*Solució:* **D)** — el quadrant de **5×5 km** es divideix en **25 seccions** numerades de l'1 al 25 **d'oest a est i de nord a sud**, de manera que cada fila completa en suma 5. Per arribar a la quarta fila se'n passen tres (3 × 5 = 15) i a la tercera columna s'hi afegeixen 3: **15 + 3 = 18**. Els paranys: intercanviar files i columnes (14), comptar les files des del sud (8) i multiplicar fila per columna (12). *(§5.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-COE-20 · ⚫ Molt difícil**
Assenyala la resposta CORRECTA sobre la simbologia de la COE:
- A) Els hidrants d'arqueta són els visibles, i una aspa sobre el símbol indica que fa temps que no s'han revisat.
- B) La secció SOC es representa en gris al centre de la quadrícula quilomètrica, i el quadrant, en vermell.
- C) Els PAIF tenen una capacitat superior a 200 m³, i una T sobre un punt d'aigua n'indica l'ús públic.
- D) La llegenda operativa recull els símbols de la base de l'ICGC, i la genèrica, els de les infraestructures.

*Solució:* **B)** — al mapa, la **secció** del codi SOC es representa al centre de la quadrícula quilomètrica en **gris**, i el **quadrant**, al centre de la quadrícula de 5 km en **vermell**. Les altres tenen una meitat certa i una de falsa: els hidrants d'**arqueta** són els **difícils de localitzar** (els visibles són els de **columna**); la **T** indica accés per **helicòpters** (l'ús públic és el **fons groc**); i la llegenda **genèrica** és la de la base de l'ICGC i l'**operativa**, la de les infraestructures de bombers. *(§5.2.2 · §5.2.4 · §5.3.2)*

> **PAU** — ⬜ pendent · Feedback:

### 8. Sistemes d'informació geogràfica *(§6)*

**P14-SIG-01 · 🟢 Bàsic**
Quins dos tipus de dades combina un sistema d'informació geogràfica (SIG)?
- A) Dades cartogràfiques i dades descriptives (població, usos del sòl).
- B) Dades cartogràfiques i senyals de ràdio dels repetidors de la xarxa Rescat.
- C) Dades meteorològiques en temps real i dades de trànsit de la xarxa viària.
- D) Dades altimètriques i dades batimètriques, totes dues en format ràster.

*Solució:* **A)** — un **SIG** recull, emmagatzema, analitza i representa informació geogràfica combinant **dades cartogràfiques** (mapes, coordenades, imatges de satèl·lit) amb **dades descriptives** (població, usos del sòl, infraestructures), per entendre millor la relació entre el territori i la informació. *(§6)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-02 · 🟢 Bàsic**
Què és un **mapa base** en un SIG?
- A) El mapa en paper de referència a partir del qual es digitalitza tota la informació.
- B) La capa d'elements puntuals amb els seus atributs associats.
- C) El mapa oficial de l'ICGC, únic admès pel sistema.
- D) El mapa sobre el qual es carreguen les capes, escollible segons la necessitat.

*Solució:* **D)** — el **mapa base** és aquell sobre el qual es **carreguen les capes** d'informació, i el SIG permet **escollir** entre una gran varietat de mapes base i adaptar-los a les necessitats de cada moment. *(§6.1 · §6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-03 · 🟢 Bàsic**
Com s'organitza la informació en un SIG?
- A) En una única base de dades plana, sense jerarquia ni possibilitat de filtrar-la.
- B) Per fulls numerats segons el codi MTN, igual que la cartografia en paper.
- C) En capes temàtiques que es poden activar o desactivar segons la necessitat.
- D) Per ordre cronològic d'introducció de les dades, de la més recent a la més antiga.

*Solució:* **C)** — la informació s'organitza en **capes temàtiques**, que es poden **activar o desactivar** i configurar segons el **nivell de zoom**. Cada capa conté un fenomen o element (hidrografia, xarxa de camins, posicionament dels vehicles). Aquest model **jeràrquic i modular** és el que dona la flexibilitat: activar només el que cal **redueix la complexitat visual** i evita sobrecarregar la pantalla. *(§6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-04 · 🟢 Bàsic**
Quin inconvenient assenyala el manual sobre els SIG?
- A) Que no permeten el treball simultani de diversos usuaris.
- B) Que generen una elevada dependència del sistema.
- C) Que no es poden fer servir als centres de comandament.
- D) Que no admeten conversions entre sistemes de coordenades.

*Solució:* **B)** — el manual adverteix que la disponibilitat dels SIG pot generar una elevada **dependència del sistema**. Són una font essencial d'informació georeferenciada **en condicions ordinàries (amb comunicacions)**, i justament per això la dependència és el risc. Enllaça amb la idea del §1: el domini del **mapa i la brúixola** segueix sent vital **especialment en situacions de fallada tecnològica**. *(§6 · §1)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-05 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** sobre les eines d'un SIG:
- A) Només permeten consultar informació, mai editar-la.
- B) La funció de rastre calcula la ruta òptima fins a la destinació i en dona el temps estimat.
- C) Els atributs són el nom que rep cada capa temàtica.
- D) Permeten editar elements sobre el mapa que altres usuaris actualitzen simultàniament.

*Solució:* **D)** — els SIG permeten **editar elements** gràfics sobre el **mapa** —maniobres, punts d'interès, accessos, zones d'evacuació— que **altres usuaris** poden consultar i actualitzar **simultàniament**: aquesta dimensió **col·laborativa** és el gran avantatge en emergències. El **rastre** registra els moviments de les unitats, no calcula rutes; i els **atributs** són la informació addicional associada als **elements puntuals**, no el nom de les capes. *(§6.3 · §6.4 · §6.5)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-06 · 🔴 Avançat**
Indica la resposta INCORRECTA sobre els SIG:
- A) Les capes temàtiques es poden activar o desactivar i mostrar-se a partir d'un cert zoom.
- B) Els elements puntuals poden portar atributs amb informació addicional.
- C) Els elements gràfics editats els pot actualitzar i consultar un sol usuari alhora.
- D) La seva disponibilitat pot generar una elevada dependència del sistema.

*Solució:* **C)** — és falsa perquè un dels principals avantatges dels SIG és que els **elements gràfics** editats (maniobres, accessos, zones d'evacuació) es poden actualitzar i consultar **de forma simultània per diferents usuaris**. La resta és literal: capes **activables** i visibles segons el zoom, elements puntuals amb **atributs** i el risc de **dependència del sistema**. *(§6)*

> **PAU** — ⬜ pendent · Feedback:

**P14-SIG-07 · ⚫ Molt difícil**
Durant un incendi, el comandament vol veure al SIG només les autobombes que té assignades, saber per on han circulat i compartir amb la resta d'usuaris la zona d'evacuació que dibuixa. Quines eines del SIG fa servir?
- A) Filtres per a la gestió de flotes, funció de rastre i edició d'elements gràfics.
- B) Filtres per a la gestió de flotes, seguiment en temps real i edició d'elements gràfics.
- C) Cerca d'actuacions urgents, funció de rastre i edició d'elements gràfics.
- D) Filtres per a la gestió de flotes, funció de rastre i conversions de coordenades.

*Solució:* **A)** — els **filtres per a la gestió de flotes** permeten visualitzar només els recursos seleccionats; la funció de **rastre** registra els moviments (per on han circulat); i l'**edició d'elements gràfics** (maniobres, accessos, zones d'evacuació) es comparteix i s'actualitza de forma simultània entre usuaris. El **seguiment en temps real** mostra on són ara les unitats, no el recorregut fet; la cerca d'actuacions urgents i les conversions de coordenades no cobreixen cap d'aquestes necessitats. *(§6.4 · §6.5)*

> **PAU** — ⬜ pendent · Feedback:
