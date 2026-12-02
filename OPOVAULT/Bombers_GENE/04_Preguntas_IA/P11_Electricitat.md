---
tema: 11
nom: Electricitat
temari: "[[T11_Electricitat]]"
estat: esborrany
voltes: 4
preguntes: 84
ultima_volta: "01/12/2026"
---

# P11 · Tests d'Electricitat

> **Banc de preguntes IA del tema (en revisió).** Preguntes tipus test (4 opcions) generades a partir del temari `T11_Electricitat.md` (manual **MAN.GRAL.005** V.01). La resposta correcta i el desenvolupament són a la línia *Solució*. Cada pregunta cita l'apartat del temari.
>
> ✅ **Format d'examen de `REGLES.md` §2.0**: opcions en majúscula amb punt final. ⚠️ **Fitxer anterior al calibratge del format** (01/08/2026): li falten preguntes del motlle **CORRECTA/INCORRECTA** (~15 % als exàmens reals) — pendent per a la 2a volta.
>
> **Dificultat:** 🟢 **Bàsic** · 🟡 **Mitjà** · 🔴 **Avançat** · ⚫ **Molt difícil**. Ordenades de menys a més dins de cada bloc.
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
> ### 🔁 Historial de voltes
>
> | Volta | Data | Noves | Acumulat |
> |---|---|---|---|
> | **1a** | 02/08/2026 | 42 | 42 |
> | **2a** | 10/10/2026 | +8 | 50 |
> | **3a · ⚫** | 21/11/2026 | +5 | 55 |
> | **4a · 🔴⚫** | 01/12/2026 | +29 | **84** |
>
> *Terra de `REGLES.md` §6: **50 per tema**.* ✅ **Assolit.**
>
> **Revisió (Pau).** A cada pregunta hi ha `> **PAU** — ⬜ pendent · Feedback:`. Canvia `⬜ pendent` per **✅ aprovada** (va al banc oficial) o **❌ descartada**, i escriu-hi el que vulguis. No toco cap pregunta fins que m'avisis.

## Càlcul

### 1. Llei d'Ohm i efecte Joule *(§4.1–§4.2)*

> Tot de cap. `I = V/R` · `V = I·R` · `R = V/I`. Els distractors són multiplicar en comptes de dividir i invertir la divisió.

**P11-OHM-01 · 🟢 Bàsic**
Un aparell connectat a 230 V té una resistència de 23 Ω. Quina intensitat hi circula?
- A) 5.290 A.
- B) 10 A.
- C) 0,1 A.
- D) 253 A.

*Solució:* **B)** — llei d'Ohm: I = V / R = 230 / 23 = **10 A**. El distractor «5.290 A» és multiplicar en comptes de dividir i el «0,1 A» és dividir a l'inrevés. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-02 · 🟢 Bàsic**
Per una resistència de 50 Ω hi circulen 2 A. Quina tensió hi ha entre els seus extrems?
- A) 25 V.
- B) 52 V.
- C) 0,04 V.
- D) 100 V.

*Solució:* **D)** — fórmula derivada: V = I · R = 2 · 50 = **100 V**. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-03 · 🟡 Mitjà**
Un receptor connectat a 24 V consumeix 3 A. Quina resistència té?
- A) 8 Ω.
- B) 72 Ω.
- C) 27 Ω.
- D) 0,125 Ω.

*Solució:* **A)** — R = V / I = 24 / 3 = **8 Ω**. El distractor «72 Ω» és multiplicar (24 · 3) i el «27 Ω» sumar. *(§4.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-04 · 🟡 Mitjà**
Segons l'efecte Joule, si la intensitat que circula per un conductor **es duplica** i la resta es manté igual, la calor generada…
- A) Es duplica.
- B) Es manté igual.
- C) Es multiplica per 4.
- D) Es redueix a la meitat.

*Solució:* **C)** — la calor dissipada **es multiplica per 4**: `Q = I² · R · t`: la calor creix amb el **quadrat** de la intensitat, així que doblar el corrent la **quadruplica**. Amb la resistència i el temps, en canvi, la relació és directa (el doble de temps, el doble de calor). *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-05 · 🔴 Avançat**
Una persona té una resistència corporal de 1.000 Ω i toca una fase i el neutre d'una xarxa de 230 V sense cap protecció. Quina intensitat la travessa?
- A) 23 mA.
- B) 230 mA.
- C) 2,3 A.
- D) 4,3 mA.

*Solució:* **B)** — per la **llei d'Ohm**, **I = V/R = 230/1.000 = 0,23 A = 230 mA**, molt per sobre del llindar de fibril·lació (30 mA). 23 mA i 2,3 A són errors d'un zero; 4,3 mA és dividir R entre V. *(§4.1 · §9.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-06 · 🔴 Avançat**
Per què una connexió defectuosa (mal contacte) pot provocar un incendi?
- A) Perquè augmenta la resistència i, per efecte Joule, s'escalfa.
- B) Perquè baixa la tensió i l'aparell deixa de funcionar del tot.
- C) Perquè el mal contacte talla el corrent i no deixa passar res.
- D) Perquè converteix el corrent altern en continu en aquell punt.

*Solució:* **A)** — per **efecte Joule**, un excés de corrent o **un mal contacte (augment de resistència)** pot **sobreescalfar** els conductors fins a fondre l'aïllament i incendiar materials propers; és una causa freqüent d'incendis. *(§9.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-OHM-07 · ⚫ Molt difícil**
Per un cable de 0,5 Ω hi circulen 20 A durant 1 minut. Si la intensitat passa a 40 A, quanta calor més genera en el mateix temps?
- A) 12.000 J més.
- B) 36.000 J més.
- C) 24.000 J més.
- D) 48.000 J més.

*Solució:* **B)** — amb **Q = I² × R × t**: a 20 A, 400 × 0,5 × 60 = **12.000 J**; a 40 A, 1.600 × 0,5 × 60 = **48.000 J**. La diferència és **36.000 J** (la calor es quadruplica en doblar la intensitat). 12.000 J de més seria suposar que només es dobla; 48.000 J és el total, no la diferència. *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

### 2. Potència i energia *(§3.5–§3.6 · §4.3)*

**P11-POT-01 · 🟢 Bàsic**
Un aparell connectat a 230 V consumeix 10 A. Quina potència té?
- A) 2.300 W.
- B) 23 W.
- C) 240 W.
- D) 0,043 W.

*Solució:* **A)** — P = V · I = 230 · 10 = **2.300 W** (2,3 kW). El distractor «240 W» és sumar en comptes de multiplicar. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-02 · 🟡 Mitjà**
Un forn de 2.000 W funciona durant mitja hora. Quanta energia consumeix?
- A) 2 kWh.
- B) 4 kWh.
- C) 1 kWh.
- D) 1.000 kWh.

*Solució:* **C)** — E = P · t = 2.000 W · 0,5 h = 1.000 Wh = **1 kWh**. El distractor «2 kWh» és oblidar-se del temps i confondre la **potència** (2 kW, instantània) amb l'**energia** (1 kWh, acumulada). *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-03 · 🟡 Mitjà**
Quina energia emmagatzema una bateria de **22 V i 5,2 Ah**?
- A) 5,2 Wh.
- B) 115 Wh.
- C) 22 Wh.
- D) 4,2 Wh.

*Solució:* **B)** — la capacitat (Ah) **no és** energia: cal la tensió → **Wh = Ah × V** = 5,2 · 22 ≈ **115 Wh**. Confondre Ah amb Wh és l'error que el manual marca expressament. *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-04 · 🟡 Mitjà**
Per una resistència de 4 Ω hi circulen 5 A. Quina potència dissipa?
- A) 20 W.
- B) 80 W.
- C) 1,25 W.
- D) 100 W.

*Solució:* **D)** — combinant Ohm i potència: P = I² · R = 5² · 4 = 25 · 4 = **100 W**. El distractor «20 W» és fer I · R (que dona la **tensió**, 20 V, no la potència). *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-05 · 🟡 Mitjà**
En un sistema trifàsic **equilibrat**, com es calcula la potència total?
- A) És el triple de la potència d'una sola fase.
- B) És igual a la potència d'una fase.
- C) És la suma de només dues fases.
- D) És el doble de la potència d'una fase.

*Solució:* **A)** — en un sistema trifàsic **equilibrat** la potència total és el **triple** de la d'una sola fase: `P_total = 3 × P_fase`. En un sistema equilibrat la tensió i la intensitat són iguals a les tres fases, i el corrent pel **neutre és pràcticament zero**. *(§7.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-06 · ⚫ Molt difícil**
En una connexió defectuosa d'un quadre elèctric, la **intensitat es duplica** i la **resistència del contacte es triplica**. Durant el mateix temps, com varia la calor que es genera en aquest punt per efecte Joule?
- A) Es multiplica per 6.
- B) Es multiplica per 36.
- C) Es multiplica per 5.
- D) Es multiplica per 12.

*Solució:* **D)** — la calor de l'efecte Joule és `Q = I² × R × t`. Doblar la intensitat la multiplica per **2² = 4**, i triplicar la resistència, per **3**: 4 × 3 = **12**. Els paranys: tractar la intensitat com a lineal (2 × 3 = 6), elevar al quadrat també la resistència (4 × 9 = 36) o sumar els factors (2 + 3 = 5). És per això que un **mal contacte** (més resistència) en un circuit amb molta càrrega (més intensitat) és una causa freqüent d'incendi. *(§4.2 · §9.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-07 · 🔴 Avançat**
Per què les línies de transport elèctric treballen a tensions molt altes, fins a 400 kV?
- A) Perquè així la intensitat també puja i el corrent arriba més lluny.
- B) Perquè les tensions altes no generen camps magnètics al voltant.
- C) Per transportar la mateixa potència amb menys intensitat i pèrdues.
- D) Perquè els transformadors només funcionen per sobre dels 400 kV.

*Solució:* **C)** — amb **P = V × I**, a més tensió cal **menys intensitat** per a la mateixa potència; com que les pèrdues per efecte Joule depenen d'**I²**, es redueixen dràsticament i els cables poden ser més prims. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-08 · 🔴 Avançat**
Per què els camions utilitzen sistemes de 24 V en lloc de 12 V?
- A) Per obtenir més potència amb el mateix cablejat.
- B) Perquè 24 V és la tensió segura en ambients humits.
- C) Perquè les bateries de 24 V són de corrent altern.
- D) Perquè els motors de camió són trifàsics.

*Solució:* **A)** — els camions fan servir **24 V per obtenir més potència amb el mateix cablejat**: a més tensió, menys intensitat per a la mateixa potència i menys pèrdues. Les tensions segures en ambient humit són 25 V AC i 60 V DC. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-09 · 🔴 Avançat**
Un termo elèctric de 1.500 W funciona 3 hores al dia durant 10 dies. Quanta energia consumeix en total?
- A) 4,5 kWh.
- B) 450 kWh.
- C) 15 kWh.
- D) 45 kWh.

*Solució:* **D)** — **E = P × t = 1,5 kW × 3 h = 4,5 kWh** cada dia; en **10 dies**, **45 kWh**. 4,5 kWh és el consum d'un sol dia, i 15 kWh, multiplicar la potència pels 10 dies sense comptar les hores. *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-POT-10 · ⚫ Molt difícil**
Una estufa és de 2.300 W a 230 V. Quina resistència té i quina intensitat consumeix?
- A) 10 A i 23 Ω.
- B) 10 A i 2,3 Ω.
- C) 0,1 A i 2.300 Ω.
- D) 100 A i 2,3 Ω.

*Solució:* **A)** — **I = P/V = 2.300/230 = 10 A**, i **R = V/I = 230/10 = 23 Ω** (o R = P/I² = 2.300/100). 2,3 Ω surt de dividir la tensió entre 100; 0,1 A, de dividir V entre P. *(§4.1 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

### 3. Circuits en sèrie i en paral·lel *(§5.2)*

**P11-CIR-01 · 🟢 Bàsic**
En una connexió **en sèrie**, quina magnitud és la mateixa per a tots els receptors?
- A) La tensió.
- B) La potència.
- C) La intensitat.
- D) La resistència.

*Solució:* **C)** — en sèrie hi ha **un únic camí**: la **intensitat** és comuna i la **tensió es reparteix** entre els receptors (cadascun provoca una caiguda `Vᵢ = I · Rᵢ`). Si un falla, s'obre el circuit i **tots** deixen de funcionar. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-02 · 🟢 Bàsic**
En una connexió **en paral·lel**, quina magnitud és la mateixa per a tots els receptors?
- A) La tensió.
- B) La intensitat.
- C) La resistència.
- D) La calor generada.

*Solució:* **A)** — en paral·lel cada receptor té el seu **camí independent**: la **tensió** és la mateixa (i coincideix amb la de la font) i la **intensitat es divideix** entre branques. Si un falla, la resta continua funcionant. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-03 · 🟡 Mitjà**
Tres resistències de 10, 20 i 30 Ω connectades **en sèrie**. Quina és la resistència total?
- A) 5,45 Ω.
- B) 30 Ω.
- C) 20 Ω.
- D) 60 Ω.

*Solució:* **D)** — en sèrie se sumen directament: `R_total = R₁ + R₂ + R₃` = 10 + 20 + 30 = **60 Ω**. El distractor «5,45 Ω» és el resultat d'aplicar-hi la fórmula del **paral·lel**. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-04 · 🟡 Mitjà**
Dues resistències de 10 Ω connectades **en paral·lel**. Quina és la resistència equivalent?
- A) 20 Ω.
- B) 5 Ω.
- C) 10 Ω.
- D) 0,2 Ω.

*Solució:* **B)** — `1/R_total = 1/10 + 1/10 = 2/10` → R_total = **5 Ω**. Regla de comprovació: en paral·lel, la resistència equivalent **sempre és menor que la més petita** del conjunt; si et surt més gran, t'has equivocat. El distractor «20 Ω» és sumar-les com si fossin en sèrie. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-05 · 🔴 Avançat**
Un circuit de **120 V** té tres resistències **en sèrie** de 10, 20 i 30 Ω. Quina intensitat hi circula?
- A) 12 A.
- B) 6 A.
- C) 2 A.
- D) 4 A.

*Solució:* **C)** — dos passos: primer la resistència total (10 + 20 + 30 = 60 Ω) i després Ohm al conjunt: `I_total = V / R_total` = 120 / 60 = **2 A**. Els distractors surten d'aplicar Ohm a una sola resistència (120/10 = 12 A · 120/20 = 6 A · 120/30 = 4 «12 A». *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-06 · 🔴 Avançat**
Per una resistència de **10 Ω** hi circulen **3 A** durant **2 minuts**. Quina calor dissipa per efecte Joule?
- A) **10,8 kJ**.
- B) 3,6 kJ.
- C) 180 J.
- D) 1,08 kJ.

*Solució:* **A)** — `Q = I² · R · t`, amb el temps **en segons**: `Q = 3² × 10 × 120 = 9 × 10 × 120 = **10.800 J = 10,8 kJ**`. Els dos paranys són oblidar **elevar la intensitat al quadrat** (donaria 3.600 J) i deixar el temps **en minuts** en comptes de segons. *(§4.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-07 · 🔴 Avançat**
Dues resistències de **46 Ω** connectades **en paral·lel** s'alimenten a **230 V**. Quina intensitat total hi circula?
- A) 2,5 A.
- B) 5 A.
- C) **10 A**.
- D) 20 A.

*Solució:* **C)** — en **paral·lel** amb dues resistències **iguals**, la resistència equivalent és la **meitat**: `46 / 2 = 23 Ω`. Aplicant la llei d'Ohm, `I = V / R = 230 / 23 = **10 A**`. Els paranys són **sumar-les** com si fossin en sèrie (92 Ω → 2,5 «2,5 A» o fer servir una sola resistència (46 Ω → 5 «2,5 A». Comprovació ràpida: en paral·lel la resistència equivalent **sempre és menor que la més petita** del conjunt. *(§4.1 · §5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-08 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** respecte a les connexions en sèrie i en paral·lel:
- A) En sèrie la tensió és comuna als receptors i les resistències se sumen.
- B) En paral·lel la intensitat és comuna i la resistència total és la suma de les resistències.
- C) En paral·lel la resistència total queda sempre entre la resistència més gran i la més petita.
- D) En **sèrie** la **intensitat** és comuna i les resistències **se sumen**; en **paral·lel** la **tensió** és comuna.

*Solució:* **D)** — en **sèrie** el que comparteixen tots els receptors és la **intensitat**, i les resistències **se sumen**; en **paral·lel** el que comparteixen és la **tensió**. I la regla de comprovació del paral·lel és taxativa: la resistència equivalent **sempre és MENOR que la resistència més petita** del conjunt, mai un valor intermedi. *(§5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-09 · ⚫ Molt difícil**
Un circuit alimentat a **24 V** té dues resistències de **6 Ω** connectades **en paral·lel**, i aquest conjunt està connectat **en sèrie** amb una resistència de **9 Ω**. Quina intensitat subministra la font i quina passa per cadascuna de les resistències de 6 Ω?
- A) La font subministra 2 A, i per cada resistència de 6 Ω hi passa 1 A.
- B) La font subministra 1 A, i per cada resistència de 6 Ω hi passen 0,5 A.
- C) La font subministra 2 A, i per cada resistència de 6 Ω hi passen 2 A.
- D) La font subministra 1,14 A, i per cada resistència de 6 Ω hi passen 1,14 A.

*Solució:* **A)** — primer es redueix el paral·lel: `1/R = 1/6 + 1/6` → **3 Ω**. Després la sèrie: 3 + 9 = **12 Ω**. Per la llei d'Ohm, I = 24 / 12 = **2 A**. Aquesta intensitat arriba al paral·lel i es reparteix entre les dues branques, que són iguals: **1 A** per cadascuna. Els paranys: sumar el paral·lel com si fos una sèrie (6 + 6 + 9 = 21 Ω → 1,14 «La font subministra 2 A, i per cada resistència de 6 Ω hi passa 1 A»; creure que en un paral·lel la intensitat és la mateixa a cada branca (2 «La font subministra 2 A, i per cada resistència de 6 Ω hi passa 1 A», quan el que es manté és la **tensió**; o fer servir 24 Ω de resistència total (1 «La font subministra 2 A, i per cada resistència de 6 Ω hi passa 1 A». *(§4.1 · §5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-10 · 🔴 Avançat**
Què passa amb la intensitat total d'un circuit en paral·lel si un dels receptors es desconnecta?
- A) Augmenta, perquè el corrent es reparteix entre menys branques.
- B) Es manté igual, perquè la tensió de la font no canvia.
- C) Cau a zero, perquè el circuit queda obert.
- D) Disminueix, perquè hi ha una branca menys.

*Solució:* **D)** — en paral·lel, si un receptor falla **els altres continuen funcionant** i **la intensitat total disminueix, perquè hi ha una branca menys** per on circula corrent. Qui s'atura del tot és el circuit en **sèrie**. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-11 · 🔴 Avançat**
En un circuit en sèrie de 60 V amb resistències de 10 Ω i 20 Ω, quina caiguda de tensió hi ha a la de 20 Ω?
- A) 20 V.
- B) 40 V.
- C) 60 V.
- D) 30 V.

*Solució:* **B)** — **R_total = 10 + 20 = 30 Ω**; **I = 60/30 = 2 A**; la caiguda a la de 20 Ω és **V = I × R = 2 × 20 = 40 V** (i 20 V a la de 10 Ω). En sèrie la tensió es reparteix; tota la tensió (60 V) només hi seria en paral·lel. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-12 · 🔴 Avançat**
Per què els guants, les botes i la banqueta dielèctrica protegeixen el bomber?
- A) Perquè es connecten en paral·lel amb el cos i desvien el corrent a terra.
- B) Perquè es posen en sèrie amb el cos i n'augmenten molt la resistència.
- C) Perquè converteixen el corrent altern en continu, que no fibril·la.
- D) Perquè redueixen la tensió de la font per sota de 50 V.

*Solució:* **B)** — els equips dielèctrics (guants i botes —EPI—, perxa i banqueta —EPC—) es posen **en sèrie amb el nostre cos** per **augmentar moltíssim la resistència total**, de manera que el corrent que passi sigui insignificant. *(§5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-13 · ⚫ Molt difícil**
Tres resistències de 30 Ω en paral·lel s'alimenten a 90 V. Quina és la resistència equivalent i la intensitat total?
- A) 90 Ω i 1 A.
- B) 30 Ω i 3 A.
- C) 10 Ω i 3 A.
- D) 10 Ω i 9 A.

*Solució:* **D)** — en paral·lel, **1/R = 1/30 + 1/30 + 1/30 = 3/30** → **R = 10 Ω**, i **I = 90/10 = 9 A** (3 A per branca). 90 Ω i 1 A és tractar-les en sèrie; 3 A és la intensitat d'una sola branca. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-CIR-14 · ⚫ Molt difícil**
Un circuit de 30 V té una resistència de 5 Ω en sèrie amb un conjunt de dues de 20 Ω en paral·lel. Quina intensitat circula per cada branca del paral·lel?
- A) 1 A.
- B) 0,5 A.
- C) 2 A.
- D) 1,2 A.

*Solució:* **A)** — el paral·lel de 20 Ω i 20 Ω equival a **10 Ω**; amb la de 5 Ω en sèrie, **R_total = 15 Ω** i **I = 30/15 = 2 A**. Aquests 2 A es reparteixen a parts iguals entre les dues branques: **1 A per branca**. 2 A és el total; 1,2 A, sumar 5 + 20. *(§5.2.3)*

> **PAU** — ⬜ pendent · Feedback:

## Teòrics

### 4. Fonaments *(§2)*

**P11-FON-01 · 🟢 Bàsic**
Quin és el sentit **real** del corrent elèctric?
- A) Del pol negatiu al positiu.
- B) Del pol positiu al negatiu.
- C) En els dos sentits alhora.
- D) Depèn de la resistència del conductor.

*Solució:* **A)** — els electrons van del pol **negatiu** (excés d'electrons) al **positiu** (manca d'electrons). El sentit **convencional**, fixat abans de descobrir l'electró i encara vigent als esquemes, és el contrari: **del + al −**. Distingir els dos és pregunta clàssica. *(§2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-02 · 🟢 Bàsic**
Com ha de ser un conductor per poder transportar més corrent?
- A) Llarg i prim.
- B) Llarg i gruixut.
- C) Curt i gruixut.
- D) Curt i prim.

*Solució:* **C)** — com més **curt i gruixut** és el conductor, més corrent pot transportar. És el mateix raonament que porta a fer servir tensions altes en el transport: menys intensitat, cables més prims. *(§2.3 · §4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-03 · 🟡 Mitjà**
Què és la **tensió de ruptura** d'un aïllant?
- A) La tensió a la qual el material es fon.
- B) La tensió màxima que el material pot generar.
- C) La tensió mínima que necessita per aïllar correctament.
- D) El valor a partir del qual l'aïllant es comporta com a conductor.

*Solució:* **D)** — els aïllants (dielèctrics) impedeixen el pas del corrent **en condicions normals**, però si s'arriba a la seva tensió de ruptura passen a conduir. Per això cap aïllament és segur a qualsevol tensió. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-04 · 🟡 Mitjà**
Què caracteritza un **semiconductor**?
- A) Que té resistència pràcticament nul·la.
- B) Que té una conductivitat intermèdia i controlable.
- C) Que impedeix sempre el pas del corrent.
- D) Que condueix amb corrent altern però no amb continu.

*Solució:* **B)** — un **semiconductor** té una conductivitat **intermèdia** entre conductor i aïllant i, sobretot, **controlable**, i això és el que el fa la base dels components electrònics (silici, germani). La resistència pràcticament **nul·la** és la dels **superconductors**, i impedir **sempre** el pas del corrent és propi dels **aïllants**. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

### 5. Magnituds elèctriques *(§3)*

**P11-FON-05 · 🔴 Avançat**
Quins són els **quatre components essencials** de tot circuit elèctric simple?
- A) Font de tensió, resistència, fusible i presa de terra.
- B) **Font de tensió**, **conductors**, **receptor o càrrega** i **interruptor** o element de control.
- C) Generador, transformador, receptor i conductor de retorn.
- D) Tensió, intensitat, resistència i potència.

*Solució:* **B)** — tot circuit simple necessita **font de tensió** (crea la diferència de potencial), **conductors** (transporten el corrent amb mínima resistència), **receptor o càrrega** (converteix l'energia en llum, calor o moviment) i **interruptor** o element de control (obre i tanca el circuit). ⚠️ Els conductors no sempre són cables: en un **curtcircuit** és el propi conductor el que dissipa l'energia com a **calor intensa** en no haver-hi càrrega prevista, i en una **electrocució** el **cos humà actua de conductor i de receptor alhora**. *(§5 · §5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-06 · 🔴 Avançat**
En el **símil hidràulic**, a què equival un **circuit elèctric tancat**?
- A) A una vàlvula tancada, perquè l'aigua queda retinguda al circuit.
- B) A una bomba aturada, perquè sense impulsió no hi ha moviment.
- C) A una **vàlvula oberta**, perquè hi ha circulació d'aigua.
- D) A una canonada escanyada, perquè el cabal troba resistència.

*Solució:* **C)** — ⚠️ és la correspondència **contraintuïtiva** que el manual assenyala expressament: una **vàlvula oberta** equival a un **circuit tancat** (hi ha circulació), i una **vàlvula tancada** a un **circuit obert**. La resta del símil: la **tensió** és la **pressió**, la **intensitat** el **cabal**, la **resistència** l'**escanyament o la rugositat** de la canonada, la **caiguda de tensió** la **pèrdua de càrrega** i el **generador** la **bomba**. *(§6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-07 · 🔴 Avançat**
Quina diferència hi ha entre un curtcircuit i una electrocució segons el manual?
- A) En el curtcircuit el cos humà és la càrrega; en l'electrocució, el cable.
- B) El curtcircuit és en corrent continu; l'electrocució, en altern.
- C) En el curtcircuit el cable fa de càrrega; en l'electrocució, el cos.
- D) No hi ha diferència: tots dos són contactes directes amb una fase.

*Solució:* **C)** — en un **curtcircuit**, sense càrrega prevista, **el propi conductor dissipa l'energia com a calor intensa**; en una **electrocució**, **el cos humà actua com a conductor i receptor alhora**. *(§5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-FON-08 · 🔴 Avançat**
Amb quin component hidràulic es correspon un circuit elèctric obert?
- A) Amb una vàlvula oberta.
- B) Amb una bomba aturada.
- C) Amb una canonada sense escanyaments.
- D) Amb una vàlvula tancada.

*Solució:* **D)** — **circuit obert = vàlvula tancada** (no hi ha circulació) i **circuit tancat = vàlvula oberta**. El manual avisa que aquest funcionament contraposat és contraintuïtiu. *(§6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-01 · 🟢 Bàsic**
A quants electrons equival 1 coulomb?
- A) 6,022 × 10²³.
- B) 1,6 × 10⁻¹⁹.
- C) 6,24 × 10¹⁵.
- D) 6,242 × 10¹⁸.

*Solució:* **D)** — **6,242 × 10¹⁸** electrons, més de sis mil milions de milions. El distractor «6,022 × 10²³» és el **nombre d'Avogadro**, que és de química (T10), i el «1,6 × 10⁻¹⁹» és la càrrega d'un sol electró en coulombs. *(§3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-02 · 🟢 Bàsic**
Com es defineix 1 ampere?
- A) El pas d'1 coulomb de càrrega per segon.
- B) La força que impulsa els electrons pel conductor.
- C) L'energia consumida durant 1 segon.
- D) La càrrega acumulada al llarg d'1 hora.

*Solució:* **A)** — la intensitat és **càrrega per unitat de temps**: 1 A = 1 C/s. La **força que impulsa els electrons** pel conductor és la **tensió**, i la **càrrega acumulada al llarg d'1 hora** s'assembla a la capacitat en **Ah**. *(§3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-03 · 🟡 Mitjà**
Què li passa a la resistència de la majoria de materials quan augmenta la temperatura?
- A) Disminueix.
- B) Augmenta.
- C) No varia.
- D) Es fa nul·la.

*Solució:* **B)** — en la majoria de materials la resistència **augmenta** amb la temperatura: a **més temperatura, més resistència** en la majoria de materials. Compte de no confondre-ho amb la **viscositat** dels líquids (T10/T13), que fa exactament el contrari. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-04 · 🟡 Mitjà**
Quina és la diferència entre **potència** i **energia**?
- A) Són el mateix concepte amb unitats diferents.
- B) La potència és el consum acumulat i l'energia el valor instantani.
- C) La potència és el ritme instantani (W) i l'energia és la potència acumulada al llarg del temps (Wh.)
- D) L'energia es mesura en watts i la potència en watts-hora.

*Solució:* **C)** — `E = P · t`. Símil del manual: la **potència** és la velocitat (km/h) i l'**energia**, la distància recorreguda (km). L'energia és el que es paga a la factura. Dir que la **potència** és el consum **acumulat** i l'**energia** el valor **instantani** ho diu exactament al revés. *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-05 · 🟡 Mitjà**
Què cal fer per convertir la capacitat d'una bateria (Ah) en energia (Wh)?
- A) Multiplicar-la per la tensió.
- B) Dividir-la per la tensió.
- C) Multiplicar-la per la resistència interna.
- D) Res: Ah i Wh són la mateixa magnitud.

*Solució:* **A)** — **Wh = Ah × V**. La capacitat en Ah només compta **càrrega**; per saber l'energia cal la tensió. Exemple del manual: una bateria Hilti de 22 V i 5,2 Ah ≈ **115 Wh**. *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

### 6. Corrent altern *(§7.2)*

**P11-MAG-06 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** respecte a les magnituds elèctriques:
- A) La potència es mesura en Wh i l'energia en W.
- B) Per convertir els **Ah** d'una bateria en **Wh** cal **multiplicar-los per la tensió**.
- C) Com més alta és la temperatura, menor és la resistència de la majoria de materials.
- D) Un coulomb equival aproximadament a 6,242·10¹⁵ electrons.

*Solució:* **B)** — la relació és `Wh = Ah × V`: els **Ah** mesuren **càrrega** i no diuen res de l'energia fins que no s'hi incorpora la tensió. Les altres tres estan invertides o canviades: la **potència** va en **W** (és **instantània**) i l'**energia** en **Wh** (és **acumulada**); a **més temperatura**, **MÉS** resistència en la majoria de materials; i un coulomb són **6,242·10¹⁸** electrons, no 10¹⁵. *(§3.1 · §3.4 · §3.5 · §3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-07 · 🔴 Avançat**
En el símil hidràulic, a què equival la potència elèctrica?
- A) Al volum total d'aigua que ha circulat en un temps.
- B) A la reacció del raig: pressió per cabal.
- C) A l'escanyament de la canonada.
- D) A la pèrdua de càrrega de la mànega.

*Solució:* **B)** — al símil hidràulic, la **potència** equival a la **reacció del raig d'aigua (pressió × cabal)**. El volum total circulat és l'**energia**, l'escanyament és la **resistència** i la pèrdua de càrrega, la **caiguda de tensió**. *(§6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-MAG-08 · 🔴 Avançat**
Quanta energia té, aproximadament, una bateria de 48 V i 100 Ah?
- A) 4,8 kWh.
- B) 148 Wh.
- C) 2,08 kWh.
- D) 480 Wh.

*Solució:* **A)** — per passar de **capacitat (Ah)** a **energia (Wh)** cal multiplicar per la tensió: **Wh = Ah × V = 100 × 48 = 4.800 Wh = 4,8 kWh**. 148 Wh és sumar; 2,08, dividir; 480 Wh, un zero de menys. *(§3.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-01 · 🟢 Bàsic**
Quina és la freqüència de la xarxa elèctrica a Europa i quant dura cada cicle?
- A) 60 Hz i 16,7 ms.
- B) 50 Hz i 20 ms.
- C) 50 Hz i 50 ms.
- D) 100 Hz i 10 ms.

*Solució:* **B)** — la xarxa europea treballa a **50 Hz**, és a dir **50 cicles complets per segon**, i per tant cada cicle dura **1/50 = 0,02 s = 20 ms**. Els **60 Hz** —amb cicles de 16,7 ms— són l'estàndard **americà**. *(§7.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-02 · 🟡 Mitjà**
Quantes vegades per segon s'inverteix el sentit del corrent a la xarxa europea?
- A) 50.
- B) 20.
- C) 25.
- D) 100.

*Solució:* **D)** — dins de cada cicle la polaritat canvia **dues vegades** (passant per zero): 50 cicles × 2 = **100 inversions per segon**. El parany és respondre 50, que són els **cicles**, no les inversions. *(§7.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-03 · 🟡 Mitjà**
Si la tensió eficaç d'una xarxa monofàsica és de 230 V, quin és el valor de **pic** de l'ona?
- A) ≈ 325 V.
- B) 230 V.
- C) 400 V.
- D) 566 V.

*Solució:* **A)** — l'ona sinusoïdal puja i baixa; els 230 V són el valor **eficaç**, i el pic és d'aproximadament **325 V**. Els 400 V i els 566 V de l'opció «400 V» i el «566 V» són la tensió de línia trifàsica i el seu pic. *(§7.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-04 · 🟡 Mitjà**
Què és la tensió **eficaç** (RMS)?
- A) La tensió màxima que assoleix l'ona.
- B) La mitjana aritmètica de tots els valors de l'ona.
- C) El valor de tensió contínua que produiria el mateix efecte de calor o treball en una càrrega resistiva.
- D) La tensió mesurada entre dues fases.

*Solució:* **C)** — RMS (*Root Mean Square*, mitjana quadràtica) és l'**equivalent en contínua**: la tensió DC que faria el mateix escalfament o treball. Per això la xarxa es descriu com a 230 V tot i que el pic sigui de 325 V. *(§7.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-05 · 🟡 Mitjà**
Quin desfasament hi ha entre les fases d'un sistema trifàsic i quina és la tensió de línia a Europa?
- A) 90° i 230 V.
- B) 120° i 400 V.
- C) 180° i 400 V.
- D) 120° i 230 V.

*Solució:* **B)** — tres corrents desfasats **120°** entre si (L1/L2/L3 o R/S/T), i la tensió **entre dues fases** (tensió de línia) és de **400 V**. Els 230 V són fase-neutre, no entre fases. *(§7.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-06 · 🟡 Mitjà**
En una càrrega **inductiva** (un motor), com es comporta la intensitat respecte de la tensió?
- A) Estan exactament en fase.
- B) La intensitat va avançada.
- C) No hi ha cap relació entre elles.
- D) La intensitat va endarrerida.

*Solució:* **D)** — a les **inductives** la intensitat va **endarrerida** (símil de la molla: el remolc arrenca després que el cotxe); a les **capacitives**, **avançada**; i a les **resistives**, en fase. *(§7.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-07 · 🟡 Mitjà**
En el símil del **got de cervesa**, què representa l'escuma?
- A) La potència activa (P.)
- B) La potència aparent (S.)
- C) La potència reactiva (Q.)
- D) El factor de potència.

*Solució:* **C)** — **P (activa)** = el líquid que et beus, la que fa feina útil (W) · **Q (reactiva)** = l'escuma, ocupa espai i no serveix (var) · **S (aparent)** = el volum total del got, tot el que la xarxa ha de subministrar (VA). *(§7.2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-08 · 🔴 Avançat**
Com es corregeix habitualment un factor de potència baix en una indústria amb molts motors?
- A) Instal·lant bateries de condensadors.
- B) Afegint més motors al sistema.
- C) Augmentant la tensió de subministrament.
- D) Reduint la freqüència de la xarxa.

*Solució:* **A)** — els **condensadors** (càrregues capacitives) generen potència reactiva "oposada" a la dels **motors** (inductives) i la compensen. Un factor de potència baix (cos φ lluny d'1) obliga a més intensitat per a la mateixa potència útil: més pèrdues (van amb I²), infraestructura sobredimensionada i **penalitzacions econòmiques**. *(§7.2.5)*

> **PAU** — ⬜ pendent · Feedback:

### 7. Electromagnetisme *(§8)*

**P11-AC-09 · 🔴 Avançat**
Quina diferència hi ha entre **rectificació** i **inversió**?
- A) La **rectificació** passa d'**AC a DC** amb **díodes**; la **inversió**, de **DC a AC** amb **inversors**.
- B) La rectificació passa de DC a AC amb díodes; la inversió, d'AC a DC amb condensadors.
- C) La rectificació modifica el voltatge dins del mateix tipus de corrent; la inversió en canvia la freqüència.
- D) Totes dues passen d'AC a DC, i es diferencien només pel rendiment del dispositiu.

*Solució:* **A)** — la **rectificació (AC → DC)** es fa principalment amb **díodes**, que deixen passar el corrent en un sol sentit, i s'hi afegeixen **condensadors** per suavitzar la tensió resultant: és el que fan els carregadors de mòbil o l'alternador del cotxe. La **inversió (DC → AC)** la fan els **inversors o onduladors**, que commuten la DC ràpidament per simular una ona AC: és el que hi ha a la **fotovoltaica**, als **vehicles elèctrics** i als **SAI**. Modificar el voltatge o la freqüència dins del mateix tipus són les conversions **DC/DC** i **AC/AC**. *(§7.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-10 · ⚫ Molt difícil**
Una màquina trifàsica equilibrada consumeix **2 kW de potència activa per fase**, amb un factor de potència de **0,8**. Quina és la seva potència activa total i quina potència aparent ha de subministrar la xarxa?
- A) 6 kW i 4,8 kVA.
- B) 6 kW i 7,5 kVA.
- C) 2 kW i 2,5 kVA.
- D) 8 kW i 10 kVA.

*Solució:* **B)** — en un sistema trifàsic equilibrat, `P_total = 3 × P_fase` = 3 × 2 = **6 kW**. El **factor de potència** és la relació entre la potència activa i l'aparent (`cos φ = P / S`), de manera que S = 6 / 0,8 = **7,5 kVA**: l'aparent sempre és **més gran** que l'activa quan hi ha desfasament. Els paranys: multiplicar pel factor de potència en lloc de dividir (6 × 0,8 = 4,8 kVA, que seria més petita que l'activa); oblidar les tres fases (2 kW i 2,5 kVA); o multiplicar per 4 conductors (8 kW). *(§7.2.2 · §7.2.4 · §7.2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-11 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre el corrent altern i l'electromagnetisme:
- A) A 50 Hz cada cicle dura 20 ms, i dins de cada cicle la polaritat canvia dues vegades.
- B) La tensió eficaç entre fase i neutre és de 230 V, amb un pic d'uns 325 V, i la tensió entre dues fases d'un sistema trifàsic és de 400 V.
- C) En una càrrega inductiva la intensitat va avançada respecte a la tensió, i per compensar-ho s'hi instal·len bateries de bobines.
- D) Els transformadors només funcionen amb corrent altern, perquè necessiten un camp magnètic variable.

*Solució:* **C)** — la falsa és la de les càrregues inductives: en una càrrega **inductiva** (motors, transformadors) la intensitat va **endarrerida** respecte a la tensió; és en les **capacitives** on va avançada. Per compensar la reactiva dels motors s'instal·len **bateries de condensadors**, no de bobines. Les altres són certes: a **50 Hz** cada cicle dura **20 ms** i la polaritat canvia **dues vegades**; la tensió eficaç és de **230 V** (pic de ~**325 V**) i la de línia trifàsica, de **400 V**; i els **transformadors** només funcionen amb **corrent altern**, perquè cal un camp magnètic **variable** per induir corrent al secundari. *(§7.2 · §7.2.1 · §7.2.2 · §7.2.3 · §7.2.5 · §8.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-12 · 🔴 Avançat**
Quin tipus de càrrega fa que la intensitat vagi avançada respecte de la tensió?
- A) Una càrrega resistiva, com una estufa.
- B) Una càrrega inductiva, com un motor o un transformador.
- C) Una càrrega capacitiva, com un condensador.
- D) Qualsevol càrrega connectada en trifàsic.

*Solució:* **C)** — a les **càrregues capacitives** (condensadors, fonts d'alimentació, LED) **la intensitat va avançada** respecte de la tensió. A les **inductives** va endarrerida, i a les **resistives** van en fase. *(§7.2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-13 · 🔴 Avançat**
Un generador de 10 kVA alimenta electrobombes amb un factor de potència baix. Què pot passar?
- A) Que doni més de 10 kW, perquè els motors retornen energia reactiva.
- B) Que doni només 8 o 9 kW de potència activa.
- C) Que doni exactament 10 kW, perquè kVA i kW són el mateix.
- D) Que s'aturi, perquè els generadors no admeten càrregues inductives.

*Solució:* **B)** — la capacitat dels generadors es dona en **kVA** (potència aparent); amb càrregues molt **inductives** i factor de potència baix, un equip de **10 kVA podria subministrar només 8 o 9 kW** de potència activa. Només coincideixen si la càrrega és resistiva (FP ≈ 1). *(§7.2.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-14 · 🔴 Avançat**
Quin avantatge té el trifàsic respecte del monofàsic?
- A) Que el corrent pel neutre és màxim, i així protegeix millor.
- B) Que funciona en corrent continu, sense desfasaments.
- C) Que només necessita un conductor per transportar la potència.
- D) Que dona una potència uniforme i camps magnètics rotatoris.

*Solució:* **D)** — el **trifàsic** dona **potència uniforme** (menys vibracions), **més potència amb menys secció de cable** i **camps magnètics rotatoris** (motors més robustos). En condicions equilibrades, el corrent pel neutre és **pràcticament zero**. *(§7.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-15 · 🔴 Avançat**
Quina conversió fa un variador de velocitat de motors?
- A) AC/AC, sovint passant per AC → DC → AC.
- B) DC/DC, per elevar la tensió de la bateria.
- C) Només rectificació, de AC a DC.
- D) Inversió, de DC a AC, per alimentar el motor des de la bateria.

*Solució:* **A)** — els **variadors de velocitat** fan una conversió **AC/AC** per modificar voltatge i/o freqüència, **sovint mitjançant un procés AC → DC → AC**. La DC/DC és la dels convertidors step-up o step-down. *(§7.3)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-16 · ⚫ Molt difícil**
Assenyala la resposta CORRECTA sobre el corrent altern a Europa:
- A) El cicle dura 20 ms i el sentit s'inverteix 50 vegades per segon.
- B) La tensió de línia és de 400 V, amb un pic de 566 V.
- C) La tensió fase-neutre és de 325 V eficaços i 230 V de pic.
- D) Les fases d'un trifàsic estan desfasades 90° entre si.

*Solució:* **B)** — la **tensió de línia** (entre dues fases) és de **400 V**, amb **566 V de pic**. El cicle dura 20 ms però el sentit s'inverteix **100 vegades per segon**; la fase-neutre és de **230 V eficaços i ~325 V de pic**; i el desfasament és de **120°**. *(§7.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-17 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre el factor de potència:
- A) És la relació entre la potència activa i l'aparent, i es representa amb el cos φ.
- B) Un FP baix obliga a més intensitat per a la mateixa potència útil.
- C) Es corregeix amb bobines, que generen reactiva oposada a la dels motors.
- D) Les càrregues resistives donen un FP proper a 1.

*Solució:* **C)** — és falsa perquè el factor de potència es corregeix amb **condensadors** (càrregues capacitives), que generen potència reactiva oposada a la que consumeixen les càrregues **inductives** com els motors; d'aquí les **bateries de condensadors** de les indústries. La resta és literal: **FP = P/S = cos φ**, un FP baix exigeix **més intensitat**, i les resistives donen **FP ≈ 1**. *(§7.2.5)*

> **PAU** — ⬜ pendent · Feedback:

**P11-AC-18 · ⚫ Molt difícil**
Una instal·lació trifàsica equilibrada consumeix 3 kW per fase en una càrrega resistiva. Quina potència total consumeix i quina potència aparent necessita aproximadament?
- A) 3 kW i 3 kVA.
- B) 9 kW i 12 kVA.
- C) 9 kW i 9 kVA.
- D) 3 kW i 9 kVA.

*Solució:* **C)** — en un sistema equilibrat, **P_total = 3 × P_fase = 9 kW**; i com que la càrrega és **resistiva** (FP ≈ 1), la potència aparent pràcticament coincideix amb l'activa: **≈ 9 kVA**. 12 kVA suposaria un FP de 0,75, propi d'una càrrega inductiva. *(§7.2.2 · §7.2.6)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-01 · 🟢 Bàsic**
Què passa quan un corrent elèctric circula per un conductor?
- A) No passa res si el conductor és de coure.
- B) Es genera un camp elèctric constant al seu voltant.
- C) Es genera un camp magnètic al seu voltant, proporcional a la intensitat.
- D) El conductor perd tota la seva resistència.

*Solució:* **C)** — és el **primer principi** de l'electromagnetisme: com més corrent, més fort el camp magnètic. Si el corrent és variable (altern), el camp també ho serà. *(§8.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-02 · 🟡 Mitjà**
Amb quin tipus de corrent funcionen els transformadors?
- A) Només amb corrent continu.
- B) Només amb corrent altern.
- C) Amb tots dos indistintament.
- D) Només amb corrent trifàsic.

*Solució:* **B)** — un transformador són dues bobines que comparteixen camp magnètic, i **cal que el camp sigui variable** per induir corrent a la secundària: amb DC no funcionen. Són **reversibles**, i variant el nombre d'espires es puja o baixa la tensió. *(§8.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-03 · 🟡 Mitjà**
Què fa un generador elèctric?
- A) Converteix energia elèctrica en energia mecànica.
- B) Emmagatzema energia elèctrica per alliberar-la després.
- C) Transforma la tensió d'un circuit.
- D) Converteix energia mecànica en energia elèctrica.

*Solució:* **D)** — el generador fa el procés **invers al motor**: un camp magnètic que gira és "vist" com a variable per una bobina quieta i hi indueix corrent. Convertir energia **elèctrica** en **mecànica** és el que fa el **motor**. *(§8.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-04 · 🟡 Mitjà**
Com varia el camp magnètic generat per un conductor a mesura que ens n'allunyem?
- A) Disminueix ràpidament: és inversament proporcional a la distància.
- B) Es manté constant a qualsevol distància.
- C) Augmenta amb la distància.
- D) Depèn del material del conductor, no de la distància.

*Solució:* **A)** — la força del camp és **proporcional a la intensitat** i **inversament proporcional a la distància**, així que decau ràpid en allunyar-se del conductor. *(§8.1)*

> **PAU** — ⬜ pendent · Feedback:

### 8. Riscos elèctrics *(§9)*

**P11-EM-05 · 🔴 Avançat**
Per què una **bobina** genera més força magnètica que un conductor recte?
- A) Perquè el fil enrotllat ofereix més resistència i dissipa més energia.
- B) Perquè el camp magnètic d'una bobina no disminueix amb la distància.
- C) Perquè només les bobines poden generar camp magnètic amb corrent continu.
- D) Perquè en enrotllar el conductor en **espires**, **se suma la intensitat del camp** de cada espira.

*Solució:* **D)** — en enrotllar el mateix conductor formant **espires**, **se suma la intensitat del camp magnètic** de cada una, i això dona més força magnètica: és la base de les **màquines elèctriques**. El camp **sí que disminueix** amb la distància —de manera **inversament proporcional**— i la seva força és **proporcional a la intensitat** del corrent. I el camp el genera qualsevol corrent, continu o altern; el que passa és que si el corrent és **variable**, el camp també ho és, i és aquesta variació la que **indueix** corrent en una altra bobina: el principi del **transformador**, que per això **només funciona amb corrent altern**. *(§8.1 · §8.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-06 · 🔴 Avançat**
Com aconsegueix un transformador pujar o baixar la tensió?
- A) Variant el nombre d'espires de cada bobina.
- B) Convertint el corrent altern en continu amb díodes.
- C) Fent girar un imant permanent dins de la bobina primària.
- D) Variant la freqüència de la xarxa de 50 a 60 Hz.

*Solució:* **A)** — el transformador són **dues bobines que comparteixen un camp magnètic**; **variant el nombre d'espires** de cada bobina es puja o es baixa la tensió (relació de transformació). Només funciona amb **corrent altern**. *(§8.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-EM-07 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre l'electromagnetisme:
- A) La força del camp magnètic d'un conductor és proporcional a la intensitat.
- B) El camp disminueix ràpidament en allunyar-se: és inversament proporcional a la distància.
- C) Els transformadors funcionen igual amb corrent continu que amb altern.
- D) Un generador converteix energia mecànica en elèctrica induint corrent.

*Solució:* **C)** — és falsa perquè els **transformadors només funcionen amb corrent altern**: necessiten un camp magnètic **variable** per induir corrent a la bobina secundària. La resta és literal: el camp és **proporcional a la intensitat**, **inversament proporcional a la distància**, i el **generador** converteix moviment en electricitat. *(§8)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-01 · 🟢 Bàsic**
Quin és el llindar crític de fibril·lació ventricular establert per a corrent altern a 50 Hz?
- A) 300 mA.
- B) 3 mA.
- C) 100 mA.
- D) 30 mA.

*Solució:* **D)** — **30 mA a 50 Hz**. Per sota es pot patir dolor, contraccions musculars o dificultat per respirar, però la probabilitat de fibril·lació és menor en un percentatge elevat de la població. Fixa't que són **mil·liamperes**: no cal gaire corrent per matar. *(§9.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-02 · 🟡 Mitjà**
Què passa amb la fibril·lació ventricular en corrent **continu**?
- A) És més probable que amb corrent altern.
- B) És exactament igual de probable.
- C) No es produeix, tot i que a intensitats altes hi pot haver contracció i aturada cardíaca.
- D) Només es produeix per sobre dels 400 V.

*Solució:* **C)** — amb **DC no es produeix fibril·lació ventricular**; el que sí que pot passar amb intensitats superiors és una contracció involuntària del cor que acabi en aturada cardíaca. És per això que l'AC es considera més perillós a igualtat d'intensitat. *(§9.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-03 · 🟡 Mitjà**
Quines tensions es consideren segures en condicions normals (ambient sec)?
- A) 50 V AC i 120 V DC.
- B) 25 V AC i 60 V DC.
- C) 230 V AC i 400 V DC.
- D) 12 V AC i 24 V DC.

*Solució:* **A)** — **50 V AC i 120 V DC** en ambient sec. Si l'ambient és **humit** o la pell es pot mullar, els valors es **redueixen a la meitat**: **25 V AC i 60 V DC**. *(§9.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-04 · 🟡 Mitjà**
Com s'ha de caminar en una zona amb risc de **tensió de pas**?
- A) Amb passes llargues, per sortir de la zona com més aviat millor.
- B) Amb passos petits, els peus junts i tocant-se, i sense estirar-se mai a terra.
- C) Corrent en línia recta cap al punt de contacte.
- D) Saltant amb els dos peus alhora al llarg de tot el trajecte.

*Solució:* **B)** — el terra energitzat crea un **gradient de tensió**: com més separats els peus i més a prop del cable, més diferència de potencial entre ells i més corrent pel cos. Per això: **passos petits, peus junts, i mai estirar-se ni caure a terra**. *(§9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-05 · 🟡 Mitjà**
Què és un **arc elèctric**?
- A) Una descàrrega d'electricitat estàtica generada per fricció.
- B) Un curtcircuit produït dins l'aïllament d'un cable.
- C) La corba que descriu un cable en caure d'una torre.
- D) El corrent que salta per l'aire entre dos punts a diferent tensió, ionitzant-lo i convertint-lo en plasma.

*Solució:* **D)** — l'aire s'ionitza i passa a ser conductor (**plasma**). Genera calor i llum intenses: pot **fondre metalls**, causar cremades greus **a distància**, projectar material a gran velocitat i lesionar la vista. *(§9.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-06 · 🟡 Mitjà**
Quina és la situació de **màxim risc** quan el cos humà interactua amb un circuit?
- A) Tocar un element energitzat sense tancar el circuit.
- B) Ser l'únic camí disponible per al corrent (el cos en sèrie.)
- C) Ser un camí addicional en paral·lel amb altres camins existents.
- D) Estar dret sobre una estora aïllant.

*Solució:* **B)** — si el cos és **l'únic camí**, tot el corrent del circuit hi passa i només el limita la nostra resistència (`V = I · R`). L'única protecció efectiva és afegir-hi resistència **en sèrie**: guants, botes, estores, perxes. **Tocar un element energitzat sense tancar el circuit** és el cas de l'**ocell al cable**: sense camí de retorn no hi circula corrent. *(§9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-07 · 🔴 Avançat**
Per què una **subtensió** (tensió més baixa del normal) també pot ser perillosa?
- A) Perquè augmenta la tensió de pas al terreny.
- B) Perquè provoca directament fibril·lació ventricular.
- C) Perquè molts aparells incrementen el corrent per mantenir la potència i es poden sobreescalfar.
- D) Perquè redueix la resistència dels aïllants fins a la ruptura.

*Solució:* **C)** — és el matís paradoxal que remarca el manual: com que `P = V · I`, si baixa la tensió molts aparells **pugen la intensitat** per mantenir la potència, i per **efecte Joule** es sobreescalfen. La **sobretensió**, en canvi, sí que danya l'aïllament i provoca fuites i curtcircuits. *(§9.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-08 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre els riscos de l'electricitat per a les persones:
- A) En ambient humit, les tensions considerades segures es redueixen a la meitat, fins a 25 V en altern i 60 V en continu.
- B) Amb corrent continu, el llindar de fibril·lació ventricular és de 30 mA, igual que amb corrent altern de 50 Hz.
- C) Davant d'una tensió de pas, cal allunyar-se del cable caigut amb passes llargues per sortir com més aviat millor de la zona energitzada.
- D) Els guants i les botes dielèctrics es col·loquen en paral·lel amb el cos, per desviar-hi el corrent.

*Solució:* **A)** — les tensions segures són **50 V AC i 120 V DC** en ambient sec, i en ambient **humit** o amb la pell mullada es redueixen a la **meitat: 25 V AC i 60 V DC**. Els paranys: el **llindar de 30 mA** és per al **corrent altern de 50 Hz**, i amb **corrent continu no es produeix fibril·lació ventricular** (tot i que intensitats altes poden aturar el cor); davant la tensió de pas cal fer **passos petits amb els peus junts**, perquè com més llarga és la passa, més diferència de potencial hi ha entre els peus; i els EPI dielèctrics es posen **en sèrie** amb el cos, per augmentar la resistència total. *(§5.2.1 · §9.1 · §9.1.1 · §9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-09 · 🔴 Avançat**
Quines tensions es consideren segures en un ambient humit o amb la pell mullada?
- A) 50 V AC i 120 V DC.
- B) 230 V AC i 400 V DC.
- C) 12 V AC i 24 V DC.
- D) 25 V AC i 60 V DC.

*Solució:* **D)** — en condicions normals (ambient sec) són segures per sota de **50 V AC i 120 V DC**; si l'ambient és humit o la pell pot estar mullada, es redueixen a la meitat: **25 V AC i 60 V DC**. *(§9.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-10 · 🔴 Avançat**
Per què el terra dels centres de transformació està fortament mallat amb barres d'acer?
- A) Per aïllar el terra i evitar que el corrent hi arribi.
- B) Per reduir-ne la resistència i la tensió de pas.
- C) Per suportar el pes dels transformadors.
- D) Per generar un camp magnètic que desviï els llamps que hi caiguin.

*Solució:* **B)** — als **centres de transformació** el terra està mallat i connectat a tots els elements metàl·lics per crear el millor circuit per als corrents de fuita: **la resistència del terra és molt baixa** i es **minimitza la tensió de pas**. *(§9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-11 · ⚫ Molt difícil**
Un camió grua toca una línia elèctrica. Quina afirmació sobre el risc per a una persona que toqui el camió des de terra és correcta?
- A) No hi ha risc: els pneumàtics aïllen el camió i el corrent no circula.
- B) Hi ha risc: el cos fa de camí en paral·lel, més fàcil que els pneumàtics.
- C) Hi ha risc només si toca alhora la línia elèctrica i el camió.
- D) No hi ha risc si porta l'EPI d'intervenció complet i els guants de cuir secs.

*Solució:* **B)** — és el cas de **«som part del circuit» (paral·lel)**: l'elevada resistència dels **pneumàtics** fa que el corrent cap a terra sigui petit, però si una persona toca el camió, el seu cos **ofereix un camí més fàcil**, amb **menys resistència que els pneumàtics**. La protecció és **afegir resistència** (equips dielèctrics), no el cuir. *(§9.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P11-RIS-12 · ⚫ Molt difícil**
Assenyala la resposta CORRECTA sobre la tensió de pas:
- A) És més gran com més lluny del cable i com més curtes siguin les passes.
- B) Disminueix si ens estirem a terra, perquè repartim el contacte.
- C) És més gran a prop del cable i amb passes llargues.
- D) Només apareix en corrent continu, perquè l'altern no es dispersa pel terra.

*Solució:* **C)** — la diferència de potencial és **més gran a prop del cable** i creix com **més separats estiguin els punts de contacte** amb el terra: per això cal fer **passos petits amb els peus junts** i **mai estirar-se a terra ni caure**. *(§9.1.2)*

> **PAU** — ⬜ pendent · Feedback:
