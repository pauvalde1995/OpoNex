---
tema: 11
nom: Electricitat
temari: "[[T11_Electricitat]]"
estat: esborrany
voltes: 5
preguntes: 99
ultima_volta: "08/12/2026"
---

# P11 · Tests d'Electricitat

> **Banc de preguntes IA del tema (en revisió).** Preguntes tipus test (4 opcions) generades a partir del temari `T11_Electricitat.md` (manual **MAN.GRAL.005** V.01). La resposta correcta i el desenvolupament són a la línia *Solució*. Cada pregunta cita l'apartat del temari.
>
> ✅ **Format d'examen de `REGLES.md` §2.0**: opcions en majúscula amb punt final. El motlle **CORRECTA/INCORRECTA** es va obrir a la 2a volta i a la 5a es manté per sota del 20 % del fitxer.
>
> **Dificultat:** 🟢 **Bàsic** · 🟡 **Mitjà** · 🔴 **Avançat** · ⚫ **Molt difícil**. Ordenades de menys a més dins de cada bloc (les noves s'afegeixen al final del bloc, sense renumerar).
>
> **ID:** `P11-<BLOC>-<núm>` (OHM · POT · CIR *(càlcul)* · FON · MAG · AC · EM · RIS *(teòrics)*).
>
> ⚠️ **1a volta: no s'ha generat res de l'`## Annex`** (llei de Coulomb, resistivitat, impedància, aparells de mesura, fórmules de potència en AC, electricitat estàtica, taula d'intensitats per trams…). Mateix criteri que a T8, T13 i T10. ⬜ **Pendent de Pau:** l'Annex de T11 té dos blocs molt preguntables — els **aparells de mesura** (amperímetre en sèrie / voltímetre en paral·lel) i l'**electricitat estàtica** — i tot el bloc **→ T12** (diferencial, 5 regles d'or, ITC-BT), que **no toca aquí** perquè la frontera nova el situa a T12.
>
> 🔁 **2a volta (10/10/2026): +8 preguntes**, totes **🔴 Avançat**, fins a les **50** del terra de `REGLES.md` §6. Entren per primera vegada el **símil hidràulic** —amb el parany contraintuïtiu de la **vàlvula oberta = circuit tancat**—, els **elements del circuit**, la **conversió AC↔DC** i les **bobines**, més dos càlculs nous (**efecte Joule** amb el temps en segons, i **paral·lel + Ohm**). S'obre també el **motlle CORRECTA/INCORRECTA**, que la 1a volta no havia fet servir en aquest fitxer.
>
> ⚫ **3a volta — Molt difícil (21/11/2026): +5 preguntes ⚫** (CIR-09 · POT-06 · AC-10 · RIS-08 · AC-11). Nivell per sobre de 🔴, definit a `REGLES.md` §3: creuen apartats, CORRECTA/INCORRECTA amb dues dades per opció, càlculs de més d'un pas o condicions simultànies.
>
> 🆕 **4a volta — Ampliació de difícils (01/12/2026): +19 🔴 · +10 ⚫.** **Propòsit:** endurir els simulacres (nou repartiment de Pau: 0 % 🟢 · 10 % 🟡 · 50 % 🔴 · 40 % ⚫) sense que es repeteixin: les ⚫ passen de 5 a 15 per tema i les 🔴 arriben a un mínim de 30. A les noves, la correcta **no** és l'opció més llarga (la llargada delatava la resposta, Simulacre 3). IDs: OHM-05 · OHM-06 · POT-07 · POT-08 · POT-09 · CIR-10 · CIR-11 · CIR-12 · FON-07 · FON-08 · MAG-07 · MAG-08 · AC-12 · AC-13 · AC-14 · AC-15 · EM-06 · RIS-09 · RIS-10 · OHM-07 · POT-10 · CIR-13 · CIR-14 · AC-16 · AC-17 · AC-18 · EM-07 · RIS-11 · RIS-12.
>
> 🔎 **5a volta — Revisió completa (08/12/2026, feedback de Ferran al S4).** Escala baixada un nivell (antic ⚫→🔴, 🔴→🟡, 🟡→🟢); les 12 antigues 🟢 reescrites a 🟢 Bàsic amb dues dades o distractor de matís; auditoria amb `REGLES.md` §2.0.3 (registre tècnic, enunciats autosuficients, dades només del temari); negretes retirades de les opcions (delataven la correcta); explicacions de càlcul corregides (n'hi havia quatre amb el text trencat); encapçalaments de secció recol·locats (estaven desplaçats un bloc). **+15 ⚫ noves**, 10 amb càlcul de dos o tres passos amb dades del temari: OHM-08 · OHM-09 · POT-11 · POT-12 · CIR-15 · CIR-16 · FON-09 · MAG-09 · AC-19 · AC-20 · AC-21 · EM-08 · RIS-13 · RIS-14 · RIS-15.
>
> ### 🔁 Historial de voltes
>
> | Volta | Data | Noves | Acumulat |
> |---|---|---|---|
> | **1a** | 02/08/2026 | 42 | 42 |
> | **2a** | 10/10/2026 | +8 | 50 |
> | **3a · ⚫** | 21/11/2026 | +5 | 55 |
> | **4a · 🔴⚫** | 01/12/2026 | +29 | 84 |
> | **5a · revisió + ⚫** | 08/12/2026 | +15 | **99** |
>
> *Terra de `REGLES.md` §6: **50 per tema**.* ✅ **Assolit.**
>
> **Revisió (Pau).** A cada pregunta hi ha `> **PAU** — ⬜ pendent · Feedback:`. Canvia `⬜ pendent` per **✅ aprovada** (va al banc oficial) o **❌ descartada**, i escriu-hi el que vulguis. No toco cap pregunta fins que m'avisis.
>
> 🧹 **Errates del temari (09/12/2026):** cap pregunta treta; tensions segures en humit (manual 25 V AC / 60 V DC vs REBT 24 V, ITC-BT-24): RIS-08 passa a dir «Segons el manual d'electricitat» a l'enunciat (POT-08, RIS-03, RIS-09 i RIS-13 ja ho deien).
>
> ⚖️ **Passada impugnador (10/12/2026):** 4 corregides · 0 tretes.

## Càlcul

### 1. Llei d'Ohm i efecte Joule *(§4.1–§4.2)*

> Tot de cap. `I = V/R` · `V = I·R` · `R = V/I`. Els distractors són multiplicar en comptes de dividir i invertir la divisió.

**P11-OHM-01 · 🟢 Bàsic**
Un receptor resistiu de 23 Ω es connecta entre la fase i el neutre d'una instal·lació monofàsica europea. Quina intensitat hi circula segons la llei d'Ohm?
- A) Uns 17,4 A.
- B) Uns 14,1 A.
- C) 10 A.
- D) 0,1 A.

*Solució:* **C)** — cal saber primer la tensió: entre fase i neutre la xarxa europea dona **230 V eficaços**. Amb la llei d'Ohm, I = V / R = 230 / 23 = **10 A**. Uns 17,4 A surten de fer servir els 400 V de la tensió de línia (entre dues fases); uns 14,1 A, de fer servir els ≈ 325 V de pic, quan els càlculs es fan amb el valor eficaç; i 0,1 A és dividir la resistència entre la tensió. *(§4.1 · §7.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-02 · 🟢 Bàsic**
Per una resistència hi circulen 2 A i dissipa una potència de 200 W. Quina tensió hi ha entre els seus extrems i quin valor té la resistència?
- A) 100 V i 50 Ω.
- B) 400 V i 200 Ω.
- C) 100 V i 200 Ω.
- D) 50 V i 100 Ω.

*Solució:* **A)** — de la potència, V = P / I = 200 / 2 = **100 V**; de la llei d'Ohm, R = V / I = 100 / 2 = **50 Ω** (o bé R = P / I² = 200 / 4). 400 V i 200 Ω surten de multiplicar la potència per la intensitat; 200 Ω amb 100 V, de fer R = V · I; i 50 V i 100 Ω, d'intercanviar els dos resultats. *(§4.1 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-03 · 🟢 Bàsic**
Un receptor connectat a 24 V consumeix 3 A. Quina resistència té?
- A) 8 Ω.
- B) 72 Ω.
- C) 27 Ω.
- D) 0,125 Ω.

*Solució:* **A)** — R = V / I = 24 / 3 = **8 Ω**. El distractor «72 Ω» és multiplicar (24 · 3), el «27 Ω» és sumar i el «0,125 Ω» és dividir la intensitat entre la tensió. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-04 · 🟢 Bàsic**
Segons l'efecte Joule, si la intensitat que circula per un conductor es duplica i la resistència i el temps no canvien, la calor generada:
- A) Es duplica.
- B) Es manté igual.
- C) Es multiplica per 4.
- D) Es redueix a la meitat.

*Solució:* **C)** — la calor dissipada **es multiplica per 4**: amb `Q = I² · R · t`, la calor creix amb el **quadrat** de la intensitat, així que doblar el corrent la **quadruplica**. Amb la resistència i el temps, en canvi, la relació és directa (el doble de temps, el doble de calor). *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-05 · 🟡 Mitjà**
Una persona amb una resistència corporal de 1.000 Ω toca alhora la fase i el neutre d'una xarxa de 230 V sense cap equip de protecció aïllant. Quina intensitat la travessa?
- A) 23 mA.
- B) 230 mA.
- C) 2,3 A.
- D) 4,3 A.

*Solució:* **B)** — per la **llei d'Ohm**, **I = V/R = 230/1.000 = 0,23 A = 230 mA**, molt per sobre del llindar crític de fibril·lació (30 mA a 50 Hz). 23 mA i 2,3 A són errors d'un zero en el canvi d'unitats; 4,3 A és dividir la resistència entre la tensió. *(§4.1 · §9.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-06 · 🟡 Mitjà**
Per què una connexió defectuosa (mal contacte) en una instal·lació elèctrica pot provocar un incendi?
- A) Perquè augmenta la resistència del contacte i, per efecte Joule, s'hi genera calor.
- B) Perquè fa baixar la tensió de la instal·lació i els receptors deixen de funcionar.
- C) Perquè obre el circuit en aquell punt i el corrent ja no hi pot circular.
- D) Perquè converteix el corrent altern en continu en el punt de contacte.

*Solució:* **A)** — un **mal contacte és un augment de resistència**, i per **efecte Joule** (`Q = I² · R · t`) hi genera calor que pot **sobreescalfar** els conductors fins a fondre l'aïllament i incendiar materials combustibles propers; el manual ho cita com a causa freqüent d'incendis. Un circuit obert no generaria calor perquè no hi circularia corrent. *(§4.2 · §9.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-07 · 🔴 Avançat**
Per un cable de 0,5 Ω hi circulen 20 A durant 1 minut. Si la intensitat passa a 40 A, quanta calor més genera en el mateix temps?
- A) 12.000 J més.
- B) 36.000 J més.
- C) 24.000 J més.
- D) 48.000 J més.

*Solució:* **B)** — amb **Q = I² × R × t** i el temps en segons: a 20 A, 400 × 0,5 × 60 = **12.000 J**; a 40 A, 1.600 × 0,5 × 60 = **48.000 J**. La diferència és **36.000 J** (la calor es quadruplica en doblar la intensitat). 12.000 J de més seria suposar que la calor només es dobla; 24.000 J és el doble del valor inicial, no la diferència; i 48.000 J és el total, no l'increment. *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-08 · ⚫ Molt difícil**
Un operari toca amb les dues mans la fase i el neutre d'una instal·lació monofàsica europea. Si la resistència del seu cos en aquest recorregut és de 2.300 Ω, quina intensitat el travessa i com se situa respecte al llindar crític de fibril·lació a 50 Hz?
- A) Uns 174 mA, gairebé sis vegades el llindar de 30 mA.
- B) Uns 141 mA, gairebé cinc vegades el llindar de 30 mA.
- C) 10 mA, per sota del llindar de 30 mA.
- D) 100 mA, més del triple del llindar de 30 mA.

*Solució:* **D)** — dos passos. Primer, la tensió: entre fase i neutre hi ha **230 V eficaços**, que és el valor que equival en efecte tèrmic a la contínua i el que s'aplica a la llei d'Ohm. Després, I = V / R = 230 / 2.300 = 0,1 A = **100 mA**, més del triple del **llindar crític de 30 mA a 50 Hz**. Uns 174 mA surten dels 400 V entre dues fases; uns 141 mA, dels ≈ 325 V de pic; i 10 mA és un error d'un zero en passar d'ampere a mil·liampere. Recorregut de mà a mà: inclou el cor, el més perillós segons el manual. *(§4.1 · §7.2.1 · §9.1 · §9.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-09 · ⚫ Molt difícil**
En un tram de cable de 0,2 Ω de resistència es mesura una caiguda de tensió de 4 V. Quanta calor genera aquest tram per efecte Joule en 5 minuts?
- A) 400 J.
- B) 1,2 kJ.
- C) 24 kJ.
- D) 4,8 kJ.

*Solució:* **C)** — dos passos. Primer la intensitat amb la llei d'Ohm: I = V / R = 4 / 0,2 = **20 A**. Després l'efecte Joule amb el temps en segons (5 min = 300 s): Q = I² × R × t = 400 × 0,2 × 300 = **24.000 J = 24 kJ**. 400 J és deixar el temps en minuts; 1,2 kJ, oblidar elevar la intensitat al quadrat; i 4,8 kJ, fer servir 1 minut en comptes de 5. *(§4.1 · §4.2 · §5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

### 2. Potència i energia *(§3.5–§3.6 · §4.3)*

**P11-POT-01 · 🟢 Bàsic**
Una estufa resistiva connectada a 230 V consumeix 10 A. Quina energia consumeix si funciona durant 3 hores?
- A) 2,3 kWh.
- B) 6,9 kWh.
- C) 690 Wh.
- D) 69 kWh.

*Solució:* **B)** — primer la potència: P = V · I = 230 · 10 = **2.300 W**; després l'energia: E = P · t = 2,3 kW · 3 h = **6,9 kWh**. 2,3 kWh és confondre la **potència** (instantània, en W) amb l'**energia** (acumulada, en Wh) i oblidar el temps; 690 Wh i 69 kWh són errors d'un zero. *(§3.6 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-02 · 🟢 Bàsic**
Un forn de 2.000 W funciona durant mitja hora. Quanta energia consumeix?
- A) 2 kWh.
- B) 4 kWh.
- C) 1 kWh.
- D) 1.000 kWh.

*Solució:* **C)** — E = P · t = 2.000 W · 0,5 h = 1.000 Wh = **1 kWh**. El distractor «2 kWh» és oblidar-se del temps i confondre la **potència** (2 kW, instantània) amb l'**energia** (1 kWh, acumulada); «4 kWh» és dividir per 0,5 en comptes de multiplicar. *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-03 · 🟢 Bàsic**
Quina energia emmagatzema, aproximadament, una bateria de 22 V i 5,2 Ah?
- A) 5,2 Wh.
- B) 115 Wh.
- C) 22 Wh.
- D) 4,2 Wh.

*Solució:* **B)** — la capacitat (Ah) **no és** energia: cal la tensió → **Wh = Ah × V** = 5,2 · 22 ≈ **115 Wh** (és l'exemple de la bateria Hilti del manual). Confondre Ah amb Wh és l'error que el manual marca expressament; 4,2 Wh és dividir la tensió entre la capacitat. *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-04 · 🟢 Bàsic**
Per una resistència de 4 Ω hi circulen 5 A. Quina potència dissipa?
- A) 20 W.
- B) 80 W.
- C) 1,25 W.
- D) 100 W.

*Solució:* **D)** — combinant Ohm i potència: P = I² · R = 5² · 4 = 25 · 4 = **100 W**. El distractor «20 W» és fer I · R (que dona la **tensió**, 20 V, no la potència) i «1,25 W» és dividir la intensitat entre la resistència. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-05 · 🟢 Bàsic**
En un sistema de corrent altern trifàsic equilibrat, com es calcula la potència total?
- A) És el triple de la potència d'una sola fase.
- B) És igual a la potència d'una sola fase.
- C) És la suma de només dues de les fases.
- D) És el doble de la potència d'una sola fase.

*Solució:* **A)** — en un sistema trifàsic **equilibrat** la potència total és el **triple** de la d'una sola fase: `P_total = 3 × P_fase`. En un sistema equilibrat la tensió i la intensitat són iguals a les tres fases, i el corrent pel **neutre és pràcticament zero**. *(§7.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-06 · 🔴 Avançat**
En una connexió defectuosa d'un quadre elèctric, la **intensitat es duplica** i la **resistència del contacte es triplica**. Durant el mateix temps, com varia la calor que es genera en aquest punt per efecte Joule?
- A) Es multiplica per 6.
- B) Es multiplica per 36.
- C) Es multiplica per 5.
- D) Es multiplica per 12.

*Solució:* **D)** — la calor de l'efecte Joule és `Q = I² × R × t`. Doblar la intensitat la multiplica per **2² = 4**, i triplicar la resistència, per **3**: 4 × 3 = **12**. Els paranys: tractar la intensitat com a lineal (2 × 3 = 6), elevar al quadrat també la resistència (4 × 9 = 36) o sumar els factors (2 + 3 = 5). És per això que un **mal contacte** (més resistència) en un circuit amb molta càrrega (més intensitat) és una causa freqüent d'incendi. *(§4.2 · §9.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-07 · 🟡 Mitjà**
Per què les línies de transport elèctric treballen a tensions molt altes, fins a 400 kV?
- A) Perquè a més tensió augmenta la intensitat i es redueix la caiguda de tensió.
- B) Perquè les tensions altes no generen camp magnètic al voltant dels conductors.
- C) Per transportar la mateixa potència amb menys intensitat i menys pèrdues.
- D) Perquè els transformadors només funcionen amb tensions superiors a 400 kV.

*Solució:* **C)** — amb **P = V × I**, a més tensió cal **menys intensitat** per a la mateixa potència; com que les pèrdues per efecte Joule depenen d'**I²**, es redueixen dràsticament i els cables poden ser més prims. El manual afegeix que és més senzill aïllar tensions elevades que gestionar intensitats molt altes. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-08 · 🟡 Mitjà**
Segons el manual d'electricitat, per què els camions fan servir sistemes elèctrics de 24 V?
- A) Per obtenir més potència amb el mateix cablejat.
- B) Perquè 24 V és la tensió segura en ambient humit.
- C) Perquè les seves bateries són de corrent altern.
- D) Perquè els motors de camió són sempre trifàsics.

*Solució:* **A)** — els camions fan servir **24 V per obtenir més potència amb el mateix cablejat**: amb P = V · I, a més tensió cal menys intensitat per a la mateixa potència, i per tant menys secció i menys pèrdues. Les tensions segures en ambient humit que dona el manual són 25 V AC i 60 V DC, i les bateries són sempre de corrent continu. *(§4.4 · §7.1 · §9.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-09 · 🟡 Mitjà**
Un termo elèctric de 1.500 W funciona 3 hores al dia durant 10 dies. Quanta energia consumeix en total?
- A) 4,5 kWh.
- B) 450 kWh.
- C) 15 kWh.
- D) 45 kWh.

*Solució:* **D)** — **E = P × t = 1,5 kW × 3 h = 4,5 kWh** cada dia; en **10 dies**, **45 kWh**. 4,5 kWh és el consum d'un sol dia; 15 kWh, multiplicar la potència pels 10 dies sense comptar les hores; i 450 kWh, un error d'un zero. *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-10 · 🔴 Avançat**
Una estufa és de 2.300 W a 230 V. Quina resistència té i quina intensitat consumeix?
- A) 10 A i 23 Ω.
- B) 10 A i 2,3 Ω.
- C) 0,1 A i 2.300 Ω.
- D) 100 A i 2,3 Ω.

*Solució:* **A)** — **I = P/V = 2.300/230 = 10 A**, i **R = V/I = 230/10 = 23 Ω** (o R = P/I² = 2.300/100). 2,3 Ω surt de dividir la tensió entre 100 (el quadrat de la intensitat); 0,1 A, de dividir la tensió entre la potència; i 100 A és prendre I² per I. *(§4.1 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-11 · ⚫ Molt difícil**
Una bateria de 48 V i 50 Ah, completament carregada, alimenta un focus d'il·luminació de 480 W. Quina autonomia teòrica té i quina intensitat consumeix el focus?
- A) 5 h, amb un consum de 10 A.
- B) 0,1 h, amb un consum de 10 A.
- C) 5 h, amb un consum de 0,1 A.
- D) 50 h, amb un consum de 10 A.

*Solució:* **A)** — tres passos. L'energia emmagatzemada és **Wh = Ah × V** = 50 × 48 = **2.400 Wh**; l'autonomia, t = E / P = 2.400 / 480 = **5 h**; i la intensitat, I = P / V = 480 / 48 = **10 A** (comprovació: 50 Ah / 10 A = 5 h). 0,1 h surt de tractar els 50 Ah com si fossin 50 Wh, l'error que el manual marca expressament (**Ah ≠ Wh**); 0,1 A, de dividir la tensió entre la potència; i 50 h, de tornar a dividir l'energia per la tensió. *(§3.6 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-12 · ⚫ Molt difícil**
Una línia elèctrica ha de transportar la mateixa potència, però la seva tensió es multiplica per 10. Si la resistència dels conductors no canvia, com varien la intensitat i les pèrdues per efecte Joule?
- A) La intensitat es divideix per 10 i les pèrdues, també per 10.
- B) La intensitat es multiplica per 10 i les pèrdues, per 100.
- C) La intensitat es divideix per 100 i les pèrdues, per 10.
- D) La intensitat es divideix per 10 i les pèrdues, per 100.

*Solució:* **D)** — dos passos. Amb **P = V × I** i la potència constant, multiplicar la tensió per 10 **divideix la intensitat per 10**. Les pèrdues són **P = I² × R**: amb la mateixa resistència, (1/10)² = 1/100, i per tant **les pèrdues es divideixen per 100**. És la raó per la qual el transport es fa fins a 400 kV. El parany habitual és tractar les pèrdues com a lineals amb la intensitat (dividir-les només per 10) o pensar que a més tensió hi ha més intensitat. *(§4.3 · §4.4)*

> **PAU** — ⬜ pendent · Feedback:

### 3. Circuits en sèrie i en paral·lel *(§5.2)*

**P11-CIR-01 · 🟢 Bàsic**
Quina afirmació sobre una connexió de receptors en sèrie és correcta?
- A) La tensió és comuna als receptors i la intensitat es reparteix entre ells.
- B) La intensitat és comuna i, si un receptor falla, els altres funcionen.
- C) La tensió es reparteix i la resistència total és menor que la més petita.
- D) La intensitat és comuna a tots els receptors i la tensió es reparteix entre ells.

*Solució:* **D)** — en sèrie hi ha **un únic camí**: la **intensitat és comuna** a tots els receptors i la **tensió es reparteix** entre ells (cadascun provoca una caiguda `Vᵢ = I · Rᵢ`). Si un falla, el circuit s'obre i **tots** deixen de funcionar, i la resistència total és la **suma** de les individuals. Tensió comuna i intensitat repartida és el comportament del paral·lel. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-02 · 🟢 Bàsic**
En una connexió de receptors en paral·lel, quina parella d'afirmacions és correcta?
- A) La tensió es reparteix entre els receptors i, si un falla, tots deixen de funcionar.
- B) La tensió de cada receptor és la de la font i, si un falla, els altres continuen funcionant.
- C) La tensió de cada receptor és la de la font i la intensitat és la mateixa a totes les branques.
- D) La intensitat és comuna a tots els receptors i, si un falla, els altres continuen funcionant.

*Solució:* **B)** — en paral·lel cada receptor té el seu **camí independent**: la **tensió de cada receptor és la mateixa i coincideix amb la de la font**, i si un falla **els altres continuen funcionant**. La intensitat **es divideix** entre les branques segons la resistència de cadascuna (`Iᵢ = V / Rᵢ`): només és igual si les resistències ho són. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-03 · 🟢 Bàsic**
Tres resistències de 10, 20 i 30 Ω connectades en sèrie. Quina és la resistència total?
- A) 5,45 Ω.
- B) 30 Ω.
- C) 20 Ω.
- D) 60 Ω.

*Solució:* **D)** — en sèrie se sumen directament: `R_total = R₁ + R₂ + R₃` = 10 + 20 + 30 = **60 Ω**. El distractor «5,45 Ω» és el resultat d'aplicar-hi la fórmula del **paral·lel**. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-04 · 🟢 Bàsic**
Dues resistències de 10 Ω connectades en paral·lel. Quina és la resistència equivalent?
- A) 20 Ω.
- B) 5 Ω.
- C) 10 Ω.
- D) 0,2 Ω.

*Solució:* **B)** — `1/R_total = 1/10 + 1/10 = 2/10` → R_total = **5 Ω**. Regla de comprovació: en paral·lel, la resistència equivalent **sempre és menor que la més petita** del conjunt. El distractor «20 Ω» és sumar-les com si fossin en sèrie, i «0,2 Ω» és quedar-se amb 1/R_total sense invertir-lo. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-05 · 🟡 Mitjà**
Un circuit de 120 V té tres resistències en sèrie de 10, 20 i 30 Ω. Quina intensitat hi circula?
- A) 12 A.
- B) 6 A.
- C) 2 A.
- D) 4 A.

*Solució:* **C)** — dos passos: primer la resistència total (10 + 20 + 30 = 60 Ω) i després Ohm al conjunt: `I_total = V / R_total` = 120 / 60 = **2 A**. Els distractors surten d'aplicar Ohm a una sola resistència: 120/10 = 12 A, 120/20 = 6 A i 120/30 = 4 A. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-06 · 🟡 Mitjà**
Per una resistència de 10 Ω hi circulen 3 A durant 2 minuts. Quina calor dissipa per efecte Joule?
- A) 10,8 kJ.
- B) 3,6 kJ.
- C) 180 J.
- D) 1,08 kJ.

*Solució:* **A)** — `Q = I² · R · t`, amb el temps **en segons** (2 min = 120 s): Q = 3² × 10 × 120 = 9 × 10 × 120 = **10.800 J = 10,8 kJ**. Els paranys: oblidar **elevar la intensitat al quadrat** (3 × 10 × 120 = 3,6 kJ), deixar el temps **en minuts** (9 × 10 × 2 = 180 J) o perdre un zero (1,08 kJ). *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-07 · 🟡 Mitjà**
Dues resistències de 46 Ω connectades en paral·lel s'alimenten a 230 V. Quina intensitat total hi circula?
- A) 2,5 A.
- B) 5 A.
- C) 10 A.
- D) 20 A.

*Solució:* **C)** — en **paral·lel** amb dues resistències **iguals**, la resistència equivalent és la **meitat**: 46 / 2 = 23 Ω. Aplicant la llei d'Ohm, I = V / R = 230 / 23 = **10 A** (5 A per branca). Els paranys són **sumar-les** com si fossin en sèrie (92 Ω → 2,5 A), fer servir una sola resistència (46 Ω → 5 A) o dividir-la dues vegades (11,5 Ω → 20 A). *(§4.1 · §5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-08 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** respecte a les connexions de receptors en sèrie i en paral·lel:
- A) En sèrie la tensió és comuna als receptors i les resistències se sumen.
- B) En paral·lel la intensitat és comuna i la resistència total és la suma de totes.
- C) En paral·lel la resistència total queda entre la resistència més gran i la més petita.
- D) En sèrie la intensitat és comuna i les resistències se sumen.

*Solució:* **D)** — en **sèrie** el que comparteixen tots els receptors és la **intensitat**, i les resistències **se sumen** (`R_total = R₁ + R₂ + …`). En **paral·lel** el que comparteixen és la **tensió**, i la resistència equivalent (`1/R_total = 1/R₁ + 1/R₂ + …`) **sempre és menor que la resistència més petita** del conjunt, mai un valor intermedi. *(§5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-09 · 🔴 Avançat**
Un circuit alimentat a 24 V té dues resistències de 6 Ω connectades en paral·lel, i aquest conjunt està connectat en sèrie amb una resistència de 9 Ω. Quina intensitat subministra la font i quina passa per cadascuna de les resistències de 6 Ω?
- A) La font subministra 2 A, i per cada resistència de 6 Ω hi passa 1 A.
- B) La font subministra 1,6 A, i per cada resistència de 6 Ω hi passen 0,8 A.
- C) La font subministra 2 A, i per cada resistència de 6 Ω hi passen 2 A.
- D) La font subministra 1,14 A, i per cada resistència de 6 Ω hi passen 1,14 A.

*Solució:* **A)** — primer es redueix el paral·lel: `1/R = 1/6 + 1/6` → **3 Ω**. Després la sèrie: 3 + 9 = **12 Ω**. Per la llei d'Ohm, I = 24 / 12 = **2 A**. Aquesta intensitat arriba al paral·lel i es reparteix entre les dues branques, que són iguals: **1 A** per cadascuna. Els paranys: sumar el paral·lel com si fos una sèrie (6 + 6 + 9 = 21 Ω → 1,14 A, i a més suposar-la igual a cada branca); creure que en un paral·lel la intensitat sencera passa per cada branca (2 A), quan el que es manté és la **tensió**; o comptar només una branca del paral·lel (6 + 9 = 15 Ω → 1,6 A a la font, i 0,8 A per branca). *(§4.1 · §5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-10 · 🟡 Mitjà**
Què passa amb la intensitat total d'un circuit en paral·lel si un dels receptors es desconnecta?
- A) Augmenta, perquè el corrent es reparteix entre menys branques.
- B) Es manté igual, perquè la tensió de la font no canvia.
- C) Cau a zero, perquè el circuit queda obert.
- D) Disminueix, perquè hi ha una branca menys.

*Solució:* **D)** — en paral·lel, si un receptor falla **els altres continuen funcionant** i **la intensitat total disminueix, perquè hi ha una branca menys** per on circula corrent. El circuit que s'atura del tot quan falla un receptor és el de **sèrie**. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-11 · 🟡 Mitjà**
En un circuit en sèrie de 60 V amb resistències de 10 Ω i 20 Ω, quina caiguda de tensió hi ha a la de 20 Ω?
- A) 20 V.
- B) 40 V.
- C) 60 V.
- D) 30 V.

*Solució:* **B)** — **R_total = 10 + 20 = 30 Ω**; **I = 60/30 = 2 A**; la caiguda a la de 20 Ω és **V = I × R = 2 × 20 = 40 V** (i 20 V a la de 10 Ω). En sèrie la tensió es reparteix; tota la tensió (60 V) només la tindria cada receptor en paral·lel, i 30 V és repartir-la a parts iguals sense tenir en compte les resistències. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-12 · 🟡 Mitjà**
Davant d'un risc de contacte elèctric, per què els guants, les botes i la banqueta dielèctrics protegeixen el bomber?
- A) Perquè es connecten en paral·lel amb el cos i desvien el corrent a terra.
- B) Perquè es posen en sèrie amb el cos i n'augmenten molt la resistència total.
- C) Perquè converteixen el corrent altern en continu, que no provoca fibril·lació.
- D) Perquè redueixen la tensió de la font per sota dels 50 V considerats segurs.

*Solució:* **B)** — els equips dielèctrics (guants i botes —EPI—, perxa i banqueta —EPC—) es posen **en sèrie amb el nostre cos** per **augmentar moltíssim la resistència total**: amb I = V / R_total, el corrent que passa és insignificant i imperceptible. No modifiquen la tensió de la font ni el tipus de corrent. *(§5.2.1 · §9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-13 · 🔴 Avançat**
Tres resistències de 30 Ω en paral·lel s'alimenten a 90 V. Quina és la resistència equivalent i la intensitat total?
- A) 90 Ω i 1 A.
- B) 30 Ω i 3 A.
- C) 10 Ω i 3 A.
- D) 10 Ω i 9 A.

*Solució:* **D)** — en paral·lel, **1/R = 1/30 + 1/30 + 1/30 = 3/30** → **R = 10 Ω**, i **I = 90/10 = 9 A** (3 A per branca). 90 Ω i 1 A és tractar-les en sèrie; 3 A és la intensitat d'una sola branca. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-14 · 🔴 Avançat**
Un circuit de 30 V té una resistència de 5 Ω en sèrie amb un conjunt de dues de 20 Ω en paral·lel. Quina intensitat circula per cada branca del paral·lel?
- A) 1 A.
- B) 0,5 A.
- C) 2 A.
- D) 1,2 A.

*Solució:* **A)** — el paral·lel de 20 Ω i 20 Ω equival a **10 Ω**; amb la de 5 Ω en sèrie, **R_total = 15 Ω** i **I = 30/15 = 2 A**. Aquests 2 A es reparteixen a parts iguals entre les dues branques: **1 A per branca**. 2 A és el total, no el de cada branca; 1,2 A surt de sumar 5 + 20 i oblidar l'altra branca. *(§5.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-15 · ⚫ Molt difícil**
Dues estufes resistives de 23 Ω cadascuna estan connectades en paral·lel a 230 V. Si una s'avaria i el seu circuit queda obert, quina intensitat total subministra la font abans i després de l'avaria?
- A) 20 A abans i 20 A després, perquè la tensió de la font no canvia.
- B) 5 A abans i 0 A després, perquè el circuit queda obert.
- C) 20 A abans i 10 A després, perquè hi ha una branca menys.
- D) 20 A abans i 0 A després, perquè el circuit queda obert.

*Solució:* **C)** — abans: cada branca rep la tensió de la font, Iᵢ = 230 / 23 = 10 A, i `I_total = I₁ + I₂` = **20 A**. Després: l'estufa sana continua a 230 V i consumeix els seus 10 A, i com que hi ha **una branca menys** la intensitat total baixa a **10 A**. Mantenir els 20 A és oblidar que la branca avariada ja no consumeix; 0 A és aplicar el comportament de la **sèrie**, on un receptor obert ho atura tot; i 5 A és calcular-les en sèrie (46 Ω). *(§5.2.1 · §5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-16 · ⚫ Molt difícil**
Dos receptors resistius de 10 Ω i 30 Ω estan connectats en sèrie a una font de 80 V. Quina potència dissipa el receptor de 30 Ω?
- A) 120 W.
- B) 160 W.
- C) 60 W.
- D) Uns 213 W.

*Solució:* **A)** — tres passos. Resistència total en sèrie: 10 + 30 = 40 Ω; intensitat comuna: I = 80 / 40 = **2 A**; potència al receptor: P = I² × R = 4 × 30 = **120 W** (equivalent a caiguda Vᵢ = 2 × 30 = 60 V per 2 A). 160 W és la potència de tot el circuit (80 V × 2 A); 60 W és la caiguda de tensió en volts presa com a potència; i uns 213 W surten d'aplicar els 80 V sencers al receptor de 30 Ω, com si fos en paral·lel. *(§4.3 · §5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

## Teòrics

### 4. Fonaments, circuits i símil hidràulic *(§2 · §5 · §6)*

**P11-FON-01 · 🟢 Bàsic**
Quin és el sentit real del moviment dels electrons en un circuit de corrent continu i quin és el sentit convencional del corrent?
- A) Real, del pol positiu al negatiu; convencional, del negatiu al positiu.
- B) Tots dos van del pol negatiu al positiu, perquè el convencional es va corregir.
- C) Real, del pol negatiu al positiu; convencional, canvia periòdicament de sentit.
- D) Real, del pol negatiu al positiu; convencional, del positiu al negatiu.

*Solució:* **D)** — els electrons es mouen realment del pol **negatiu** (excés d'electrons) al **positiu** (manca d'electrons); el sentit **convencional**, establert abans de descobrir l'electró, va **del positiu (+) al negatiu (−)**. El canvi periòdic de sentit és propi del corrent altern, no de cap convenció. *(§2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-02 · 🟢 Bàsic**
Quina afirmació sobre els materials conductors és correcta segons el manual d'electricitat?
- A) Com més llarg i gruixut és, més corrent pot transportar; l'aigua amb sals n'és un exemple.
- B) Com més curt i gruixut és, més corrent pot transportar; l'aigua amb sals n'és un exemple.
- C) Com més curt i prim és, més corrent pot transportar; la fusta seca n'és un exemple.
- D) Com més curt i gruixut és, més corrent pot transportar; la fusta seca n'és un exemple.

*Solució:* **B)** — un conductor transporta més corrent **com més curt i gruixut** és, i el manual en dona com a exemples el coure, l'alumini, els metalls i l'**aigua amb sals**. La **fusta seca** és un exemple d'**aïllant** (dielèctric), com el plàstic, la goma, el vidre, la ceràmica o l'aire. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-03 · 🟢 Bàsic**
Què és la tensió de ruptura d'un material aïllant?
- A) La tensió a la qual el material aïllant es fon.
- B) La tensió màxima que el material pot generar.
- C) La tensió mínima que necessita per aïllar correctament.
- D) El valor a partir del qual l'aïllant es comporta com a conductor.

*Solució:* **D)** — la tensió de ruptura és el **valor a partir del qual un aïllant es comporta com a conductor**: els aïllants (dielèctrics) impedeixen el pas del corrent **en condicions normals**, però si s'arriba a aquesta tensió passen a conduir. Per això cap aïllament és segur a qualsevol tensió. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-04 · 🟢 Bàsic**
Què caracteritza un material semiconductor segons el manual d'electricitat?
- A) Que té una conductivitat molt alta, com el coure.
- B) Que té una conductivitat intermèdia i controlable.
- C) Que impedeix sempre el pas del corrent elèctric.
- D) Que condueix amb corrent altern però no amb continu.

*Solució:* **B)** — un **semiconductor** té una conductivitat **intermèdia** entre conductor i aïllant i, sobretot, **controlable**, i això és el que el fa la base dels components electrònics (silici, germani). La conductivitat alta és pròpia dels **conductors** (coure, alumini), i impedir el pas del corrent, dels **aïllants** —que, a més, poden conduir si s'arriba a la tensió de ruptura. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-05 · 🟡 Mitjà**
Quins són els quatre components essencials de tot circuit elèctric simple?
- A) Font de tensió, resistència, fusible i presa de terra.
- B) Font de tensió, conductors, receptor o càrrega i interruptor.
- C) Generador, transformador, receptor i conductor de retorn.
- D) Tensió, intensitat, resistència i potència del receptor.

*Solució:* **B)** — tot circuit simple necessita **font de tensió** (crea la diferència de potencial), **conductors** (transporten el corrent amb mínima resistència), **receptor o càrrega** (converteix l'energia en llum, calor o moviment) i **interruptor** o element de control (obre i tanca el circuit). ⚠️ Els conductors no sempre són cables: en un **curtcircuit** és el propi conductor el que dissipa l'energia com a **calor intensa**, i en una **electrocució** el **cos humà actua de conductor i de receptor alhora**. Tensió, intensitat, resistència i potència són magnituds, no components. *(§5 · §5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-06 · 🟡 Mitjà**
En el símil hidràulic del manual d'electricitat, a què equival un circuit elèctric tancat?
- A) A una vàlvula tancada, perquè l'aigua queda retinguda al circuit.
- B) A una bomba aturada, perquè sense impulsió no hi ha moviment.
- C) A una vàlvula oberta, perquè hi ha circulació d'aigua.
- D) A una canonada escanyada, perquè el cabal troba resistència.

*Solució:* **C)** — ⚠️ és la correspondència **contraintuïtiva** que el manual assenyala expressament: una **vàlvula oberta** equival a un **circuit tancat** (hi ha circulació), i una **vàlvula tancada** a un **circuit obert**. La resta del símil: la **tensió** és la **pressió**, la **intensitat** el **cabal**, la **resistència** l'**escanyament o la rugositat** de la canonada i el **generador** la **bomba**. *(§6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-07 · 🟡 Mitjà**
Quina diferència hi ha entre un curtcircuit i una electrocució segons el manual d'electricitat?
- A) Al curtcircuit el cos fa de conductor i receptor; a l'electrocució, el cable dissipa la calor.
- B) Al curtcircuit el cable fa de receptor previst; a l'electrocució, el cos només fa de conductor.
- C) Al curtcircuit el conductor dissipa l'energia com a calor; a l'electrocució, el cos és conductor i receptor.
- D) Tots dos són contactes directes amb una fase, i en tots dos el cos humà fa de receptor del corrent.

*Solució:* **C)** — en un **curtcircuit**, sense una càrrega prevista, **el propi conductor dissipa l'energia com a calor intensa**; en una **electrocució**, **el cos humà actua com a conductor i receptor alhora**. En el curtcircuit no hi ha cap receptor previst, i el manual no el defineix com un contacte de persones. *(§5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-08 · 🟡 Mitjà**
En el símil hidràulic del manual d'electricitat, a què equivalen la caiguda de tensió en un receptor i la càrrega elèctrica?
- A) A la pèrdua de càrrega i a la quantitat o volum d'aigua.
- B) A la pèrdua de càrrega i al cabal que circula.
- C) A la pressió de l'aigua i al volum total circulat en un temps.
- D) A l'escanyament de la canonada i a la quantitat d'aigua.

*Solució:* **A)** — al símil hidràulic, la **caiguda de tensió** equival a la **pèrdua de càrrega** i la **càrrega elèctrica** (C) a la **quantitat o volum d'aigua**. El **cabal** és la intensitat; la **pressió**, la tensió; l'**escanyament**, la resistència; i el **volum total circulat en un temps**, l'energia o consum. *(§6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-09 · ⚫ Molt difícil**
Quina d'aquestes classificacions de materials segons el seu comportament elèctric és correcta en els tres casos?
- A) Silici: conductor · aigua amb sals: conductor · ceràmica: aïllant.
- B) Germani: semiconductor · aigua amb sals: aïllant · aire: aïllant.
- C) Silici: semiconductor · alumini: conductor · vidre: semiconductor.
- D) Germani: semiconductor · aigua amb sals: conductor · goma: aïllant.

*Solució:* **D)** — el **germani** és un **semiconductor** (com el silici), l'**aigua amb sals** és un **conductor** (com el coure, l'alumini i els metalls) i la **goma** és un **aïllant** (com el plàstic, el vidre, la ceràmica, la fusta seca i l'aire). Cada una de les altres combinacions en falla exactament una: el silici no és conductor sinó semiconductor; l'aigua amb sals no és aïllant; i el vidre no és semiconductor sinó aïllant. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

### 5. Magnituds elèctriques *(§3)*

**P11-MAG-01 · 🟢 Bàsic**
A quants electrons equival 1 coulomb i com es defineix 1 ampere a partir d'aquesta unitat?
- A) 6,242·10¹⁸ electrons; 1 A és el pas d'1 coulomb per hora.
- B) 6,242·10¹⁵ electrons; 1 A és el pas d'1 coulomb per segon.
- C) 6,242·10¹⁸ electrons; 1 A és el pas d'1 coulomb per segon.
- D) 6,242·10²¹ electrons; 1 A és el pas d'1 coulomb per segon.

*Solució:* **C)** — 1 coulomb equival a **6,242·10¹⁸** electrons (més de sis mil milions de milions), i **1 ampere** és el pas d'**1 coulomb per segon**: la intensitat és càrrega per unitat de temps. La càrrega per hora és la idea que hi ha darrere de la capacitat en **Ah**, no de l'ampere. *(§3.1 · §3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-02 · 🟢 Bàsic**
Què és la tensió elèctrica i què passa entre dos punts que tenen el mateix potencial?
- A) La càrrega que passa per segon; entre aquests punts circula la intensitat màxima.
- B) La «força» que impulsa els electrons; entre aquests punts no hi ha moviment d'electrons.
- C) La «força» que impulsa els electrons; entre aquests punts la resistència és nul·la.
- D) L'oposició al pas del corrent; entre aquests punts no hi ha moviment d'electrons.

*Solució:* **B)** — la **tensió** (voltatge o diferència de potencial) és la «força» que **impulsa els electrons** a moure's per un conductor; sense tensió **no hi ha moviment d'electrons**, i entre dos punts al mateix potencial (diferència de potencial = 0) no hi ha impuls. La càrrega per segon és la **intensitat** i l'oposició al pas del corrent, la **resistència**. *(§3.2 · §3.3 · §3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-03 · 🟢 Bàsic**
Què li passa a la resistència de la majoria de materials quan augmenta la temperatura, i quina relació té amb la conductivitat?
- A) Augmenta, i és inversa a la conductivitat.
- B) Disminueix, i és inversa a la conductivitat.
- C) Augmenta, i és proporcional a la conductivitat.
- D) No varia, i és inversa a la conductivitat.

*Solució:* **A)** — en la majoria de materials, a **més temperatura, més resistència**; i la resistència **és inversa a la conductivitat**: els conductors tenen baixa resistència i els aïllants, molt alta. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-04 · 🟢 Bàsic**
Quina és la diferència entre potència i energia elèctrica?
- A) Són la mateixa magnitud, expressada en unitats diferents.
- B) La potència és el consum acumulat (Wh) i l'energia, el ritme instantani (W).
- C) La potència és el ritme instantani (W) i l'energia, la potència acumulada (Wh).
- D) L'energia es mesura en W i la potència en Wh, que és la que es paga.

*Solució:* **C)** — la **potència** és el ritme **instantani** de consum (W) i l'**energia**, la potència **acumulada** al llarg del temps (Wh): `E = P · t`. Símil del manual: la potència és la velocitat (km/h) i l'energia, la distància recorreguda (km). L'energia és el que es paga a la factura. *(§3.5 · §3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-05 · 🟢 Bàsic**
Què cal fer per convertir la capacitat d'una bateria (Ah) en energia emmagatzemada (Wh)?
- A) Multiplicar-la per la tensió.
- B) Dividir-la per la tensió.
- C) Multiplicar-la per la resistència interna.
- D) Res: Ah i Wh són la mateixa magnitud.

*Solució:* **A)** — **Wh = Ah × V**: cal multiplicar per la tensió. La capacitat en Ah només compta **càrrega**; per saber l'energia cal la tensió. Exemple del manual: una bateria Hilti de 22 V i 5,2 Ah ≈ **115 Wh**. *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-06 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** respecte a les magnituds elèctriques:
- A) La potència es mesura en Wh i l'energia en W.
- B) Per convertir els Ah d'una bateria en Wh cal multiplicar-los per la tensió.
- C) Com més alta és la temperatura, menor és la resistència de la majoria de materials.
- D) Un coulomb equival aproximadament a 6,242·10¹⁵ electrons.

*Solució:* **B)** — la relació és `Wh = Ah × V`: els **Ah** mesuren **càrrega** i no diuen res de l'energia fins que no s'hi incorpora la tensió. Les altres tres estan invertides o canviades: la **potència** va en **W** (és **instantània**) i l'**energia** en **Wh** (és **acumulada**); a **més temperatura**, **més** resistència en la majoria de materials; i un coulomb són **6,242·10¹⁸** electrons, no 10¹⁵. *(§3.1 · §3.4 · §3.5 · §3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-07 · 🟡 Mitjà**
En el símil hidràulic del manual d'electricitat, a què equival la potència elèctrica?
- A) Al volum total d'aigua que ha circulat en un temps.
- B) A la reacció del raig: pressió per cabal.
- C) A l'escanyament o la rugositat de la canonada.
- D) A la pèrdua de càrrega al llarg de la mànega.

*Solució:* **B)** — al símil hidràulic, la **potència** equival a la **reacció del raig d'aigua (pressió × cabal)**, igual que P = V × I. El volum total circulat és l'**energia**, l'escanyament és la **resistència** i la pèrdua de càrrega, la **caiguda de tensió**. *(§6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-08 · 🟡 Mitjà**
Quanta energia té, aproximadament, una bateria de 48 V i 100 Ah?
- A) 4,8 kWh.
- B) 148 Wh.
- C) 2,08 kWh.
- D) 480 Wh.

*Solució:* **A)** — per passar de **capacitat (Ah)** a **energia (Wh)** cal multiplicar per la tensió: **Wh = Ah × V = 100 × 48 = 4.800 Wh = 4,8 kWh**. 148 Wh és sumar; 2,08 kWh, dividir; 480 Wh, un zero de menys. *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-09 · ⚫ Molt difícil**
Segons el manual, un cotxe elèctric consumeix de 15 a 20 kWh per recórrer 100 km. Si té una bateria de 60 kWh que treballa a 400 V, quina autonomia teòrica té en el cas de més consum i quina capacitat en Ah té la bateria?
- A) 300 km i 150 Ah.
- B) 400 km i 150 Ah.
- C) 300 km i 15 Ah.
- D) 400 km i 6,7 Ah.

*Solució:* **A)** — dos càlculs. Autonomia amb el consum més alt (20 kWh/100 km): 60 / 20 × 100 = **300 km**. Capacitat: de **Wh = Ah × V** s'obté Ah = Wh / V = 60.000 / 400 = **150 Ah**. 400 km és l'autonomia amb el consum més baix (15 kWh), que no és el que demana l'enunciat; 15 Ah és perdre un zero en passar els kWh a Wh; i 6,7 Ah és dividir la tensió entre l'energia en kWh. Els 400 V són una de les dues tensions de treball dels vehicles elèctrics que cita el manual (400 o 800 V). *(§3.6 · §4.4)*

> **PAU** — ⬜ pendent · Feedback:

### 6. Corrent altern *(§7)*

**P11-AC-01 · 🟢 Bàsic**
Què indica la freqüència d'un corrent altern i quin valor té a la xarxa europea?
- A) Les inversions de sentit per segon, i a Europa és de 50 Hz.
- B) Els cicles complets per segon, i a Europa és de 60 Hz.
- C) La durada de cada cicle, i a Europa és de 20 ms.
- D) Els cicles complets per segon, i a Europa és de 50 Hz.

*Solució:* **D)** — la **freqüència** indica quants **cicles complets** fa l'ona per segon, i a Europa és de **50 Hz**. Cada cicle dura **20 ms** (això és el període, no la freqüència) i, com que la polaritat canvia dues vegades per cicle, el sentit s'inverteix **100 vegades per segon**, no 50. *(§7.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-02 · 🟢 Bàsic**
Quantes vegades per segon s'inverteix el sentit del corrent a la xarxa elèctrica europea?
- A) 50.
- B) 20.
- C) 25.
- D) 100.

*Solució:* **D)** — dins de cada cicle la polaritat canvia **dues vegades** (passant per zero): 50 cicles × 2 = **100 inversions per segon**. El parany és respondre 50, que són els **cicles**, no les inversions; 20 és la durada del cicle en mil·lisegons. *(§7.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-03 · 🟢 Bàsic**
Si la tensió eficaç entre fase i neutre d'una xarxa monofàsica europea és de 230 V, quin és el valor de pic de l'ona?
- A) ≈ 325 V.
- B) 230 V.
- C) 400 V.
- D) 566 V.

*Solució:* **A)** — l'ona sinusoïdal puja i baixa; els 230 V són el valor **eficaç** (RMS), i el pic és d'aproximadament **325 V**. Els 400 V són la tensió de línia trifàsica (entre dues fases) i els 566 V, el pic d'aquesta tensió de línia. *(§7.2.1 · §7.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-04 · 🟢 Bàsic**
Què és la tensió eficaç (RMS) d'un corrent altern?
- A) La tensió màxima que assoleix l'ona sinusoïdal en cada cicle.
- B) La mitjana aritmètica de tots els valors instantanis de l'ona.
- C) La tensió contínua que produiria el mateix efecte en una càrrega resistiva.
- D) La tensió que es mesura entre dues fases d'un sistema trifàsic.

*Solució:* **C)** — la tensió eficaç (RMS, *Root Mean Square*, mitjana **quadràtica**, no aritmètica) és **la tensió contínua que produiria el mateix efecte** de calor o treball en una **càrrega resistiva**. Per això la xarxa es descriu com a 230 V tot i que el pic sigui de ≈ 325 V. La tensió entre dues fases és la tensió de línia (400 V). *(§7.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-05 · 🟢 Bàsic**
Quin desfasament hi ha entre les fases d'un sistema trifàsic i quina és la tensió de línia a Europa?
- A) 90° i 230 V.
- B) 120° i 400 V.
- C) 180° i 400 V.
- D) 120° i 230 V.

*Solució:* **B)** — tres corrents desfasats **120°** entre si (L1/L2/L3 o R/S/T), i la tensió **entre dues fases** (tensió de línia) és de **400 V**. Els 230 V són fase-neutre, no entre fases. *(§7.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-06 · 🟢 Bàsic**
En corrent altern, com es comporta la intensitat respecte de la tensió en una càrrega inductiva com un motor?
- A) Estan exactament en fase.
- B) La intensitat va avançada.
- C) No hi ha cap relació entre elles.
- D) La intensitat va endarrerida.

*Solució:* **D)** — a les càrregues **inductives** (motors, transformadors, solenoides) la intensitat va **endarrerida** respecte de la tensió (símil de la molla: el remolc arrenca després que el cotxe); a les **capacitives** va **avançada**, i a les **resistives**, en fase. *(§7.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-07 · 🟢 Bàsic**
En el símil del got de cervesa que fa servir el manual per a la potència en corrent altern, què representa l'escuma?
- A) La potència activa (P).
- B) La potència aparent (S).
- C) La potència reactiva (Q).
- D) El factor de potència.

*Solució:* **C)** — l'escuma és la **potència reactiva (Q)**: ocupa espai però no fa treball útil (var). **P (activa)** és el líquid que es pot beure, la que fa feina útil (W), i **S (aparent)** és el volum total del got, tot el que la xarxa ha de subministrar (VA). *(§7.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-08 · 🟡 Mitjà**
Com es corregeix habitualment un factor de potència baix en una indústria amb molts motors?
- A) Instal·lant bateries de condensadors.
- B) Afegint més motors al sistema.
- C) Augmentant la tensió de subministrament.
- D) Reduint la freqüència de la xarxa.

*Solució:* **A)** — amb **bateries de condensadors**: els condensadors (càrregues capacitives) generen potència reactiva «oposada» a la dels **motors** (inductius) i la compensen. Un factor de potència baix (cos φ lluny d'1) obliga a més intensitat per a la mateixa potència útil: més pèrdues (van amb I²), infraestructura sobredimensionada i **penalitzacions econòmiques**. *(§7.2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-09 · 🟡 Mitjà**
Quina diferència hi ha entre rectificació i inversió del corrent elèctric?
- A) La rectificació passa d'AC a DC amb díodes; la inversió, de DC a AC amb inversors.
- B) La rectificació passa de DC a AC amb díodes; la inversió, d'AC a DC amb condensadors.
- C) La rectificació modifica la tensió dins del mateix tipus de corrent; la inversió, la freqüència.
- D) Totes dues passen d'AC a DC, i només es diferencien pel rendiment del dispositiu.

*Solució:* **A)** — la **rectificació (AC → DC)** es fa principalment amb **díodes**, que deixen passar el corrent en un sol sentit, i s'hi afegeixen **condensadors** per suavitzar la tensió resultant: és el que fan els carregadors de mòbil o el pont entre l'alternador del cotxe i la bateria. La **inversió (DC → AC)** la fan els **inversors** o onduladors, que commuten la DC ràpidament per simular una ona AC: fotovoltaica, vehicles elèctrics i SAI. Modificar el voltatge o la freqüència dins del mateix tipus són les conversions **DC/DC** i **AC/AC**. *(§7.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-10 · 🔴 Avançat**
Una màquina trifàsica equilibrada consumeix 2 kW de potència activa per fase, amb un factor de potència de 0,8. Quina és la seva potència activa total i quina potència aparent ha de subministrar la xarxa?
- A) 6 kW i 4,8 kVA.
- B) 6 kW i 7,5 kVA.
- C) 2 kW i 2,5 kVA.
- D) 8 kW i 10 kVA.

*Solució:* **B)** — en un sistema trifàsic equilibrat, `P_total = 3 × P_fase` = 3 × 2 = **6 kW**. El **factor de potència** és la relació entre la potència activa i l'aparent (`cos φ = P / S`), de manera que S = 6 / 0,8 = **7,5 kVA**: l'aparent sempre és **més gran** que l'activa quan hi ha desfasament. Els paranys: multiplicar pel factor de potència en lloc de dividir (6 × 0,8 = 4,8 kVA, que seria més petita que l'activa); oblidar les tres fases (2 kW i 2,5 kVA); o comptar quatre conductors (tres fases i neutre) com si fossin quatre fases (8 kW i 10 kVA). *(§7.2.2 · §7.2.4 · §7.2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-11 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre el corrent altern i l'electromagnetisme:
- A) A 50 Hz cada cicle dura 20 ms, i dins de cada cicle la polaritat canvia dues vegades.
- B) A Europa, la tensió eficaç entre fase i neutre és de 230 V, amb un pic d'uns 325 V, i la tensió entre dues fases d'un sistema trifàsic és de 400 V.
- C) En una càrrega inductiva la intensitat va avançada respecte a la tensió, i per compensar-ho s'hi instal·len bateries de bobines.
- D) Els transformadors només funcionen amb corrent altern, perquè necessiten un camp magnètic variable.

*Solució:* **C)** — la falsa és la de les càrregues inductives: en una càrrega **inductiva** (motors, transformadors) la intensitat va **endarrerida** respecte a la tensió; és en les **capacitives** on va avançada. Per compensar la reactiva dels motors s'instal·len **bateries de condensadors**, no de bobines. Les altres són certes: a **50 Hz** cada cicle dura **20 ms** i la polaritat canvia **dues vegades**; a Europa la tensió eficaç és de **230 V** (pic de ~**325 V**) i la de línia trifàsica, de **400 V**; i els **transformadors** només funcionen amb **corrent altern**, perquè cal un camp magnètic **variable** per induir corrent al secundari. *(§7.2 · §7.2.1 · §7.2.2 · §7.2.3 · §7.2.5 · §8.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-12 · 🟡 Mitjà**
En corrent altern, quin tipus de càrrega fa que la intensitat vagi avançada respecte de la tensió?
- A) Una càrrega resistiva, com una estufa.
- B) Una càrrega inductiva, com un motor o un transformador.
- C) Una càrrega capacitiva, com un condensador.
- D) Qualsevol càrrega connectada en trifàsic.

*Solució:* **C)** — a les **càrregues capacitives** (condensadors, fonts d'alimentació, llums LED) **la intensitat va avançada** respecte de la tensió, perquè s'està carregant el camp elèctric del condensador. A les **inductives** va endarrerida, i a les **resistives** van en fase. *(§7.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-13 · 🟡 Mitjà**
Un grup electrogen de 10 kVA alimenta electrobombes amb un factor de potència baix. Què pot passar?
- A) Que doni més de 10 kW, perquè els motors retornen energia reactiva.
- B) Que doni només 8 o 9 kW, perquè una part és potència reactiva.
- C) Que doni exactament 10 kW, perquè kVA i kW són equivalents.
- D) Que s'aturi, perquè els generadors no admeten càrregues inductives.

*Solució:* **B)** — la capacitat dels generadors es dona en **kVA** (potència aparent); amb càrregues molt **inductives** i factor de potència baix, un equip de **10 kVA podria subministrar només 8 o 9 kW** de potència activa. Potència aparent i activa només coincideixen pràcticament si la càrrega és resistiva (FP ≈ 1). *(§7.2.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-14 · 🟡 Mitjà**
Quin avantatge té el corrent altern trifàsic respecte del monofàsic?
- A) Que el corrent pel neutre és màxim, i així protegeix millor.
- B) Que funciona en corrent continu, sense desfasaments.
- C) Que només necessita un conductor per transportar la potència.
- D) Que dona una potència uniforme i camps magnètics rotatoris.

*Solució:* **D)** — el **trifàsic** dona **potència uniforme** (menys vibracions), **més potència amb menys secció de cable** i **camps magnètics rotatoris** (motors més robustos). En condicions equilibrades, el corrent pel neutre és **pràcticament zero**, i un sistema complet té tres fases i neutre. *(§7.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-15 · 🟡 Mitjà**
Quina conversió fa un variador de velocitat de motors?
- A) AC/AC, sovint passant per AC → DC → AC.
- B) DC/DC, per elevar la tensió de la bateria.
- C) Només rectificació, d'AC a DC.
- D) Inversió, de DC a AC, des d'una bateria.

*Solució:* **A)** — els **variadors de velocitat** fan una conversió **AC/AC** per modificar voltatge i/o freqüència, **sovint mitjançant un procés AC → DC → AC**. La DC/DC és la dels convertidors step-up o step-down. *(§7.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-16 · 🔴 Avançat**
Assenyala la resposta CORRECTA sobre el corrent altern a Europa:
- A) El cicle dura 20 ms i el sentit s'inverteix 50 vegades per segon.
- B) La tensió de línia és de 400 V, amb un pic de 566 V.
- C) La tensió fase-neutre és de 325 V eficaços i 230 V de pic.
- D) Les fases d'un trifàsic estan desfasades 90° entre si.

*Solució:* **B)** — la **tensió de línia** (entre dues fases) és de **400 V**, amb **566 V de pic**. El cicle dura 20 ms però el sentit s'inverteix **100 vegades per segon**; la fase-neutre és de **230 V eficaços i ~325 V de pic**; i el desfasament és de **120°**. *(§7.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-17 · 🔴 Avançat**
Indica la resposta INCORRECTA sobre el factor de potència:
- A) És la relació entre la potència activa i l'aparent, i es representa amb el cos φ.
- B) Un FP baix obliga a més intensitat per a la mateixa potència útil.
- C) Es corregeix amb bobines, que generen reactiva oposada a la dels motors.
- D) Les càrregues resistives donen un FP proper a 1.

*Solució:* **C)** — és falsa perquè el factor de potència es corregeix amb **condensadors** (càrregues capacitives), que generen potència reactiva oposada a la que consumeixen les càrregues **inductives** com els motors; d'aquí les **bateries de condensadors** de les indústries. La resta és literal: **FP = P/S = cos φ**, un FP baix exigeix **més intensitat**, i les resistives donen **FP ≈ 1**. *(§7.2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-18 · 🔴 Avançat**
Una instal·lació trifàsica equilibrada consumeix 3 kW per fase en una càrrega resistiva. Quina potència total consumeix i quina potència aparent necessita aproximadament?
- A) 3 kW i 3 kVA.
- B) 9 kW i 12 kVA.
- C) 9 kW i 9 kVA.
- D) 3 kW i 9 kVA.

*Solució:* **C)** — en un sistema equilibrat, **P_total = 3 × P_fase = 9 kW**; i com que la càrrega és **resistiva** (FP ≈ 1), la potència aparent pràcticament coincideix amb l'activa: **≈ 9 kVA**. 12 kVA suposaria un FP de 0,75, propi d'una càrrega inductiva. *(§7.2.2 · §7.2.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-19 · ⚫ Molt difícil**
Un equip trifàsic equilibrat té tres resistències calefactores iguals, connectades cadascuna entre una fase i el neutre a 230 V, i cada una consumeix 10 A. Quina és la potència total i quin corrent circula pel neutre?
- A) 6,9 kW, i pel neutre hi circulen 30 A, la suma de les tres fases.
- B) 2,3 kW, i pel neutre no hi circula pràcticament corrent.
- C) 6,9 kW, i pel neutre no hi circula pràcticament corrent.
- D) 12 kW, i pel neutre hi circulen 10 A, els d'una sola fase.

*Solució:* **C)** — dos passos. Potència per fase (càrrega resistiva, FP ≈ 1): P = V × I = 230 × 10 = 2.300 W; total en sistema equilibrat, `P_total = 3 × P_fase` = **6,9 kW**. I com que el sistema està **equilibrat**, el corrent pel neutre és **pràcticament zero**: les tres fases estan desfasades 120° i es compensen. 2,3 kW és oblidar les tres fases; 12 kW surt de fer servir els 400 V de línia quan les resistències estan entre fase i neutre; i sumar 30 A al neutre ignora el desfasament. *(§4.3 · §7.2.2 · §7.2.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-20 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre les conversions entre corrent altern i continu:
- A) La rectificació passa d'AC a DC amb díodes, i els condensadors en suavitzen la tensió.
- B) Els inversors commuten la DC per simular una ona AC, i en porten els SAI i la fotovoltaica.
- C) Els variadors de velocitat fan una conversió AC/AC, sovint amb un procés AC → DC → AC.
- D) L'alternador del cotxe genera DC, i un inversor la converteix en AC per carregar la bateria.

*Solució:* **D)** — és falsa: l'**alternador** del cotxe genera **corrent altern**, que després es **rectifica a DC** per carregar la bateria (les bateries són sempre de corrent continu). La resta és literal del manual: la **rectificació** es fa principalment amb **díodes** i s'hi afegeixen **condensadors** per suavitzar la DC; els **inversors** (onduladors) commuten la DC per simular una ona AC i són a la fotovoltaica, als vehicles elèctrics i als SAI; i els **variadors de velocitat** són conversions AC/AC, sovint AC → DC → AC. *(§7.1 · §7.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-21 · ⚫ Molt difícil**
Unes electrobombes amb una potència activa total de 6 kW i un factor de potència de 0,75 s'han d'alimentar amb un grup electrogen de 7,5 kVA. Pot alimentar-les?
- A) No: necessiten 8 kVA de potència aparent i el grup només en dona 7,5.
- B) Sí: el grup es dimensiona en kW, i 6 kW és menys que 7,5.
- C) Sí: necessiten 4,5 kVA (6 × 0,75), i el grup en dona 7,5.
- D) Sí: un factor de potència baix redueix la intensitat necessària.

*Solució:* **A)** — el factor de potència és `cos φ = P / S`, i per tant la potència aparent necessària és S = 6 / 0,75 = **8 kVA**, més que els **7,5 kVA** del grup. Els generadors es dimensionen en **kVA** (potència aparent) perquè han de subministrar l'activa i la reactiva; amb càrregues inductives com les electrobombes, el grup dona menys kW que els seus kVA. Multiplicar per 0,75 en comptes de dividir dona una aparent més petita que l'activa, cosa impossible; i un FP baix **augmenta** la intensitat per a la mateixa potència útil, no la redueix. *(§7.2.5 · §7.2.6)*

> **PAU** — ⬜ pendent · Feedback:

### 7. Electromagnetisme *(§8)*

**P11-EM-01 · 🟢 Bàsic**
Segons els principis de l'electromagnetisme, com és el camp magnètic que crea un conductor pel qual circula corrent altern?
- A) Constant, proporcional a la intensitat i independent de la distància al conductor.
- B) Variable, proporcional a la intensitat i més feble com més lluny del conductor.
- C) Variable, independent de la intensitat i més intens com més lluny del conductor.
- D) Constant, inversament proporcional a la intensitat i a la distància al conductor.

*Solució:* **B)** — un corrent elèctric genera un **camp magnètic** al voltant del conductor; la seva força és **proporcional a la intensitat**, disminueix ràpidament en allunyar-se (**inversament proporcional a la distància**) i, si el corrent és **variable** com l'altern, el camp també és **variable**. *(§8.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-02 · 🟢 Bàsic**
Amb quin tipus de corrent funcionen els transformadors?
- A) Només amb corrent continu.
- B) Només amb corrent altern.
- C) Amb tots dos indistintament.
- D) Només amb corrent trifàsic.

*Solució:* **B)** — els transformadors funcionen **només amb corrent altern**: són dues bobines que comparteixen camp magnètic, i **cal que el camp sigui variable** per induir corrent a la secundària. Són **reversibles**, i variant el nombre d'espires es puja o baixa la tensió. *(§8.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-03 · 🟢 Bàsic**
Quina transformació d'energia fa un generador elèctric?
- A) Converteix energia elèctrica en energia mecànica.
- B) Emmagatzema energia elèctrica per alliberar-la després.
- C) Transforma la tensió d'un circuit de corrent altern.
- D) Converteix energia mecànica en energia elèctrica.

*Solució:* **D)** — el generador **converteix energia mecànica en elèctrica**, el procés **invers al motor**: un camp magnètic que gira és «vist» com a variable per una bobina quieta i hi indueix corrent. Convertir energia **elèctrica** en **mecànica** és el que fa el **motor**, i transformar la tensió, el **transformador**. *(§8.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-04 · 🟢 Bàsic**
Com varia el camp magnètic generat per un conductor a mesura que ens n'allunyem?
- A) Disminueix ràpidament: és inversament proporcional a la distància.
- B) Es manté constant a qualsevol distància del conductor.
- C) Augmenta amb la distància, perquè el camp s'expandeix.
- D) Depèn només del material del conductor, no de la distància.

*Solució:* **A)** — la força del camp és **proporcional a la intensitat** i **inversament proporcional a la distància**, així que disminueix ràpidament en allunyar-se del conductor. *(§8.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-05 · 🟡 Mitjà**
Per què una bobina genera més força magnètica que un conductor recte?
- A) Perquè el fil enrotllat ofereix més resistència i dissipa més energia.
- B) Perquè el camp magnètic d'una bobina no disminueix amb la distància.
- C) Perquè només les bobines generen camp magnètic amb corrent continu.
- D) Perquè, en enrotllar-lo en espires, se suma el camp de cada espira.

*Solució:* **D)** — en enrotllar el mateix conductor formant **espires**, **se suma la intensitat del camp magnètic** de cada una, i això dona més força magnètica: és la base de les **màquines elèctriques**. El camp **sí que disminueix** amb la distància i el genera qualsevol corrent, continu o altern; el que passa és que si el corrent és **variable**, el camp també ho és, i és aquesta variació la que **indueix** corrent en una altra bobina: el principi del **transformador**. *(§8.1 · §8.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-06 · 🟡 Mitjà**
Com aconsegueix un transformador pujar o baixar la tensió?
- A) Variant el nombre d'espires de cada bobina.
- B) Convertint el corrent altern en continu amb díodes.
- C) Fent girar un imant permanent dins de la bobina primària.
- D) Variant la freqüència de la xarxa de 50 a 60 Hz.

*Solució:* **A)** — el transformador són **dues bobines que comparteixen un camp magnètic**; **variant el nombre d'espires** de cada bobina es puja o es baixa la tensió (relació de transformació). Només funciona amb **corrent altern**. Fer girar un imant davant d'una bobina és el principi del generador. *(§8.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-07 · 🔴 Avançat**
Indica la resposta INCORRECTA sobre l'electromagnetisme:
- A) La força del camp magnètic d'un conductor és proporcional a la intensitat.
- B) El camp disminueix ràpidament en allunyar-se: és inversament proporcional a la distància.
- C) Els transformadors funcionen igual amb corrent continu que amb altern.
- D) Un generador converteix energia mecànica en elèctrica induint corrent.

*Solució:* **C)** — és falsa perquè els **transformadors només funcionen amb corrent altern**: necessiten un camp magnètic **variable** per induir corrent a la bobina secundària. La resta és literal: el camp és **proporcional a la intensitat**, **inversament proporcional a la distància**, i el **generador** converteix moviment en electricitat. *(§8)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-08 · ⚫ Molt difícil**
Quina descripció del transformador recull correctament alhora la seva constitució, el tipus de corrent amb què funciona i la seva reversibilitat?
- A) Dues bobines que comparteixen camp magnètic; funciona amb AC i amb DC; és reversible.
- B) Una bobina amb un imant que gira al seu interior; només funciona amb AC; és reversible.
- C) Dues bobines que comparteixen camp magnètic; només funciona amb AC; no és reversible.
- D) Dues bobines que comparteixen camp magnètic; només funciona amb AC; és reversible.

*Solució:* **D)** — el transformador són **dues bobines que comparteixen un camp magnètic**; **només funciona amb corrent altern** (cal un camp variable per induir corrent a la secundària) i **és reversible**. Cada una de les altres descripcions en falla exactament una: amb DC no funciona; la bobina amb un camp magnètic que gira és el principi del generador; i el manual el defineix expressament com a reversible. *(§8.1 · §8.2)*

> **PAU** — ⬜ pendent · Feedback:

### 8. Riscos elèctrics *(§9)*

**P11-RIS-01 · 🟢 Bàsic**
Quin és el llindar crític de fibril·lació ventricular que estableix el manual d'electricitat i per a quin tipus de corrent?
- A) 30 mA, tant en corrent continu com en altern.
- B) 300 mA, en corrent altern de 50 Hz.
- C) 30 mA, en corrent altern de 50 Hz.
- D) 3 mA, en corrent altern de 50 Hz.

*Solució:* **C)** — el llindar crític és de **30 mA en corrent altern de 50 Hz**: per sota es pot patir dolor, contraccions musculars o dificultat per respirar, però la probabilitat de fibril·lació és menor en un percentatge elevat de la població. Amb **corrent continu no es produeix fibril·lació ventricular**, tot i que a intensitats superiors pot provocar una aturada cardíaca. *(§9.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-02 · 🟢 Bàsic**
Segons el manual d'electricitat, què passa amb la fibril·lació ventricular quan el corrent que travessa el cos és continu?
- A) És més probable que amb altern, perquè el corrent no canvia de sentit.
- B) És igual de probable, i el llindar també és de 30 mA.
- C) No es produeix, tot i que amb intensitats altes pot aturar el cor.
- D) Només es produeix per sobre dels 400 V de la tensió de línia.

*Solució:* **C)** — amb **DC no es produeix fibril·lació ventricular**; el que sí que pot passar amb intensitats superiors és una **contracció involuntària del cor** que acabi en aturada cardíaca. El llindar de 30 mA que dona el manual és per al corrent altern de 50 Hz. *(§9.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-03 · 🟢 Bàsic**
Segons el manual d'electricitat, quines tensions es consideren segures en condicions normals (ambient sec)?
- A) 50 V AC i 120 V DC.
- B) 25 V AC i 60 V DC.
- C) 230 V AC i 400 V DC.
- D) 12 V AC i 24 V DC.

*Solució:* **A)** — la normativa internacional que cita el manual considera segures les tensions per sota de **50 V AC i 120 V DC** en ambient sec. Si l'ambient és **humit** o la pell es pot mullar, els valors es **redueixen a la meitat**: **25 V AC i 60 V DC**. *(§9.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-04 · 🟢 Bàsic**
Com s'ha de desplaçar una persona en una zona amb risc de tensió de pas per un cable caigut a terra?
- A) Amb passes llargues, per sortir de la zona energitzada com més aviat millor.
- B) Amb passos petits i els peus junts, sense estirar-se mai a terra.
- C) Estirant-se a terra per repartir el contacte amb el terreny.
- D) Saltant amb els dos peus alhora en direcció al cable caigut.

*Solució:* **B)** — el terra energitzat crea un **gradient de tensió**: com més separats els peus i més a prop del cable, més diferència de potencial entre ells i més corrent pel cos. Per això el manual recomana **passos petits amb els peus ben junts i tocant-se, i mai estirar-se a terra ni caure**. *(§9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-05 · 🟢 Bàsic**
Què és un arc elèctric?
- A) Una fuita de corrent a terra per fallada de l'aïllament.
- B) Un curtcircuit produït dins de l'aïllament d'un cable.
- C) La calor que es genera en un conductor per efecte Joule.
- D) El corrent que salta per l'aire en ionitzar-se.

*Solució:* **D)** — l'arc elèctric és el **corrent que salta per l'aire** entre dos punts amb diferent tensió: l'aire s'**ionitza** i passa a ser conductor (**plasma**). Genera calor i llum intenses: pot **fondre metalls**, causar cremades greus **a distància**, projectar material a gran velocitat i lesionar la vista. *(§9.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-06 · 🟢 Bàsic**
Quina és la situació de màxim risc quan el cos humà interactua amb un circuit elèctric?
- A) Tocar un element energitzat sense tancar el circuit.
- B) Ser l'únic camí disponible per al corrent, en sèrie.
- C) Ser un camí addicional en paral·lel amb altres camins existents.
- D) Estar dret sobre una estora aïllant tocant un element energitzat.

*Solució:* **B)** — si el cos és **l'únic camí** disponible, **tot el corrent** del circuit hi passa i només el limita la nostra resistència (`V = I · R`). L'única protecció efectiva és afegir-hi resistència **en sèrie**: guants, botes, estores, perxes. **Tocar un element energitzat sense tancar el circuit** és el cas de l'**ocell al cable** o del bomber sobre l'estora aïllant: sense camí de retorn no hi circula corrent. *(§9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-07 · 🟡 Mitjà**
Per què una subtensió (tensió més baixa del normal) també pot ser perillosa per a una instal·lació?
- A) Perquè augmenta la tensió de pas al terreny.
- B) Perquè provoca fibril·lació ventricular.
- C) Perquè molts aparells pugen el corrent i es sobreescalfen.
- D) Perquè redueix la resistència dels aïllants.

*Solució:* **C)** — és el matís paradoxal que remarca el manual: en molts aparells, **el corrent s'incrementa per intentar mantenir la potència constant** (P = V · I), i per **efecte Joule** es poden sobreescalfar. La **sobretensió**, en canvi, és la que danya l'aïllament i provoca fuites i curtcircuits. *(§9.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-08 · 🔴 Avançat**
Segons el manual d'electricitat, assenyala la resposta **CORRECTA** sobre els riscos de l'electricitat per a les persones:
- A) En ambient humit, les tensions considerades segures es redueixen a la meitat, fins a 25 V en altern i 60 V en continu.
- B) Amb corrent continu, el llindar de fibril·lació ventricular és de 30 mA, igual que amb corrent altern de 50 Hz.
- C) Davant d'una tensió de pas, cal allunyar-se del cable caigut amb passes llargues per sortir com més aviat millor de la zona energitzada.
- D) Els guants i les botes dielèctrics es col·loquen en paral·lel amb el cos, per desviar-hi el corrent.

*Solució:* **A)** — les tensions segures són **50 V AC i 120 V DC** en ambient sec, i en ambient **humit** o amb la pell mullada es redueixen a la **meitat: 25 V AC i 60 V DC**. Els paranys: el **llindar de 30 mA** és per al **corrent altern de 50 Hz**, i amb **corrent continu no es produeix fibril·lació ventricular** (tot i que intensitats altes poden aturar el cor); davant la tensió de pas cal fer **passos petits amb els peus junts**, perquè com més llarga és la passa, més diferència de potencial hi ha entre els peus; i els EPI dielèctrics es posen **en sèrie** amb el cos, per augmentar la resistència total. *(§5.2.1 · §9.1 · §9.1.1 · §9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-09 · 🟡 Mitjà**
Segons el manual d'electricitat, quines tensions es consideren segures en un ambient humit o amb la pell mullada?
- A) 50 V AC i 120 V DC.
- B) 230 V AC i 400 V DC.
- C) 12 V AC i 24 V DC.
- D) 25 V AC i 60 V DC.

*Solució:* **D)** — si l'ambient és humit o la pell pot estar mullada, la resistència del cos baixa i les tensions segures **es redueixen a la meitat**: **25 V AC i 60 V DC**. En condicions normals (ambient sec) són **50 V AC i 120 V DC**. *(§9.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-10 · 🟡 Mitjà**
Des del punt de vista de la seguretat elèctrica, per què el terra de formigó dels centres de transformació està fortament mallat amb barres d'acer?
- A) Per aïllar el terra i evitar que el corrent hi arribi.
- B) Per reduir-ne la resistència i minimitzar la tensió de pas.
- C) Per augmentar-ne la resistència elèctrica.
- D) Per generar un camp magnètic que desviï els llamps.

*Solució:* **B)** — als **centres de transformació** el terra està mallat i connectat a tots els elements metàl·lics no conductors (torres, carcasses, tanques) per crear el millor circuit per als corrents de fuita: **la resistència del terra és molt baixa** i es **minimitza la tensió de pas**. L'objectiu és, doncs, el contrari d'aïllar el terra o augmentar-ne la resistència. *(§9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-11 · 🔴 Avançat**
Un camió grua toca accidentalment una línia elèctrica. Quina afirmació sobre el risc per a una persona que toqui el camió des de terra és correcta?
- A) No hi ha risc: els pneumàtics aïllen el camió i el corrent no circula.
- B) Hi ha risc: el cos fa de camí en paral·lel, de menys resistència que els pneumàtics.
- C) Hi ha risc només si la persona toca alhora la línia elèctrica i el camió.
- D) No hi ha risc si porta l'EPI d'intervenció complet, perquè ja és un aïllant.

*Solució:* **B)** — és el cas de **«som part del circuit» (paral·lel)**: l'elevada resistència dels **pneumàtics** fa que el corrent cap a terra sigui petit, però si una persona toca el camió, el seu cos **ofereix un camí més fàcil**, amb **menys resistència que els pneumàtics**. La garantia de seguretat és **afegir resistència** al nostre circuit amb equips de protecció aïllants (guants, botes, estores, perxes). *(§9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-12 · 🔴 Avançat**
Assenyala la resposta CORRECTA sobre la tensió de pas al voltant d'un cable en tensió caigut a terra:
- A) És més gran com més lluny del cable i com més curtes siguin les passes.
- B) Disminueix si ens estirem a terra, perquè repartim el contacte.
- C) És més gran a prop del cable i amb passes llargues.
- D) Només apareix en corrent continu, perquè l'altern no es dispersa pel terra.

*Solució:* **C)** — la diferència de potencial és **més gran a prop del cable** i creix com **més separats estiguin els punts de contacte** amb el terra (passes llargues): per això cal fer **passos petits amb els peus junts** i **mai estirar-se a terra ni caure**. *(§9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-13 · ⚫ Molt difícil**
Un bomber ha d'utilitzar un equip portàtil en un soterrani inundat, amb ambient humit i la pell que es pot mullar. Segons els valors de tensió segura del manual d'electricitat, quina d'aquestes alimentacions es considera segura en aquestes condicions?
- A) 48 V en corrent altern.
- B) 100 V en corrent continu.
- C) 48 V en corrent continu.
- D) 30 V en corrent altern.

*Solució:* **C)** — en ambient humit les tensions segures es redueixen a la meitat: **25 V AC i 60 V DC**. **48 V en continu** queden per sota dels 60 V DC i són l'única opció segura. Les altres tres serien segures en ambient **sec** (per sota de 50 V AC i 120 V DC), però no en humit: 30 V AC superen els 25 V AC; 100 V DC superen els 60 V DC; i 48 V en altern superen de molt els 25 V AC. El parany és aplicar els valors de l'ambient sec o confondre els límits d'AC i de DC. *(§9.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-14 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre el cos humà dins d'un circuit elèctric:
- A) Si el cos és l'únic camí del corrent, aquest només queda limitat per la seva resistència: és la situació de màxim risc.
- B) Si el cos és un camí en paral·lel, els altres camins de resistència molt baixa garanteixen que no hi passi corrent perillós.
- C) Si es toca un element energitzat sense tancar el circuit, el corrent hi circula igualment perquè el neutre està connectat a terra.
- D) A més tensió aplicada, la resistència del cos tendeix a augmentar, i això limita el corrent que el travessa.

*Solució:* **A)** — quan el cos tanca el circuit i és **l'únic camí disponible** («som el circuit», en sèrie), tot el corrent hi passa i **només el limita la nostra resistència** (`V = I × R`): és la situació de **màxim risc**. En paral·lel, uns altres camins de resistència molt baixa **ajuden** però **no són garantia** d'estar fora de perill; si no es tanca el circuit el corrent **no circula** (l'ocell al cable), tot i que el risc és alt si hi ha elements a diferent potencial a prop; i a més tensió aplicada, la resistència del cos **disminueix**. *(§9.1.1 · §9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-15 · ⚫ Molt difícil**
Un aparell que manté constant una potència de 2.300 W treballa normalment a 230 V. Per una subtensió, la tensió baixa a 115 V. Quina intensitat consumeix ara i com varia la calor que es genera als seus conductors, si la resistència d'aquests no canvia?
- A) 5 A, i la calor als conductors es redueix a una quarta part.
- B) 20 A, i la calor als conductors es duplica.
- C) 10 A, i la calor als conductors no varia.
- D) 20 A, i la calor als conductors es multiplica per 4.

*Solució:* **D)** — dos passos. Amb **P = V × I** i potència constant, abans I = 2.300 / 230 = 10 A, i ara I = 2.300 / 115 = **20 A**. Per **efecte Joule** (`Q = I² × R × t`), doblar la intensitat **multiplica la calor per 4**. És la raó per la qual el manual adverteix que una **subtensió** també és perillosa: el corrent s'incrementa per mantenir la potència i pot sobreescalfar l'aparell. Dir que la calor només es duplica és tractar la intensitat com a lineal; 5 A surt de doblar la tensió en comptes de reduir-la a la meitat (2.300 / 460); i 10 A ignora que la potència es manté. *(§4.2 · §4.3 · §9.2)*

> **PAU** — ⬜ pendent · Feedback:
