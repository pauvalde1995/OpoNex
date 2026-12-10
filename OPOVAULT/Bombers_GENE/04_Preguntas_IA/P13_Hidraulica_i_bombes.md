---
tema: 13
nom: Hidràulica i bombes
temari: "[[T13_Hidraulica_i_bombes]]"
estat: esborrany
voltes: 5
preguntes: 100
ultima_volta: "08/12/2026"
---

# P13 · Tests d'Hidràulica i bombes

> **Banc de preguntes IA del tema (en revisió).** Preguntes tipus test (4 opcions) generades a partir del temari `T13_Hidraulica_i_bombes.md` (manual **MAN.GRAL.009** V.02). La resposta correcta i el desenvolupament són a la línia *Solució*. Cada pregunta cita l'apartat del temari.
>
> ✅ **Format d'examen de `REGLES.md` §2.0**: opcions en majúscula amb punt final. ⚠️ **Fitxer anterior al calibratge del format** (01/08/2026): li falten preguntes del motlle **CORRECTA/INCORRECTA** (~15 % als exàmens reals) — pendent per a la 2a volta.
>
> **Dificultat:** 🟢 **Bàsic** · 🟡 **Mitjà** · 🔴 **Avançat** · ⚫ **Molt difícil**. Ordenades de menys a més dins de cada bloc.
>
> **ID:** `P13-<BLOC>-<núm>` (PRES · HST · CAB · BER · PDC · PROP · FEN · BOM · INS).
>
> ⚠️ **1a volta: no s'ha generat res de l'`## Annex`** del temari (Reynolds, Torricelli amb fórmula, 10,33 m teòrics, Jukovski/Michaud, premsa hidràulica, NPSH…). Mateix criteri que a T8. Els valors de l'Annex sí que s'han fet servir com a **distractors**. Decisió pendent de Pau: si l'Annex entra a la 2a volta, hi ha material per a ~15 preguntes més.
>
> 🔁 **2a volta (10/10/2026): +2 preguntes**, totes **🔴 Avançat**, fins a les **50** del terra de `REGLES.md` §6. S'obre el **motlle CORRECTA/INCORRECTA**, que la 1a volta no havia fet servir en aquest fitxer, amb les **obertures de les formes de raig** (con d'atac 50° · cortina 50°–130°), i s'hi afegeix el detall dels **monitors portàtils**. ⚠️ Segueix sense generar-se res de l'`## Annex`.
>
> ⚫ **3a volta — Molt difícil (21/11/2026): +5 preguntes ⚫** (HST-05 · CAB-05 · PDC-04 · BOM-09 · INS-12). Nivell per sobre de 🔴, definit a `REGLES.md` §3: creuen apartats, CORRECTA/INCORRECTA amb dues dades per opció, càlculs de més d'un pas o condicions simultànies.
>
> 🆕 **4a volta — Ampliació de difícils (01/12/2026): +20 🔴 · +10 ⚫.** **Propòsit:** endurir els simulacres (nou repartiment de Pau: 0 % 🟢 · 10 % 🟡 · 50 % 🔴 · 40 % ⚫) sense que es repeteixin: les ⚫ passen de 5 a 15 per tema i les 🔴 arriben a un mínim de 30. A les noves, la correcta **no** és l'opció més llarga (la llargada delatava la resposta, Simulacre 3). IDs: PRES-07 · PRES-08 · PRES-09 · HST-06 · HST-07 · CAB-06 · CAB-07 · BER-03 · BER-04 · PDC-05 · PDC-06 · PROP-05 · PROP-06 · FEN-09 · FEN-10 · BOM-10 · BOM-11 · BOM-12 · INS-13 · INS-14 · PRES-10 · HST-08 · HST-09 · CAB-08 · BER-05 · PDC-07 · PDC-08 · FEN-11 · BOM-13 · INS-15.
>
> 🔎 **5a volta — Revisió completa (08/12/2026, feedback d'en Ferran).** Escala baixada un nivell (antic ⚫→🔴, 🔴→🟡, 🟡→🟢); les 13 antigues 🟢 trivials reescrites com a 🟢 de dues dades; auditoria de les 85 amb `REGLES.md` §2.0.3 (registre tècnic, enunciat autosuficient, xifres amb dues versions al manual, prova de l'impugnador); **+15 ⚫ Molt difícil**: PRES-11 · HST-10 · HST-11 · CAB-09 · BER-06 · BER-07 · PDC-09 · PDC-10 · PROP-07 · FEN-12 · FEN-13 · BOM-14 · BOM-15 · INS-16 · INS-17.
>
> ### 🔁 Historial de voltes
>
> | Volta | Data | Noves | Acumulat |
> |---|---|---|---|
> | **1a** | 02/08/2026 | 48 | 48 |
> | **2a** | 10/10/2026 | +2 | 50 |
> | **3a · ⚫** | 21/11/2026 | +5 | 55 |
> | 4a · 🔴⚫ | 01/12/2026 | +30 | 85 |
> | **5a · revisió ⚫** | 08/12/2026 | +15 | **100** |
>
> *Terra de `REGLES.md` §6: **50 per tema**.* ✅ **Assolit.**
>
> **Revisió (Pau).** A cada pregunta hi ha `> **PAU** — ⬜ pendent · Feedback:`. Canvia `⬜ pendent` per **✅ aprovada** (va al banc oficial) o **❌ descartada**, i escriu-hi el que vulguis. No toco cap pregunta fins que m'avisis.
>
> 🧹 **Errates del temari (09/12/2026):** cap pregunta treta (cap no usa 1 kg/cm² = 100.000 Pa; PRES-04 ja dona 1 kg/cm² ≈ 0,98 bar); HST-10: afegit «preneu g = 9,8 m/s²» a l'enunciat (l'opció A en depèn).
>
> ⚖️ **Passada impugnador (10/12/2026):** 5 corregides · 0 tretes.

## Càlcul

### 1. Pressió i unitats *(§3.1)*

> Bloc de conversió pura. La **regla d'or** (1 bar = 10 m.c.a. = 1 kg/cm² ≈ 1 atm) resol la meitat de les preguntes de tot el tema; els distractors són sempre errors de factor 10 o multiplicar en comptes de dividir.

**P13-PRES-01 · 🟢 Bàsic**
Sobre un èmbol de 20 cm² s'aplica una força de 400 N. Quina pressió s'hi exerceix, expressada en bar?
- A) 0,2 bar.
- B) 20 bar.
- C) 2 bar.
- D) 0,02 bar.

*Solució:* **C)** — `P = F / S`, amb la superfície en m²: 20 cm² = 0,002 m² → 400 / 0,002 = **200.000 Pa**; i com que **1 bar = 100.000 Pa**, són **2 bar**. El parany és la conversió d'unitats: 20 bar surt de no passar els pascals a bar dividint per 100.000 sinó per 10.000, i 0,2 i 0,02 bar, d'equivocar-se en un factor 10 o 100 en passar els cm² a m². *(§3.1 · §3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-02 · 🟢 Bàsic**
Un manòmetre d'impulsió marca 6 bar. A quants pascals equival i quina columna d'aigua podria sostenir, aplicant l'equivalència operativa del manual?
- A) 600.000 Pa i 6 m.c.a.
- B) 60.000 Pa i 60 m.c.a.
- C) 600.000 Pa i 60 m.c.a.
- D) 6·10⁶ Pa i 600 m.c.a.

*Solució:* **C)** — **1 bar = 100.000 Pa**, de manera que 6 bar = **600.000 Pa**; i amb la regla operativa **1 bar = 10 m.c.a.**, 6 bar equivalen a **60 m.c.a.** Per això a l'operativa no es treballa en pascals: una pressió de treball habitual (7–15 bar) serien 700.000–1.500.000 Pa. Els distractors combinen un error de factor 10 en una de les dues conversions. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-03 · 🟢 Bàsic**
Una autobomba impulsa a 8 bar cap a una llança situada 30 m per damunt de la bomba. Sense pèrdues de càrrega, quina pressió arriba a la llança i quina és l'alçada màxima ideal a què la bomba podria elevar l'aigua?
- A) 5 bar a la llança i 80 m d'alçada màxima.
- B) 7,7 bar a la llança i 80 m d'alçada màxima.
- C) 5 bar a la llança i 8 m d'alçada màxima.
- D) 11 bar a la llança i 80 m d'alçada màxima.

*Solució:* **A)** — amb la regla **1 bar = 10 m.c.a.**, el desnivell de 30 m consumeix **3 bar** de pressió estàtica: a la llança arriben 8 − 3 = **5 bar**; i els 8 bar de la bomba poden sostenir una columna ideal de **80 m**. 7,7 bar és convertir 30 m en 0,3 bar (error de factor 10); 11 bar, sumar el desnivell en lloc de restar-lo; i 8 m, oblidar el factor 10 de la regla d'or. *(§3.1.1 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-04 · 🟢 Bàsic**
Segons el manual, a quant equival 1 atmosfera expressada en mil·límetres de mercuri i en kg/cm²?
- A) 750 mmHg i 1 kg/cm².
- B) 760 mmHg i 0,98 kg/cm².
- C) 1.013 mmHg i 1 kg/cm².
- D) 760 mmHg i 1,033 kg/cm².

*Solució:* **D)** — 1 atm = **101.325 Pa** = **1,013 bar** = **760 mmHg** = **1,033 kg/cm²**. Els dos paranys són numèrics i molt propers: el **0,98** és el valor en bar d'**1 kg/cm²**, no de l'atmosfera; i el **1,013** són **bars**, no mmHg. *(§3.1.1 · §3.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-05 · 🟢 Bàsic**
Una bomba treballa en un llac situat a 2.000 m d'altitud. Quanta pressió atmosfèrica s'ha perdut respecte al nivell del mar, expressada en m.c.a.?
- A) 0,258 m.c.a.
- B) 2,58 m.c.a.
- C) 25,8 m.c.a.
- D) 1,29 m.c.a.

*Solució:* **B)** — la pressió atmosfèrica decreix **0,129 m.c.a. per cada 100 m** d'ascens: 2.000 / 100 = 20 trams → 20 · 0,129 = **2,58 m.c.a.** És molt rellevant en aspiració: allà dalt hi ha 2,58 m menys de columna disponible. Comptar només **1.000 m** donaria 1,29 m.c.a.: és el parany. *(§3.1.2 · §4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-06 · 🟢 Bàsic**
Quina és la diferència entre la pressió **absoluta** i la pressió **relativa** (manomètrica)?
- A) L'absoluta es mesura des de l'atmosfèrica i pot ser negativa; la relativa, des del buit i sempre positiva.
- B) L'absoluta es mesura des del buit i pot ser negativa; la relativa, des de l'atmosfèrica i sempre positiva.
- C) Les dues es mesuren des del buit; només la relativa, que llegeix el vacuòmetre, pot ser negativa.
- D) L'absoluta es mesura des del buit i és sempre positiva; la relativa, des de l'atmosfèrica i pot ser negativa.

*Solució:* **D)** — `P_absoluta = P_relativa + P_atmosfèrica`. L'**absoluta** parteix del **buit absolut** i inclou l'atmosfèrica, per això **sempre és positiva**; la **relativa** (o manomètrica) és la diferència respecte de l'atmosfèrica, la que llegim als manòmetres convencionals, i **pot ser negativa** si fem el buit, com a l'aspiració d'una bomba. Els distractors intercanvien les referències o el signe de les dues definicions. *(§3.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-07 · 🟡 Mitjà**
Un manòmetre convencional marca 5 bar a nivell del mar. Quina és, aproximadament, la pressió absoluta?
- A) 6 bar, perquè cal sumar-hi la pressió atmosfèrica.
- B) 5 bar, perquè el manòmetre ja mesura la pressió absoluta.
- C) 4 bar, perquè cal restar la pressió atmosfèrica.
- D) 50 bar, aplicant la regla d'1 bar per cada 10 metres.

*Solució:* **A)** — els manòmetres convencionals (Bourdon) mesuren la **pressió relativa**; la **absoluta = relativa + atmosfèrica** = 5 + 1 = **6 bar** a nivell del mar. Restar l'atmosfèrica seria l'operació inversa, i la regla d'1 bar = 10 m converteix pressió en alçada, no en pressió absoluta. *(§3.1.3 · §3.1.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-08 · 🟡 Mitjà**
Quin instrument de mesura porta una bomba de bombers a l'entrada d'aspiració, i per què?
- A) Un manòmetre Bourdon, que només mesura pressions relatives positives.
- B) Un transductor de pressió absoluta, per calcular l'altitud de l'aspiració.
- C) Un manovacuòmetre, que mesura tant pressió com depressió.
- D) Un vacuòmetre, que mesura només la pressió per sobre de l'atmosfèrica.

*Solució:* **C)** — a l'**aspiració** de la bomba hi ha un **manovacuòmetre**, que mesura **tant pressió com depressió**: en aspirar cal crear una depressió dins dels manegots perquè la pressió atmosfèrica faci entrar l'aigua, i quan s'alimenta des d'hidrant o cisterna hi ha pressió positiva. El **vacuòmetre** mesura només el **buit o depressió** (per sota de l'atmosfèrica), i el **Bourdon** és el manòmetre de pressió relativa de la impulsió. *(§3.1.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-09 · 🟡 Mitjà**
Segons el manual, quina és una pressió de treball estàndard en operacions habituals de bombers?
- A) Entre 1 i 3 bar.
- B) Entre 40 i 60 bar.
- C) Entre 18 i 20 bar.
- D) Entre 7 i 15 bar.

*Solució:* **D)** — en operacions habituals, una pressió de treball estàndard ronda els **7–15 bar** (700.000–1.500.000 Pa, poc pràctic en pascals). 40 bar és la pressió de treball de les mànegues de 25 mm en alta pressió, i 18–20 bar, la pressió de prova de les de 70 i 45 mm. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-10 · 🔴 Avançat**
Una motobomba aspira en un embassament a 1.500 m d'altitud. Aproximadament, quanta alçada d'aspiració perd respecte al nivell del mar per la pressió atmosfèrica més baixa?
- A) Uns 0,19 m.
- B) Uns 15 m.
- C) Uns 1,94 m.
- D) Uns 1,29 m.

*Solució:* **C)** — la pressió atmosfèrica decreix **0,129 m.c.a. per cada 100 m**: 15 × 0,129 = **1,935 ≈ 1,94 m**. Els 1,29 m serien a 1.000 m d'altitud (l'exemple del manual), i 0,19 m surt de dividir per 1.000 en lloc de per 100. *(§3.1.2 · §4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-11 · ⚫ Molt difícil**
Una motobomba aspira d'un embassament situat a 2.000 m d'altitud i el manovacuòmetre de l'aspiració marca −0,5 bar. Prenent 1 bar de pressió atmosfèrica a nivell del mar, la regla 1 bar = 10 m.c.a. i la pèrdua de 0,129 m.c.a. per cada 100 m d'altitud, quina pressió absoluta hi ha a l'entrada de la bomba?
- A) Uns 0,47 bar.
- B) Uns 0,24 bar.
- C) Uns 0,50 bar.
- D) Uns 1,24 bar.

*Solució:* **B)** — primer, la pressió atmosfèrica a 2.000 m: 20 trams de 100 m × 0,129 = 2,58 m.c.a. perduts → 10 − 2,58 = 7,42 m.c.a. ≈ **0,74 bar**. Després, `P_absoluta = P_relativa + P_atmosfèrica` = −0,5 + 0,74 ≈ **0,24 bar**. 0,50 bar és ignorar l'altitud; 0,47 bar, passar els 2,58 m.c.a. a 0,026 bar (error de factor 10); i 1,24 bar, sumar la lectura com si fos positiva. *(§3.1.2 · §3.1.3 · §3.1.4)*

> **PAU** — ⬜ pendent · Feedback:

### 2. Hidrostàtica *(§3.2–§3.4)*

**P13-HST-01 · 🟢 Bàsic**
Un dipòsit tancat d'aigua dolça està pressuritzat a 2 bar de pressió relativa a la superfície del líquid. Quina pressió relativa hi ha al fons, a 5 m de profunditat? (ρ = 1.000 kg/m³, g = 9,8 m/s²)
- A) 2,49 bar.
- B) 0,49 bar.
- C) 2 bar.
- D) 7 bar.

*Solució:* **A)** — per la **llei de Stevin**, la pressió hidrostàtica deguda a la columna és `P = ρ · g · h` = 1.000 · 9,8 · 5 = 49.000 Pa = **0,49 bar**; i com que el recipient és **tancat i a pressió**, cal sumar-hi la pressió del recipient: 2 + 0,49 = **2,49 bar**. 0,49 bar és oblidar la pressurització; 2 bar, creure que la profunditat no hi afegeix res; i 7 bar, comptar els 5 m com si fossin 5 bar. *(§3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-02 · 🟢 Bàsic**
Un submarinista és a 20 m de fondària en **aigua de mar**. Quina pressió relativa suporta? (g = 9,8 m/s²)
- A) 0,2 bar.
- B) 1,96 bar.
- C) 2,01 bar.
- D) 20,5 bar.

*Solució:* **C)** — cal fer servir la densitat de l'**aigua de mar (1.025 kg/m³)**, no la de l'aigua dolça: P = 1.025 · 9,8 · 20 = 200.900 Pa ≈ **2,01 bar**. El distractor «1,96 bar» és exactament el resultat d'usar 1.000 kg/m³. *(§3.2 · §2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-03 · 🟢 Bàsic**
En un gat hidràulic, l'èmbol petit té 2 cm² i s'hi apliquen 400 N. Si l'èmbol gran té 80 cm², quina força s'hi obté?
- A) 10 N.
- B) 800 N.
- C) 1.600 N.
- D) 16.000 N.

*Solució:* **D)** — principi de Pascal: la pressió es transmet igual a tot el líquid. P = 400 / 2 = 200 N/cm²; F = P · S = 200 · 80 = **16.000 N**. Dit d'una altra manera, la força es multiplica per la **relació de superfícies** (80/2 = 40): 400 · 40 = 16.000 N. *(§3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-04 · 🟡 Mitjà**
Un objecte de 0,2 m³ queda totalment submergit en aigua dolça. Quina empenta hidrostàtica rep? (g = 9,8 m/s²)
- A) 196 N.
- B) 1.960 N.
- C) 19.600 N.
- D) 200 N.

*Solució:* **B)** — principi d'Arquimedes: `E = ρ · g · V` = 1.000 · 9,8 · 0,2 = **1.960 N**. «200 N» és quedar-se a la **massa** d'aigua desplaçada (200 kg) sense multiplicar per g. L'empenta **no** depèn de la densitat de l'objecte, només de la del fluid i del volum desplaçat. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-05 · 🔴 Avançat**
Un bomber bussejador treballa a **20 m de profunditat** en un embassament d'aigua dolça. Quina pressió **relativa** suporta i quina pressió **absoluta**? (ρ = 1.000 kg/m³, g = 9,8 m/s², pressió atmosfèrica = 1,013 bar.)
- A) Uns 1,96 bar de pressió relativa i uns 2,97 bar de pressió absoluta.
- B) Uns 2,97 bar de pressió relativa i uns 1,96 bar d'absoluta.
- C) Uns 1,96 bar de pressió relativa i uns 0,95 bar d'absoluta.
- D) Uns 0,196 bar de pressió relativa i uns 1,21 bar d'absoluta.

*Solució:* **A)** — per la **llei de Stevin**, la pressió relativa és `P = ρ · g · h` = 1.000 · 9,8 · 20 = 196.000 Pa ≈ **1,96 bar**. L'**absoluta** és la relativa **més** l'atmosfèrica: 1,96 + 1,013 ≈ **2,97 bar**. Els paranys: intercanviar-les (l'absoluta sempre és la més gran, perquè es mesura des del buit); **restar** l'atmosfèrica en lloc de sumar-la (0,95 bar); o equivocar-se en un factor 10 en passar de pascals a bar (1 bar = 100.000 Pa). *(§3.1.1 · §3.1.3 · §3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-06 · 🟡 Mitjà**
Per què la pressió al fons d'un dipòsit no depèn de la forma ni del volum d'aigua que conté?
- A) Perquè, segons Stevin, només hi influeixen l'altura i la densitat.
- B) Perquè l'empenta d'Arquímedes compensa el pes de l'aigua lateral.
- C) Perquè l'aigua és incompressible i, per tant, no té pes.
- D) Perquè la pressió atmosfèrica anul·la la del volum sobrant.

*Solució:* **A)** — segons la **llei de Stevin**, **P = ρ · g · h**: la pressió hidrostàtica **no depèn del volum ni de la forma** del recipient, sinó **només de l'altura de la columna i de la densitat**. L'aigua és incompressible però sí que té pes. *(§3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-07 · 🟡 Mitjà**
Per què un vaixell d'acer sura i un tros d'acer massís s'enfonsa?
- A) Perquè l'acer dels vaixells és un aliatge menys dens que l'aigua de mar.
- B) Per la forma buida, el vaixell desallotja un volum d'aigua que pesa igual que ell.
- C) Perquè la tensió superficial de l'aigua aguanta el casc del vaixell.
- D) Perquè la pressió hidrostàtica sobre el casc és més gran que l'atmosfèrica.

*Solució:* **B)** — pel **principi d'Arquímedes**: gràcies a la **forma buida**, el volum d'aigua que **desallotja** el vaixell **pesa exactament igual que el vaixell**; un tros d'acer massís no desallotja prou aigua. Un objecte sura si la seva **densitat mitjana** és menor que la del fluid. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-08 · 🔴 Avançat**
En un gat hidràulic, l'èmbol petit té 2 cm² i el gran, 50 cm². Quina força cal fer al petit per aixecar 10.000 N amb el gran, i quina pressió hi ha al circuit?
- A) 400 N i 200 N/cm².
- B) 200 N i 400 N/cm².
- C) 400 N i 5.000 N/cm².
- D) 250.000 N i 200 N/cm².

*Solució:* **A)** — la pressió és la mateixa a tot el circuit (Pascal): al gran, **P = 10.000 N / 50 cm² = 200 N/cm²**; al petit, **F = 200 N/cm² × 2 cm² = 400 N** (la força es divideix per la relació de superfícies, 25). 5.000 N/cm² és dividir 10.000 entre 2, i 250.000 N, multiplicar en lloc de dividir. *(§3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-09 · 🔴 Avançat**
Es vol aixecar del fons d'un llac d'aigua dolça un bloc de 0,5 m³ que pesa 12.000 N a l'aire. Quin és el seu pes aparent sota l'aigua? (g = 9,8 m/s²)
- A) 4.900 N.
- B) 16.900 N.
- C) 11.510 N.
- D) 7.100 N.

*Solució:* **D)** — l'empenta és **E = ρ · g · V = 1.000 × 9,8 × 0,5 = 4.900 N**, i el **pes aparent = pes real − E = 12.000 − 4.900 = 7.100 N**. Els 4.900 N són només l'empenta; 16.900 N, sumar-la en lloc de restar-la. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-10 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre la pressió hidrostàtica en un dipòsit d'aigua dolça, segons la llei de Stevin (preneu g = 9,8 m/s²):
- A) A 10 m de fondària la pressió relativa és d'uns 0,98 bar, i a 20 m, el doble.
- B) Dos punts a la mateixa fondària tenen la mateixa pressió, sigui quina sigui la forma del dipòsit.
- C) La pressió al fons depèn de l'altura de la columna i de la densitat, i també del volum d'aigua.
- D) Si el dipòsit és tancat i a pressió, s'hi suma la del recipient, i segueix creixent amb la fondària.

*Solució:* **C)** — és falsa perquè la pressió hidrostàtica (`P = ρ · g · h`) **no depèn del volum** ni de la forma del recipient, **només de l'altura de la columna i de la densitat**. La resta és certa: a 10 m, 1.000 · 9,8 · 10 = 98.000 Pa ≈ **0,98 bar**, i és **directament proporcional a la profunditat** (a 20 m, el doble); a igual profunditat la pressió és la mateixa en qualsevol punt horitzontal; i en un recipient **tancat i a pressió** cal sumar-hi la pressió del recipient. *(§3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-11 · ⚫ Molt difícil**
Un equip de rescat ha d'aixecar del fons d'un port (aigua de mar, 1.025 kg/m³) un bloc de formigó de 2 m³ que pesa 50.000 N a l'aire. Quina força cal fer per sostenir-lo mentre és totalment submergit, i com evoluciona aquesta força a mesura que emergeix? (g = 9,8 m/s²)
- A) Uns 30.400 N, i augmenta a mesura que emergeix.
- B) Uns 29.910 N, i augmenta a mesura que emergeix.
- C) Uns 29.910 N, i disminueix a mesura que emergeix.
- D) Uns 20.090 N, i augmenta a mesura que emergeix.

*Solució:* **B)** — l'empenta d'Arquimedes amb la densitat de l'**aigua de mar** és `E = ρ · g · V` = 1.025 · 9,8 · 2 = **20.090 N**; el **pes aparent** és el pes real menys l'empenta: 50.000 − 20.090 = **29.910 N**. A mesura que el bloc emergeix desplaça menys aigua, l'empenta baixa i **cada vegada «pesa» més**. 30.400 N surt d'usar l'aigua dolça (1.000 kg/m³, E = 19.600 N); 20.090 N és l'empenta, no la força que cal fer. *(§3.4 · §2.1)*

> **PAU** — ⬜ pendent · Feedback:

### 3. Cabal i continuïtat *(§4.2)*

**P13-CAB-01 · 🟢 Bàsic**
Una motobomba omple un dipòsit de 3 m³ en 5 minuts. Quin cabal dona, expressat en l/min i en m³/h?
- A) 60 l/min i 3,6 m³/h.
- B) 600 l/min i 10 m³/h.
- C) 600 l/min i 36 m³/h.
- D) 15.000 l/min i 900 m³/h.

*Solució:* **C)** — `Q = V / t`: 3 m³ = 3.000 L → 3.000 / 5 = **600 l/min**; en una hora, 600 · 60 = 36.000 L = **36 m³/h**. 10 m³/h és dividir per 60 en lloc de multiplicar; 60 l/min, un error de factor 10 en passar m³ a litres; i 15.000 l/min, multiplicar el volum pel temps. *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-02 · 🟢 Bàsic**
En una conducció per on circula aigua amb un cabal constant, la secció de pas es redueix a la tercera part. Què passa amb la velocitat i amb el cabal en aquest tram?
- A) La velocitat es divideix per 3 i el cabal es manté.
- B) La velocitat es multiplica per 9; el cabal es manté.
- C) La velocitat es multiplica per 3 i el cabal també.
- D) La velocitat es multiplica per 3 i el cabal es manté.

*Solució:* **D)** — per l'**equació de continuïtat** (conservació de la massa), `Q = S₁ · v₁ = S₂ · v₂`: el cabal és el mateix a tota la conducció, i si la secció es divideix per 3 la velocitat s'ha de **multiplicar per 3**. Multiplicar per 9 és aplicar el quadrat, que només entra quan el que canvia és el **diàmetre**; i el cabal no pot créixer, perquè el que entra per un extrem és el que surt per l'altre. *(§4.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-03 · 🟢 Bàsic**
Segons el manual, quin cabal circula per una mànega de **Ø70 mm** a una velocitat de 2,5 m/s?
- A) 73,6 l/min.
- B) 238,6 l/min.
- C) 577,3 l/min.
- D) 1.154,6 l/min.

*Solució:* **C)** — a 2,5 m/s: Ø25 → 73,6 l/min · Ø45 → 238,6 l/min · **Ø70 → 577,3 l/min**. Com més gran el diàmetre, més secció de pas i més cabal a la mateixa velocitat; com que la secció depèn del quadrat del diàmetre, el cabal no creix proporcionalment al diàmetre. *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-04 · 🟢 Bàsic**
Quants litres d'aigua conté una instal·lació de **4 mànegues de 70 mm** de 20 m cadascuna, un cop plena?
- A) 308 L.
- B) 120 L.
- C) 154 L.
- D) 40 L.

*Solució:* **A)** — una mànega de 70 mm de 20 m conté **77 L** (gairebé 4 L per metre lineal): 77 · 4 = **308 L**. El distractor «120 L» són 4 mànegues de **45 mm** (30 L cada una) i el «40 L», de **25 mm** (10 L cada una). *(§6.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-05 · 🔴 Avançat**
Per una conducció circula aigua a **2 m/s**. En un tram, la conducció s'estreny fins a la **meitat del diàmetre**. Què passa a l'estretor? (ρ = 1.000 kg/m³)
- A) La velocitat puja a 4 m/s, la pressió dinàmica és d'uns 0,08 bar i la pressió estàtica augmenta.
- B) La velocitat puja a 8 m/s, la pressió dinàmica és d'uns 0,32 bar i la pressió estàtica disminueix.
- C) La velocitat puja a 8 m/s, la pressió dinàmica és d'uns 0,32 bar i la pressió estàtica augmenta.
- D) La velocitat puja a 4 m/s, la pressió dinàmica és d'uns 0,08 bar i l'estàtica disminueix.

*Solució:* **B)** — la secció depèn del **quadrat del diàmetre**: a la meitat de diàmetre, la secció és **una quarta part**, i per **continuïtat** (`S₁·v₁ = S₂·v₂`) la velocitat es multiplica per 4: **8 m/s**. La pressió dinàmica és `½·ρ·v²` = 500 · 64 = 32.000 Pa = **0,32 bar**. I per **Bernoulli** (efecte **Venturi**), en una conducció horitzontal `P + ½·ρ·v²` es manté constant (sense pèrdues): la dinàmica passa de 500 · 2² = 2.000 Pa (0,02 bar) a 0,32 bar, i l'**estàtica** **disminueix** en la mateixa quantitat, uns 0,30 bar. Els paranys: fer la velocitat proporcional al diàmetre i no a la secció (4 m/s → 0,08 bar), i creure que en estrènyer-se la conducció la pressió estàtica puja. *(§4.2.2 · §4.3 · §4.5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-06 · 🟡 Mitjà**
Segons el manual, a quina velocitat circula habitualment l'aigua a la pràctica per les mànegues de 25 mm i de 70 mm?
- A) Igual a totes dues, perquè el cabal és el mateix.
- B) Més lenta a la de 25 mm, per les grans pèrdues de càrrega.
- C) A uns 2,5 m/s a totes dues, que és la velocitat de referència.
- D) Més ràpida a la de 25 mm, a 6 m/s o més, que a la de 70 mm.

*Solució:* **D)** — a la pràctica, a les mànegues de **Ø25** l'aigua acostuma a circular **més ràpid (fins a 6 m/s o més)** per compensar la menor secció; a les de **Ø70** la velocitat és més moderada (**sovint ~4 m/s**). Els 2,5 m/s són només la velocitat de l'exercici de la taula de cabals. *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-07 · 🟡 Mitjà**
Una conducció de 600 l/min es bifurca en dues branques. Què es pot afirmar del cabal de cada branca?
- A) Cada branca porta exactament 300 l/min, perquè el cabal es conserva.
- B) La suma de les dues és 600 l/min, però el repartiment pot ser desigual.
- C) Cada branca porta 600 l/min, perquè la pressió es transmet igual.
- D) La suma és inferior a 600 l/min per les pèrdues de la bifurcació.

*Solució:* **B)** — per l'**equació de continuïtat**, si la conducció es bifurca **la suma de cabals de sortida és igual al cabal d'entrada**, però **el repartiment a cada branca pot no ser igual**: depèn de com siguin les conduccions després de la bifurcació. *(§4.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-08 · 🔴 Avançat**
Quants litres d'aigua hi ha en una instal·lació plena de 3 mànegues de 70 mm, 2 de 45 mm i 4 de 25 mm, totes de 20 m?
- A) 271 litres.
- B) 331 litres.
- C) 117 litres.
- D) 391 litres.

*Solució:* **B)** — per tram de 20 m: **70 mm ≈ 77 l**, **45 mm ≈ 30 l** i **25 mm ≈ 10 l** → 3 × 77 + 2 × 30 + 4 × 10 = 231 + 60 + 40 = **331 l**. 117 l és sumar un tram de cada; 391 i 271, equivocar-se en el nombre de mànegues de 45 mm. *(§6.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-09 · ⚫ Molt difícil**
Tot el cabal d'una mànega de Ø70 mm que circula a 2,5 m/s passa per una reducció a una mànega de Ø45 mm. Segons la taula del manual, a 2,5 m/s una Ø70 porta 577,3 l/min i una Ø45, 238,6 l/min. A quina velocitat aproximada circula l'aigua per la de 45 mm i quina pressió dinàmica hi té? (ρ = 1.000 kg/m³)
- A) Uns 3,9 m/s i uns 0,08 bar.
- B) Uns 1 m/s i uns 0,005 bar.
- C) Uns 6 m/s i uns 1,8 bar.
- D) Uns 6 m/s i uns 0,18 bar.

*Solució:* **D)** — per **continuïtat** el cabal es manté (577,3 l/min); com que a la mateixa velocitat la Ø45 en porta 238,6, la velocitat ha de créixer en la relació 577,3 / 238,6 ≈ 2,4: 2,5 · 2,4 ≈ **6 m/s**. La **pressió dinàmica** és `½ · ρ · v²` = 500 · 6² = 18.000 Pa = **0,18 bar**. 3,9 m/s és fer la velocitat proporcional al diàmetre (70/45) en lloc de la secció; 1 m/s, invertir la relació; i 1,8 bar, un error de factor 10 en passar de pascals a bar. *(§4.2.1 · §4.2.2 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

### 4. Bernoulli i energia del fluid *(§4.3)*

**P13-BER-01 · 🟢 Bàsic**
Quina és la pressió dinàmica de l'aigua que circula a 10 m/s? (ρ = 1.000 kg/m³)
- A) 0,18 bar.
- B) 0,5 bar.
- C) 1,125 bar.
- D) 5 bar.

*Solució:* **B)** — P_din = ½·ρ·v² = 500 · 10² = 50.000 Pa = **0,5 bar**. Amb ρ = 1.000 la fórmula queda simplement `500 · v²`. Els distractors «0,18 bar» i «1,125 bar» són els valors de 6 m/s i 15 m/s de la taula del temari. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-02 · 🟡 Mitjà**
Una llança situada **40 m per damunt** de la bomba necessita 6 bar a la punta. Quina pressió mínima ha de donar la bomba, negligint les pèrdues de càrrega?
- A) 6 bar.
- B) 4 bar.
- C) 10 bar.
- D) 46 bar.

*Solució:* **C)** — el desnivell es paga a raó d'**1 bar per cada 10 m**: 40 m = 4 bar de pressió potencial a vèncer, que sumats als 6 bar de pressió en punta donen **10 bar**. «46 bar» és sumar els metres als bars sense convertir, i 6 bar, oblidar el desnivell. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-03 · 🟡 Mitjà**
Per què, amb cabals normals a 6 m/s, la davallada de pressió per posar l'aigua en moviment es considera insignificant?
- A) Perquè la pressió dinàmica a 6 m/s és només d'uns 0,18 bar.
- B) Perquè a 6 m/s el flux és laminar i no té pèrdues de càrrega.
- C) Perquè la llança recupera tota la pressió dinàmica a la sortida.
- D) Perquè a aquesta velocitat la pressió dinàmica supera l'estàtica.

*Solució:* **A)** — la **pressió dinàmica** és **½·ρ·v²** = 500 · 6² = 18.000 Pa = **0,18 bar**: insignificant. El que sí que fa variar molt la pressió són **els desnivells**, a raó d'**1 bar per cada 10 m**. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-04 · 🟡 Mitjà**
En una canonada horitzontal per on circula aigua, la secció s'eixampla. Què passa amb la pressió estàtica en el tram ample, negligint les pèrdues?
- A) Baixa, perquè l'aigua s'accelera en una secció més gran.
- B) No canvia, perquè la canonada és horitzontal.
- C) Baixa, perquè en eixamplar-se augmenten les pèrdues lineals.
- D) Puja, perquè l'aigua es frena i la dinàmica passa a estàtica.

*Solució:* **D)** — on la secció és **més gran** el líquid **es frena** (continuïtat) i, per **Bernoulli**, l'energia cinètica es transforma en pressió: **baixa la pressió dinàmica i puja l'estàtica**, mentre la pressió total es manté constant. A la secció estreta passa a l'inrevés. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-05 · 🔴 Avançat**
Una bomba a peu d'un edifici dona 12 bar. La llança és 50 m més amunt i la instal·lació té 4 mànegues amb 0,5 bar de pèrdua cadascuna. Quina pressió arriba a la llança?
- A) 7 bar.
- B) 5 bar.
- C) 10 bar.
- D) 3 bar.

*Solució:* **B)** — cal restar el **desnivell** (1 bar per cada 10 m → **50 m = 5 bar**) i les **pèrdues de càrrega** (4 × 0,5 = **2 bar**): 12 − 5 − 2 = **5 bar**. 7 bar és oblidar les pèrdues; 10 bar, oblidar el desnivell; 3 bar, comptar les pèrdues dues vegades. *(§4.3 · §4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-06 · ⚫ Molt difícil**
Una conducció de secció constant porta aigua des d'una bomba fins a un punt situat 20 m més amunt i després torna a baixar fins a la cota de la bomba. Suposant un fluid sense frecs, què passa amb les pressions al llarg del recorregut?
- A) La dinàmica es manté; l'estàtica baixa uns 2 bar al punt alt i es recupera en tornar a la cota inicial.
- B) La dinàmica es manté; l'estàtica baixa uns 0,2 bar al punt alt i es recupera en tornar a la cota inicial.
- C) La dinàmica puja al punt alt; l'estàtica baixa uns 2 bar i es recupera en tornar a la cota inicial.
- D) La dinàmica es manté; l'estàtica baixa uns 2 bar al punt alt i ja no es recupera en tornar a baixar.

*Solució:* **A)** — si la **secció no varia**, per continuïtat la velocitat i la **pressió dinàmica** es mantenen constants. En pujar, la **pressió estàtica disminueix** perquè es bescanvia per energia potencial, a raó d'**1 bar per cada 10 m** (20 m → **2 bar**), i **es recupera en tornar a baixar a la mateixa cota**, ja que no hi ha pèrdues. 0,2 bar és un error de factor 10; la dinàmica no pot pujar amb secció constant; i sense frecs no es perd energia. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-07 · ⚫ Molt difícil**
En l'equació de Bernoulli expressada en càrrega (metres de columna d'aigua), quina càrrega total té l'aigua que circula a 10 m/s, a 5 m per sobre de la cota de referència i amb una pressió estàtica de 3 bar? (1 bar = 10 m.c.a., g = 9,8 m/s²)
- A) Uns 40 m.
- B) Uns 45 m.
- C) Uns 35 m.
- D) Uns 135 m.

*Solució:* **A)** — `H = P/(ρ·g) + v²/(2·g) + h`: la càrrega de pressió és 3 bar = **30 m**; la de velocitat, 10² / (2 · 9,8) = 100 / 19,6 ≈ **5 m**; i la d'alçada, **5 m**. Total: 30 + 5 + 5 = **40 m**. 45 m és dividir v² només per g (≈ 10 m); 135 m, sumar v² sense dividir; i 35 m, oblidar el terme de velocitat. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

### 5. Pèrdues de càrrega *(§4.4)*

**P13-PDC-01 · 🟢 Bàsic**
En una instal·lació de mànegues, si es duplica el cabal i es manté tota la resta igual, què passa amb les pèrdues de càrrega?
- A) Es dupliquen.
- B) Es mantenen igual.
- C) Es redueixen a la meitat.
- D) Es multipliquen per 4.

*Solució:* **D)** — les pèrdues de càrrega són directament proporcionals al **quadrat de la velocitat** i, per tant, al **quadrat del cabal**: doblar Q les multiplica per 2² = **4**. Dir que es dupliquen és tractar-les com a lineals amb el cabal. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-02 · 🟢 Bàsic**
Segons l'expressió de Darcy-Weisbach en funció del cabal, a cabal constant les pèrdues de càrrega lineals d'una conducció són **inversament** proporcionals a…
- A) la cinquena potència del diàmetre.
- B) el cub del diàmetre.
- C) el quadrat del diàmetre.
- D) la longitud total de la instal·lació de mànegues.

*Solució:* **A)** — a cabal constant, `ΔH_L = f · 8·L·Q² / (π²·g·D⁵)`: les pèrdues lineals són **inversament proporcionals a la 5a potència del diàmetre**, i per això augmentar una mica el diàmetre redueix molt les pèrdues. De la **longitud** en són **directament** proporcionals. ⚠️ El manual també diu «inversament proporcionals al diàmetre»: és l'expressió en funció de la **velocitat** (`f · L/D · v²/2g`), on la v ja amaga el diàmetre; per això l'enunciat fixa el cabal. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-03 · 🟡 Mitjà**
Una bomba dona **14 bar**. La instal·lació té **5 mànegues** en sèrie amb 0,6 bar de pèrdua de càrrega cadascuna i supera un desnivell ascendent de **30 m**. Quina pressió arriba a la llança?
- A) 11 bar.
- B) 8 bar.
- C) 5 bar.
- D) 14 bar.

*Solució:* **B)** — les mànegues estan **en sèrie** i les pèrdues se sumen: 5 · 0,6 = 3 bar. El desnivell ascendent de 30 m consumeix **3 bar** més (1 bar per cada 10 m). Total a restar, 6 bar: 14 − 6 = **8 bar**. 11 bar és oblidar el desnivell; 5 bar, comptar-lo dues vegades; i 14 bar, sumar el desnivell en lloc de restar-lo. *(§4.4 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-04 · 🔴 Avançat**
En una instal·lació de mànegues **es duplica el cabal** i, alhora, es canvien les mànegues per unes del **doble de diàmetre**, amb la mateixa longitud. Com varien les pèrdues de càrrega lineals?
- A) Es mantenen iguals.
- B) Es dupliquen.
- C) Es redueixen a una vuitena part.
- D) Es divideixen per setze.

*Solució:* **C)** — en funció del cabal, les pèrdues lineals són proporcionals al **quadrat del cabal** i **inversament proporcionals a la 5a potència del diàmetre**. Doblar el cabal les multiplica per **2² = 4**; doblar el diàmetre les divideix per **2⁵ = 32**: 4 / 32 = **1/8**, és a dir, es redueixen a una **vuitena part**. El resultat és el mateix amb l'expressió en velocitat: la secció es multiplica per 4, la velocitat passa a la meitat (v² → ¼) i D es duplica (÷2): ¼ · ½ = 1/8. Els paranys: dividir pel quadrat del diàmetre (4 / 4 = iguals); dividir pel diàmetre sense corregir la velocitat (4 / 2 = el doble); o tractar el cabal com a lineal (2 / 32 = 1/16). *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-05 · 🟡 Mitjà**
Segons el manual, quina diferència de pèrdua hi ha entre una mànega de 45 mm i una de 70 mm a 8 bar i 700 l/min?
- A) La de 45 perd gairebé 1,8 bar; la de 70, poc més de 0,2 bar.
- B) Totes dues perden el mateix, perquè el cabal és el mateix.
- C) La de 70 perd gairebé 1,8 bar; la de 45, poc més de 0,2.
- D) La de 45 perd uns 0,56 bar; la de 70, uns 0,16 bar.

*Solució:* **A)** — a 8 bar i 700 l/min, una de **45 mm** perd **gairebé 1,8 bar** i una de **70 mm**, **poc més de 0,2 bar**: **entre 8 i 9 vegades menys**, perquè les pèrdues són inversament proporcionals a la 5a potència del diàmetre. Els 0,56 i 0,16 bar són l'exemple de les dues mànegues de 70 en paral·lel. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-06 · 🟡 Mitjà**
Segons el manual, quins elements poden produir pèrdues de càrrega singulars molt notables en una instal·lació de mànegues?
- A) Els trams llargs i rectes de mànega de 70 mm ben estesa.
- B) Les llances automàtiques treballant en posició FLUSH.
- C) Una bifurcació en T, una vàlvula mig oberta o un escanyament.
- D) Els ràcords Barcelona, per la fricció de la goma.

*Solució:* **C)** — les **pèrdues singulars** solen ser petites i sovint es poden negligir, però certs accessoris en poden produir de **molt notables**: **bifurcacions en T, una vàlvula mig oberta o un escanyament/plec** en una mànega flexible. Els trams llargs i rectes donen pèrdues **lineals**, no singulars. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-07 · 🔴 Avançat**
S'allarga una instal·lació de mànegues al triple de longitud i, alhora, el cabal es redueix a la meitat. Com varien les pèrdues de càrrega lineals?
- A) Es multipliquen per 1,5.
- B) Es multipliquen per 6.
- C) No varien.
- D) Es multipliquen per 0,75.

*Solució:* **D)** — les pèrdues **lineals** són **proporcionals a la longitud** (× 3) i **al quadrat del cabal** ((½)² = × ¼): 3 × ¼ = **× 0,75**. Multiplicar per 1,5 és tractar el cabal com a lineal; per 6, multiplicar per 2 en lloc de dividir. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-08 · 🔴 Avançat**
Quina afirmació sobre posar dues mànegues de 70 mm en paral·lel entre dos punts és correcta, segons l'exemple del manual?
- A) Cada mànega perd 0,56 bar i entre totes dues passen 600 l/min.
- B) Cada una perd 0,16 bar i entre totes dues passen 1.200 l/min.
- C) Cada mànega perd 0,16 bar i entre totes dues passen 600 l/min.
- D) La pèrdua total és la suma: 0,32 bar per a 1.200 l/min.

*Solució:* **B)** — en **paral·lel** les pèrdues baixen dràsticament i el cabal gairebé es duplica: amb 600 l/min per mànega, **0,16 bar de pèrdua per mànega** passant **1.200 l/min en total**, davant dels **0,56 bar** d'una sola mànega. Sumar les pèrdues és el que passa en **sèrie**, no en paral·lel. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-09 · ⚫ Molt difícil**
Una bomba dona 10 bar i ha de portar 1.200 l/min a un monitor situat 30 m més amunt, a una distància de 5 trams de mànega de 70 mm. Segons l'exemple del manual, amb 1.200 l/min una sola mànega de 70 mm perd 0,56 bar per tram, i en una estesa doble en paral·lel (dues línies de 5 trams, 600 l/min per mànega) cada mànega en perd 0,16 per tram. Quina pressió arriba al monitor amb l'estesa doble i amb la senzilla?
- A) 6,2 bar amb la doble i 4,2 bar amb la senzilla.
- B) 5,4 bar amb la doble i 4,2 bar amb la senzilla.
- C) 9,2 bar amb la doble i 7,2 bar amb la senzilla.
- D) 4,2 bar amb la doble i 6,2 bar amb la senzilla.

*Solució:* **A)** — el desnivell de 30 m consumeix **3 bar**. Amb l'estesa **doble en paral·lel**, l'aigua travessa 5 trams a 0,16 bar: 0,8 bar → 10 − 3 − 0,8 = **6,2 bar**. Amb la **senzilla**, 5 × 0,56 = 2,8 bar → 10 − 3 − 2,8 = **4,2 bar**. 5,4 bar és sumar les pèrdues de les dues mànegues paral·leles com si anessin **en sèrie**; 9,2 i 7,2 bar, oblidar el desnivell; i l'última, invertir l'efecte del paral·lel, que **redueix** les pèrdues. *(§4.4 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-10 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre les pèrdues de càrrega en una instal·lació:
- A) Les lineals són proporcionals a la longitud i a v², i les singulars també depenen de la longitud.
- B) Les singulars depenen de la velocitat i del tipus de component, i en instal·lacions llargues solen ser petites.
- C) En un tram horitzontal de secció constant, el fregament fa perdre pressió dinàmica i l'estàtica es manté.
- D) Les lineals són inversament proporcionals a la longitud i directament proporcionals a la rugositat interior.

*Solució:* **B)** — les **pèrdues singulars** (colzes, bifurcacions, vàlvules, ràcords…) **no depenen de la longitud**, sinó de la **velocitat i del tipus de component** (`ΔH_S = K · v²/2g`), i quan les instal·lacions són llargues i els components ben dissenyats **solen ser petites comparades amb les lineals**. Les falses: les singulars **no** depenen de la longitud; en un tram horitzontal de secció constant es perd **pressió estàtica** i la dinàmica es manté (la velocitat és constant); i les lineals són **directament** proporcionals a la longitud. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

## Teòrics

### 6. Propietats dels líquids *(§2)*

**P13-PROP-01 · 🟢 Bàsic**
Quina densitat aproximada té l'aigua de mar i com afecta l'aspiració respecte de l'aigua dolça?
- A) 1.000 kg/m³, igual que la dolça: l'aspiració no canvia.
- B) 1.013 kg/m³: l'aspiració no varia de manera apreciable.
- C) 1.025 kg/m³: pesa més i costa més de fer pujar a l'aspiració.
- D) 1.025 kg/m³: pesa més i, per l'empenta, puja millor.

*Solució:* **C)** — l'aigua de mar, per les sals dissoltes, té una densitat d'uns **1.025 kg/m³**, una mica superior a la de l'aigua dolça (1.000 kg/m³). En aspiració, la **densitat** també afecta: l'aigua de mar **pesa més i costa més de fer pujar**. El 1.013 ve de l'1,013 bar de l'atmosfera, i l'empenta d'Arquimedes no intervé en l'aspiració, on qui empeny l'aigua és la pressió atmosfèrica. *(§2.1 · §4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-02 · 🟢 Bàsic**
Com varia la viscositat dinàmica amb la temperatura en els líquids i en els gasos?
- A) En els líquids disminueix i en els gasos augmenta.
- B) En els líquids augmenta i en els gasos disminueix.
- C) Disminueix en tots dos quan augmenta la temperatura.
- D) No varia: només depèn de la densitat del fluid.

*Solució:* **A)** — en els **líquids** la viscositat dinàmica **disminueix** quan augmenta la temperatura; en els **gasos** és a l'inrevés, **augmenta**. L'aigua té una viscositat molt baixa, **0,001 Pa·s**. Viscositat i densitat són conceptes diferents i no tenen per què estar relacionats: l'oli és molt viscós i poc dens. *(§2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-03 · 🟢 Bàsic**
Per què a 3.000 m d'altitud l'aigua bull a uns 90 °C i no a 100 °C?
- A) Perquè l'aigua és menys densa en altitud.
- B) Perquè la viscositat disminueix amb l'altitud.
- C) Perquè la pressió de vapor de l'aigua augmenta amb l'altitud i supera la de l'ambient.
- D) Perquè la pressió ambient és menor i la pressió de vapor s'hi iguala a menys temperatura.

*Solució:* **D)** — el **punt d'ebullició** és la temperatura a la qual la pressió de vapor s'iguala a la **pressió de l'ambient**. Si l'ambient té menys pressió, l'igualem abans. El parany és l'afirmació que la pressió de vapor augmenta amb l'altitud: la pressió de vapor depèn de la **temperatura** del líquid, no de l'altitud. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-04 · 🟢 Bàsic**
Quin efecte es busca en afegir humectants i tensioactius (sabons) a l'aigua d'extinció?
- A) Augmentar la tensió superficial perquè l'aigua formi gotes.
- B) Reduir la tensió superficial perquè penetri en materials porosos.
- C) Augmentar la densitat de l'aigua perquè el raig assoleixi més abast.
- D) Reduir la viscositat perquè disminueixin les pèrdues de càrrega.

*Solució:* **B)** — amb additius **humectants i tensioactius** es **redueix la tensió superficial** de l'aigua perquè **penetri més fàcilment en materials sòlids porosos**, o per formar bombolles (escumes d'extinció). *(§2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-05 · 🟡 Mitjà**
Per què a temperatura ambient l'aigua no bull, però sí que ho fa si fem el buit dins d'un recipient?
- A) Perquè en fer el buit augmenta la temperatura de l'aigua fins als 100 °C.
- B) Perquè la seva pressió de vapor és de 0,0316 bar; amb el buit per sota, bull.
- C) Perquè en fer el buit desapareix del tot la tensió superficial de l'aigua del recipient.
- D) Perquè el buit fa augmentar la densitat de l'aigua per sobre de 1.000 kg/m³.

*Solució:* **B)** — el **punt d'ebullició** és la temperatura en què la pressió de vapor iguala la de l'ambient. A temperatura ambient la **pressió de vapor de l'aigua és de només 0,0316 bar**, per això no bull; però si fem el buit **per sota de 0,0316 bar**, començarà a bullir. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-06 · 🟡 Mitjà**
Què indica una densitat relativa superior a 1?
- A) Que la substància és més viscosa que l'aigua.
- B) Que la substància sura en aigua dolça, com el gasoil.
- C) Que s'enfonsa en aigua dolça, com la mel.
- D) Que la substància bull per sota dels 100 °C.

*Solució:* **C)** — la **densitat relativa** compara amb l'aigua dolça i no té unitats: **> 1 s'enfonsa** (la **mel**, ≈ 1,4) i < 1 sura (el **gasoil**, 0,85). La densitat i la viscositat són conceptes diferents. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-07 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre la pressió de vapor de l'aigua i els seus efectes en una bomba que aspira:
- A) La pressió de vapor augmenta amb la temperatura, i a temperatura ambient és d'uns 0,0316 bar.
- B) Si la pressió a l'entrada baixa prou, es formen bombolles de vapor que col·lapsen en zones de més pressió.
- C) Com més calenta és l'aigua aspirada, més alçada d'aspiració s'assoleix, perquè la pressió de vapor baixa.
- D) A 3.000 m d'altitud l'aigua bull a uns 90 °C, perquè la pressió ambient és més baixa.

*Solució:* **C)** — és falsa: la **pressió de vapor augmenta** amb la temperatura, de manera que l'aigua calenta es vaporitza abans quan es fa la depressió de l'aspiració; el manual inclou la **temperatura de l'aigua i la pressió de vapor** entre els factors que **limiten** l'alçada d'aspiració. La resta és certa: **0,0316 bar** a temperatura ambient; la **cavitació** forma bombolles de vapor quan la pressió baixa i col·lapsen en arribar a una zona de més pressió; i el punt d'ebullició baixa a uns **90 °C** a 3.000 m perquè la pressió ambient és menor. *(§2.3 · §4.5.3 · §4.7)*

> **PAU** — ⬜ pendent · Feedback:

### 7. Circulació i fenòmens hidrodinàmics *(§4.1 · §4.5–§4.7)*

**P13-FEN-01 · 🟢 Bàsic**
Segons la força motriu, com es classifica la circulació d'un fluid per una conducció, i quina és la més comuna en la intervenció de bombers?
- A) Lliure (per gravetat) i forçada (per bomba); la més comuna és la forçada.
- B) Laminar i turbulenta; la més comuna és la laminar, amb menys pèrdues.
- C) Lliure (per gravetat) i forçada (per bomba); la més comuna és la lliure.
- D) Laminar i turbulenta; la més comuna és la turbulenta, impulsada per bomba.

*Solució:* **A)** — segons la força motriu, la circulació és **lliure** (el fluid es mou per **gravetat**, sense impuls mecànic, com un dipòsit elevat que descarrega a una planta baixa; poc habitual en emergències) o **forçada** (impulsat per una **bomba**), que és **la més comuna a bombers** perquè permet impulsar l'aigua a grans distàncies i superar desnivells. Laminar i turbulent és una altra classificació: la del **règim de flux**. *(§4.1.1 · §4.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-02 · 🟢 Bàsic**
En una línia d'atac on l'aigua circula a velocitat elevada, quin règim de flux es dona i quines conseqüències té?
- A) Laminar: capes paral·leles sense barrejar-se, i menys pèrdues.
- B) Laminar: moviment amb remolins, i més pèrdues d'energia.
- C) Turbulent: moviment desordenat amb remolins, i més pèrdues.
- D) Turbulent: capes paral·leles a gran velocitat, i menys pèrdues.

*Solució:* **C)** — a velocitat elevada el règim és **turbulent**: moviment desordenat amb **remolins**, l'energia es dissipa més ràpidament i hi ha **més pèrdues d'energia**; és el més habitual en intervenció. El **laminar** (capes paral·leles sense barrejar-se, a velocitat baixa) és **poc freqüent** en sistemes de bombers. *(§4.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-03 · 🟢 Bàsic**
En un premesclador en línia, com s'aconsegueix que l'escumogen sigui aspirat cap al flux d'aigua?
- A) Amb un eixamplament que frena l'aigua i fa augmentar la pressió estàtica.
- B) Amb una bomba volumètrica auxiliar que injecta l'escumogen a pressió.
- C) Amb un estretament on la velocitat puja i la pressió baixa fins a succió.
- D) Amb un estretament on la velocitat baixa i la pressió estàtica puja.

*Solució:* **C)** — és l'**efecte Venturi**: en un **estretament** del conducte la **velocitat augmenta** (continuïtat) i la **pressió estàtica disminueix** (Bernoulli); es pot dissenyar perquè baixi per sota de l'atmosfèrica i produeixi **succió**, que aspira l'escumogen i l'introdueix al flux principal. En un eixamplament passa a l'inrevés (l'aigua es frena i la pressió puja). *(§4.5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-04 · 🟢 Bàsic**
Segons el teorema de Torricelli, de què depèn la velocitat de sortida d'un líquid per un forat d'un dipòsit obert?
- A) De la mida del forat i de l'alçada de líquid sobre el forat.
- B) Només de l'alçada de la columna de líquid sobre el forat.
- C) Del volum total de líquid que conté el dipòsit.
- D) De la mida del forat i de la pressió atmosfèrica.

*Solució:* **B)** — la velocitat de sortida **no depèn de la mida del forat**, **només de l'alçada de la columna** de líquid que hi ha per sobre. El teorema surt d'aplicar Bernoulli entre la superfície lliure i el forat, i només val amb superfície lliure a pressió atmosfèrica i pèrdues de càrrega negligibles. *(§4.5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-05 · 🟢 Bàsic**
A la pràctica, quina alçada màxima d'aspiració es pot aconseguir amb les bombes de bombers?
- A) 10,33 m.
- B) 5 m.
- C) 15 m.
- D) 7–8 m.

*Solució:* **D)** — a la pràctica **no es pot arribar a més de 7 o 8 metres** d'aspiració, per la suma de quatre factors: la variació de la pressió atmosfèrica, la impossibilitat del **buit absolut**, la conversió d'energia en velocitat i les pèrdues de càrrega. Els 10,33 m són l'alçada teòrica amb buit perfecte a nivell del mar, que no s'assoleix mai. *(§4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-06 · 🟢 Bàsic**
En una maniobra d'aspiració, què fa pujar realment l'aigua pel manegot?
- A) El buit, que estira l'aigua cap amunt.
- B) La pressió atmosfèrica, que empeny l'aigua.
- C) La força centrífuga del rodet, que la xucla.
- D) La tensió superficial de l'aigua.

*Solució:* **B)** — el que fem amb la bomba és crear una **depressió** dins de la conducció; qui empeny l'aigua cap amunt és la **pressió atmosfèrica** exterior. El buit no "estira" res: per això com menys pressió atmosfèrica hi ha (més altitud), menys alçada d'aspiració tenim. *(§4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-07 · 🟢 Bàsic**
Segons el manual, quin és el temps de referència del tancament lent i progressiu d'una vàlvula de bola en una mànega de 70 mm, per evitar el cop d'ariet?
- A) Uns 2 segons.
- B) Uns 3 segons.
- C) Uns 8 segons.
- D) Uns 30 segons.

*Solució:* **C)** — les **vàlvules de bola** són les perilloses (les de rosca ja triguen prou per si soles) i s'han de tancar lenta i progressivament, **uns 8 segons en mànegues de 70 mm**, sobretot com més gran és el cabal. Tancaments de 2 o 3 segons són precisament els bruscos que generen la sobrepressió, i el manual no dona cap referència de 30 segons. *(§4.6)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-08 · 🟡 Mitjà**
On és més probable que es produeixi la cavitació dins d'una bomba centrífuga?
- A) A l'entrada axial i al dors dels àleps del rodet.
- B) A la sortida tangencial del col·lector, on la velocitat és màxima.
- C) A la voluta, on l'energia cinètica es transforma en pressió.
- D) Als ràcords de sortida de la impulsió, on la pressió és màxima.

*Solució:* **A)** — la cavitació apareix on la pressió és **més baixa**, i això és l'**entrada axial i el dors dels àleps del rodet**. A mesura que el fluid avança pel rodet la pressió augmenta, les bombolles de vapor **imploden** i arranquen material. Es dona sobretot en operacions d'aspiració. La voluta i la sortida d'impulsió són zones on la pressió ja ha pujat: allà les bombolles col·lapsen, no es formen. *(§4.7 · §5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-09 · 🟡 Mitjà**
Com s'han de tancar les vàlvules de bola d'una instal·lació?
- A) Lentament, sobretot com més gran sigui el cabal.
- B) De cop, per evitar que l'aigua es buidi de la mànega.
- C) De cop només a les de 25 mm, i lentament a les de 45 mm.
- D) Igual que les de rosca, perquè el cop d'ariet no hi afecta.

*Solució:* **A)** — les **vàlvules de bola** s'han de tancar **lenta i progressivament**, sobretot com més gran és el cabal (uns **8 segons en mànegues de 70 mm**), per evitar el **cop d'ariet**. Amb les **vàlvules de rosca** no hi ha problema perquè es triga prou a tancar-les. *(§4.6)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-10 · 🟡 Mitjà**
Quin d'aquests NO és un dels usos de l'efecte Venturi que recull el manual?
- A) Els premescladors en línia que aspiren l'escumogen.
- B) Els carburadors, on l'aire accelerat aspira el combustible.
- C) Els ejectors i les bombes de buit.
- D) Les vàlvules de peu o «pinya» dels manegots.

*Solució:* **D)** — l'**efecte Venturi** s'aplica en **carburadors**, **mesuradors de cabal**, **ejectors i bombes de buit** i **premescladors en línia**. La **vàlvula de peu o «pinya»** fa de filtre i d'antiretorn; no aprofita l'efecte Venturi. *(§4.5.1 · §6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-11 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre els límits pràctics de l'aspiració amb les bombes de bombers:
- A) No és el buit el que estira l'aigua, sinó la pressió atmosfèrica que l'empeny.
- B) L'aigua de mar costa més de fer pujar perquè té més densitat.
- C) A nivell del mar i amb un bon buit, s'aspira a la pràctica fins a uns 10 m.
- D) Com més alçada d'aspiració hi ha, menys cabal dona la bomba.

*Solució:* **C)** — és falsa perquè a la pràctica **no es pot arribar a més de 7 o 8 metres** d'aspiració, per la **impossibilitat del buit absolut** (sempre queden restes d'aire), la pressió de vapor, la conversió en velocitat i les pèrdues de càrrega. La resta és literal: **la pressió atmosfèrica empeny**, l'**aigua de mar** pesa més i, **com més alçada, menys cabal**. *(§4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-12 · ⚫ Molt difícil**
Quina descripció del cop d'ariet en una instal·lació de mànegues és correcta, segons el manual?
- A) Sobrepressió per una reducció brusca del cabal, que es propaga com una ona de xoc; el risc el donen les vàlvules de rosca.
- B) Depressió per una reducció brusca del cabal, que es propaga com una ona de xoc; el risc el donen les vàlvules de bola.
- C) Sobrepressió per una reducció brusca del cabal, que es propaga com una ona de xoc; el risc el donen les vàlvules de bola.
- D) Sobrepressió per un augment brusc del cabal, que es propaga com una ona de xoc; el risc el donen les vàlvules de bola.

*Solució:* **C)** — el **cop d'ariet** és una **sobrepressió** produïda per una **reducció brusca del cabal**: l'energia cinètica del fluid es transforma en energia de pressió i crea una **ona de xoc** que pot ser diverses vegades superior a la pressió de treball. Les vàlvules on cal cura són les **de bola**, que s'han de tancar lenta i progressivament (uns 8 s en mànegues de 70 mm). Amb les **de rosca** no hi ha problema, perquè es triga prou a tancar-les; no és una depressió; i no el provoca un augment de cabal. *(§4.6)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-13 · ⚫ Molt difícil**
Durant una aspiració des d'un pou amb una alçada d'aspiració elevada, el bomber que opera la bomba centrífuga detecta vibracions, soroll a la bomba i una pèrdua de rendiment hidràulic. Quin fenomen és, on es produeix i què el redueix?
- A) Cavitació a l'entrada axial i al dors dels àleps del rodet; augmentar el règim de gir per compensar la pèrdua de cabal.
- B) Cavitació a la voluta de sortida; reduir l'alçada d'aspiració, assegurar l'estanquitat i no forçar la bomba.
- C) Cop d'ariet a l'entrada axial del rodet; reduir l'alçada d'aspiració, assegurar l'estanquitat i no forçar la bomba.
- D) Cavitació a l'entrada axial i al dors dels àleps; reduir l'alçada d'aspiració, assegurar l'estanquitat i no forçar-la.

*Solució:* **D)** — és **cavitació**: la pressió baixa tant que es formen **bombolles de vapor** que col·lapsen en zones de més pressió, amb vibracions, soroll i pèrdua de rendiment. Es dona sobretot en **aspiració**, i el lloc més probable és **l'entrada axial de la bomba i el dors dels àleps del rodet**, on hi ha les pressions més baixes. Per evitar-la cal **assegurar l'estanquitat, evitar alçades d'aspiració elevades i no forçar la bomba**. Forçar el règim de gir és just el contrari; la voluta és zona de pressió alta; i el cop d'ariet és una sobrepressió per tancament brusc. *(§4.7 · §4.6)*

> **PAU** — ⬜ pendent · Feedback:

### 8. Bombes *(§5)*

**P13-BOM-01 · 🟢 Bàsic**
Quines característiques fan de la bomba centrífuga la més utilitzada pels bombers?
- A) És senzilla i robusta, i dona grans cabals a pressions moderades.
- B) És autocebant i dona pressions molt elevades en cada cicle.
- C) Manté el cabal constant sigui quina sigui la pressió de sortida.
- D) És estanca entre rodet i carcassa, i dona un flux polsant molt regular.

*Solució:* **A)** — les **centrífugues** són les més utilitzades pels bombers perquè són **senzilles i robustes**, fàcils i econòmiques de fabricar i mantenir, i donen **grans cabals a pressions moderades**. Ser autocebant, donar pressions molt elevades i mantenir el cabal constant són trets de les **volumètriques**; i en una centrífuga **no hi ha estanquitat** entre el rodet i la carcassa. *(§5.1 · §5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-02 · 🟢 Bàsic**
Què passa si es **tanca la sortida** d'una bomba en funcionament, segons si és centrífuga o volumètrica?
- A) Totes dues s'aturen soles perquè no poden desplaçar aigua.
- B) La centrífuga necessita by-pass; la volumètrica escalfa l'aigua.
- C) La centrífuga s'atura en sec i la volumètrica continua impulsant.
- D) La centrífuga escalfa l'aigua; la volumètrica necessita by-pass.

*Solució:* **D)** — a la **centrífuga** el rodet pot seguir girant i aportant energia (només en forma de pressió), però l'agitació del fluid es converteix en **calor** i l'escalfa. A la **volumètrica** la pressió augmentaria indefinidament, així que s'atura o cal un **by-pass o vàlvula de sobrepressió**. *(§5.1 · §5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-03 · 🟢 Bàsic**
Com s'aconsegueix **més pressió** en una bomba centrífuga?
- A) Fent el rodet més ample axialment, amb el mateix diàmetre, per moure més aigua.
- B) Fent passar l'aigua de la sortida d'un rodet a l'entrada axial d'un altre.
- C) Tancant parcialment l'aspiració.
- D) Substituint el rodet tancat per un d'obert, que és més senzill i admet sediments.

*Solució:* **B)** — és la **bomba de dues etapes**, repetible (**multietapa o multicel·lular**). El parany és «Fent el rodet més ample axialment»: un rodet amb més amplada axial (mateix diàmetre) dona **més cabal**, no més pressió. I el rodet obert de «Substituint el rodet tancat per un d'obert» és més barat i admet sediments, però té **pitjor** rendiment. *(§5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-04 · 🟢 Bàsic**
Què caracteritza una **turbobomba**?
- A) És una bomba volumètrica de paletes, accionada per un motor de combustió interna.
- B) L'acciona un motor elèctric submergit i, per això, necessita encebament previ.
- C) L'acciona un motor hidràulic amb aigua, és submergible i no li cal encebament.
- D) Està optimitzada per a cabals petits a molta alçada d'impulsió.

*Solució:* **C)** — la turbobomba és un cas particular de **centrífuga** accionada per un **motor hidràulic amb aigua**. En ser submergible, no li cal encebament ni la limita l'alçada d'aspiració. Les habituals són per a esgotament: **grans cabals a poca alçada** (per això «Està optimitzada per a cabals petits a molta alçada d'impulsió» és fals). La turbina motora treballa a l'inrevés del rodet: l'aigua entra per la perifèria i surt pel centre. *(§5.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-05 · 🟢 Bàsic**
Com és la corba característica pressió/cabal d'una bomba **centrífuga**?
- A) A més cabal, més pressió.
- B) A més cabal, menys pressió.
- C) La pressió es manté constant sigui quin sigui el cabal.
- D) El cabal es manté constant sigui quina sigui la pressió.

*Solució:* **B)** — **a més cabal, menys pressió, i viceversa**. Hi ha una corba diferent **per a cada velocitat de gir** del rodet. A cabal zero (sortides tancades) s'assoleix la pressió màxima, i en obrir una sortida la pressió comença a caure notablement. Mantenir el **cabal constant** sigui quina sigui la pressió és la corba d'una bomba **volumètrica**. *(§5.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-06 · 🟢 Bàsic**
Quina forma té la corba pressió/cabal d'una bomba **volumètrica**?
- A) La mateixa que la d'una centrífuga: a més cabal, menys pressió.
- B) Una recta horitzontal: la pressió és constant sigui quin sigui el cabal.
- C) Una corba descendent suau, diferent per a cada velocitat de gir.
- D) Gairebé una recta vertical: el cabal és pràcticament constant.

*Solució:* **D)** — el **desplaçament positiu** fa que el **cabal sigui gairebé constant** independentment de la pressió, i la corba és **gairebé una recta vertical**. La pressió puja fins a un límit (vàlvula de sobrepressió o trencament d'un component), amb només una lleugera disminució del cabal a pressions molt altes per les **fuites internes**. *(§5.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-07 · 🟡 Mitjà**
Què és el **punt de funcionament** d'una instal·lació?
- A) On es creuen la corba de la bomba i la corba resistent de la instal·lació.
- B) La pressió màxima que dona la bomba amb totes les sortides de la instal·lació tancades.
- C) El cabal màxim que pot donar la bomba.
- D) El punt del circuit on comença la cavitació.

*Solució:* **A)** — és on el cabal i la pressió que dona la bomba s'igualen amb els que el sistema necessita: el punt de treball **real**. Compte amb la intuïció: en una instal·lació que dona 17 bar i 340 l/min, afegir 100 m de desnivell (10 bar) **no** porta a 27 bar, sinó a **22 bar i 270 l/min**, perquè amb menys cabal les pèrdues també baixen. *(§5.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-08 · 🟡 Mitjà**
Segons el manual, què interessa **sobretot** d'un hidrant quan s'hi alimenta una autobomba?
- A) La seva capacitat de proveir cabal.
- B) La pressió que dona en estàtic.
- C) La seva velocitat de gir.
- D) El diàmetre del ràcord de sortida.

*Solució:* **A)** — d'un hidrant ens interessa sobretot la **capacitat de proveir cabal**; la pressió ja l'aconseguim amb les nostres bombes. *Un hidrant que doni molta pressió en estàtic no implica que sigui bo:* n'hi ha que passen de 5 bar en estàtic però, en demanar aigua, cauen en picat i no donen més de **500 l/min**, davant d'un altre amb menys pressió estàtica que en subministra **2.500**. La seva corba és de l'estil de la d'una centrífuga, però només n'hi ha **una**, perquè no hi ha velocitats de gir. *(§5.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-09 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre les bombes:
- A) En una bomba centrífuga no hi ha estanquitat entre el rodet i la carcassa, i dona grans cabals a pressions moderades.
- B) En una bomba volumètrica el cabal és gairebé constant independentment de la pressió, i la seva corba P/Q és gairebé una línia vertical.
- C) La turbobomba és accionada per un motor hidràulic amb aigua i, com que és submergible, no necessita encebament.
- D) Si, amb la mateixa instal·lació, s'augmenta la velocitat de gir de la bomba centrífuga, el nou punt de funcionament té més pressió però menys cabal.

*Solució:* **D)** — la falsa és la del punt de funcionament: en augmentar la velocitat de gir (per exemple, de 2.400 a 2.800 rpm) amb la mateixa instal·lació, el punt passa de 17 bar i 340 l/min a **26 bar i 325 l/min**: augmenten **la pressió i també el cabal**. Les altres són certes: la **centrífuga** no té estanquitat entre rodet i carcassa i dona **grans cabals a pressions moderades**; la **volumètrica** manté el **cabal gairebé constant** i la seva corba és gairebé **vertical**; i la **turbobomba** la mou un **motor hidràulic** i, com que és **submergible**, no li cal **encebament**. *(§5.1 · §5.1.1 · §5.3.3 · §5.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-10 · 🟡 Mitjà**
Què és una bomba de dues etapes?
- A) Una bomba amb dos rodets en paral·lel per doblar el cabal.
- B) L'aigua d'un rodet passa a l'entrada axial d'un altre: més pressió.
- C) Una bomba centrífuga accionada per un motor hidràulic d'aigua.
- D) Una bomba volumètrica amb dos pistons per suavitzar el flux polsant.

*Solució:* **B)** — si es vol **més pressió**, l'aigua que surt d'un rodet es fa passar a l'**entrada axial d'un altre**: és una **bomba de dues etapes** (i, repetint-ho, multietapa o multicel·lular). Un rodet amb més amplada axial dona **més cabal**; l'accionament hidràulic és el de la turbobomba. *(§5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-11 · 🟡 Mitjà**
Quina diferència hi ha entre un rodet obert i un de tancat?
- A) L'obert és més car i eficient; el tancat, per a líquids amb sediments.
- B) L'obert és més senzill i per a sediments; el tancat, més eficient i car.
- C) L'obert dona més pressió; el tancat, més cabal a poca alçada.
- D) L'obert és propi de les bombes volumètriques; el tancat, de les centrífugues.

*Solució:* **B)** — el **rodet obert** és **més senzill i econòmic**, adequat per a **líquids amb sediments**; el **rodet tancat** és **més eficient**, amb millor rendiment, però **més car**. Tots dos són de bombes centrífugues. *(§5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-12 · 🟡 Mitjà**
Què passa si es tanca la sortida d'una bomba volumètrica sense by-pass ni vàlvula de sobrepressió?
- A) El rodet continua girant i l'aigua s'escalfa per l'agitació.
- B) La bomba deixa de cebar i aspira aire.
- C) La pressió augmenta indefinidament.
- D) El cabal baixa a zero i la pressió es manté a la de treball.

*Solució:* **C)** — a diferència de les centrífugues, les **volumètriques** fan avançar el líquid costi el que costi: si es tanca la sortida s'aturen o han de tenir un **by-pass o vàlvula de sobrepressió**, perquè si no **la pressió augmentaria infinitament**. L'escalfament per agitació és el de la **centrífuga** amb la sortida tancada. *(§5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-13 · 🔴 Avançat**
En l'exemple del manual, una bomba centrífuga a 2.400 rpm en una instal·lació horitzontal té el punt de funcionament a 17 bar i 340 l/min. Si la mateixa instal·lació ha de superar 100 m de desnivell, on s'equilibra el nou punt de funcionament?
- A) 27 bar i 340 l/min: la pressió puja exactament 10 bar.
- B) 27 bar i 180 l/min, el cabal que dona la bomba a 27 bar.
- C) 26 bar i 325 l/min, igual que si augmentés la velocitat de gir.
- D) 22 bar i 270 l/min: amb menys cabal baixen les pèrdues.

*Solució:* **D)** — el **punt de funcionament** és la **intersecció** de la corba característica de la bomba amb la **corba resistent** de la instal·lació (pèrdues de càrrega més desnivell). Els 100 m de desnivell afegeixen una pressió estàtica `ρ·g·h` = 1.000 · 9,8 · 100 ≈ 980.000 Pa ≈ **10 bar**, que no depèn del cabal: la corba resistent puja sencera. Però en una **centrífuga**, com més pressió, menys cabal: a 27 bar la bomba només dona ~180 l/min, i amb tan poc cabal les **pèrdues de càrrega**, proporcionals al **quadrat del cabal**, baixen molt, de manera que la instal·lació ja no demana 27 bar. L'equilibri queda entremig: **22 bar i 270 l/min**. Comprovació d'ordre de magnitud: 17 · (270/340)² ≈ 10,7 bar de pèrdues, més ≈ 10 bar de desnivell, ≈ 21 bar, coherent amb el manual. Els paranys: A suposa que el cabal no canvia (comportament d'una bomba volumètrica, no d'una centrífuga); B és un punt de la corba de la bomba que no és a la corba resistent; i C (26 bar i 325 l/min) és el resultat de pujar a **2.800 rpm** sense desnivell, que augmenta pressió **i** cabal. *(§5.3.4 · §4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-14 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre la bomba de pistons axials utilitzada en oleohidràulica:
- A) Els pistons treballen contra un pla inclinat, i l'entrada i la sortida del fluid es fan per vàlvules antiretorn.
- B) En la de desplaçament variable, amb el plat a 0° el cabal és màxim, i inclinant-lo al revés s'inverteix el flux.
- C) En la de desplaçament variable, amb el plat a 0° el cabal és zero, i inclinant-lo al revés s'inverteix el flux.
- D) L'angle del pla inclinat determina la cursa dels pistons, i la bomba porta vàlvules d'entrada i de sortida.

*Solució:* **C)** — en la bomba de **desplaçament variable (plat oscil·lant)**, amb el plat **a 0° (perpendicular) el cabal és zero**; com més s'inclina, més desplaçament i més cabal, i amb **angles negatius s'inverteix el sentit** del fluid. La bomba de pistons axials **no té vàlvules**: l'entrada i la sortida es fan per **lluernes**; l'angle del pla sí que determina la cursa, però l'afirmació hi afegeix unes vàlvules que no té. *(§5.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-15 · ⚫ Molt difícil**
Una bomba centrífuga treballa a 2.400 rpm donant 20 bar amb 300 l/min, segons la corba d'exemple del manual. En obrir una segona sortida, el cabal demanat puja a 400 l/min. Quina pressió dona ara la bomba i a quin règim cal pujar-la per tornar a tenir 20 bar amb aquest cabal?
- A) Uns 10 bar; cal pujar-la a uns 3.000 rpm.
- B) Uns 10 bar; cal pujar-la a uns 2.800 rpm.
- C) Uns 30 bar; cal baixar-la a uns 2.000 rpm.
- D) Es mantenen els 20 bar; no cal tocar el règim.

*Solució:* **B)** — en una centrífuga, **a més cabal, menys pressió**: a 2.400 rpm, si el cabal puja de 300 a **400 l/min**, la pressió cau a **10 bar**. Per mantenir **20 bar amb 400 l/min** cal augmentar el règim a **2.800 rpm**. Els 3.000 rpm són els que calen per tenir 300 l/min a **30 bar**, una altra lectura de la mateixa corba; i la pressió no pot pujar ni mantenir-se en augmentar el cabal amb el mateix règim. *(§5.3.1)*

> **PAU** — ⬜ pendent · Feedback:

### 9. Instal·lacions: mànegues, manegots i llances *(§6)*

**P13-INS-01 · 🟢 Bàsic**
Assenyala la resposta **CORRECTA** respecte al ràcord Barcelona de les mànegues de Bombers:
- A) És simètric i cal acoblar-lo amb 2 claus de ganxo.
- B) És asimètric (mascle i femella) i, sota pressió, no es pot desconnectar.
- C) S'acobla sense eines i és estanc amb pressió relativa negativa.
- D) És simètric, s'acobla sense eines i sota pressió no es desconnecta.

*Solució:* **D)** — el **ràcord Barcelona** és **simètric** (qualsevol ràcord de la mateixa mida connecta amb un altre), s'acobla i es desacobla **sense eines**, és estanc gràcies a la junta de goma i **sota pressió no es pot desconnectar**. Les **2 claus de ganxo** són del ràcord **Storz** dels manegots, que s'usa precisament perquè el Barcelona **no garanteix l'estanquitat amb pressions relatives negatives**. *(§6.1 · §6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-02 · 🟢 Bàsic**
Per què als manegots d'aspiració no s'hi fa servir el ràcord Barcelona?
- A) Perquè no aguantaria les pressions de treball de la bomba en la impulsió.
- B) Perquè no garanteix l'estanquitat amb pressions relatives negatives.
- C) Perquè pesa massa per a un manegot semirígid.
- D) Perquè no és simètric i costa d'acoblar.

*Solució:* **B)** — en aspiració es treballa amb **depressió** (pressió relativa negativa) i el Barcelona **no garanteix l'estanquitat** en aquestes condicions; per això els manegots porten **ràcords Storz**, que necessiten 2 claus de ganxo. Per la mateixa depressió, les mànegues flexibles no serveixen per aspirar: **col·lapsarien**. *(§6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-03 · 🟢 Bàsic**
Quina funció fa la **vàlvula de peu** ("pinya") a l'extrem del manegot?
- A) Regular el cabal d'entrada a la bomba.
- B) Mantenir la secció circular del manegot.
- C) Fer de filtre i de vàlvula antiretorn.
- D) Mesurar la depressió d'aspiració.

*Solució:* **C)** — fa de **filtre** (evita l'entrada d'objectes) i de **vàlvula antiretorn** (evita que es buidi la columna d'aigua i s'hagi de tornar a cebar cada cop que s'atura la bomba). El que manté la secció circular són les **espires de fil d'acer** del manegot, i qui mesura la depressió és el **manovacuòmetre**. *(§6.2 · §3.1.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-04 · 🟢 Bàsic**
Segons el manual, quines pressions corresponen a cada diàmetre de mànega?
- A) 25 mm → 18 bar de prova · 45 mm → 20 bar de prova · 70 mm → 40 bar de treball.
- B) Les tres tenen la mateixa pressió de prova, de 20 bar, perquè són de baixa pressió.
- C) 25 mm → 40 bar de treball · 45 mm → 20 bar de prova · 70 mm → 18 bar de prova.
- D) 25 mm → 20 bar de prova · 45 mm → 40 bar de treball · 70 mm → 18 bar de prova.

*Solució:* **C)** — les mànegues de **25 mm** poden treballar amb bombes d'**alta pressió**, amb una **pressió de treball de 40 bar**; les de **45 mm** s'usen amb bombes de baixa pressió i tenen una **pressió de prova de 20 bar**; i les de **70 mm**, una **pressió de prova de 18 bar**. Compte: per a la de 25 mm el manual dona la pressió de **treball**, i per a les altres dues, la de **prova**. *(§6.1.1 · §6.1.2 · §6.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-05 · 🟢 Bàsic**
Quina diferència hi ha entre una llança de **cabal variable** i una llança **selectora** de cabal?
- A) La variable regula cabal i forma per separat; la selectora, amb un sol comandament.
- B) La variable canvia cabal i forma alhora; la selectora, de manera independent.
- C) La selectora manté constant la pressió en punta; la variable, el cabal.
- D) La variable només s'utilitza en incendis forestals; la selectora, en urbans.

*Solució:* **B)** — a la de **cabal variable** hi ha un únic mecanisme: en girar el capçal es modifiquen **simultàniament** el cabal i la forma del raig. La **selectora** els regula **de manera independent**, amb tres comandaments: vàlvula de bola, capçal giratori i selector de cabal (amb una posició **FLUSH** que **no és cabal de treball**). Mantenir la **pressió constant en punta** és propi de la llança **automàtica**. *(§6.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-06 · 🟢 Bàsic**
Quina forma de raig és la que **absorbeix més calor** de l'incendi?
- A) El con d'atac.
- B) El raig tens.
- C) La cortina de protecció.
- D) Totes tres igual.

*Solució:* **A)** — el **con d'atac** (fins a uns **50°** d'obertura) abasta més superfície que el raig tens i és la forma en què **s'absorbeix més calor**. El raig tens dona màxima distància i força d'impacte però poca àrea; la **cortina de protecció** (de 50° fins a 120°–130°) serveix per protegir de la **radiació**, no per extingir. *(§6.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-07 · 🟢 Bàsic**
A quina pressió es refereix habitualment el **cabal nominal** amb què es classifiquen les llances?
- A) A 3 bar.
- B) A 10 bar.
- C) A la pressió que doni la bomba en cada moment.
- D) A 6 bar.

*Solució:* **D)** — les llances es classifiquen pel seu cabal nominal referit habitualment a **6 bar**. Si la pressió real de treball és superior, el cabal efectiu serà **més gran** que el nominal. *(§6.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-08 · 🟡 Mitjà**
Quina limitació tenen els **monitors portàtils**?
- A) Poden treballar en qualsevol angle vertical sempre que la pressió no passi de 6 bar en punta.
- B) Han d'anar ancorats i no poden treballar per sota d'uns 30°–35° respecte a l'horitzontal.
- C) No cal ancorar-los si el cabal és baix.
- D) Es poden fer servir sense ancorar si la mànega és de 25 mm.

*Solució:* **B)** — els portàtils **han d'estar ancorats** a un punt fix o estaca abans de posar-los en servei, i el moviment vertical està limitat: per sobre dels **30°–35°** la component vertical de la reacció empeny el monitor contra el terra i el fregament evita que llisqui enrere; per sota, no. Habitualment es munten amb mànegues de **45 o 70 mm**. *(§6.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-09 · 🟡 Mitjà**
En les llances d'escuma, què diferencia la de **baixa** expansió de la de **mitja** expansió?
- A) La baixa incorpora més aire i produeix més volum d'escuma, amb menys abast de projecció.
- B) La mitja té més abast de projecció i més adherència en superfícies verticals que la baixa.
- C) La baixa només es pot utilitzar amb llances d'escuma de 70 mm.
- D) La baixa incorpora poc aire i té més abast; la mitja fa més volum però menys abast.

*Solució:* **D)** — per la mànega arriba l'**escumant** (aigua + escumogen) i la llança hi incorpora **aire**; les llances es classifiquen pel **grau d'expansió** (coeficient d'expansió) de l'escuma. La de **baixa expansió** incorpora **poca quantitat d'aire**: **més abast de projecció** (inferior, però, al del raig d'aigua sola) i bona **adherència en superfícies verticals**. La de **mitja expansió** incorpora més aire i genera **molt més volum** d'escuma, però amb **menys abast de projecció**. Atribuir més volum a la baixa o més abast a la mitja inverteix les dues propietats; i n'hi ha de 25, 45 i 70 mm. *(§6.3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-10 · 🟡 Mitjà**
Assenyala la resposta **CORRECTA** respecte a les obertures de les formes de raig d'una llança:
- A) El con d'atac arriba fins als 120°, i la cortina de protecció fins als 50°.
- B) El con d'atac s'obre fins a uns 50°, i la cortina va dels 50° als 120°–130°.
- C) Totes dues formes tenen la mateixa obertura i només es diferencien pel cabal.
- D) La cortina de protecció és la forma que absorbeix més calor de l'incendi.

*Solució:* **B)** — el **con d'atac** s'eixampla fins a uns **50°**: abasta més superfície però menys distància, i és **la forma en què s'absorbeix més calor** de l'incendi. La **cortina de protecció** (ventall o pantalla) és un con molt més obert, **a partir dels 50° i fins a la màxima obertura (120°–130°)**, i serveix per **protegir persones, béns o zones de la radiació** del foc. *(§6.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-11 · 🟡 Mitjà**
Quin requisit tenen els **monitors portàtils** abans de posar-los en servei, i com funciona el seu sistema d'oscil·lació?
- A) Només cal connectar-los a una línia de 70 mm; l'oscil·lació és sempre manual.
- B) Cal purgar la línia; l'oscil·lació la mou un motor elèctric independent.
- C) Han d'anar ancorats a un punt fix o estaca; l'oscil·lació la mou una turbina d'aigua.
- D) Han d'anar lastrats amb sacs de sorra; l'oscil·lació es controla per ràdio des del vehicle.

*Solució:* **C)** — els monitors portàtils **han d'estar ancorats a un punt fix o a una estaca** abans de posar-los en servei, perquè treballen amb grans cabals i una reacció massa elevada per controlar-la manualment. Alguns incorporen **sistema d'oscil·lació** (moviment continu de costat a costat entre dos límits), accionat per una **turbina moguda per la mateixa aigua**. A més, el moviment vertical està limitat: no poden treballar per sota d'uns **30°–35°** respecte a l'horitzontal. *(§6.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-12 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** sobre les mànegues i les llances:
- A) La mànega de 45 mm té una pressió de prova de 20 bar, i hi caben gairebé 4 litres per metre lineal.
- B) El con d'atac arriba fins a uns 50° d'obertura, i és la forma de raig amb què s'absorbeix menys calor de l'incendi.
- C) Les llances es classifiquen pel cabal nominal a 6 bar, i amb raig tens la reacció és menor que amb un con molt obert.
- D) La mànega de 25 mm té una pressió de treball de 40 bar, i la de 70 mm una pressió de prova de 18 bar.

*Solució:* **D)** — la de **25 mm** treballa a **40 bar** (bombes d'alta pressió) i la de **70 mm** té una pressió de prova de **18 bar**. Els paranys: la de 45 mm sí que té **20 bar** de prova, però els **gairebé 4 litres per metre** són de la de **70 mm**; el **con d'atac** sí que arriba a uns **50°**, però és la forma amb què s'absorbeix **més** calor; i les llances sí que es classifiquen pel **cabal nominal a 6 bar**, però la reacció és **màxima amb raig tens**, perquè tota la força va cap endavant. *(§6.1.1 · §6.1.2 · §6.1.3 · §6.3.1 · §6.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-13 · 🟡 Mitjà**
Quina forma de raig fa una cortina de protecció i per a què s'utilitza?
- A) Un con de fins a 50°, per absorbir el màxim de calor de l'incendi.
- B) Un raig tens, per assolir la màxima distància de projecció.
- C) Un con de 50° a 120°–130°, per protegir de la radiació del foc.
- D) Un con de 30° a 35°, per evitar que el monitor llisqui enrere.

*Solució:* **C)** — la **cortina de protecció** (ventall o pantalla) és un **con molt obert, a partir dels 50° fins a la màxima obertura (120°–130°)**, i protegeix persones, béns o zones de la **radiació** del foc. El **con d'atac** (fins a 50°) és el que absorbeix més calor, i el raig tens dona la màxima distància de projecció i força d'impacte. *(§6.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-14 · 🟡 Mitjà**
Quins diàmetres de manegot té Bombers i amb quin ràcord es connecten?
- A) De 110 mm a les autobombes i 80 mm a les motobombes, amb ràcord Storz.
- B) De 70 mm a totes les bombes, amb ràcord Barcelona.
- C) De 110 mm a les motobombes i 80 mm a les autobombes, amb ràcord Barcelona.
- D) De 45 i 70 mm, amb ràcords Storz que no necessiten claus.

*Solució:* **A)** — els manegots són de **110 mm per a les autobombes** i de **80 mm per a les motobombes**, i porten **ràcords Storz** (calen **2 claus de ganxo**): el Barcelona no garanteix l'estanquitat amb pressions relatives negatives. *(§6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-15 · 🔴 Avançat**
Indica la resposta **INCORRECTA** sobre les mànegues de Bombers:
- A) Les de 25 mm treballen fins a 40 bar i hi cap mig litre per metre.
- B) Les de 45 mm tenen pressió de prova de 20 bar i hi caben 30 litres per tram de 20 m.
- C) Les de 70 mm, amb prova de 18 bar, són les més usades en línies d'atac amb llança.
- D) Les capes 1a i 3a són impermeables, i la 2a dona la resistència a la pressió.

*Solució:* **C)** — és falsa perquè les de **70 mm** són les més utilitzades per **alimentar cisternes i monitors**; el seu pes i poca maniobrabilitat les fan **poc adequades per a línies d'atac amb llança**. La resta és literal: 25 mm a **40 bar** i **0,5 l/m**, 45 mm amb prova de **20 bar** i **30 l** per tram, i les **capes 1a i 3a** impermeables amb la **2a** resistent. *(§6.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-16 · ⚫ Molt difícil**
Un binomi treballa amb una llança selectora de 45 mm i el bomber de punta nota que la reacció del raig és difícil de controlar. Mantenint la mateixa llança, quina combinació de canvis redueix la reacció?
- A) Baixar la pressió, seleccionar un cabal menor i obrir el con.
- B) Pujar la pressió, seleccionar un cabal menor i obrir el con.
- C) Baixar la pressió, seleccionar un cabal major i obrir el con.
- D) Baixar la pressió, seleccionar un cabal menor i passar a raig tens.

*Solució:* **A)** — per a una mateixa llança, la **reacció del raig** depèn de tres factors: a **més pressió**, més velocitat i més reacció; a **més cabal**, més massa d'aigua en moviment i més reacció; i amb un **con molt obert** la reacció és sensiblement menor que amb **raig tens**, on tota la força va cap endavant. Cal, doncs, **baixar la pressió, reduir el cabal i obrir el con**. Cada distractor inverteix un dels tres factors. A més, les llances de més de 25 mm solen requerir el suport del segon bomber del binomi. *(§6.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-17 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre les mànegues de Bombers:
- A) Els trams habituals són de 20 m, però per alimentar autobombes des d'hidrant n'hi ha de 5 o 10 m.
- B) La capa exterior és groga per ser més visible i resisteix l'abrasió, els productes químics i la flama.
- C) Amb pressions elevades el diàmetre augmenta lleugerament, i això redueix una mica la pèrdua de càrrega.
- D) Per a les autoescales es fabriquen trams més curts, de 5 o 10 m, perquè pesin menys en alçada.

*Solució:* **D)** — és falsa: per a les **autoescales** es fabriquen trams **més llargs, de 30 o 40 m**; els de **5 o 10 m** són per a l'**alimentació d'autobombes des de l'hidrant**. La resta és literal: el tram habitual és de **20 m**; la **capa exterior groga** protegeix de talls i abrasió i és resistent als productes químics, a la flama i a les altes temperatures; i l'elasticitat fa que el diàmetre augmenti lleugerament amb la pressió, cosa que redueix una mica la pèrdua de càrrega i acumula energia elàstica. *(§6.1)*

> **PAU** — ⬜ pendent · Feedback:
