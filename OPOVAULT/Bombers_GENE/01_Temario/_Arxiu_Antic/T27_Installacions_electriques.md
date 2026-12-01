---
tema_numero: 27
bloc: 8
titol: Instal·lacions elèctriques
font: Bases oficials 2025 (DOGC) · REBT (RD 842/2002) i les seves ITC-BT — text consolidat BOE, edició 03/09/2025 · CTE DB-SUA-8 · coneixement tècnic
plantilla: "[[plantilla-tema]]"
estat: revisat   # esborrany | revisat | complet
tags: [temari, bloc-8]
---

# T27 — Instal·lacions elèctriques

> **Font:** estructura segons les **bases oficials 2025** (DOGC). Contingut redactat de nou
> a partir del **Reglament electrotècnic de baixa tensió** (**REBT**, RD 842/2002) i les
> seves 52 instruccions tècniques complementàries (**ITC-BT**) — **text consolidat del BOE,
> edició del 3 de setembre de 2025** (`00_Raw/Annexos/REBT.pdf`) — i del **CTE DB-SUA-8**.
> Redacció pròpia.

> **Abast:** aquesta nota cobreix la **instal·lació**: xarxes, esquemes, dispositius de
> protecció i circuits. La **magnitud i el fenomen elèctric** (tensió, intensitat, llei
> d'Ohm, efectes del corrent sobre el cos) viuen a [[T13_Electricitat|T13 — Electricitat]];
> el **component i l'equip** (bateries, comptadors, **centre de transformació**, mecanismes
> d'accionament), a [[T26_Components_electrics|T26 — Components elèctrics]].

## Índex

**Bloc 1 — El recorregut de l'electricitat: de la central a l'edifici**

1. [[#1. Generació, transport i distribució|Generació, transport i distribució]]
    - 1.1. Les quatre etapes
    - 1.2. Subestacions
2. [[#2. La xarxa de baixa tensió|La xarxa de baixa tensió]]
    - 2.1. Configuració i repartiment entre fases
    - 2.2. Línies aèries i subterrànies
3. [[#3. Esquemes de connexió a terra: TT, TN i IT|Esquemes de connexió a terra: TT, TN i IT]]

**Bloc 2 — L'edifici: de l'escomesa al quadre**

4. [[#4. El REBT i els graus d'electrificació|El REBT i els graus d'electrificació]]
    - 4.1. Àmbit i tensions
    - 4.2. Graus d'electrificació
5. [[#5. Escomesa i instal·lacions d'enllaç|Escomesa i instal·lacions d'enllaç]]
    - 5.1. Escomesa
    - 5.2. CGP i CPM
    - 5.3. LGA, centralització de comptadors i derivació individual
6. [[#6. El quadre de comandament i protecció|El quadre de comandament i protecció]]

**Bloc 3 — L'habitatge: circuits, proteccions i terra**

7. [[#7. Instal·lacions interiors: circuits i conductors|Instal·lacions interiors: circuits i conductors]]
    - 7.1. Els circuits C1–C13
    - 7.2. Conductors: seccions i colors
8. [[#8. Protecció de la instal·lació i de les persones|Protecció de la instal·lació i de les persones]]
    - 8.1. Sobreintensitats: sobrecàrrega i curtcircuit
    - 8.2. Sobretensions
    - 8.3. Contactes directes i indirectes
9. [[#9. Preses de terra i parallamps|Preses de terra i parallamps]]
10. [[#10. Annex: les 52 ITC-BT del REBT|Annex: les 52 ITC-BT del REBT]]
11. [[#11. Vocabulari|Vocabulari]]

---

# Bloc 1 — El recorregut de l'electricitat: de la central a l'edifici

## 1. Generació, transport i distribució

### 1.1. Les quatre etapes

```
Generació → Transport (AT) → Distribució (MT/BT) → Instal·lació de l'usuari
```

1. **Generació** — centrals amb alternadors. Segons quan produeixen: de **base**
   (contínua: nuclear, tèrmica), d'**hora punta**, **reversibles o de bombeig**
   (hidràuliques, que igualen consum i producció) i de **reserva**.
2. **Transport** — s'**eleva** la tensió per transportar-la lluny amb poques pèrdues, i es
   porta per la xarxa d'**alta tensió**.
3. **Distribució** — es va **reduint** la tensió fins al **centre de transformació (CT)**,
   que la deixa en baixa tensió ([[T26_Components_electrics|T26]]).
4. **Instal·lació de l'usuari** — el consum final.

> **Per què s'eleva la tensió per transportar:** a igual potència, `P = V · I`, si puges la
> tensió baixa la intensitat; i les pèrdues per efecte Joule van amb el **quadrat** de la
> intensitat (`P_pèrdues = I² · R`). Menys intensitat, molt menys pèrdua.

**Els nivells de tensió, en volts:**

| Nivell | Tensió | D'on surt |
|---|---|---|
| **Molt baixa tensió (MBT)** | ≤ **50 V** en CA · ≤ **75 V** en CC | **REBT, ITC-BT-36** (MBTS / MBTP) |
| **Baixa tensió (BT)** | ≤ **1.000 V** en CA · ≤ **1.500 V** en CC | **REBT, art. 2** |
| **Mitjana tensió (MT)** | de **1 kV a 36 kV** | ⚠️ Terme d'ús comercial: **no** és una categoria del REBT |
| **Alta tensió (AT)** | **> 1.000 V** (per damunt de la BT) | Reglament de línies d'**alta tensió** (fora del REBT) |

> [!warning] Precisió
> El **REBT només defineix la baixa tensió** (art. 2: ≤ 1.000 V CA / ≤ 1.500 V CC). Tot el
> que hi ha per sobre d'**1 kV** és **alta tensió** segons la seva pròpia reglamentació.
> La «**mitjana tensió**» és una etiqueta del sector per al tram de distribució
> (típicament 1–36 kV); **no la busquis al REBT**.

### 1.2. Subestacions

Qui puja i baixa la tensió és el **transformador**: una màquina estàtica que aprofita la
**inducció electromagnètica** entre dos debanats. En un transformador ideal es compleix

```
V₁ / V₂ = N₁ / N₂          (i, com que la potència es conserva,  V₁·I₁ ≈ V₂·I₂)
```

de manera que **pujar tensió és baixar intensitat**, i a l'inrevés. El transformador com a
**màquina** es tracta a [[T26_Components_electrics|T26 — Components elèctrics]], juntament
amb el **centre de transformació**.

Segons la seva **funcionalitat**, les tres tipologies principals de subestació són:

| Subestació | Què fa |
|---|---|
| **Elevadora** | Puja la tensió a la sortida de la central, per al transport |
| **Reductora** | Baixa la tensió en arribar a la zona de consum |
| **De distribució** | Reparteix l'energia entre les diferents línies de sortida |

> [!tip] Clau d'examen
> Les **tres tipologies principals segons la funcionalitat** són **elevadores, reductores i
> de distribució** (`81/24#81`). El distractor col·loca «de maniobra» al lloc de
> «reductores»: la de maniobra existeix, però no entra a les **tres principals**.

---

## 2. La xarxa de baixa tensió

### 2.1. Configuració i repartiment entre fases

- Configuració **radial**, **ramificada** o **en anell**. Porta l'energia del **CT** fins
  als usuaris a través de les **escomeses**.
- El **neutre** es connecta a terra al CT i, de manera repartida, al llarg de la línia.
- La distribució és **trifàsica**: tres fases + neutre. Els abonats monofàsics es reparteixen
  entre les tres fases.

> [!tip] Clau d'examen
> El **repartiment del consum entre les tres fases** té per objectiu **subministrar als
> abonats buscant l'equilibri dels consums de cada fase** (`81/25#61`). Un desequilibri fa
> circular corrent pel neutre, escalfa la línia i desajusta les tensions. No té res a veure
> amb la tarifa nocturna, ni amb els panells, ni amb el tipus de comptador.

### 2.2. Línies aèries i subterrànies

| | Aèries (**ITC-BT-06/07**) | Subterrànies (**ITC-BT-07**) |
|---|---|---|
| On | Densitat de població mitjana i baixa | Grans ciutats |
| Profunditat / alçada | Vegeu la clau d'examen | **≥ 0,60 m** sota **vorera** · **≥ 0,80 m** sota **calçada** |
| Protecció | Aïlladors | Llit de sorra, cinta de senyalització, protecció mecànica |

> [!tip] Clau d'examen
> - Un circuit de **baixa tensió soterrat en vorera** no es troba, amb caràcter general, a
>   una profunditat **inferior a 60 cm** (`81/21#49`). Els altres distractors són falsos:
>   l'aïllament exterior **no** és vermell i el **neutre no** es distingeix per tenir més
>   secció.
> - En **encreuaments i paral·lelismes amb carreteres i ferrocarrils sense electrificar**,
>   l'**alçada mínima del conductor més baix**, en condicions de **fletxa més desfavorable**,
>   és de **6 metres** (`81/24#9`, ITC-BT-06).

---

## 3. Esquemes de connexió a terra: TT, TN i IT

> **ITC-BT-08** — *Sistemes de connexió del neutre i de les masses en xarxes de distribució
> d'energia elèctrica.*

El REBT defineix **tres esquemes de distribució**, i el criteri que els classifica és el
**tipus de posada a terra**. S'anomenen amb **dues lletres**:

| Lletra | Què indica |
|---|---|
| **1a lletra** | Situació de l'**alimentació** (el neutre del transformador) respecte de **terra**: **T** = connectat directament a terra · **I** = **aïllat** de terra (o per impedància) |
| **2a lletra** | Situació de les **masses** de la instal·lació: **T** = connectades directament a **terra** · **N** = connectades al **neutre** de la instal·lació |

| Esquema | Alimentació | Masses | Ús típic |
|---|---|---|---|
| **TT** | A terra | A terra **pròpia** | El de les **xarxes de distribució pública** i els habitatges |
| **TN** | A terra | Al **neutre** (TN-S, TN-C, TN-C-S) | Indústria amb transformador propi |
| **IT** | **Aïllada** | A terra | Quiròfans, instal·lacions on no es pot tallar el servei |

> [!tip] Clau d'examen
> Els esquemes **TN, TT i IT** es categoritzen **pel tipus de posada a terra** (`81/19.1#89`).
> No pel voltatge, ni pel diàmetre dels conductors, ni per l'ús de la instal·lació.

---

# Bloc 2 — L'edifici: de l'escomesa al quadre

## 4. El REBT i els graus d'electrificació

### 4.1. Àmbit i tensions

- **REBT: RD 842/2002.** S'aplica a la **baixa tensió**: **≤ 1.000 V** en corrent altern i
  **≤ 1.500 V** en corrent continu.
- Tensions de la xarxa de distribució, sistema trifàsic de 4 conductors:
  **230 V** entre **fase i neutre** · **400 V** entre **dues fases** · **50 Hz**.

> [!tip] Clau d'examen
> Un **endoll trifàsic de 400 V amb quatre pols** porta **3 fases + terra**: **no té
> neutre**. Per tant **no** se'n poden treure 230 V monofàsics (`81/23#43`). Amb **cinc
> pols** (3 fases + neutre + terra) sí que se'n podrien treure. I entre **dues fases** no
> hi ha 230 V, n'hi ha **400 V**.

### 4.2. Graus d'electrificació

> **ITC-BT-10** (*previsió de càrregues*) i **ITC-BT-25** (*nombre de circuits*).

La **potència prevista** determina la **intensitat nominal de l'IGA**:

| Potència (a 230 V) | IGA | Grau |
|---|---|---|
| 5.750 W | **25 A** | **Bàsica** |
| **7.360 W** | **32 A** | **Bàsica** |
| 9.200 W | 40 A | **Elevada** |
| 11.500 W | 50 A | Elevada |
| 14.490 W | 63 A | Elevada |

- **Bàsica:** cobreix els electrodomèstics primaris.
- **Elevada:** habitatges amb calefacció/aire condicionat elèctrics, vehicle elèctric, o
  superfície gran.

> [!tip] Clau d'examen
> Un habitatge de **7.360 W** és **electrificació bàsica** i li correspon un IGA de
> **32 A** (`81/21#98`). Fixa't que la relació és simplement `I = P / V` → 7.360 / 230 = 32.

---

## 5. Escomesa i instal·lacions d'enllaç

L'ordre físic, de la xarxa fins al teu quadre:

```
Xarxa → ESCOMESA → CGP → LGA → Centralització de comptadors → Derivació individual → Quadre (DGCP)
        └ (1 o 2 usuaris: CPM, que fa de CGP + comptador, i no hi ha LGA)
```

### 5.1. Escomesa

> **ITC-BT-11** — *Xarxes de distribució d'energia elèctrica. **Escomeses**.*

- Part de la xarxa de distribució que **alimenta la CGP**. És **propietat de l'empresa
  distribuïdora**. Pot ser aèria, subterrània o mixta.

> [!warning] Parany molt freqüent
> L'**escomesa (connexió de servei) NO forma part de les instal·lacions d'enllaç**
> (`81/24#58`). Les **instal·lacions d'enllaç** (ITC-BT-12) van **des de la CGP fins als
> dispositius generals de comandament i protecció**, i les formen: **CGP · LGA ·
> centralització de comptadors · derivació individual · ICP i DGCP**.

### 5.2. CGP i CPM

> **ITC-BT-13** — *Instal·lacions d'enllaç. **Caixes generals de protecció**.*

**Caixa General de Protecció (CGP)**

- Allotja els **fusibles** (tallacircuits) que **protegeixen la línia general d'alimentació**.
- Marca el **límit de propietat** entre la companyia i l'usuari.
- Se situa **a la façana exterior** de l'edifici, en un lloc d'**accés lliure i permanent**.

> [!tip] Clau d'examen
> - Dins la CGP hi ha **fusibles per a tots els conductors de fase** — i **cap fusible per
>   al conductor de terra ni per al neutre** (`81/21#7`). El neutre hi passa per una
>   **barra o borna**.
> - Per tallar el corrent a la CGP es treuen **només els fusibles** (`81/23#9`). **Mai la
>   barra del neutre**: obrir el neutre no talla el circuit i deixa la instal·lació en
>   tensió perillosa.
> - Si un incendi impedeix accedir a la **CPM**, el lloc alternatiu per desconnectar és la
>   **CGP** (`81/19.2#54`) — no l'ICP, ni l'IGA, ni els PIA, que són **aigües avall**.

**Caixa de Protecció i Mesura (CPM)**

- Per a **un o dos usuaris**: reuneix en un sol conjunt la **CGP i el comptador**. En aquest
  cas **no hi ha LGA**.

### 5.3. LGA, centralització de comptadors i derivació individual

| Element | ITC-BT | Què és |
|---|---|---|
| **LGA** (Línia General d'Alimentació) | **14** | Enllaça la **CGP** amb la **centralització de comptadors**. Tres fases + neutre + protecció |
| **Derivació individual (DI)** | **15** | Des del **fusible de seguretat** fins al quadre de l'usuari. Un per usuari |
| **Centralització de comptadors (CC)** | **16** | On es concentren els comptadors de l'edifici. Hi ha l'**IGM** (interruptor general de maniobra) i, a l'**embarrat**, els **fusibles de seguretat** |

> [!tip] Clau d'examen
> - Els **fusibles que protegeixen la derivació individual** estan **a l'embarrat, just
>   ABANS de cada comptador** (`81/19.1#62`) — no després, ni dins del comptador.
> - Per tant, en una instal·lació d'enllaç amb centralització, el **comptador** es troba
>   **entre el fusible de seguretat i l'ICP** (`81/23#86`). És la mateixa idea, preguntada
>   del revés.

---

## 6. El quadre de comandament i protecció

> **ITC-BT-17** — *Instal·lacions d'enllaç. **Dispositius generals i individuals de
> comandament i protecció. Interruptor de control de potència**.* Les característiques de
> l'IGA i de l'ID, a **ITC-BT-25 §2.1**.

El **quadre** (DGCP) **distribueix l'electricitat, protegeix els circuits i incorpora la
connexió a terra** (`81/24#3`). Se situa a **1,4–2 m** del terra en habitatges, i **no** es
pot posar en **banys ni dormitoris** (els locals amb banyera o dutxa tenen prescripcions
pròpies: **ITC-BT-27**).

**Ordre dels dispositius, de dalt a baix:**

```
Comptador → ICP → IGA → (PCS) → ID → PIA (un per circuit)
```

| Dispositiu | De què protegeix |
|---|---|
| **ICP** — Interruptor de Control de Potència | Limita la instal·lació a la **potència contractada**. Precintat; avui, integrat al comptador de telegestió |
| **IGA** — Interruptor General Automàtic | **Magnetotèrmic omnipolar**: protegeix **tota** la instal·lació de **sobrecàrregues i curtcircuits**. Mínim **25 A** |
| **PCS** — Protector Contra Sobretensions | **Transitòries** (llamp, maniobres) i **permanents** (p. ex. **fallada del neutre**) |
| **ID** — Interruptor Diferencial | Protegeix **les persones**: obre en detectar un **corrent de fuita a terra**. En ús domèstic, **30 mA** |
| **PIA** — Petit Interruptor Automàtic | Magnetotèrmic que protegeix **cada circuit interior** de sobrecàrregues i curtcircuits |

- El **diferencial** va **abans** dels PIA, i s'ha de posar **com a mínim un ID per cada
  cinc circuits** instal·lats (ITC-BT-25 §2.3). També és vàlid posar **un ID per circuit**,
  prescindint del general, si tots queden protegits.
- El **botó de test** de l'ID provoca a propòsit un **corrent diferencial entre fase i
  neutre**, per comprovar que dispara.
- El circuit **C13** (recàrrega del vehicle elèctric) porta un **diferencial exclusiu**.

**Quin ha de tenir més amperatge, l'ID o l'IGA?** El REBT ho diu sense marge (ITC-BT-25 §2.1):

```
I_assignada(ID)  ≥  I_assignada(IGA)  ≥  25 A
```

- L'**IGA** té una intensitat nominal **mínima de 25 A**.
- Els **interruptors diferencials** han de tenir una **intensitat assignada superior o igual
  a la de l'interruptor general**, i una intensitat diferencial-residual **màxima de 30 mA**.

> [!warning] No confondre dues intensitats de l'ID
> L'ID té **dos** valors i mesuren coses diferents:
> - La **intensitat assignada** (p. ex. 40 A) = quant corrent de servei aguanta sense
>   cremar-se → ha de ser **≥ la de l'IGA**.
> - La **intensitat diferencial-residual** (**30 mA**) = la fuita a partir de la qual dispara
>   → protegeix les persones.
>
> L'ID **no** protegeix de sobrecàrregues: per això no es «dimensiona» com un magnetotèrmic,
> sinó que simplement **no pot ser el coll d'ampolla** de la instal·lació.

**L'IGA i l'ICP són dispositius diferents.** El REBT ho subratlla: l'interruptor general
automàtic és **independent** de l'interruptor de control de potència i **no pot ser
substituït per aquest**.

> [!tip] Clau d'examen
> - L'**interruptor diferencial** protegeix **contra contactes directes o indirectes amb
>   parts actives de la instal·lació amb derivació a terra** (`81/19.2#85`). **No** protegeix
>   de curtcircuits ni de sobrecàrregues: això és feina de l'**IGA i els PIA**.
> - **Afirmació FALSA típica:** *«el diferencial es troba preferentment sobre les façanes
>   exteriors, en llocs d'accés lliure i permanent»* (`81/21#57`). Això és la **CGP**.
> - La **intensitat diferencial-residual màxima** d'un ID domèstic és **30 mA = 0,03 A**
>   (`81/24#54`). Compte amb els distractors **30 A** (mil vegades més!) i **300 mA**.
> - Per protegir un aparell d'una **fallada del conductor neutre** cal un **dispositiu de
>   protecció contra sobretensions** (`81/21#42`): si el neutre s'obre, la tensió de fase
>   se'n va per sobre dels 230 V. No hi serveix ni el diferencial ni cap fusible.
> - És **obligat** el protector contra **sobretensions transitòries** al quadre?
>   **Només en alguns casos la norma ho exigeix** (`81/19.1#27`).

---

# Bloc 3 — L'habitatge: circuits, proteccions i terra

## 7. Instal·lacions interiors: circuits i conductors

### 7.1. Els circuits C1–C13

> **ITC-BT-25** — *Instal·lacions interiors en habitatges. **Nombre de circuits i
> característiques**.* El C11 remet a **ITC-BT-51** (automatització) i el C13, a
> **ITC-BT-52** (recàrrega del vehicle elèctric).

Cada circuit surt del seu **PIA**. La taula és la **Taula 1 de l'ITC-BT-25**:

| Circuit | Ús | PIA | Secció | Punts màx. | Tub |
|---|---|---|---|---|---|
| **Electrificació BÀSICA** | | | | | |
| **C1** | **Il·luminació** | **10 A** | **1,5 mm²** | **30** | 16 mm |
| **C2** | Preses d'ús general **i frigorífic** | **16 A** | **2,5 mm²** | **20** | 20 mm |
| **C3** | **Cuina i forn** | **25 A** | **6 mm²** | 2 | 25 mm |
| **C4** | Rentadora, rentavaixelles i termo elèctric | **20 A** | **4 mm²** | 3 | 20 mm |
| **C5** | Preses de **bany** i **cuina** (auxiliars) | **16 A** | **2,5 mm²** | 6 | 20 mm |
| **Electrificació ELEVADA** *(a més dels anteriors)* | | | | | |
| **C6** | Addicional del tipus **C1**, per cada **30 punts de llum** | 10 A | 1,5 mm² | 30 | 16 mm |
| **C7** | Addicional del tipus **C2**, per cada **20 preses** o si la superfície > **160 m²** | 16 A | 2,5 mm² | 20 | 20 mm |
| **C8** | **Calefacció** elèctrica | **25 A** | **6 mm²** | — | 25 mm |
| **C9** | **Aire condicionat** | **25 A** | **6 mm²** | — | 25 mm |
| **C10** | **Assecadora** independent | **16 A** | **2,5 mm²** | 1 | 20 mm |
| **C11** | **Automatització** i gestió tècnica de l'energia | **10 A** | **1,5 mm²** | — | 16 mm |
| **C12** | Addicional de **C3 o C4**; o addicional de **C5** si passa de **6 preses** | *(segons el tipus)* | | | |
| **C13** | **Recàrrega del vehicle elèctric** | *(ITC-BT-52)* | **2,5 mm²** | 3 | 20 mm |

**Quan cal passar a electrificació elevada** (ITC-BT-25 §2.3.2): si cal **més d'un circuit
de qualsevol dels tipus bàsics**, o si hi ha previsió de **calefacció elèctrica**, **aire
condicionat**, **automatització**, **recàrrega de vehicle elèctric** en habitatge
unifamiliar, o si la **superfície útil supera els 160 m²**.

- **Potència màxima per circuit:** **5.750 W** al C8 i al C9 · **2.300 W** al C11.
- La intensitat prevista de cada circuit es calcula amb els **factors de simultaneïtat (Fs)
  i d'utilització (Fu)** de la Taula 1:

```
I = n · I_a · Fs · Fu
```

  on **n** és el nombre de preses o receptors i **I_a** la intensitat prevista per presa.
  Per al **C1**: `Fs = 0,75` i `Fu = 0,5`, amb **200 W** previstos per punt de llum.

> [!tip] Clau d'examen
> - El circuit d'**il·luminació** (C1) demana **PIA de 10 A i secció mínima d'1,5 mm²**,
>   tant si l'electrificació és bàsica com **elevada** (`81/24#5`): el grau no canvia el C1,
>   només hi afegeix el C6.
> - Una **vitroceràmica** penja del **C3** (cuina i forn) → el PIA que cal buscar és el de
>   **25 A** (`81/23#54`). És el PIA més gran de l'electrificació bàsica: útil quan els
>   magnetotèrmics no estan retolats.
> - Un tub amb un **endoll** i un **mecanisme de creuament** d'il·luminació porta **4 cables
>   d'1,5 mm² i 3 cables de 2,5 mm²** (`81/23#68`): el creuament necessita **4** conductors
>   del circuit de llum (1,5 mm²) i l'endoll **3** del de preses (fase, neutre i terra,
>   2,5 mm²).
> - **48 punts de llum** superen el màxim de **30 punts** del C1 → cal **fer un segon
>   circuit d'enllumenat**, que és exactament el **C6** (`81/25#32`, hold-out). El **factor
>   de simultaneïtat de 0,75** serveix per calcular la intensitat prevista, **no** per
>   saltar-se el límit de 30 punts: és el distractor.

### 7.2. Conductors: seccions i colors

> **ITC-BT-19** — *Instal·lacions interiors o receptores. **Prescripcions generals**.* Els
> **sistemes** d'instal·lació són a **ITC-BT-20** i els **tubs i canals protectores**, a
> **ITC-BT-21**.

- **Seccions normalitzades** (mm²): **1,5 · 2,5 · 4 · 6 · 10 · 16 · 25…** El **neutre** ha
  de tenir una secció **igual o superior** a la de les fases.
- Els conductors dels circuits interiors són de **coure** i **aïllats**.

**Caiguda de tensió màxima** (ITC-BT-19 §2.2.2), entre l'origen de la instal·lació interior
i qualsevol punt d'utilització:

| Instal·lació | Caiguda màxima |
|---|---|
| **Habitatges** | **3 %** per a **qualsevol** circuit interior |
| **Altres instal·lacions** interiors o receptores | **3 %** enllumenat · **5 %** la resta d'usos |

> [!warning] Matís que es confon sempre
> El repartiment **3 % enllumenat / 5 % altres usos** **no és el dels habitatges**: en un
> habitatge el límit és el **3 % per a tots els circuits**, sense distingir. El 3/5 s'aplica
> a **la resta** d'instal·lacions interiors o receptores.

**Identificació per colors (ITC-BT-19 §2.2.4):**

| Conductor | Color |
|---|---|
| **Fase** | **Marró** o **negre**; **gris** quan calgui identificar-ne una **tercera** |
| **Neutre** | **Blau clar** |
| **Protecció** (terra) | Doble color **groc-verd** |

> [!tip] Clau d'examen
> - El conductor de **protecció** és **groc-verd**, **mai vermell** (`81/21#92`). El
>   **blau** és el **neutre**; el **marró** i el **gris** són fases.
> - **8 mm² NO és una secció normalitzada** (`81/25#71`, hold-out): la sèrie va 1,5 · 2,5 ·
>   4 · **6** · **10**…
> - Uns tubs amb conductors d'**1,5 · 2,5 · 4 i 6 mm²** alimenten la **cuina**
>   (`81/25#17`, hold-out): és l'única estança on conflueixen el C1 (1,5), el C2/C5 (2,5),
>   el C4 (4) i el C3 (6).

---

## 8. Protecció de la instal·lació i de les persones

### 8.1. Sobreintensitats: sobrecàrrega i curtcircuit

> **ITC-BT-22** — *Instal·lacions interiors o receptores. **Protecció contra
> sobreintensitats**.*

- **Sobrecàrrega:** es demana **més corrent del previst** en un circuit **sa**.
- **Curtcircuit:** contacte directe entre **fase i neutre** (o dues fases) amb resistència
  gairebé nul·la → intensitat enorme.
- Es protegeixen amb **interruptors automàtics (disjuntors: IGA i PIA)**, **fusibles** i, en
  instal·lacions grans, **relés de protecció**.

El càlcul que cau sempre:

```
I = P / V          (monofàsic)
```

> [!tip] Clau d'examen
> - Els mètodes de protecció contra sobrecàrregues i curtcircuits són **interruptors
>   automàtics, fusibles i relés de protecció**: **totes les respostes són correctes**
>   (`81/24#86`).
> - Un **calefactor de 5.000 W a 230 V** consumeix `I = 5000 / 230 = 21,7 A`. En un circuit
>   protegit amb un **PIA de 16 A**, el **PIA salta** (`81/21#28`). No espera l'ICP: cada
>   protecció actua al seu nivell, i la del circuit és el PIA.
> - El **fusible** protegeix de **sobreintensitats** el cablejat **aigües avall**, és a dir,
>   el que va **des del fusible cap als receptors** (`81/21#104`). No protegeix el cablejat
>   d'aigües amunt, ni protegeix de sobrevoltatges.

### 8.2. Sobretensions

> **ITC-BT-23** — *Instal·lacions interiors o receptores. **Protecció contra
> sobretensions**.*

| Tipus | Causa | Protecció |
|---|---|---|
| **Transitòries** | **Llamps**, maniobres de la xarxa. Durada de microsegons | PCS en **paral·lel**, després de l'IGA |
| **Permanents** | **Fallada del conductor neutre**: la tensió puja per sobre del valor nominal i s'hi manté | PCS **permanent**, que **desconnecta** la instal·lació |

**Categories de sobretensió:** **I** (equips molt sensibles) · **II** (aparells d'ús,
electrodomèstics) · **III** (part de la instal·lació fixa) · **IV** (origen de la
instal·lació: comptadors, CGP).

### 8.3. Contactes directes i indirectes

> **ITC-BT-24** — *Instal·lacions interiors o receptores. **Protecció contra els contactes
> directes i indirectes**.*

| | Contacte **directe** | Contacte **indirecte** |
|---|---|---|
| Què és | Tocar una part **activa** (un conductor en tensió) | Tocar una **massa** metàl·lica que s'ha posat en tensió per una **fallada d'aïllament** |
| Protecció | **Aïllament**, **obstacles**, **allunyament**, envolupants | **Posada a terra** de les masses + **interruptor diferencial** |

> [!tip] Clau d'examen
> - Contra **contactes directes** en habitatges, el dispositiu de **corrent
>   diferencial-residual** és **només una mesura de protecció COMPLEMENTÀRIA**
>   (`81/24#44`, ITC-BT-24) — mai la mesura completa. La protecció principal és
>   l'**aïllament** de les parts actives.
> - **La pregunta més fina del banc** (`81/19.1#63`): si pugem sobre una **banqueta
>   dielèctrica** i agafem **la fase amb una mà i el neutre amb l'altra**, **cap dispositiu
>   obrirà el circuit**. Ni el diferencial —perquè tot el corrent que entra per la fase
>   torna pel neutre i el **balanç és zero**, no hi ha fuita a terra—, ni l'IGA ni el PIA
>   —perquè el corrent que passa pel cos és **molt inferior** a la seva intensitat nominal.
>   La banqueta ens ha aïllat de terra: hem esdevingut part del circuit.
> - Un **allargador que es mulla** al pati provoca una **fuita a terra** → salta el
>   **diferencial** (`81/25#40`, hold-out), no el PIA.

---

## 9. Preses de terra i parallamps

> **ITC-BT-18** — *Instal·lacions de **posada a terra**.* En habitatges, la posada a terra i
> la protecció contra contactes indirectes són a **ITC-BT-26**. El **parallamps** no és del
> REBT: és del **CTE DB-SUA-8**.

**Presa de terra:** elèctrode en contacte directe amb el terreny que **limita la tensió de
les masses** metàl·liques i permet que el diferencial detecti la fuita.

- Tensió de contacte màxima admissible: **24 V** en locals humits o conductors i **50 V** en
  la resta de casos.
- El **conductor de protecció** de l'habitatge és **aïllat i groc-verd**.
- La resistència de terra es mesura amb un **tel·luròmetre**.

**Parallamps:** **sistema extern** de protecció contra el llamp. Capta la descàrrega en un
punt elevat i la **condueix fins a la presa de terra**.

| Tipus | Com funciona |
|---|---|
| **Franklin** (passiu) | **Punta captadora** en un punt elevat |
| **Gàbia de Faraday** (passiu) | **Malla** de conductors que envolta l'edifici |
| **PDC** (actiu) | Dispositiu de **cebat** que ionitza l'aire i avança la captació |

- **CTE DB-SUA-8:** cal instal·lació de protecció contra el llamp quan la **freqüència
  esperada d'impactes** supera el **risc admissible**, i sempre en edificis de més de **43 m**.

> [!tip] Clau d'examen
> **Afirmació INCORRECTA típica** (`81/24#53`): que el parallamps *«dispersa el corrent del
> llamp cap al **neutre**»*. Fals: el condueix **a terra**. Sí que són certes les altres
> tres: és un sistema **extern**, la barra va en un **punt elevat**, i la variant de malla
> pretén convertir l'edifici en una **gàbia de Faraday**.

---

## 10. Annex: les 52 ITC-BT del REBT

> **Per què és aquí.** El REBT (RD 842/2002) es compon de **29 articles** i **52
> instruccions tècniques complementàries (ITC-BT)**. Els enunciats de l'examen **citen la
> ITC pel seu número** (`81/24#9` cita la BT-06; `81/24#44`, la BT-24), així que convé
> reconèixer-les de vista. La columna **Al temari** diu on es fa servir cadascuna.

**Generals (01–05)**

| ITC-BT | Títol | Al temari |
|---:|---|---|
| **01** | Terminologia | — |
| **02** | Normes de referència en el REBT | — |
| **03** | Empreses instal·ladores en baixa tensió | — |
| **04** | Documentació i posada en servei de les instal·lacions | — |
| **05** | Verificacions i inspeccions | — |

**Xarxes de distribució (06–11)**

| ITC-BT | Títol | Al temari |
|---:|---|---|
| **06** | **Xarxes aèries** per a distribució en baixa tensió | **§2.2** (`81/24#9`) |
| **07** | **Xarxes subterrànies** per a distribució en baixa tensió | **§2.2** (`81/21#49`) |
| **08** | **Sistemes de connexió del neutre i de les masses** en xarxes de distribució | **§3** (`81/19.1#89`) |
| **09** | Instal·lacions d'**enllumenat exterior** | — |
| **10** | **Previsió de càrregues** per a subministraments en baixa tensió | **§4.2** |
| **11** | Xarxes de distribució. **Escomeses** | **§5.1** (`81/24#58`) |

**Instal·lacions d'enllaç (12–17)** — el bloc que més cau

| ITC-BT | Títol | Al temari |
|---:|---|---|
| **12** | Instal·lacions d'enllaç. **Esquemes** | **§5.1** (`81/24#58`) |
| **13** | Instal·lacions d'enllaç. **Caixes generals de protecció (CGP)** | **§5.2** (`81/21#7`, `81/23#9`) |
| **14** | Instal·lacions d'enllaç. **Línia general d'alimentació (LGA)** | **§5.3** |
| **15** | Instal·lacions d'enllaç. **Derivacions individuals (DI)** | **§5.3** |
| **16** | Instal·lacions d'enllaç. **Comptadors**: ubicació i sistemes d'instal·lació | **§5.3** (`81/19.1#62`, `81/23#86`) |
| **17** | Instal·lacions d'enllaç. **Dispositius generals i individuals de comandament i protecció. ICP** | **§6** (`81/24#3`) |

**Posada a terra i instal·lacions interiors (18–27)**

| ITC-BT | Títol | Al temari |
|---:|---|---|
| **18** | Instal·lacions de **posada a terra** | **§9** |
| **19** | Instal·lacions interiors o receptores. **Prescripcions generals** | **§7.2** (`81/21#92`) |
| **20** | Instal·lacions interiors o receptores. **Sistemes d'instal·lació** | §7.2 |
| **21** | Instal·lacions interiors o receptores. **Tubs i canals protectores** | §7.2 |
| **22** | Instal·lacions interiors o receptores. Protecció contra **sobreintensitats** | **§8.1** (`81/21#104`, `81/24#86`) |
| **23** | Instal·lacions interiors o receptores. Protecció contra **sobretensions** | **§8.2** (`81/19.1#27`, `81/21#42`) |
| **24** | Instal·lacions interiors o receptores. Protecció contra els **contactes directes i indirectes** | **§8.3** (`81/24#44`) |
| **25** | Instal·lacions interiors en habitatges. **Nombre de circuits i característiques** | **§4.2 · §6 · §7.1** (`81/24#5`, `81/23#54`, `81/24#54`) |
| **26** | Instal·lacions interiors en habitatges. Prescripcions generals d'instal·lació | §9 |
| **27** | Instal·lacions interiors en habitatges. Locals que contenen una **banyera o dutxa** | §6 |

**Locals especials i fins especials (28–42)** — interès operatiu per a un bomber

| ITC-BT | Títol | Al temari |
|---:|---|---|
| **28** | Instal·lacions en locals de **pública concurrència** | ⚠️ [[T22_Prevencio_incendis\|T22]] |
| **29** | Prescripcions particulars per als locals amb **risc d'incendi o explosió** | ⚠️ [[T22_Prevencio_incendis\|T22]] · [[T21_Risc_quimic\|T21]] |
| **30** | Instal·lacions en locals de característiques especials | — |
| **31** | Fins especials. **Piscines i fonts** | — |
| **32** | Fins especials. **Màquines d'elevació i transport** | — |
| **33** | Fins especials. Instal·lacions **provisionals i temporals d'obres** | — |
| **34** | Fins especials. Fires i estands | — |
| **35** | Fins especials. Establiments agrícoles i hortícoles | — |
| **36** | Instal·lacions a **molt baixa tensió** (MBTS / MBTP) | **§1.1** · [[T13_Electricitat\|T13 §6]] |
| **37** | Instal·lacions a **tensions especials** | — |
| **38** | Fins especials. Instal·lació elèctrica en **quiròfans** i sales d'intervenció | §3 (esquema **IT**) |
| **39** | Fins especials. Tanques elèctriques per a bestiar | — |
| **40** | Instal·lacions **generadores** de baixa tensió | — |
| **41** | Instal·lacions elèctriques en **caravanes** i parcs de caravanes | — |
| **42** | Instal·lacions elèctriques en **ports i marines** per a vaixells d'esbarjo | — |

**Receptors i sistemes (43–52)**

| ITC-BT | Títol | Al temari |
|---:|---|---|
| **43** | Instal·lació de receptors. **Prescripcions generals** | — |
| **44** | Instal·lació de receptors. Receptors per a **enllumenat** | — |
| **45** | Instal·lació de receptors. **Aparells de caldeig** | — |
| **46** | Instal·lació de receptors. Cables i folis **radiants** en habitatges | — |
| **47** | Instal·lació de receptors. **Motors** | [[T26_Components_electrics\|T26]] |
| **48** | Instal·lació de receptors. **Transformadors** i autotransformadors. Reactàncies i rectificadors | **§1.2** · [[T26_Components_electrics\|T26]] |
| **49** | Instal·lacions elèctriques en **mobles** | — |
| **50** | Instal·lacions elèctriques en locals amb **radiadors per a saunes** | — |
| **51** | Sistemes d'**automatització**, gestió tècnica de l'energia i seguretat | **§7.1** (circuit **C11**) |
| **52** | Fins especials. Infraestructura per a la **recàrrega de vehicles elèctrics** | **§7.1** (circuit **C13**) |

> [!tip] Clau d'examen
> Les que han caigut fins ara, i el que en pregunten:
>
> | ITC | Pregunta | Què demana |
> |---|---|---|
> | **BT-06** | `81/24#9` | Alçada de **6 m** en encreuaments amb carreteres |
> | **BT-08** | `81/19.1#89` | Els esquemes **TT/TN/IT** es classifiquen pel **tipus de posada a terra** |
> | **BT-24** | `81/24#44` | El diferencial és protecció **només complementària** contra contactes directes |
> | **BT-25** | `81/24#5`, `81/24#54` | C1 = **10 A / 1,5 mm²** · ID de **30 mA** |
>
> Els enunciats de vegades escriuen «**apartat BT-06**» o «**(ITC) BT-52**» en comptes
> d'«ITC-BT-06»: és la mateixa cosa.

---

## 11. Vocabulari

> **Última secció de la nota, sempre.** Recull els termes que l'examen pot preguntar
> directament i les paraules tècniques difícils del tema. Format fix (`Terme · Definició ·
> Apartat`) perquè l'**eina de vocabulari de l'app** la pugui llegir.

| Terme | Definició | Apartat |
|---|---|---|
| **CGP** *(Caixa General de Protecció)* | Caixa a la façana que allotja els **fusibles** que protegeixen la LGA i marca el límit de propietat amb la companyia | §5.2 |
| **CPM** *(Caixa de Protecció i Mesura)* | Conjunt que reuneix CGP i comptador per a **un o dos usuaris**; llavors no hi ha LGA | §5.2 |
| **LGA** *(Línia General d'Alimentació)* | Línia que enllaça la CGP amb la centralització de comptadors | §5.3 |
| **Derivació individual** | Tram que va del **fusible de seguretat** fins al quadre d'un usuari | §5.3 |
| **Escomesa** *(connexió de servei)* | Part de la xarxa que alimenta la CGP; és de la distribuïdora i **no** és instal·lació d'enllaç | §5.1 |
| **Instal·lacions d'enllaç** | De la CGP fins als dispositius de comandament i protecció: CGP, LGA, comptadors, DI, ICP i DGCP | §5.1 |
| **Embarrat** | Barres conductores de la centralització on es connecten els **fusibles de seguretat**, just abans de cada comptador | §5.3 |
| **IGM** *(Interruptor General de Maniobra)* | Interruptor omnipolar de la centralització de comptadors | §5.3 |
| **ICP** *(Interruptor de Control de Potència)* | Limita el consum a la **potència contractada**; avui va dins el comptador de telegestió | §6 |
| **IGA** *(Interruptor General Automàtic)* | Magnetotèrmic omnipolar que protegeix tota la instal·lació de sobrecàrregues i curtcircuits | §6 |
| **PIA** *(Petit Interruptor Automàtic)* | Magnetotèrmic que protegeix **un sol circuit** interior | §6 |
| **ID** *(Interruptor Diferencial)* | Obre el circuit en detectar una **fuita a terra**; **30 mA** en ús domèstic. Protegeix **persones** | §6 |
| **PCS** *(Protector Contra Sobretensions)* | Protegeix de sobretensions **transitòries** (llamp) i **permanents** (fallada del neutre) | §8.2 |
| **Magnetotèrmic** | Interruptor automàtic amb dos disparadors: **tèrmic** (sobrecàrrega, lent) i **magnètic** (curtcircuit, instantani) | §8.1 |
| **Disjuntor** | Sinònim d'interruptor automàtic | §8.1 |
| **Fusible** | Element que es **fon** per sobreintensitat i protegeix el cablejat **aigües avall** | §8.1 |
| **Sobrecàrrega** | Es demana més corrent del previst en un circuit **sa** | §8.1 |
| **Curtcircuit** | Contacte entre fase i neutre (o dues fases) amb resistència gairebé nul·la | §8.1 |
| **Sobretensió transitòria** | Pic de tensió de microsegons, per llamp o maniobra | §8.2 |
| **Sobretensió permanent** | Tensió per sobre de la nominal mantinguda en el temps; causa típica: **fallada del neutre** | §8.2 |
| **Contacte directe** | Tocar una part **activa** de la instal·lació (un conductor en tensió) | §8.3 |
| **Contacte indirecte** | Tocar una **massa** posada en tensió per una fallada d'aïllament | §8.3 |
| **Massa** | Part metàl·lica accessible d'un aparell, normalment sense tensió | §8.3 |
| **Esquema TT / TN / IT** | Classificació de la distribució segons el **tipus de posada a terra** | §3 |
| **Presa de terra** | Elèctrode en contacte amb el terreny que limita la tensió de les masses | §9 |
| **Tel·luròmetre** | Aparell que mesura la **resistència** d'una presa de terra | §9 |
| **Parallamps** | Sistema **extern** que capta el llamp i el condueix **a terra** | §9 |
| **Gàbia de Faraday** | Malla conductora que envolta l'edifici i el protegeix del llamp | §9 |
| **Efecte Joule** | Escalfament d'un conductor pel pas del corrent: `P = I² · R` | §1.1 |
| **Caiguda de tensió** | Pèrdua de tensió al llarg d'un conductor: màx. **3 %** enllumenat i **5 %** altres usos | §7.2 |
| **Grau d'electrificació** | Potència prevista de l'habitatge: **bàsica** (25–32 A) o **elevada** (≥ 40 A) | §4.2 |
| **Punt d'utilització** | Cada presa o punt de llum d'un circuit; el C1 n'admet **30** i el C2, **20** | §7.1 |
| **Mecanisme de creuament** | Interruptor que permet governar un punt de llum des de **tres o més** llocs; necessita **4 conductors** | §7.1 |
| **Subestació elevadora / reductora / de distribució** | Les tres tipologies principals segons la funcionalitat | §1.2 |
| **Transformador** | Màquina estàtica que puja o baixa la tensió per **inducció**: `V₁/V₂ = N₁/N₂` | §1.2 |
| **Factor de simultaneïtat (Fs)** | Proporció de receptors connectats **alhora** sobre el total | §7.1 |
| **Factor d'utilització (Fu)** | Fracció mitjana de la potència màxima que realment fa servir el receptor | §7.1 |
| **Intensitat assignada** | Corrent de servei que un dispositiu aguanta permanentment (la de l'ID ha de ser **≥** la de l'IGA) | §6 |
| **Intensitat diferencial-residual** | Fuita a partir de la qual dispara l'ID: **30 mA** en habitatge | §6 |
| **MBTS / MBTP** | Molt baixa tensió de **seguretat** / de **protecció**: ≤ **50 V** CA i ≤ **75 V** CC | §1.1 |

---

Relacionat: [[T13_Electricitat|T13 — Electricitat: magnituds i efectes del corrent]] ·
[[T26_Components_electrics|T26 — Components elèctrics]]

<!--
Per a IA: aquest tema és l'ÚNICA font de veritat per generar les seves
preguntes. Cada pregunta generada ha de citar l'apartat concret d'aquí.
Frontera: la MAGNITUD i el FENOMEN (Ohm, efectes del corrent) → T13; el COMPONENT
i l'EQUIP (bateries, comptadors, centre de transformació) → T26; la INSTAL·LACIÓ,
els ESQUEMES i els DISPOSITIUS DE PROTECCIÓ → aquí.

REGISTRE DE CANVIS
2026-07-10 · Nota regenerada des de zero (bases oficials 2025 + REBT/ITC-BT + CTE
  DB-SUA-8). S'elimina la dependència del PDF de l'acadèmia i el `font_pdf`.
  Reorganitzada en 3 blocs seguint el recorregut de l'electricitat: xarxa → edifici
  (escomesa i enllaç) → habitatge (circuits i proteccions).
2026-07-10 · Buits de `Temari-Buits.md` (retirat 19/07/2026) tancats: §7.2 identificació dels conductors per
  colors, ITC-BT-19 (81/21#92) · §2.1 repartiment del consum entre les tres fases
  (81/25#61).
2026-07-10 · Afegit el que el banc pregunta i la nota anterior no deia: l'escomesa NO és
  instal·lació d'enllaç (81/24#58) · esquemes TT/TN/IT pel tipus de posada a terra
  (81/19.1#89) · a la CGP es treuen només els fusibles, mai la barra del neutre (81/23#9) ·
  els fusibles de seguretat són a l'embarrat abans del comptador (81/19.1#62, 81/23#86) ·
  fase+neutre sobre banqueta dielèctrica: cap protecció salta (81/19.1#63) · el diferencial
  és protecció NOMÉS complementària contra contactes directes (81/24#44) · el parallamps
  descarrega a terra, no al neutre (81/24#53) · endoll trifàsic de 4 pols no té neutre
  (81/23#43) · el fusible protegeix aigües avall (81/21#104) · sobretensió permanent per
  fallada del neutre (81/21#42) · alçada de 6 m en encreuaments (81/24#9) · les 3
  subestacions principals (81/24#81) · punts màxims per circuit (81/25#32) i seccions
  normalitzades (81/25#71).
2026-07-10 · Retirades les xifres d'abast dubtós que no pregunta cap examen (seccions
  mínimes de terra, arquetes cada 40 m, distàncies a canalitzacions de gas, alçada de
  l'escomesa aèria atribuïda a una ITC equivocada, IP/IK de la CGP, llindars de l'IGM).
  Els criteris que es conserven s'ancoren al REBT (0,60/0,80 m soterrat, 6 m d'encreuament,
  30 mA, 3 %/5 % de caiguda de tensió, taula de circuits C1-C5).
2026-07-10 · Nova secció final `## 10. Vocabulari` (convenció d'en Pau del 10/07/26).
2026-07-10 · REVISIÓ D'EN PAU + **text consolidat del REBT** (`00_Raw/Annexos/REBT.pdf`,
  edició BOE 03/09/2025). (1) §1.1 nova taula de nivells de tensió en volts, amb l'avís que
  el REBT NOMÉS defineix la BT i que la «mitjana tensió» no hi surt. (2) §1.2 el
  transformador com a màquina que puja/baixa la tensió, amb la relació de espires i enllaç
  a T26. (3) §6 resposta literal del REBT: `I_assignada(ID) ≥ I_assignada(IGA) ≥ 25 A`
  (ITC-BT-25 §2.1), i el matís que l'ID té dues intensitats diferents; l'IGA és independent
  de l'ICP i no pot ser substituït per aquest. (4) §7.1 l'electrificació elevada s'incorpora
  a la taula (C6-C13) amb les dades reals de la Taula 1 de l'ITC-BT-25 (PIA, secció, punts,
  tub), els criteris de pas a elevada i els factors Fs/Fu.
2026-07-10 · CORRECCIÓ contra el REBT: la caiguda de tensió en **habitatges** és del **3 %
  per a QUALSEVOL circuit** (ITC-BT-19 §2.2.2). El repartiment 3 % enllumenat / 5 % altres
  usos s'aplica a **les altres** instal·lacions interiors, no als habitatges — la nota deia
  el contrari. També ancorats literalment els colors (§2.2.4) i el C2 inclou el frigorífic.
2026-07-10 · Nou `## 10. Annex: les 52 ITC-BT del REBT` (petició d'en Pau), amb el títol
  oficial de cadascuna extret del text consolidat i una columna que diu on es fa servir.
  Cada apartat de la nota cita ara la seva ITC al capdamunt: §3→BT-08 · §4.2→BT-10 ·
  §5.1→BT-11/12 · §5.2→BT-13 · §5.3→BT-14/15/16 · §6→BT-17 (+BT-27) · §7.1→BT-25 (+51/52) ·
  §7.2→BT-19 (+20/21) · §8.1→BT-22 · §8.2→BT-23 · §8.3→BT-24 · §9→BT-18 (+26).
  Les BT-28 i BT-29 (pública concurrència · risc d'incendi o explosió) s'assenyalen com a
  matèria de T22/T21, no de T27. El Vocabulari passa a ser el §11: ha de ser sempre l'últim.
-->
