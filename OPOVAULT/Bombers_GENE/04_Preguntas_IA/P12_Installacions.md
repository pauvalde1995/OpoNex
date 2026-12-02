---
tema: 12
nom: Instal·lacions
temari: "[[T12_Installacions]]"
estat: esborrany
voltes: 3
preguntes: 97
ultima_volta: "01/12/2026"
---

# P12 · Tests d'Instal·lacions

> **Banc de preguntes IA del tema (en revisió).** Preguntes tipus test (4 opcions) generades a partir del temari `T12_Installacions.md` (manual **MAN.GRAL.007** V.01). La resposta correcta i el desenvolupament són a la línia *Solució*. Cada pregunta cita l'apartat del temari.
>
> ✅ **Format d'examen de `REGLES.md` §2.0**: opcions en majúscula amb punt final. ⚠️ **Fitxer anterior al calibratge del format** (01/08/2026): li falten preguntes del motlle **CORRECTA/INCORRECTA** (~15 % als exàmens reals) — pendent per a la 2a volta.
>
> **Dificultat:** 🟢 **Bàsic** · 🟡 **Mitjà** · 🔴 **Avançat** · ⚫ **Molt difícil**. Ordenades de menys a més dins de cada bloc.
>
> **ID:** `P12-<BLOC>-<núm>` (XAR · AUT · FER · ENL · PRO · MES · SEG · AIG · GAS).
>
> ⚠️ **Tema sense bloc de càlcul.** A diferència de T9, T10, T11 i T13, aquí el manual no planteja cap càlcul: és un tema de **xifres normatives** (tensions, pressions, sensibilitats, distàncies, ordres de muntatge). L'única relació numèrica, `I = P/V` dels graus d'electrificació, és de l'Annex. Per això el fitxer no té `## Càlcul` i va directament als blocs temàtics.
>
> ⚠️ **1a volta: no s'ha generat res de l'`## Annex`** (esquemes TT/TN/IT, graus d'electrificació, endoll trifàsic de 4 pols, catàleg de les 52 ITC-BT, components elèctrics de la vella T26). Mateix criteri que a T8, T10, T11 i T13. ⬜ **Pendent de Pau:** aquí l'Annex és **normativa REBT amb preguntes oficials documentades** (`81/19.1#89` esquemes TT/TN/IT · `81/21#98` graus d'electrificació · `81/23#43` endoll trifàsic), o sigui que és el cas amb més evidència que cau.
>
> ✅ **Resolt:** el bloc que a `P11_Electricitat.md` es va deixar per a T12 (diferencial de 30 mA, contacte directe/indirecte, 5 regles d'or) **ja es pregunta aquí** — blocs PRO i SEG. El que segueix sense cobrir enlloc és **MBTS/MBTP** i la **tensió de contacte límit** (24 V / 50 V), que només són a l'Annex de T11.
>
> ⚫ **2a volta — Molt difícil (21/11/2026): +5 preguntes ⚫** (FER-05 · XAR-09 · PRO-10 · SEG-07 · GAS-10). Nivell per sobre de 🔴, definit a `REGLES.md` §3: creuen apartats, CORRECTA/INCORRECTA amb dues dades per opció, càlculs de més d'un pas o condicions simultànies.
>
> 🆕 **3a volta — Ampliació de difícils (01/12/2026): +22 🔴 · +10 ⚫.** **Propòsit:** endurir els simulacres (nou repartiment de Pau: 0 % 🟢 · 10 % 🟡 · 50 % 🔴 · 40 % ⚫) sense que es repeteixin: les ⚫ passen de 5 a 15 per tema i les 🔴 arriben a un mínim de 30. A les noves, la correcta **no** és l'opció més llarga (la llargada delatava la resposta, Simulacre 3). IDs: XAR-10 · XAR-11 · XAR-12 · XAR-13 · AUT-06 · AUT-07 · AUT-08 · FER-06 · FER-07 · ENL-06 · ENL-07 · ENL-08 · PRO-11 · PRO-12 · PRO-13 · PRO-14 · MES-06 · MES-07 · SEG-08 · SEG-09 · AIG-10 · AIG-11 · XAR-14 · PRO-15 · FER-08 · ENL-09 · PRO-16 · MES-08 · SEG-10 · AIG-12 · GAS-11 · GAS-12.
>
> ### 🔁 Historial de voltes
>
> | Volta | Data | Noves | Acumulat |
> |---|---|---|---|
> | **1a** | 02/08/2026 | 60 | 60 |
> | **2a · ⚫** | 21/11/2026 | +5 | 65 |
> | **3a · 🔴⚫** | 01/12/2026 | +32 | **97** |
>
> *Terra de `REGLES.md` §6: **50 per tema**.* ✅ **Assolit.**
>
> **Revisió (Pau).** A cada pregunta hi ha `> **PAU** — ⬜ pendent · Feedback:`. Canvia `⬜ pendent` per **✅ aprovada** (va al banc oficial) o **❌ descartada**, i escriu-hi el que vulguis. No toco cap pregunta fins que m'avisis.

## 1. La xarxa elèctrica *(§2.1.1 · §2.2)*

**P12-XAR-01 · 🟢 Bàsic**
Quin tipus de corrent s'utilitza majoritàriament en la generació, el transport i la distribució d'electricitat?
- A) Corrent continu.
- B) Corrent altern monofàsic.
- C) Corrent altern trifàsic.
- D) Corrent continu d'alta tensió (HVDC.)

*Solució:* **C)** — **corrent altern (AC) trifàsic** en les tres etapes. L'HVDC del distractor «Corrent continu d'alta tensió (HVDC.)» existeix, però és excepcional: una de les interconnexions amb França a l'Empordà, soterrada. *(§2.1.1 · §2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-02 · 🟢 Bàsic**
En quines instal·lacions elèctriques podem actuar i fer talls de subministrament de forma **autònoma**?
- A) En qualsevol, sempre que portem guants dielèctrics.
- B) Només en les instal·lacions finals de consum.
- C) En subestacions i centres de transformació, si abans es talla el subministrament.
- D) En línies de transport, mantenint les distàncies de seguretat.

*Solució:* **B)** — a les **instal·lacions finals de consum** (indústries, habitatges, via pública), on la tensió ja és de 230 V monofàsica o 400 V trifàsica, podem actuar de forma autònoma seguint els procediments. En **generació, transport i distribució** cal anar **sempre acompanyats de personal de la companyia elèctrica**: la seva presència és indispensable per fer les maniobres de tall de manera controlada. *(§2.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-03 · 🟡 Mitjà**
Segons el **REBT**, on és la frontera entre alta i baixa tensió?
- A) A 400 V.
- B) A 66 kV.
- C) A 230 V.
- D) Més d'1 kV en AC és alta tensió; menys de 1.000 V en AC, baixa tensió.

*Solució:* **D)** — la frontera del **REBT** és **més d'1 kV en AC** per a l'alta tensió i **menys de 1.000 V en AC** per a la baixa. El REBT només estableix aquestes dues categories. Els **66 kV** del distractor «A 66 kV» són la frontera entre alta i mitja tensió, però això ja és una distinció pròpia de la **xarxa de transport i distribució**, no del reglament. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-04 · 🟡 Mitjà**
Com es classifiquen les xarxes de transport i distribució segons la tensió?
- A) AT més de 66 kV (transport) · MT entre 1 i 66 kV (distribució primària) · BT menys de 1.000 V.
- B) AT més de 400 kV · MT entre 66 i 10 kV · BT menys de 230 V.
- C) AT més de 1 kV · MT entre 1 kV i 400 V · BT menys de 400 V.
- D) AT més de 25 kV · MT entre 25 kV i 1 kV · BT menys de 1.000 V.

*Solució:* **A)** — la classificació és **AT per sobre de 66 kV** (transport), **MT entre 1 i 66 kV** (distribució primària) i **BT per sota de 1.000 V**. el transport pot arribar als **400.000 V**. Ara bé, el manual avisa que el voltatge frontera entre alta i mitja és **difús**: el que realment diferencia les xarxes és la seva **funció** (transport = grans quantitats a grans distàncies, operat en exclusiva per **REE**; distribució = portar-la fins al consumidor final). *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-05 · 🟡 Mitjà**
Quina d'aquestes característiques identifica una línia aèria de **transport** enfront d'una de distribució?
- A) Que té els cables més junts entre si.
- B) Que porta els aïlladors més curts.
- C) Que porta cables de guarda a la part superior de la torre i, quan es creuen, sempre discorre **per sobre** de les de distribució.
- D) Que sempre va soterrada.

*Solució:* **C)** — els **cables de guarda** (un o dos, a dalt de tot, connectats a terra) protegeixen de les descàrregues atmosfèriques; les de mitja tensió normalment **no en porten**, per raons econòmiques. ⚠️ I dues afirmacions que van al contrari del que passa: a **més tensió**, **MÉS** separació entre cables i aïlladors **més llargs**, no menys. *(§2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-06 · 🟡 Mitjà**
Quin paper fan les **centrals de fons** dins de la xarxa elèctrica?
- A) Funcionen de manera **contínua** per cobrir la demanda mínima; són molt estables però **poc flexibles.**
- B) S'activen i s'aturen ràpidament per respondre a pics sobtats de consum.
- C) Ajusten la potència segons les variacions previstes de la demanda.
- D) Només entren en servei quan hi ha excedent de generació fotovoltaica.

*Solució:* **A)** — les **centrals de fons** funcionen de manera **contínua** per cobrir la **demanda mínima**: són molt **estables** però **poc flexibles**. Actualment aquest rol recau sobretot en les **centrals nuclears**. Les altres dues categories són les de la resta d'opcions: **regulació** (ajusten segons variacions previstes — hidràuliques i cicle combinat) i **punta** (arrencada i aturada ràpides per a pics — algunes hidràuliques i motors de combustió interna). *(§2.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-07 · 🟡 Mitjà**
Per què la generació ha d'igualar la demanda en tot moment?
- A) Perquè ho exigeix el Reglament Electrotècnic de Baixa Tensió.
- B) Perquè, si no, la tensió de consum deixaria de ser de 230 V.
- C) Perquè l'energia elèctrica és **difícil d'emmagatzemar a gran escala.**
- D) Perquè les línies de transport no admeten excedents de potència.

*Solució:* **C)** — d'aquí que cada tipus de central tingui un paper (fons, regulació, punta). Amb l'augment de la fotovoltaica i la reducció progressiva de les nuclears, els sistemes d'emmagatzematge seran cada cop més importants per estabilitzar la xarxa: són les grans bateries **BESS**. També hi ajuden les **hidràuliques reversibles**, que bomben aigua entre dos embassaments i funcionen com una "bateria" a gran escala. *(§2.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-08 · 🔴 Avançat**
Una línia aèria té els aïlladors formats per **20 discos**. Quina tensió aproximada podem estimar?
- A) 20 kV.
- B) 220 kV.
- C) 66 kV.
- D) 400 kV.

*Solució:* **B)** — regla mnemotècnica del manual per a aïlladors de vidre o ceràmica: aproximadament **11 kV per peça o disc** → 20 · 11 = **220 kV**. És un dels trucs visuals per estimar la tensió d'una línia, junt amb l'alçada de la torre, la separació entre cables i les plaques d'identificació. *(§2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-09 · ⚫ Molt difícil**
Una línia aèria té **3 cables conductors** i aïlladors de **3 discos**. Aplicant la regla mnemotècnica del manual, a quina tensió aproximada treballa i a quina xarxa pertany?
- A) A uns 330 kV; és xarxa de transport, operada per Red Eléctrica de España.
- B) A uns 33 kV; com que el REBT la considera alta tensió, és xarxa de transport operada per Red Eléctrica de España.
- C) A uns 3,3 kV; és xarxa de baixa tensió, perquè no arriba als 66 kV.
- D) A uns 33 kV; és mitja tensió, xarxa de distribució, operada a Catalunya majoritàriament per e-distribución.

*Solució:* **D)** — la regla és d'**11 kV per disc**: 3 · 11 ≈ **33 kV**, que cau entre **1 i 66 kV**, la **mitja tensió**, pròpia de la **xarxa de distribució**; a Catalunya l'opera majoritàriament **e-distribución (Endesa)**. Els tres cables sense neutre hi encaixen: la mitja va en **trifàsica sense neutre**. Els paranys: multiplicar per 110 (330 kV); el REBT només distingeix alta (> 1 kV) i baixa, però el que defineix la xarxa és la **funció**, i **REE** només opera la de **transport**; i la **baixa tensió** és per sota de **1.000 V**, no de 66 kV. *(§2.2.2 · §2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-10 · 🔴 Avançat**
Segons el manual, qui opera la xarxa de transport elèctric i qui opera majoritàriament la distribució a Catalunya?
- A) La distribució, Red Eléctrica de España; el transport, cada companyia del seu territori.
- B) El transport, Red Eléctrica de España; la distribució, majoritàriament e-distribución.
- C) Tots dos, Red Eléctrica de España, que també opera la baixa tensió dels municipis.
- D) El transport, la Generalitat; la distribució, les petites companyies com Peusa o Bassols.

*Solució:* **B)** — la xarxa de **transport** l'opera en exclusiva **Red Eléctrica de España (REE)**; la **distribució** (MT i BT) se la reparteixen empreses per territori, a Catalunya majoritàriament **e-distribución (Endesa)**. Les petites (Peusa, Bassols, Electra Caldense…) tenen un abast molt localitzat; ni la Generalitat ni REE fan la distribució. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-11 · 🔴 Avançat**
Quines centrals fan el paper de centrals de punta dins de l'equilibri entre generació i demanda?
- A) Les nuclears, perquè funcionen de manera contínua.
- B) Les fotovoltaiques, perquè no tenen parts mòbils.
- C) Les de cicle combinat i les nuclears, per la seva estabilitat.
- D) Algunes hidràuliques i les de motors de combustió interna.

*Solució:* **D)** — les **centrals de punta** s'activen i s'aturen ràpidament per respondre a pics de consum: **algunes hidràuliques i les de motors de combustió interna**. Les nuclears són centrals **de fons** (contínues, poc flexibles) i el cicle combinat és de **regulació**. *(§2.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-12 · 🔴 Avançat**
Quina d'aquestes NO és una pista que dona el manual per distingir una línia aèria de transport d'una de distribució de mitja tensió?
- A) La presència de cables de guarda a la part superior de la torre.
- B) La separació entre els cables conductors.
- C) La llargada de les cadenes d'aïlladors.
- D) El color de la funda dels cables conductors.

*Solució:* **D)** — el **color dels cables** no és cap criteri: les línies d'AT i MT són de **cables nus**. Les pistes del manual són l'alçada de la torre, la **separació entre cables**, la **llargada dels aïlladors** (≈ 11 kV per disc), els **cables de guarda**, les plaques d'identificació i que el transport passa **per sobre** quan es creuen. *(§2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-13 · 🔴 Avançat**
Segons el manual, la frontera entre alta i mitja tensió és difusa. Què admet la normativa?
- A) Distribució fins a 220 kV, i transport a partir de 66 kV si està tècnicament justificat.
- B) Distribució fins a 66 kV, i transport exclusivament per sobre dels 400 kV en tots els casos.
- C) Distribució fins a 1 kV en corrent altern, i transport a partir de 1 kV sense cap excepció.
- D) Distribució fins a 400 kV, i transport a partir de 220 kV si hi ha interconnexió exterior.

*Solució:* **A)** — la normativa parla de **fins a 220 kV per a distribució** i de **transport a partir de 66 kV** si està tècnicament justificat; per això el manual diu que el que diferencia les xarxes és la **funció**, no tant la tensió. L'1 kV és la frontera del REBT entre alta i baixa tensió, no entre alta i mitja. *(§2.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-XAR-14 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre com distingir una línia aèria de transport d'una de distribució de mitja tensió:
- A) Les de transport porten un o dos cables de guarda a dalt, connectats a terra; les de mitja normalment no.
- B) Els aïlladors són més llargs a més tensió: a raó d'uns 11 kV per disc, 20 discos són uns 220 kV.
- C) Quan es creuen, les línies de distribució passen sempre per sobre de les de transport.
- D) A més tensió, les torres són més altes i els cables van més separats entre ells i de la torre.

*Solució:* **C)** — és falsa perquè és al revés: quan es creuen, les **de transport discorren sempre per sobre** de les de distribució. La resta són pistes literals del manual: **cables de guarda** al transport (no a la mitja, per raó econòmica), **≈ 11 kV per disc** d'aïllador i torres més altes i cables més separats a més tensió. *(§2.2.3)*

> **PAU** — ⬜ pendent · Feedback:

## 2. Instal·lacions aïllades i d'autoconsum *(§2.1.2 · §2.1.3)*

**P12-AUT-01 · 🟢 Bàsic**
Què és la **protecció anti-illa** d'una instal·lació fotovoltaica?
- A) Que en cas de tall de la xarxa l'inversor s'atura i no dona electricitat a la instal·lació.
- B) Un fusible que protegeix les plaques dels llamps.
- C) Un sistema que evita que les bateries es descarreguin del tot.
- D) Una reixa que impedeix l'accés als panells.

*Solució:* **A)** — evita que la instal·lació segueixi injectant electricitat a una xarxa que s'ha tallat (cosa que posaria en perill qui hi treballi). ⚠️ Però atura **només l'inversor**: vegeu la pregunta següent. *(§2.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AUT-02 · 🟡 Mitjà**
Què diferencia una instal·lació **aïllada** d'una d'**autoconsum**?
- A) L'aïllada no està connectada a la xarxa principal; la d'autoconsum combina generació pròpia amb connexió a la xarxa.
- B) L'aïllada està connectada a la xarxa i la d'autoconsum no.
- C) L'aïllada no pot tenir bateries.
- D) La d'autoconsum no pot injectar excedents a la xarxa.

*Solució:* **A)** — l'**aïllada** funciona de manera autònoma i depèn de les seves pròpies fonts (fotovoltaica amb acumulació, grups electrògens). L'**autoconsum** consumeix primer l'energia pròpia i complementa amb la xarxa, i pot **compensar els excedents** injectant-los (per això «La d'autoconsum no pot injectar excedents a la xarxa» és fals). *(§2.1.2 · §2.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AUT-03 · 🟡 Mitjà**
Quines tensions solen tenir les bateries d'autoconsum?
- A) 12 V les domèstiques i 230 V les industrials.
- B) **48 V DC** les domèstiques i fins a **800 V DC** les industrials.
- C) 230 V les domèstiques i 400 V les industrials.
- D) 24 V les domèstiques i 400 V les industrials.

*Solució:* **B)** — les domèstiques solen ser de **48 V DC**; en indústries hi pot haver bateries d'alta tensió de fins a **800 V DC**. En cas de fallada de la xarxa, els sistemes híbrids poden mantenir les càrregues essencials i desconnecten les no essencials per seguretat. *(§2.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AUT-04 · 🟡 Mitjà**
Quin risc específic tenen els **grups electrògens fixos** en una intervenció?
- A) Que no porten mai presa de terra.
- B) Que només tenen protecció contra sobrecàrregues.
- C) Que poden **arrancar automàticament** quan falla la tensió de la xarxa i tornar a posar la instal·lació en tensió sense avís.
- D) Que funcionen en corrent continu.

*Solució:* **C)** — el risc propi dels **grups electrògens fixos** és que poden **arrancar automàticament** quan falla la tensió de la xarxa i tornar a posar la instal·lació en tensió **sense avís**: encara que s'hagi desconnectat l'alimentació principal, un grup fix pot rearrancar sol. Compte de no confondre'l amb el **portàtil**, que és el que té les proteccions molt limitades —sovint només contra sobrecàrregues i **sense diferencial**. *(§2.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AUT-05 · 🔴 Avançat**
En una instal·lació fotovoltaica amb l'inversor aturat per la protecció anti-illa, què continua **en tensió**?
- A) Res: la protecció anti-illa deixa tota la instal·lació sense tensió.
- B) Només les bateries, si el sistema és híbrid.
- C) Tota la instal·lació, tant la part DC com la AC.
- D) Tota la part de **corrent continu** — plaques i cables fins a l'inversor — mentre hi hagi llum, encara que sigui poca.

*Solució:* **D)** — continua en tensió tota la part de **corrent continu** —plaques i cables fins a l'inversor— **mentre hi hagi llum, encara que sigui poca**. 🔴 és un dels punts crítics del tema: l'anti-illa atura l'inversor, però **les plaques segueixen generant** i tot el tram DC roman en tensió sempre que hi arribi llum. No es pot "apagar" una placa fotovoltaica: només es pot cobrir o seccionar. *(§2.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AUT-06 · 🔴 Avançat**
Què fa una instal·lació d'autoconsum amb acumulació (híbrida) quan falla la xarxa?
- A) Atura l'inversor i deixa tota la instal·lació sense electricitat, com una on-grid.
- B) Injecta els excedents de les bateries a la xarxa per estabilitzar-la mentre dura la fallada.
- C) Pot mantenir les càrregues essencials, i desconnecta les no essencials per seguretat.
- D) Arrenca un grup electrogen fix, que és obligatori en tota instal·lació híbrida.

*Solució:* **C)** — l'autoconsum **híbrid** té bateries i, en una fallada de xarxa, **pot mantenir les càrregues essencials** mentre **desconnecta les no essencials**. Qui s'atura del tot és l'**on-grid** (protecció anti-illa). Injectar a la xarxa caiguda seria justament el que la protecció anti-illa impedeix, i el grup electrogen no és obligatori. *(§2.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AUT-07 · 🔴 Avançat**
Quina afirmació sobre els grups electrògens portàtils és correcta?
- A) Arrenquen sols quan falla la tensió de la xarxa, igual que fan els grups fixos.
- B) Tenen proteccions molt limitades i sovint no porten diferencial.
- C) Porten sempre diferencial de 30 mA, perquè són d'ús en obres.
- D) No necessiten connexió a terra perquè no estan connectats a la xarxa.

*Solució:* **B)** — els **portàtils** tenen **proteccions molt limitades**, sovint **només contra sobrecàrregues**, i **no solen disposar de diferencial**: en una avaria poden donar descàrregues molt greus. Els més potents poden portar-ne, però han d'estar ben instal·lats i **connectats a terra** perquè funcionin. L'arrencada automàtica és el risc dels grups **fixos**. *(§2.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AUT-08 · 🔴 Avançat**
Quin d'aquests és un exemple d'instal·lació aïllada amb generadors sense acumulació?
- A) Una autocaravana amb plaques solars i bateries.
- B) Una fira o un esdeveniment alimentat per grups electrògens.
- C) Un habitatge amb plaques on-grid que injecta excedents.
- D) Un vaixell amb mini-eòlica i bateries de servei.

*Solució:* **B)** — les instal·lacions **amb generadors sense acumulació** es basen en **grups electrògens** que donen corrent altern sota demanda, sense bateries d'ús diari: **obres, fires i esdeveniments**. Autocaravanes, vaixells i habitatges aïllats amb bateries són **fotovoltaiques amb acumulació**; l'on-grid no és aïllada, és autoconsum. *(§2.1.2)*

> **PAU** — ⬜ pendent · Feedback:

## 3. Instal·lacions ferroviàries *(§2.1.4.1)*

**P12-FER-01 · 🟢 Bàsic**
Quina tensió utilitza l'alta velocitat (AVE)?
- A) 3.000 V DC.
- B) 1.500 V DC.
- C) 750 V DC.
- D) 25.000 V AC.

*Solució:* **D)** — l'**AVE** funciona a **25.000 V AC**, i fixa't que és **l'únic dels quatre sistemes que va en corrent altern**. Els altres: tramvies (TRAM) **750 V DC** · metro i FGC **1.500 V DC** · ADIF convencional **3.000 V DC**. *(§2.1.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-FER-02 · 🟡 Mitjà**
Quines tensions corresponen al **metro i FGC** i a **ADIF convencional**, respectivament?
- A) 750 V DC i 1.500 V DC.
- B) 1.500 V DC i 25.000 V AC.
- C) 1.500 V DC i 3.000 V DC.
- D) 3.000 V DC i 1.500 V DC.

*Solució:* **C)** — l'escala completa, de menys a més: TRAM **750** → metro i FGC **1.500** → ADIF **3.000** (tots tres en DC) → AVE **25.000 V AC**. *(§2.1.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-FER-03 · 🟡 Mitjà**
Per què és perillós un tren amb el **pantògraf aixecat**, encara que no toquem la catenària?
- A) Perquè pot arrancar sol en qualsevol moment.
- B) Perquè tot tren amb un pantògraf aixecat té instal·lacions **a alta tensió** que també suposen un risc.
- C) Perquè el pantògraf emet radiació electromagnètica perillosa.
- D) Perquè descarrega les bateries del tren sobre la via.

*Solució:* **B)** — el **pantògraf** és l'aparell que capta el corrent de la catenària. Mentre estigui aixecat, el corrent entra al tren i tot el seu sistema d'alta tensió és actiu: no n'hi ha prou de mantenir-se lluny del cable aeri. *(§2.1.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-FER-04 · 🔴 Avançat**
Com podem reconèixer si un cable d'un pal de catenària és un **conductor actiu**?
- A) Perquè va ancorat al pal amb **aïlladors**; si no en porta, és cable de terra o de comunicacions.
- B) Pel color del recobriment.
- C) Perquè és el que va per sota de tot, just sobre la via.
- D) Perquè emet un brunzit audible des de terra.

*Solució:* **A)** — la presència d'**aïlladors** és la clau d'identificació. El **feeder** (línia d'alimentació) penja d'aïlladors i va per sobre de tot; el **conductor de terra** va fixat directament a l'estructura del pal, sense aïlladors. El distractor «Perquè és el que va per sota de tot, just sobre la via» descriu la **catenària**, que efectivament és el conjunt més baix, però l'alçada per si sola no diu si un cable està en tensió. ⚠️ En intervenció, **es tracten tots com si estiguessin en tensió** fins que la companyia ferroviària confirmi el tall i la posada a terra. *(§2.1.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-FER-05 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre les tensions dels ferrocarrils electrificats:
- A) El metro i FGC funcionen a 1.500 V en continu, i l'alta velocitat (AVE) a 25.000 V també en continu.
- B) Els tramvies funcionen a 750 V en continu, i la xarxa convencional d'ADIF a 3.000 V en continu.
- C) La xarxa convencional d'ADIF funciona a 3.000 V en altern, i l'alta velocitat a 25.000 V en altern.
- D) Els tramvies funcionen a 1.500 V en continu, i el metro i FGC a 750 V en continu.

*Solució:* **B)** — el **TRAM** va a **750 V DC** i l'**ADIF convencional** a **3.000 V DC**. Els paranys: l'**AVE** és l'únic que va en **altern** (25.000 V AC), no en continu; per la mateixa raó, l'ADIF convencional no és altern sinó continu; i la que intercanvia les xifres del tramvia (750 V) i del metro i FGC (1.500 V). *(§2.1.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-FER-06 · 🔴 Avançat**
Com s'alimenta el Tren Groc de la Catalunya Nord?
- A) Per catenària a 25.000 V en corrent altern, com l'alta velocitat.
- B) Per un feeder paral·lel a la via, sense catenària.
- C) Per bateries que es recarreguen a cada estació de la línia.
- D) Per un tercer carril col·locat al costat de la via.

*Solució:* **D)** — el **Tren Groc** és l'exemple proper de ferrocarril sense catenària: s'alimenta pel sistema de **tercer carril**, un carril addicional al costat de la via, separat dels rails que sostenen el tren. El feeder és un cable auxiliar que alimenta la catenària, no la substitueix. *(§2.1.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-FER-07 · 🔴 Avançat**
En un pal de catenària, quin cable va per sobre de tot, separat de la resta, i penja d'aïlladors?
- A) El conductor de terra.
- B) El feeder o línia d'alimentació.
- C) La catenària que capta el pantògraf.
- D) El cable de comunicacions de la via.

*Solució:* **B)** — el **feeder** (línia d'alimentació) és el cable auxiliar de potència paral·lel a la catenària: va **per sobre de tot** i **penja d'aïlladors**. La **catenària** és el conjunt més baix, just sobre la via; el **conductor de terra** no porta aïlladors. *(§2.1.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-FER-08 · ⚫ Molt difícil**
En un pal de catenària trobem un cable fixat directament a l'estructura, sense aïlladors. Què és i com s'ha de tractar en intervenció?
- A) Pot ser un cable de terra o de comunicacions, però es tracta com en tensió fins que la companyia confirmi el tall i la posada a terra.
- B) Probablement un feeder, i per tant es tracta com a conductor actiu fins que la companyia confirmi el tall i la posada a terra.
- C) Probablement un cable de terra o de comunicacions; com que no porta aïlladors es pot manipular directament, sense esperar la confirmació de la companyia ferroviària.
- D) Probablement la catenària, que no necessita aïlladors perquè el pantògraf hi frega directament.

*Solució:* **A)** — sense aïlladors, el cable **pot ser de terra o de comunicacions** (els conductors actius, catenària i feeder, pengen d'aïlladors); tot i així, en intervenció **es tracten tots com si estiguessin en tensió fins que la companyia ferroviària confirmi el tall i la posada a terra**. El feeder sí que porta aïlladors. *(§2.1.4.1)*

> **PAU** — ⬜ pendent · Feedback:

## 4. Instal·lacions d'enllaç i receptores *(§2.2.4–§2.2.6)*

**P12-ENL-01 · 🟢 Bàsic**
On és la frontera de propietat entre la companyia distribuïdora i l'usuari?
- A) Al comptador.
- B) A l'escomesa.
- C) A la **Caixa General de Protecció (CGP.)**
- D) A l'IGA del quadre elèctric.

*Solució:* **C)** — la frontera de propietat és a la **Caixa General de Protecció (CGP)**. Fins a la CGP, tot és de la **companyia distribuïdora**; des de la CGP (inclosa), la instal·lació és **propietat de l'usuari** i comencen les instal·lacions d'enllaç. ⚠️ No confondre la **frontera de propietat** (CGP) amb el **punt de mesura** (el comptador, ja dins de la derivació individual). *(§2.2.4 · §2.2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P12-ENL-02 · 🟡 Mitjà**
Quin és l'ordre correcte de les instal·lacions d'enllaç?
- A) Escomesa → CGP → LGA → derivacions individuals (comptadors, IGA) → quadre.
- B) CGP → escomesa → LGA → quadre → derivacions individuals.
- C) LGA → CGP → escomesa → comptadors → quadre.
- D) Escomesa → comptadors → CGP → LGA → quadre.

*Solució:* **A)** — l'**escomesa** és el tram final de la xarxa de baixa tensió i mor a la **CGP** (que conté els fusibles); d'allà arrenca la **LGA**, d'on surten les **derivacions individuals** amb els comptadors i l'**IGA**. En un bloc de pisos els comptadors poden estar centralitzats o a cada habitatge. *(§2.2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P12-ENL-03 · 🟡 Mitjà**
Quants conductors trobem habitualment a la xarxa de distribució de **baixa tensió**?
- A) 3: tres fases sense neutre.
- B) 2 sempre: fase i neutre.
- C) 6: dos circuits trifàsics.
- D) **4**: tres fases més neutre (o només 2 si ja s'ha separat a monofàsica.)

*Solució:* **D)** — a baixa tensió hi ha habitualment **4 conductors** —tres fases més neutre—, o només 2 si ja s'ha separat a monofàsica: a **baixa tensió** es distribueixen tres fases **més neutre**. El distractor «3: tres fases sense neutre» és el cas de la **mitja tensió**, que va en trifàsica **sense neutre** i per tant té sempre **3 cables** (o 6 si hi ha dos circuits). Saber comptar-los ajuda a distingir els cables elèctrics dels de comunicacions. *(§2.2.3 · §2.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P12-ENL-04 · 🟡 Mitjà**
De quin color és el conductor de protecció (PE) i per què és imprescindible?
- A) Blau; perquè tanca el circuit com a retorn del corrent.
- B) **Groc i verd**; perquè és imprescindible per al correcte funcionament dels interruptors diferencials.
- C) Marró; perquè limita la potència contractada.
- D) Negre; perquè connecta el neutre a les masses.

*Solució:* **B)** — el conductor de protecció (**PE**) és **groc i verd**, i és imprescindible perquè sense ell **els interruptors diferencials no funcionen correctament**. El **PE (*Protective Earth*)** connecta totes les superfícies metàl·liques dels aparells a la presa de terra de l'edifici. En cas de fallada d'aïllament, desvia el corrent de defecte cap a terra i evita que les carcasses quedin electrificades — i és justament aquest camí el que permet que el diferencial detecti la fuita i dispari. *(§2.2.6)*

> **PAU** — ⬜ pendent · Feedback:

**P12-ENL-05 · 🔴 Avançat**
Per què el terra actua com a **camí de retorn** del corrent quan algú toca un element en tensió?
- A) Perquè el terreny és, en general, un bon conductor elèctric.
- B) Perquè les masses metàl·liques estan aïllades de terra.
- C) Perquè al **centre de transformació el neutre es connecta a terra.**
- D) Perquè els interruptors diferencials hi deriven el corrent de defecte.

*Solució:* **C)** — al CT el neutre es connecta a terra per garantir una referència de tensions i perquè funcionin els aparells de detecció de fuites. La contrapartida és que **el terra queda com a camí de retorn cap al transformador**: per això un contacte amb una fase tanca circuit a través del cos i del terreny. *(§2.2.4 · §2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-ENL-06 · 🔴 Avançat**
Què són els ADU que trobem a la xarxa de baixa tensió?
- A) Aparells de detecció d'una fuita a terra de la companyia.
- B) Armaris de distribució urbana, amb fusibles de protecció i tall.
- C) Les arquetes on comença la derivació individual de cada pis.
- D) Els interruptors generals automàtics que hi ha al quadre de cada habitatge.

*Solució:* **B)** — els **ADU** són **armaris de distribució urbana**: entre el centre de transformació i les CGP reparteixen diversos circuits, cadascun **amb els seus fusibles de protecció i tall**. L'IGA és del quadre de l'usuari i la xarxa de distribució no porta diferencials. *(§2.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P12-ENL-07 · 🔴 Avançat**
A quina tensió redueix el voltatge un centre de transformació (CT) de la xarxa de baixa tensió?
- A) A 230 V monofàsica, la que arriba a cada habitatge.
- B) A 1.000 V, la frontera del REBT entre alta i baixa tensió.
- C) A 66 kV, per connectar amb la xarxa de transport.
- D) A 400 V trifàsica, la tensió d'ús final.

*Solució:* **D)** — el **CT** redueix la tensió que arriba de la línia de mitja als **400 V trifàsica** d'ús final; a la xarxa de BT hi viatgen **tres fases més neutre**. La separació a monofàsica (230 V) es fa més endavant (CGP, derivació o quadre). *(§2.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P12-ENL-08 · 🔴 Avançat**
Per què el REBT estableix a la instal·lació interior una estructura de circuits independents?
- A) Per poder aïllar el circuit amb problemes i que la resta continuï funcionant.
- B) Perquè cada circuit tingui el seu propi comptador i es pugui facturar per separat.
- C) Perquè el diferencial general només protegeixi el circuit de la cuina.
- D) Per evitar haver de posar conductor de terra en els circuits d'enllumenat.

*Solució:* **A)** — amb **circuits independents** (enllumenat, endolls, cuina i forn, rentadora…), cadascun amb la seva protecció, si un falla **es pot aïllar sense tallar la resta**: si crema la campana connectada al circuit de la vitroceràmica, es baixa només el seu magnetotèrmic. El conductor de terra és obligatori igualment. *(§2.2.6)*

> **PAU** — ⬜ pendent · Feedback:

**P12-ENL-09 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre la frontera entre la companyia distribuïdora i l'usuari:
- A) L'escomesa és l'últim tram de la xarxa de la companyia i mor a la CGP.
- B) La CGP conté els fusibles i és l'inici de la instal·lació propietat de l'usuari.
- C) El comptador marca la frontera de propietat entre la companyia i l'usuari.
- D) Les derivacions individuals inclouen els comptadors i l'IGA del quadre principal.

*Solució:* **C)** — és falsa perquè la **frontera de propietat és la CGP**, no el comptador: el comptador és el **punt de mesura**, ja dins de la derivació individual. L'**escomesa** és l'últim tram de la companyia i acaba a la **CGP**, que conté els fusibles i obre les instal·lacions d'enllaç (CGP → LGA → derivacions individuals amb comptadors i IGA). *(§2.2.5)*

> **PAU** — ⬜ pendent · Feedback:

## 5. Proteccions elèctriques *(§2.3)*

**P12-PRO-01 · 🟢 Bàsic**
Quina és la protecció més important per a la seguretat **de les persones**?
- A) El magnetotèrmic.
- B) El **diferencial.**
- C) El fusible.
- D) El limitador de sobretensions.

*Solució:* **B)** — el diferencial detecta les **fuites de corrent a terra**. Els fusibles i magnetotèrmics protegeixen **cables i equips** (sobrecàrregues i curtcircuits), no persones. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-02 · 🟢 Bàsic**
Quina sensibilitat de diferencial és obligatòria als habitatges?
- A) 300 mA.
- B) 100 mA.
- C) 10 mA.
- D) **30 mA.**

*Solució:* **D)** — **30 mA** és el nivell de protecció **per a persones**. Els de **100 o 300 mA** són d'indústries i enllumenat públic (on un de 30 mA dispararia massa sovint) i els de **10 mA**, d'ambients especialment humits o de risc alt. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-03 · 🟡 Mitjà**
Quins dos mecanismes combina un magnetotèrmic i contra què actua cadascun?
- A) **Tèrmic** (bimetàl·lic) contra **sobrecàrregues** i **magnètic** (electroimant) contra **curtcircuits.**
- B) Tèrmic contra curtcircuits i magnètic contra sobrecàrregues.
- C) Tèrmic contra fuites a terra i magnètic contra sobretensions.
- D) Magnètic contra sobrecàrregues i diferencial contra curtcircuits.

*Solució:* **A)** — el **bimetàl·lic** actua quan hi circula massa corrent **durant un temps**; el **magnètic** és **gairebé instantani** davant un curtcircuit. La cambra d'extinció d'arc els permet obrir circuits sota càrrega amb seguretat. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-04 · 🟡 Mitjà**
Quina diferència fonamental hi ha entre un fusible i un magnetotèrmic?
- A) El fusible protegeix persones i el magnetotèrmic, equips.
- B) El fusible sempre actua més ràpid que qualsevol magnetotèrmic.
- C) El fusible **queda inutilitzat** i s'ha de substituir; el magnetotèrmic és **reutilitzable.**
- D) El fusible només serveix per a corrent continu.

*Solució:* **C)** — el **fusible queda inutilitzat** i s'ha de substituir; el **magnetotèrmic és reutilitzable**: tots dos protegeixen cables i equips contra sobrecàrregues i curtcircuits, però el fusible es **fon** (efecte Joule) i és d'un sol ús, mentre que el magnetotèrmic es rearma i a més fa d'interruptor. *(§2.3.1 · §2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-05 · 🟡 Mitjà**
Per què no s'ha de manipular un fusible **sota càrrega**?
- A) Perquè el fusible es podria fondre en tocar-lo.
- B) Perquè en retirar-lo es pot generar un **arc elèctric**, més perillós en corrent continu.
- C) Perquè es descalibra i deixa de protegir al valor nominal.
- D) Perquè fa disparar el diferencial de tota la instal·lació.

*Solució:* **B)** — perquè en retirar-lo es pot generar un **arc elèctric**, més perillós encara en **corrent continu**. L'arc és **més fàcil d'extingir en AC**, perquè el corrent passa per zero dues vegades per cicle; en **DC** i a tensions elevades és molt més perillós, perquè no hi ha aquest pas per zero que l'apagui. *(§2.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-06 · 🟡 Mitjà**
Quina d'aquestes afirmacions sobre els diferencials és correcta?
- A) Protegeixen tota la instal·lació, tant abans com després del punt on estan.
- B) La xarxa de distribució en porta un a cada centre de transformació.
- C) Funcionen igual encara que no hi hagi presa de terra de les masses.
- D) Només protegeixen **aigües avall**, i la **xarxa de distribució no n'utilitza.**

*Solució:* **D)** — els diferencials **només protegeixen aigües avall**, i la **xarxa de distribució no n'utilitza**. El diferencial no detecta res del que hi ha **abans** del seu punt d'instal·lació. I la protecció de les persones no depèn només d'ell, sinó del **conjunt**: neutre connectat a terra **+** diferencial **+** presa de terra de les masses — per això «Funcionen igual encara que no hi hagi presa de terra de les masses» és fals. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-07 · 🟡 Mitjà**
Què diferencia un contacte **directe** d'un d'**indirecte**?
- A) **Directe** = amb una part activa del circuit (una fase) · **indirecte** = amb una carcassa posada en tensió per un defecte d'aïllament.
- B) Directe = amb una carcassa en tensió · indirecte = amb una fase.
- C) Directe = sense EPI · indirecte = amb EPI però defectuós.
- D) Directe = en corrent altern · indirecte = en corrent continu.

*Solució:* **A)** — el **defecte d'aïllament** és el que fa que parts metàl·liques que no haurien de tenir tensió n'acabin tenint; tocar-les és el contacte **indirecte**. Tocar directament la fase és el **directe**. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-08 · 🟡 Mitjà**
Com a mínim, quins dispositius ha de tenir **sempre** un quadre elèctric?
- A) Un fusible i un magnetotèrmic.
- B) L'**IGA** i un **diferencial.**
- C) Un diferencial i un limitador de sobretensions.
- D) Un magnetotèrmic per a cada circuit independent.

*Solució:* **B)** — l'**IGA** (Interruptor General Automàtic) és un magnetotèrmic col·locat al principi del quadre que protegeix tota la instal·lació; el **diferencial** protegeix les persones. La resta —més magnetotèrmics per circuit, sobretensions— és habitual però no és el mínim. En indústries els quadres són més complexos, però les funcions i la topologia ramificada són les mateixes. *(§2.3.5 · §2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-09 · 🔴 Avançat**
Què **NO** fan els dispositius contra sobretensions transitòries?
- A) Derivar l'excés de tensió cap a terra.
- B) Protegir de pics causats per maniobres a la xarxa.
- C) Protegir d'un **impacte directe de llamp.**
- D) Avisar amb un indicador visual quan s'han de substituir.

*Solució:* **C)** — protegeixen de pics **molt elevats i molt breus** (mil·lisegons) induïts per llamps o maniobres, però **no d'un impacte directe**: per això calen parallamps específics. Tenen vida limitada i un indicador visual de substitució. Les **permanents**, en canvi, actuen davant increments **sostinguts** i obren el circuit. *(§2.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-10 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre les proteccions elèctriques:
- A) Un magnetotèrmic marcat C25 1P+N té 25 A de corrent nominal i corba C, i en disparar talla només la fase, deixant el neutre connectat.
- B) Quan un fusible actua queda inutilitzat i s'ha de substituir, mentre que el magnetotèrmic és reutilitzable.
- C) El diferencial de 30 mA és l'obligatori als habitatges, i els de 100 o 300 mA es fan servir en indústries i enllumenat públic.
- D) En un quadre hi ha d'haver com a mínim l'IGA i un diferencial, i la xarxa de distribució no porta diferencials.

*Solució:* **A)** — la falsa és la de la desconnexió: **1P+N** vol dir protecció en **un pol** però **desconnexió simultània de fase i neutre**. Les dades de 25 A i corba C sí que són correctes. Les altres són certes: el **fusible** es fon i s'ha de **substituir**, el **magnetotèrmic** es rearma; el diferencial de **30 mA** és l'obligatori als habitatges, i els de **100 o 300 mA**, a indústries i enllumenat públic; i el quadre ha de tenir com a mínim **IGA i diferencial**, mentre que la **xarxa de distribució no porta diferencials**. *(§2.2.5 · §2.3.1 · §2.3.2 · §2.3.3 · §2.3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-11 · 🔴 Avançat**
Què indica la designació C25 1P+N d'un magnetotèrmic?
- A) 25 mA de sensibilitat, corba C i protecció de fase i neutre per separat.
- B) Classe C de 25 kV, apte per a la xarxa de mitja tensió monofàsica.
- C) Corba C, 25 A nominals, un pol protegit i tall simultani de fase i neutre.
- D) Capacitat de 25 A de curtcircuit en un sol pol, sense tallar el neutre.

*Solució:* **C)** — **C25 1P+N** vol dir **25 A de corrent nominal**, **corba C** i protecció en **un pol** amb **desconnexió simultània de fase i neutre**. Els mA són la unitat de la sensibilitat dels **diferencials**, no dels magnetotèrmics. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-12 · 🔴 Avançat**
Per què retirar un fusible sota càrrega és més perillós en corrent continu que en altern?
- A) Perquè en continu el fusible no es fon per efecte Joule.
- B) Perquè en altern el corrent passa per zero i l'arc s'extingeix més fàcilment.
- C) Perquè els fusibles de continu no tenen poder de tall.
- D) Perquè en continu la tensió sempre és més alta que en altern.

*Solució:* **B)** — en retirar un fusible sota càrrega es pot formar un **arc elèctric**, que és **més fàcil d'extingir en AC perquè el corrent passa per zero** i més perillós en **DC** i a tensions elevades. Tots els fusibles es fonen per efecte Joule i tenen poder de tall, siguin d'AC o de DC. *(§2.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-13 · 🔴 Avançat**
Quina sensibilitat de diferencial es fa servir a indústries i enllumenat públic, i per què?
- A) 10 mA, perquè són ambients especialment humits.
- B) 30 mA, perquè és l'únic nivell que protegeix les persones.
- C) 1 A, perquè aquí la protecció és només de les instal·lacions.
- D) 100 o 300 mA, perquè un de 30 mA dispararia massa sovint.

*Solució:* **D)** — a **indústries i enllumenat públic** s'utilitzen diferencials de **100 mA o 300 mA**, perquè un de **30 mA** provocaria **dispars massa freqüents**. Els 30 mA són els obligatoris a habitatges i els 10 mA, per a ambients especialment humits o de risc alt. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-14 · 🔴 Avançat**
Què passa si una carcassa té un defecte d'aïllament i la instal·lació no té una bona presa de terra?
- A) El corrent de defecte és petit i el diferencial no dispara fins que algú toca la carcassa.
- B) El diferencial dispara immediatament, abans que ningú pugui tocar la carcassa.
- C) Salta el magnetotèrmic per curtcircuit i la carcassa queda sense tensió.
- D) La carcassa no es posa en tensió perquè el neutre està connectat a terra al CT.

*Solució:* **A)** — sense bona presa de terra, la carcassa queda en tensió però el **corrent de defecte és molt petit i no fa disparar el diferencial**; quan una **persona la toca**, es converteix en el camí cap a terra i llavors el diferencial actua: hi ha xoc, però **limitat a uns 30 mA durant un instant**. Amb bona presa de terra, en canvi, dispara de seguida. *(§2.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-15 · ⚫ Molt difícil**
La protecció de les persones davant una fuita a terra depèn d'un conjunt d'elements. Quina combinació és la correcta?
- A) Neutre aïllat de terra al transformador, diferencial i presa de terra de les masses.
- B) Neutre connectat a terra, magnetotèrmic i presa de terra de les masses.
- C) Neutre connectat a terra, diferencial i masses aïllades, sense presa de terra.
- D) Neutre connectat a terra, diferencial i presa de terra de les masses.

*Solució:* **D)** — el manual ho diu literalment: **neutre connectat a terra + diferencial + presa de terra de les masses**. El neutre a terra (al CT i als transformadors) dona al corrent de defecte el camí de retorn que el diferencial necessita per detectar la fuita; el **magnetotèrmic** protegeix la instal·lació, no les persones; i sense presa de terra la carcassa queda en tensió sense que el diferencial salti. *(§2.3.3 · §2.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P12-PRO-16 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre els magnetotèrmics:
- A) El mecanisme tèrmic actua davant curtcircuits i el magnètic, davant sobrecàrregues.
- B) L'IGA és un magnetotèrmic al principi del quadre que protegeix tota la instal·lació.
- C) L'antic ICP també limitava la potència; avui ho fa el comptador intel·ligent.
- D) Encara que la palanca estigui bloquejada, la protecció interna actua igualment.

*Solució:* **A)** — és falsa perquè els mecanismes estan intercanviats: el **tèrmic (bimetàl·lic)** actua davant **sobrecàrregues** i el **magnètic (electroimant)**, gairebé instantàniament, davant **curtcircuits**. La resta és literal: l'**IGA** és el magnetotèrmic general, l'**ICP** limitava la potència contractada (ara el comptador intel·ligent) i amb la palanca bloquejada la protecció actua igual. *(§2.3.2)*

> **PAU** — ⬜ pendent · Feedback:

## 6. Aparells de mesura *(§2.4)*

**P12-MES-01 · 🟢 Bàsic**
Què podem concloure si un **detector sense contacte** no pita?
- A) Que segur que no hi ha tensió i podem intervenir.
- B) Que **no es pot assegurar al 100 %** que no n'hi hagi: cal una segona comprovació amb voltímetre.
- C) Que l'aparell està espatllat.
- D) Que la instal·lació és de corrent continu.

*Solució:* **B)** — si un detector sense contacte **no pita**, **no es pot assegurar al 100 %** que no hi hagi tensió: cal una **segona comprovació amb voltímetre**. L'asimetria és la clau: **si pita**, podem estar raonablement segurs que hi ha tensió; **si no pita**, per la posició o la distància pot no haver detectat el camp elèctric. L'absència de senyal **no eximeix** de la segona comprovació. *(§2.4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-MES-02 · 🟡 Mitjà**
Quina és la nostra prioritat en fer servir aparells de mesura en un servei?
- A) Obtenir un valor de tensió el més precís possible.
- B) Documentar la mesura per a l'informe d'intervenció.
- C) **Detectar la presència de tensió** per protegir-nos i **verificar-ne l'absència** per poder actuar.
- D) Comprovar la potència contractada de la instal·lació.

*Solució:* **C)** — el manual ho diu explícitament: *"la nostra prioritat no és fer una mesura acurada, sinó detectar la presència de tensió"*. L'electricitat no es veu, no s'olora i no se sent: els aparells de mesura són el substitut dels sentits. *(§2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P12-MES-03 · 🟡 Mitjà**
Per què el **tornavís buscapols** no ens electrocuta, si el circuit es tanca a través del nostre cos?
- A) Perquè el mànec és dielèctric i aïlla completament.
- B) Perquè funciona amb una bateria interna i no toca el circuit.
- C) Perquè només detecta corrent continu, que és inofensiu.
- D) Perquè porta una **resistència molt gran en sèrie** que limita el corrent a dècimes de mA.

*Solució:* **D)** — perquè porta una **resistència molt gran en sèrie** que limita el corrent a **dècimes de mA**. Prou corrent per encendre el llumet, massa poc perquè el cos el noti. ⚠️ Només està dissenyat per a les tensions usuals de la xarxa (**230 V** entre fase i terra): **fora d'aquest rang no és útil ni segur**. *(§2.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-MES-04 · 🟡 Mitjà**
Què permet fer una **pinça amperimètrica**?
- A) Mesurar la intensitat que circula per un cable **sense necessitat de tallar-lo.**
- B) Mesurar la tensió entre dues fases sense contacte físic.
- C) Detectar fuites de corrent a terra, com un diferencial.
- D) Comprovar la continuïtat només en corrent continu.

*Solució:* **A)** — la **pinça amperimètrica** permet mesurar la intensitat que circula per un cable **sense necessitat de tallar-lo**. S'abraça el cable amb la pinça. La majoria mesuren **corrent altern**; algunes més avançades també DC, cosa útil en fotovoltaica. Solen incorporar també funcions de tester amb les puntes de prova. *(§2.4.5)*

> **PAU** — ⬜ pendent · Feedback:

**P12-MES-05 · 🟡 Mitjà**
Quina diferència hi ha entre un **discriminador de tensió** i un **voltímetre**?
- A) El discriminador no necessita tocar el conductor i el voltímetre sí.
- B) El discriminador només serveix per a corrent continu.
- C) El voltímetre només es pot fer servir en instal·lacions de baixa tensió.
- D) El discriminador indica **al voltant de quins nivells** de voltatge ens trobem; el voltímetre dona un **valor precís.**

*Solució:* **D)** — **tots dos requereixen tocar físicament el conductor** amb les puntes de prova (per això «El discriminador no necessita tocar el conductor i el voltímetre sí» és fals): el que no cal tocar és el **detector sense contacte**. El discriminador ho mostra sobre una escala lluminosa i sol detectar també DC amb polaritat i continuïtat; el **voltímetre o multímetre** dona el valor exacte i incorpora resistència, intensitat, freqüència… Cal seleccionar-hi el tipus de corrent (AC o DC) i un **rang d'escala superior** al que s'espera mesurar. *(§2.4.3 · §2.4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P12-MES-06 · 🔴 Avançat**
Per mesurar amb el multímetre la tensió de les bateries d'un camió, quina escala cal triar?
- A) 20 V DC, que és la més precisa per a bateries.
- B) 500 V AC, que és la de les tensions de xarxa.
- C) 200 V DC, perquè la de 20 V DC es queda curta.
- D) 200 V AC, perquè l'alternador genera altern.

*Solució:* **C)** — cal triar el **tipus de corrent** (bateries = **DC**) i un **rang superior** a la tensió esperada: el manual posa l'exemple de les bateries d'un camió, on es tria **200 V DC** perquè la de **20 V DC es queda curta**. Els 500 V AC són per a tensions de xarxa. *(§2.4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P12-MES-07 · 🔴 Avançat**
Per a quina tensió està dissenyat el tornavís buscapols?
- A) Per a les tensions usuals de la xarxa, 230 V entre fase i terra.
- B) Per a qualsevol tensió de baixa, fins a 1.000 V en altern.
- C) Per a 400 V entre fases, la tensió trifàsica d'ús final.
- D) Per a tensions contínues de bateries de vehicles i de plaques solars.

*Solució:* **A)** — el buscapols només està dissenyat per a les tensions usuals de la xarxa, **230 V entre fase i terra**; **fora d'aquest rang no és útil ni segur**. Funciona perquè una resistència molt gran en sèrie limita el corrent a dècimes de mA. *(§2.4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-MES-08 · ⚫ Molt difícil**
Assenyala la resposta CORRECTA sobre els aparells de mesura:
- A) Si el detector sense contacte no pita, ja es pot treballar: certifica l'absència de tensió.
- B) La pinça amperimètrica mesura la intensitat obrint el circuit i intercalant-s'hi en sèrie.
- C) El discriminador cal posar-lo en contacte amb el conductor, i dona un nivell aproximat.
- D) El buscapols serveix per a qualsevol tensió, gràcies a la gran resistència que porta.

*Solució:* **C)** — el **discriminador de tensió** necessita **tocar el material conductor** amb les puntes de prova i indica **al voltant de quin nivell** de voltatge som (el valor precís el dona el voltímetre). El detector sense contacte, si no pita, **no assegura** l'absència de tensió; la pinça mesura **sense tallar el cable**; i el buscapols només val per a **230 V**. *(§2.4)*

> **PAU** — ⬜ pendent · Feedback:

## 7. Les 5 regles d'or i la protecció personal *(§2.5 · §2.6)*

**P12-SEG-01 · 🟢 Bàsic**
Quina és la **primera** de les 5 regles d'or?
- A) Verificar l'absència de tensió.
- B) **Desconnectar** la font d'alimentació.
- C) Posar a terra i en curtcircuit.
- D) Protegir i senyalitzar la zona de treball.

*Solució:* **B)** — desconnectar **totes** les possibles fonts d'alimentació, amb atenció especial als elements que emmagatzemen energia (**bateries i condensadors**). *(§2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P12-SEG-02 · 🟡 Mitjà**
Quin és l'**ordre correcte** de les 5 regles d'or?
- A) Desconnectar → verificar l'absència de tensió → prevenir la realimentació → senyalitzar → posar a terra.
- B) Prevenir la realimentació → desconnectar → posar a terra → verificar → senyalitzar.
- C) **Desconnectar → prevenir la realimentació → verificar l'absència de tensió → posar a terra i en curtcircuit → protegir i senyalitzar.**
- D) Desconnectar → posar a terra → verificar → prevenir la realimentació → senyalitzar.

*Solució:* **C)** — l'ordre és **desconnectar → prevenir la realimentació → verificar l'absència de tensió → posar a terra i en curtcircuit → protegir i senyalitzar la zona de treball**. L'ordre **no és arbitrari**: no serveix de res verificar l'absència de tensió si abans no s'ha bloquejat la reconnexió, perquè la instal·lació podria tornar a quedar en tensió just després de la comprovació. Només si s'apliquen **les cinc en l'ordre correcte** es considera segura. *(§2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P12-SEG-03 · 🟡 Mitjà**
En verificar l'absència de tensió, on cal comprovar-la?
- A) Només a les fases.
- B) Només entre fase i neutre.
- C) Només respecte a terra.
- D) A **tots els conductors — fases i neutre — i respecte a terra**, havent comprovat abans que l'aparell de mesura funciona.

*Solució:* **D)** — cal comprovar-la a **tots els conductors —fases i neutre— i respecte a terra**, havent comprovat abans que **l'aparell de mesura funciona**. Les dues coses importen: la comprovació ha de ser completa **i** cal validar prèviament l'aparell, perquè un voltímetre avariat dona una falsa absència de tensió que porta directament a l'accident. *(§2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P12-SEG-04 · 🟡 Mitjà**
Quina d'aquestes afirmacions sobre els EPI davant el risc elèctric és correcta?
- A) Els **guants d'intervenció de cuir no són aïllants**, i el casc d'intervenció pesant està certificat com a aïllant **fins a 440 V.**
- B) Els guants de cuir aïllen correctament sempre que estiguin secs.
- C) El casc d'intervenció pesant aïlla fins a 1.000 V.
- D) Les botes d'intervenció no aporten cap resistència addicional.

*Solució:* **A)** — els guants de cuir **no** tenen consideració de dielèctrics, i menys encara mullats: per a treballs amb tensió calen **guants dielèctrics de la classe adequada al voltatge**. Les botes altes de cuir **sí** que tenen sola dielèctrica, que és resistència addicional en el camí del corrent (per això «Les botes d'intervenció no aporten cap resistència addicional» és fals). *(§2.6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-SEG-05 · 🟡 Mitjà**
Per què cal mantenir distàncies de seguretat encara que no arribem a tocar la línia?
- A) Perquè a altes tensions el corrent pot **saltar a través de l'aire** (arc voltaic.)
- B) Perquè el camp magnètic de la línia pot induir corrent al nostre cos.
- C) Perquè la línia podria caure per efecte del vent.
- D) Perquè els aïlladors poden esclatar i projectar fragments.

*Solució:* **A)** — perquè a altes tensions el corrent pot **saltar a través de l'aire** formant un **arc voltaic**: **no sempre cal tocar una línia per electrocutar-se**. Per això la primera acció davant l'electricitat és **evitar el contacte** mantenint-se a distància, després d'avaluar visualment a quina tensió ens enfrontem (tipus de cablejat, entorn, plaques informatives). ⚠️ Cal estar especialment atents als moviments de personal i material: **escales o eines llargues** poden entrar a la zona de perill sense que ningú se n'adoni. *(§2.6.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-SEG-06 · 🔴 Avançat**
Per què no s'ha d'agafar la **perxa de salvament** fora de l'anell de guarda?
- A) Perquè la perxa es pot trencar pel punt de subjecció.
- B) Perquè es **redueixen la distància i la resistència de disseny** de l'eina.
- C) Perquè la perxa perd la certificació dielèctrica.
- D) Perquè el ganxo de l'extrem deixa de funcionar correctament.

*Solució:* **B)** — l'**anell de guarda** delimita fins on es pot agafar el mànec. Agafar-la més enllà escurça el tram aïllant que ens separa de l'element en tensió, que és precisament allò que fa segura l'eina. El principi de fons de tot l'equipament dielèctric és el mateix: **augmentar la resistència en sèrie** del circuit que forma el nostre cos. *(§2.6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-SEG-07 · ⚫ Molt difícil**
Segons les 5 regles d'or, un cop desconnectades totes les fonts i bloquejada qualsevol possible realimentació, quins són els dos passos que vénen a continuació, en aquest ordre?
- A) Posar a terra i en curtcircuit, i després verificar l'absència de tensió.
- B) Verificar l'absència de tensió només en les fases, i després posar a terra i en curtcircuit.
- C) Verificar l'absència de tensió en fases i neutre i respecte a terra, i després posar a terra i en curtcircuit.
- D) Verificar l'absència de tensió en fases i neutre i respecte a terra, i després protegir i senyalitzar la zona de treball.

*Solució:* **C)** — la regla 3 és **verificar l'absència de tensió** en **tots els conductors (fases i neutre) i respecte a terra**, comprovant abans que l'aparell funciona, i la regla 4 és **posar a terra i en curtcircuit**, perquè una realimentació accidental vagi a terra i faci saltar les proteccions. Els paranys: invertir l'ordre (posar a terra sense haver verificat); verificar només les fases, deixant fora el neutre i la terra; i saltar-se la posada a terra per anar directament a **protegir i senyalitzar**, que és la **regla 5**. Les regles només són vàlides si es fan **en l'ordre establert**. *(§2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P12-SEG-08 · 🔴 Avançat**
Fins a quina tensió està certificat com a aïllant el casc d'intervenció pesant?
- A) Fins a 230 V.
- B) Fins a 1.000 V.
- C) Fins a 400 V.
- D) Fins a 440 V.

*Solució:* **D)** — el **casc d'intervenció pesant** està certificat com a aïllant **fins a 440 V**; la **pantalla facial** protegeix cara i ulls d'un arc elèctric i de projeccions de material fos. *(§2.6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-SEG-09 · 🔴 Avançat**
Si hem de manipular elements amb tensió, en què es fonamenta la nostra seguretat segons el manual?
- A) En treballar sempre amb una sola mà per evitar que el corrent passi pel cor.
- B) En augmentar la resistència en sèrie del circuit que forma el nostre cos.
- C) En connectar-nos a terra perquè el corrent marxi pel cable de protecció.
- D) En fer servir eines amb mànec de goma, que tallen el pas del corrent.

*Solució:* **B)** — la seguretat es fonamenta a **augmentar la resistència en sèrie** del circuit que forma el cos (eines, guants, botes, banqueta dielèctrics), respectant les **capacitats dielèctriques**: si la tensió és superior a la dels equips, cal **abstenir-se**. Les eines normals amb mànec de goma **no** són dielèctriques. *(§2.6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-SEG-10 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre l'equipament per treballar a prop d'elements en tensió:
- A) Les eines normals amb mànec de goma o de plàstic no tenen consideració de dielèctriques.
- B) La perxa de salvament s'ha d'agafar per dins del mànec delimitat per l'anell de guarda.
- C) Els guants d'intervenció de cuir són aïllants sempre que estiguin secs.
- D) Les escales colissa i de ganxos de fibra també són dielèctriques i estan certificades.

*Solució:* **C)** — és falsa perquè els **guants d'intervenció de cuir no són aïllants**, i encara menys mullats: per a risc elèctric calen **guants dielèctrics** de la classe adequada a la tensió. La resta és literal: les eines «normals» amb goma no són dielèctriques, la perxa no s'agafa fora de l'**anell de guarda** i les escales de **fibra** són dielèctriques. *(§2.6.2)*

> **PAU** — ⬜ pendent · Feedback:

## 8. Instal·lacions d'aigua *(§3)*

**P12-AIG-01 · 🟢 Bàsic**
Quin és l'ordre dels elements dins de l'armari o arqueta del comptador general?
- A) Comptador → filtre → clau de tall general → vàlvula de retenció → aixeta de prova → clau de sortida.
- B) Clau de tall general → comptador → filtre → clau de sortida → vàlvula de retenció → aixeta de prova.
- C) **Clau de tall general → filtre → comptador → aixeta de prova → vàlvula de retenció → clau de sortida.**
- D) Filtre → clau de tall general → comptador → vàlvula de retenció → clau de sortida → aixeta de prova.

*Solució:* **C)** — la lògica és clara: primer es pot **tallar**, després es **filtra** (per no fer malbé el comptador), després es **mesura**, i al final els elements de comprovació i tancament. La **clau de sortida** permet tallar el subministrament a l'edifici i facilita el muntatge i desmuntatge del comptador. *(§3.1.5)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-02 · 🟡 Mitjà**
Com ha de ser el filtre de la instal·lació general?
- A) **Tipus Y**, amb filtrat de **25–50 micres.**
- B) Tipus U, amb filtrat de 100 micres.
- C) Tipus Y, amb filtrat de 5 micres.
- D) De qualsevol tipus, sempre que la malla sigui inoxidable.

*Solució:* **A)** — el filtre de la instal·lació general ha de ser de **tipus Y** i filtrar entre **25 i 50 micres**; a més, ha de tenir **malla inoxidable**, tractament antibacterià i sistema d'autoneteja, i permetre el manteniment **sense tallar el subministrament**. Va situat **després de la clau general**, preferentment dins l'armari del comptador. Reté les impureses que podrien provocar corrosió. *(§3.1.4)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-03 · 🟡 Mitjà**
Per què en alguns edificis el distribuïdor principal ha de ser **en anell**?
- A) Per reduir la pressió d'entrada a l'edifici.
- B) Per poder **tallar una derivació sense deixar tot l'edifici sense aigua.**
- C) Per evitar el cop d'ariet a les canonades.
- D) Per estalviar metres de canonada.

*Solució:* **B)** — s'exigeix en edificis que han de **garantir el servei** (sanitaris i similars), amb claus de tall a **totes** les derivacions, de manera que una avaria en un punt no obligui a deixar l'edifici sencer sense subministrament. *(§3.1.7)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-04 · 🟡 Mitjà**
Què són les **aigües negres** i les **grises**?
- A) Negres = piques i dutxes · grises = vàters.
- B) Negres = pluvials · grises = residuals.
- C) Negres = les de cobertes i terrasses · grises = les dels vàters.
- D) **Negres = les dels vàters · grises = piques, dutxes, banyeres, cuines, rentadores i rentavaixelles.**

*Solució:* **D)** — i les **pluvials** són les de cobertes, terrasses, patis o carrers. Segons el municipi, les xarxes poden ser **separatives** (una per a negres i grises i una altra per a pluvials), **unitàries** (totes juntes) o només per a negres i grises. *(§3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-05 · 🟡 Mitjà**
Cada quant i com han de ser les sortides de ventilació de les clavegueres?
- A) Cada 100 m, amb una alçada mínima de 5 m.
- B) Cada 250 m, amb alçada de 5 m i diàmetre superior a 20 cm.
- C) Cada 15 m, amb alçada mínima de 9 m.
- D) **Cada 250 m**, amb una **alçada mínima de 9 m** i un **diàmetre inferior a 20 cm.**

*Solució:* **D)** — les sortides de ventilació van **cada 250 m**, amb una **alçada mínima de 9 m** i un **diàmetre inferior a 20 cm**. La ventilació evita l'acumulació de gasos als col·lectors; la diferència de temperatura entre l'interior (més estable) i l'exterior genera corrents d'aire continus. És **imprescindible** en dipòsits de bombeig, entrades a depuradores i dipòsits de llots. Els **15 metres** del distractor «Cada 15 m, amb alçada mínima de 9 m» són la distància entre **registres**, una altra cosa. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-06 · 🟡 Mitjà**
Quins elements inclou l'**escomesa** d'aigua d'un edifici?
- A) Comptador, filtre i vàlvula de retenció.
- B) Clau de tall general, distribuïdor principal i muntants.
- C) **Clau o collet de presa, tub d'escomesa i clau de tall exterior.**
- D) Baixants, arqueta de peu de baixant i col·lector.

*Solució:* **C)** — l'escomesa és la **connexió amb la xarxa exterior**: el **collet de presa** connecta amb la canonada de distribució, el **tub d'escomesa** uneix la presa amb la clau general, i la **clau de tall exterior** ha de ser accessible **des de fora de la propietat**. Els elements del distractor «Comptador, filtre i vàlvula de retenció» són de l'armari del comptador i els de l'opció «Baixants, arqueta de peu de baixant i col·lector», de la xarxa de sanejament. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-07 · 🟡 Mitjà**
Quins tres elements ha d'incloure la **base** d'un muntant o ascendent?
- A) Comptador divisionari, filtre i clau de sortida.
- B) **Vàlvula de retenció, clau de tall de manteniment i clau de pas amb aixeta o tap de buidatge.**
- C) Purgador automàtic, manòmetre i clau de pas.
- D) Clau de tall general, filtre i comptador.

*Solució:* **B)** — la **base** d'un muntant ha d'incloure **vàlvula de retenció**, **clau de tall de manteniment** i **clau de pas amb aixeta o tap de buidatge**. A la **base**, aquests tres. A la **part superior** és on s'instal·len els dispositius de **purga** automàtics o manuals (per això «Purgador automàtic, manòmetre i clau de pas» barreja les dues posicions). Els muntants han d'anar en recintes o buits accessibles, compartits només amb altres instal·lacions d'aigua. *(§3.1.8)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-08 · 🟡 Mitjà**
Què han de tenir **tots** els aparells de la instal·lació particular (aixetes, dipòsits, escalfadors, calderes)?
- A) Un filtre propi de 25–50 micres.
- B) Una vàlvula de retenció pròpia.
- C) Un comptador divisionari individual.
- D) Una **clau de tall individual.**

*Solució:* **D)** — tots els aparells de la instal·lació particular han de tenir **clau de tall individual**, perquè es pugui aïllar cada aparell sense deixar l'habitatge sencer sense aigua. La instal·lació particular és la part final dins de cada habitatge: clau de pas interior, derivacions d'aigua freda i calenta amb claus pròpies, conduccions fins als punts de consum i aquesta clau per aparell. Els **comptadors divisionaris** van en **zones comunes**, amb una clau de tall davant i una **vàlvula de retenció** després. *(§3.1.9 · §3.1.10)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-09 · 🔴 Avançat**
Com han d'anar els col·lectors soterrats respecte de la xarxa d'aigua potable?
- A) **Sempre per sota**, i amb un pendent mínim del **2 %.**
- B) Sempre per sobre, amb un pendent mínim del 2 %.
- C) Al mateix nivell, separats un mínim de 20 cm.
- D) És indiferent, sempre que vagin embeinats.

*Solució:* **A)** — el sanejament va **sempre per sota** de la potable, perquè una fuita del col·lector no pugui contaminar l'aigua de consum. Altres xifres del mateix apartat: **registres cada 15 m**, arqueta de peu de baixant **no sifònica**, i a les **arquetes** només un col·lector per cara amb angle entrada-sortida **superior a 90°**. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-10 · 🔴 Avançat**
Quina condició ha de complir el traçat entre dos pous de registre de la xarxa de clavegueram?
- A) Ha de fer una corba suau per frenar l'aigua.
- B) Ha de tenir un sifó per evitar males olors.
- C) Ha de ser recte en planta, i en alçat pot canviar de pendent.
- D) Ha de ser recte tant en planta com en alçat.

*Solució:* **D)** — entre cada dos pous l'alineació ha de ser **forçosament recta tant en planta com en alçat**, i cal un **pou de registre en els canvis de pendent**: les corbes dificulten la neteja. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-11 · 🔴 Avançat**
Quin pendent mínim han de tenir els col·lectors soterrats i cada quant cal preveure registres?
- A) Un pendent mínim del 2 % i registres cada 15 metres.
- B) Un pendent mínim de l'1 % i registres cada 250 metres.
- C) Un pendent mínim del 5 % i registres a cada arqueta.
- D) Un pendent mínim del 2 % i registres cada 50 metres.

*Solució:* **A)** — els col·lectors soterrats van **sempre per sota de la xarxa d'aigua potable**, amb un **pendent mínim del 2 %**, i cal **registres cada 15 metres**. Els **250 m** són la distància entre sortides de ventilació de les clavegueres. *(§3.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-AIG-12 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre l'ordre dels elements de la instal·lació d'aigua d'un edifici:
- A) A l'armari del comptador general, el filtre va després de la clau de tall general.
- B) Davant de cada comptador divisionari hi ha una vàlvula de retenció, i després una clau de tall.
- C) A la base de cada muntant hi va una vàlvula de retenció, una clau de tall i una de buidatge.
- D) A l'armari del comptador general, la vàlvula de retenció va abans de la clau de sortida.

*Solució:* **B)** — és falsa perquè l'ordre està invertit: **davant** de cada comptador divisionari hi ha d'haver una **clau de tall**, i **després** una **vàlvula de retenció**. A l'armari general l'ordre és clau general → **filtre** → comptador → aixeta de prova → **vàlvula de retenció** → clau de sortida; i la base del muntant porta vàlvula de retenció, clau de tall de manteniment i clau de pas amb buidatge. *(§3.1.5 · §3.1.8 · §3.1.9)*

> **PAU** — ⬜ pendent · Feedback:

## 9. Instal·lacions de gas *(§4)*

**P12-GAS-01 · 🟢 Bàsic**
De què està format majoritàriament el gas natural?
- A) Propà, en un 90 %.
- B) **Metà, en un 90–95 %.**
- C) Butà, en un 90 %.
- D) Hidrogen, en un 50 %.

*Solució:* **B)** — el gas natural és **metà en un 90–95 %**, i pot contenir petites quantitats de nitrogen, CO₂ i altres gasos segons l'origen. El **propà** i el **butà** són els **GLP**, que es distribueixen en estat **líquid** en bombones o dipòsits i **no canalitzats**, i l'**hidrogen** no forma part de la composició del gas natural. *(§4.1 · §4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-02 · 🟢 Bàsic**
Quina càrrega de butà conté la bombona domèstica **UD-125**?
- A) 6 kg.
- B) 25 kg.
- C) 11 kg.
- D) **12,5 kg.**

*Solució:* **D)** — la bombona domèstica **UD-125** conté **12,5 kg** de butà —d'aquí el «125» de la sigla—, i la UD-125 és la bombona d'ús domèstic. Els tres elements principals de la instal·lació de gas butà són la **bombona**, el **regulador de pressió** (que dona pressió baixa i constant, i porta clau de pas incorporada) i el **tub flexible** homologat. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-03 · 🟡 Mitjà**
Quina afirmació sobre el gas natural és correcta?
- A) **No és tòxic i és inodor** — se li afegeix un odoritzant per detectar fuites —, però pot causar **asfíxia si desplaça l'oxigen.**
- B) És tòxic per inhalació directa, fins i tot en petites concentracions.
- C) Té una olor característica pròpia que permet detectar-lo.
- D) És més dens que l'aire i s'acumula arran de terra.

*Solució:* **A)** — les dues meitats importen: **no és tòxic**, però **asfixia** desplaçant l'oxigen. I és **menys dens que l'aire** (per això «És més dens que l'aire i s'acumula arran de terra» és fals): en una fuita tendeix a **pujar** i acumular-se a la part alta del recinte. *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-04 · 🟡 Mitjà**
A quina pressió opera la **xarxa bàsica** de gas natural?
- A) Entre 16 i 4 bars.
- B) **Superior a 16 bars.**
- C) Fins a 4 bars.
- D) 0,4 bars.

*Solució:* **B)** — l'escala completa, de més a menys: **xarxa bàsica** (transport primari i plantes de regasificació de GNL) **> 16 bars** → **transport secundari** **16–4 bars** → **distribució** fins a **4 bars** en trams principals. *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-05 · 🟡 Mitjà**
Quina pressió màxima pot arribar a l'usuari final?
- A) 4 bars.
- B) 16 bars.
- C) **0,4 bars.**
- D) 0,05 bars.

*Solució:* **C)** — la **distribució** pot operar fins a 4 bars en trams principals, però la pressió que **arriba als usuaris finals ha de ser ≤ 0,4 bars**. Els **0,05 bars** del distractor «0,05 bars» són la pressió aproximada a la qual es fa el **consum domèstic**, que és un pas més enllà (després del regulador). *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-06 · 🟡 Mitjà**
Quin d'aquests materials **no es pot instal·lar a l'interior dels edificis**?
- A) El coure.
- B) L'acer.
- C) L'acer galvanitzat.
- D) **El polietilè.**

*Solució:* **D)** — el **polietilè** és lleuger i flexible i s'usa en distribució fins a 4 bar, però **no a l'interior d'edificis**. A dins, el més habitual és el **coure** (fàcil de manipular, per a baixa pressió). L'**acer** és de xarxes de transport i distribució de mitjana o alta pressió, i el **galvanitzat** està en desús però encara present en instal·lacions antigues i circuits de GLP. *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-07 · 🟡 Mitjà**
Quina longitud màxima pot tenir el tub flexible que connecta un aparell mòbil?
- A) **1,5 metres.**
- B) 3 metres.
- C) 1 metre.
- D) No té límit si és homologat.

*Solució:* **A)** — el tub flexible d'un aparell mòbil pot tenir com a màxim **1,5 metres**, i han de ser **tubs flexibles de seguretat**, amb **autotall** en cas de despreniment. Recorda també que les canonades que travessen espais tancats (cel ras, parets, murs) han d'anar **embeinades dins un tub d'acer**. *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-08 · 🟡 Mitjà**
Què caracteritza un aparell gasodomèstic de **circuit estanc**?
- A) Que capta l'aire per a la combustió de l'ambient del recinte on està instal·lat.
- B) Que no necessita cap tipus de conducte d'evacuació.
- C) Que funciona sense cremador, per resistència elèctrica.
- D) Que el **circuit de combustió és hermètic respecte al local**: ni l'aire d'entrada ni els fums de sortida es barregen amb l'ambient interior.

*Solució:* **D)** — el **circuit estanc** té el **circuit de combustió hermètic respecte al local**: ni l'aire d'entrada ni els fums de sortida es barregen amb l'aire de l'estança, cosa que millora la seguretat i l'eficiència. Agafar l'aire del propi recinte i expulsar-hi els fums és el **circuit obert** —cuines de gas, estufes mòbils—, que per això **requereix ventilació adequada** del local. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-09 · 🔴 Avançat**
En quins aparells és obligatori el conducte d'evacuació dels gasos de combustió?
- A) En tots els aparells de gas, sense excepció.
- B) Només a les cuines de gas.
- C) **En escalfadors, calderes i en qualsevol aparell de gas de potència igual o superior a 4,7 kW.**
- D) Només si l'aparell és de circuit estanc.

*Solució:* **C)** — el llindar és **4,7 kW**. La contrapartida de tot aparell que crema gas en un local és la ventilació: les **reixetes** garanteixen la combustió correcta i eviten la formació de **monòxid de carboni (CO)**, altament tòxic — juntament amb l'explosió i l'incendi, un dels tres grans riscos d'una instal·lació de gas. *(§4.2.1 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-10 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre les instal·lacions de gas:
- A) La xarxa de distribució pot operar fins a 4 bar en trams principals, i el consum domèstic es fa a uns 0,4 bar.
- B) El polietilè és el material més habitual en les instal·lacions interiors domèstiques, perquè és lleuger i flexible.
- C) La xarxa de transport secundari treballa entre 4 i 16 bar, i la pressió que arriba als usuaris finals ha de ser igual o inferior a 0,4 bar.
- D) Els conductes d'evacuació són obligatoris a partir de 4,7 kW, i les cuines de gas són aparells de circuit estanc.

*Solució:* **C)** — el **transport secundari** va **entre 16 i 4 bar**, i la pressió que arriba als **usuaris finals** ha de ser **≤ 0,4 bar**. Els paranys: la distribució sí que pot arribar a **4 bar**, però el **consum domèstic** es fa a uns **0,05 bar**, no a 0,4 (aquest és el límit d'arribada); el **polietilè no es pot instal·lar a l'interior d'edificis**, i l'habitual a dins és el **coure**; i els conductes sí que són obligatoris a partir de **4,7 kW**, però les **cuines** de gas són de **circuit obert** (agafen l'aire del local). *(§4.2 · §4.2.1 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-11 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre les pressions de la xarxa de gas natural:
- A) La xarxa bàsica de transport primari treballa per sobre dels 16 bars.
- B) La xarxa de transport secundari treballa entre 16 i 4 bars.
- C) La xarxa de distribució pot arribar a l'usuari final fins a 4 bars.
- D) El consum domèstic es fa a uns 0,05 bars.

*Solució:* **C)** — és falsa perquè, encara que la distribució pot operar fins a **4 bars** als trams principals, la pressió que arriba a l'**usuari final** ha de ser **inferior o igual a 0,4 bars**. La resta són les xifres del manual: xarxa bàsica **> 16 bars**, transport secundari **16–4 bars** i consum domèstic **≈ 0,05 bars**. *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P12-GAS-12 · ⚫ Molt difícil**
Quina combinació de clau de gas i grau d'accessibilitat és correcta?
- A) Clau d'usuari: grau 1 per a l'usuari; clau d'escomesa: grau 3 des de zona privada.
- B) Clau d'escomesa: grau 1 o 2 des de zona pública; clau de connexió d'aparell: grau 1.
- C) Clau d'edifici: grau 1 des de l'interior; clau de muntant col·lectiu: grau 1 o 2.
- D) Clau de connexió d'aparell: grau 3 per a l'usuari; clau d'escomesa: grau 1 o 2 des de zona pública.

*Solució:* **B)** — la **clau d'escomesa** ha de tenir accessibilitat de **grau 1 o 2 des de zona pública** (per a la subministradora i els serveis d'emergència) i la **clau de connexió d'aparell**, **grau 1** per a l'usuari. La clau d'usuari és de **grau 2** per a la subministradora, la d'edifici sol ser de **grau 2 o 3** i accionable des de l'exterior, i la de muntant col·lectiu, de **grau 2 o 3**. *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:
