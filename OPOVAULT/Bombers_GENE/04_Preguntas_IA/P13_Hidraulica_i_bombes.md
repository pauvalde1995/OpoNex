---
tema: 13
nom: Hidràulica i bombes
temari: "[[T13_Hidraulica_i_bombes]]"
estat: esborrany
voltes: 4
preguntes: 85
ultima_volta: "01/12/2026"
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
> ### 🔁 Historial de voltes
>
> | Volta | Data | Noves | Acumulat |
> |---|---|---|---|
> | **1a** | 02/08/2026 | 48 | 48 |
> | **2a** | 10/10/2026 | +2 | 50 |
> | **3a · ⚫** | 21/11/2026 | +5 | 55 |
> | **4a · 🔴⚫** | 01/12/2026 | +30 | **85** |
>
> *Terra de `REGLES.md` §6: **50 per tema**.* ✅ **Assolit.**
>
> **Revisió (Pau).** A cada pregunta hi ha `> **PAU** — ⬜ pendent · Feedback:`. Canvia `⬜ pendent` per **✅ aprovada** (va al banc oficial) o **❌ descartada**, i escriu-hi el que vulguis. No toco cap pregunta fins que m'avisis.

## Càlcul

### 1. Pressió i unitats *(§3.1)*

> Bloc de conversió pura. La **regla d'or** (1 bar = 10 m.c.a. = 1 kg/cm² ≈ 1 atm) resol la meitat de les preguntes de tot el tema; els distractors són sempre errors de factor 10 o multiplicar en comptes de dividir.

**P13-PRES-01 · 🟢 Bàsic**
Un cos exerceix una força de 300 N sobre una superfície de 0,5 m². Quina pressió hi fa?
- A) 150 Pa.
- B) 600 Pa.
- C) 60 Pa.
- D) 300 Pa.

*Solució:* **B)** — P = F / S = 300 / 0,5 = 600 Pa. El distractor «150 Pa» és l'error típic de **multiplicar** en comptes de dividir (300 · 0,5 = 150). *(§3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-02 · 🟢 Bàsic**
Un manòmetre marca 6 bar. A quants pascals equival?
- A) 6.000 Pa.
- B) 60.000 Pa.
- C) 600.000 Pa.
- D) 6.000.000 Pa.

*Solució:* **C)** — 1 bar = 100.000 Pa → 6 · 100.000 = 600.000 Pa. Per això a l'operativa no fem servir el pascal: una pressió de treball normal (7–15 bar) serien 700.000–1.500.000 Pa. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-03 · 🟢 Bàsic**
Una bomba impulsa aigua a 8 bar. Fins a quina alçada la pot fer pujar, de forma ideal i sense pèrdues?
- A) 80 m.
- B) 8 m.
- C) 800 m.
- D) 0,8 m.

*Solució:* **A)** — regla d'or: **1 bar = 10 m.c.a.** → 8 bar · 10 = 80 metres de columna d'aigua. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-04 · 🟡 Mitjà**
A quant equival 1 atmosfera?
- A) 750 mmHg i 1 kg/cm².
- B) 760 mmHg i 0,98 kg/cm².
- C) 1.013 mmHg i 1,033 kg/cm².
- D) 760 mmHg i 1,033 kg/cm².

*Solució:* **D)** — 1 atm = **101.325 Pa** = **1,013 bar** = **760 mmHg** = **1,033 kg/cm²**. Els dos paranys són numèrics i molt propers: **0,98 bar** és el que val **1 kg/cm²**, no l'atmosfera; i el **1,013** són **bars**, no mmHg. *(§3.1.1 · §3.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-05 · 🟡 Mitjà**
Una bomba treballa en un llac situat a 2.000 m d'altitud. Quanta pressió atmosfèrica s'ha perdut respecte al nivell del mar, expressada en m.c.a.?
- A) 0,258 m.c.a.
- B) 2,58 m.c.a.
- C) 25,8 m.c.a.
- D) 1,29 m.c.a.

*Solució:* **B)** — la pressió atmosfèrica decreix **0,129 m.c.a. per cada 100 m** d'ascens: 2.000 / 100 = 20 trams → 20 · 0,129 = **2,58 m.c.a.** És molt rellevant en aspiració: allà dalt hi ha 2,58 m menys de columna disponible. Comptar només **1.000 m** donaria 1,29 m.c.a.: és el parany. *(§3.1.2 · §4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-06 · 🟡 Mitjà**
Quina és la diferència entre pressió **absoluta** i pressió **relativa**?
- A) Són la mateixa magnitud expressada en unitats diferents.
- B) L'absoluta es mesura des de l'atmosfèrica i pot ser negativa.
- C) La relativa inclou la pressió atmosfèrica i sempre és positiva.
- D) L'absoluta es mesura des del buit absolut i inclou l'atmosfèrica; la relativa és la diferència respecte de l'atmosfèrica i pot ser negativa.

*Solució:* **D)** — `P_absoluta = P_relativa + P_atmosfèrica`. L'**absoluta** parteix del **buit absolut** i per això **sempre és positiva**; la **relativa** (o manomètrica) és la que llegim als manòmetres convencionals i **pot ser negativa** si fem el buit — que és exactament el que passa a l'aspiració d'una bomba. Dir que l'absoluta es mesura **des de l'atmosfèrica** i pot ser negativa, o que la relativa **inclou** l'atmosfèrica i sempre és positiva, és intercanviar les dues definicions. *(§3.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-07 · 🔴 Avançat**
Un manòmetre convencional marca 5 bar a nivell del mar. Quina és, aproximadament, la pressió absoluta?
- A) 6 bar.
- B) 5 bar, perquè el manòmetre ja mesura la pressió absoluta.
- C) 4 bar, perquè cal restar la pressió atmosfèrica.
- D) 50 bar, aplicant la regla d'1 bar per cada 10 metres.

*Solució:* **A)** — els manòmetres convencionals (Bourdon) mesuren la **pressió relativa**; la **absoluta = relativa + atmosfèrica** = 5 + 1 = **6 bar** a nivell del mar. Restar l'atmosfèrica seria l'operació inversa, i la regla d'1 bar = 10 m converteix pressió en alçada, no en pressió absoluta. *(§3.1.3 · §3.1.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-08 · 🔴 Avançat**
Quin instrument porta la bomba a l'aspiració i per què?
- A) Un manòmetre Bourdon, que només mesura pressions positives.
- B) Un transductor de pressió absoluta, per calcular l'altitud.
- C) Un manovacuòmetre, que mesura tant pressió com depressió.
- D) Un vacuòmetre, que mesura només la pressió d'impulsió de la bomba.

*Solució:* **C)** — a l'**aspiració** de la bomba hi ha un **manovacuòmetre**, que mesura **tant pressió com depressió**: en aspirar cal crear una depressió dins dels manegots perquè la pressió atmosfèrica faci entrar l'aigua. El **vacuòmetre** només mesura el buit. *(§3.1.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-09 · 🔴 Avançat**
Segons el manual, quina és una pressió de treball estàndard en operacions habituals de bombers?
- A) Entre 1 i 3 bar.
- B) Entre 40 i 60 bar.
- C) Entre 18 i 20 bar.
- D) Entre 7 i 15 bar.

*Solució:* **D)** — en operacions habituals, una pressió de treball estàndard ronda els **7–15 bar** (700.000–1.500.000 Pa, poc pràctic en pascals). 40 bar és la pressió de treball de les mànegues de 25 mm en alta pressió, i 18–20 bar, la pressió de prova de les de 70 i 45 mm. *(§3.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PRES-10 · ⚫ Molt difícil**
Una motobomba aspira en un embassament a 1.500 m d'altitud. Aproximadament, quanta alçada d'aspiració perd respecte al nivell del mar per la pressió atmosfèrica més baixa?
- A) Uns 0,19 m.
- B) Uns 15 m.
- C) Uns 1,94 m.
- D) Uns 1,29 m.

*Solució:* **C)** — la pressió atmosfèrica decreix **0,129 m.c.a. per cada 100 m**: 15 × 0,129 = **1,935 ≈ 1,94 m**. Els 1,29 m serien a 1.000 m d'altitud (l'exemple del manual), i 0,19 m surt de dividir per 1.000 en lloc de per 100. *(§3.1.2 · §4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

### 2. Hidrostàtica *(§3.2–§3.4)*

**P13-HST-01 · 🟢 Bàsic**
Quina pressió hidrostàtica hi ha al fons d'un dipòsit d'aigua dolça de 5 m de fondària? (ρ = 1.000 kg/m³, g = 9,8 m/s²)
- A) 49.000 Pa.
- B) 4.900 Pa.
- C) 490.000 Pa.
- D) 5.000 Pa.

*Solució:* **A)** — llei de Stevin: P = ρ · g · h = 1.000 · 9,8 · 5 = **49.000 Pa** (0,49 bar, coherent amb la regla d'or: 5 m ≈ 0,5 bar). *(§3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-02 · 🟡 Mitjà**
Un submarinista és a 20 m de fondària en **aigua de mar**. Quina pressió relativa suporta? (g = 9,8 m/s²)
- A) 0,2 bar.
- B) 1,96 bar.
- C) 2,01 bar.
- D) 20,5 bar.

*Solució:* **C)** — cal fer servir la densitat de l'**aigua de mar (1.025 kg/m³)**, no la de l'aigua dolça: P = 1.025 · 9,8 · 20 = 200.900 Pa ≈ **2,01 bar**. El distractor «1,96 bar» és exactament el resultat d'usar 1.000 kg/m³. *(§3.2 · §2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-03 · 🟡 Mitjà**
En un gat hidràulic, l'èmbol petit té 2 cm² i s'hi apliquen 400 N. Si l'èmbol gran té 80 cm², quina força s'hi obté?
- A) 10 N.
- B) 800 N.
- C) 1.600 N.
- D) 16.000 N.

*Solució:* **D)** — principi de Pascal: la pressió es transmet igual a tot el líquid. P = 400 / 2 = 200 N/cm²; F = P · S = 200 · 80 = **16.000 N**. Dit d'una altra manera, la força es multiplica per la **relació de superfícies** (80/2 = 40): 400 · 40 = 16.000 N. *(§3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-04 · 🔴 Avançat**
Un objecte de 0,2 m³ queda totalment submergit en aigua dolça. Quina empenta rep? (g = 9,8 m/s²)
- A) 196 N.
- B) 1.960 N.
- C) 19.600 N.
- D) 200 N.

*Solució:* **B)** — principi d'Arquimedes: E = ρ · g · V = 1.000 · 9,8 · 0,2 = **1.960 N**. El distractor «200 N» és quedar-se a la **massa** d'aigua desplaçada (200 kg) sense multiplicar per g. Fixa't que **no** intervé la densitat de l'objecte: l'empenta només depèn del fluid i del volum desplaçat. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-05 · ⚫ Molt difícil**
Un bomber bussejador treballa a **20 m de profunditat** en un embassament d'aigua dolça. Quina pressió **relativa** suporta i quina pressió **absoluta**? (ρ = 1.000 kg/m³, g = 9,8 m/s², pressió atmosfèrica = 1,013 bar.)
- A) Uns 1,96 bar de pressió relativa i uns 2,97 bar de pressió absoluta.
- B) Uns 2,97 bar de pressió relativa i uns 1,96 bar de pressió absoluta.
- C) Uns 1,96 bar de pressió relativa i uns 0,95 bar de pressió absoluta.
- D) Uns 0,196 bar de pressió relativa i uns 1,21 bar de pressió absoluta.

*Solució:* **A)** — per la **llei de Stevin**, la pressió relativa és `P = ρ · g · h` = 1.000 · 9,8 · 20 = 196.000 Pa ≈ **1,96 bar**. L'**absoluta** és la relativa **més** l'atmosfèrica: 1,96 + 1,013 ≈ **2,97 bar**. Els paranys: intercanviar-les (l'absoluta sempre és la més gran, perquè es mesura des del buit); **restar** l'atmosfèrica en lloc de sumar-la (0,95 bar); o equivocar-se en un factor 10 en passar de pascals a bar (1 bar = 100.000 Pa). *(§3.1.1 · §3.1.3 · §3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-06 · 🔴 Avançat**
Per què la pressió al fons d'un dipòsit no depèn de la forma ni del volum d'aigua que conté?
- A) Perquè, segons Stevin, només hi influeixen l'altura i la densitat.
- B) Perquè el principi d'Arquímedes compensa el pes de l'aigua lateral.
- C) Perquè l'aigua és incompressible i, per tant, no té pes.
- D) Perquè la pressió atmosfèrica anul·la la del volum sobrant.

*Solució:* **A)** — segons la **llei de Stevin**, **P = ρ · g · h**: la pressió hidrostàtica **no depèn del volum ni de la forma** del recipient, sinó **només de l'altura de la columna i de la densitat**. L'aigua és incompressible però sí que té pes. *(§3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-07 · 🔴 Avançat**
Per què un vaixell d'acer sura i un tros d'acer massís s'enfonsa?
- A) Perquè l'acer dels vaixells és d'una aleació especial, menys densa que l'aigua de mar.
- B) Per la forma buida, el vaixell desallotja un volum d'aigua que pesa igual que ell.
- C) Perquè la tensió superficial de l'aigua aguanta el casc del vaixell.
- D) Perquè la pressió hidrostàtica sobre el casc és més gran que l'atmosfèrica.

*Solució:* **B)** — pel **principi d'Arquímedes**: gràcies a la **forma buida**, el volum d'aigua que **desallotja** el vaixell **pesa exactament igual que el vaixell**; un tros d'acer massís no desallotja prou aigua. Un objecte sura si la seva **densitat mitjana** és menor que la del fluid. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-08 · ⚫ Molt difícil**
En un gat hidràulic, l'èmbol petit té 2 cm² i el gran, 50 cm². Quina força cal fer al petit per aixecar 10.000 N amb el gran, i quina pressió hi ha al circuit?
- A) 400 N i 200 N/cm².
- B) 200 N i 400 N/cm².
- C) 400 N i 5.000 N/cm².
- D) 250.000 N i 200 N/cm².

*Solució:* **A)** — la pressió és la mateixa a tot el circuit (Pascal): al gran, **P = 10.000 N / 50 cm² = 200 N/cm²**; al petit, **F = 200 N/cm² × 2 cm² = 400 N** (la força es divideix per la relació de superfícies, 25). 5.000 N/cm² és dividir 10.000 entre 2, i 250.000 N, multiplicar en lloc de dividir. *(§3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-09 · ⚫ Molt difícil**
Es vol aixecar del fons d'un llac d'aigua dolça un bloc de 0,5 m³ que pesa 12.000 N a l'aire. Quin és el seu pes aparent sota l'aigua? (g = 9,8 m/s²)
- A) 4.900 N.
- B) 16.900 N.
- C) 11.510 N.
- D) 7.100 N.

*Solució:* **D)** — l'empenta és **E = ρ · g · V = 1.000 × 9,8 × 0,5 = 4.900 N**, i el **pes aparent = pes real − E = 12.000 − 4.900 = 7.100 N**. Els 4.900 N són només l'empenta; 16.900 N, sumar-la en lloc de restar-la. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

### 3. Cabal i continuïtat *(§4.2)*

**P13-CAB-01 · 🟢 Bàsic**
Una mànega omple un dipòsit de 600 litres en 2 minuts. Quin cabal dona?
- A) 1.200 l/min.
- B) 30 l/min.
- C) 300 l/min.
- D) 5 l/min.

*Solució:* **C)** — `Q = V / t = 600 / 2 = **300 l/min**`. Els **1.200 l/min** són el resultat de **multiplicar** en comptes de dividir, que és l'error típic. *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-02 · 🟢 Bàsic**
En una conducció, la secció de pas es redueix a la meitat. Què li passa a la velocitat del fluid?
- A) Es redueix a la meitat.
- B) No canvia.
- C) Es multiplica per 4.
- D) Es duplica.

*Solució:* **D)** — la velocitat **es duplica**: equació de continuïtat: Q = S₁·v₁ = S₂·v₂. Si el cabal es manté i la secció es divideix per 2, la velocitat s'ha de **multiplicar per 2**. Si l'àrea disminueix, la velocitat augmenta. *(§4.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-03 · 🟡 Mitjà**
Segons el temari, quin cabal circula per una mànega de **Ø70 mm** a una velocitat de 2,5 m/s?
- A) 73,6 l/min.
- B) 238,6 l/min.
- C) 577,3 l/min.
- D) 1.154,6 l/min.

*Solució:* **C)** — a 2,5 m/s: Ø25 → 73,6 l/min · Ø45 → 238,6 l/min · **Ø70 → 577,3 l/min**. Com més gran el diàmetre, més secció i més cabal a la mateixa velocitat (i el creixement és amb el **quadrat** del diàmetre, no proporcional). *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-04 · 🟡 Mitjà**
Quants litres d'aigua conté una instal·lació de **4 mànegues de 70 mm** de 20 m cadascuna, un cop plena?
- A) 308 L.
- B) 120 L.
- C) 154 L.
- D) 40 L.

*Solució:* **A)** — una mànega de 70 mm de 20 m conté **77 L** (gairebé 4 L per metre lineal): 77 · 4 = **308 L**. El distractor «120 L» són 4 mànegues de **45 mm** (30 L cada una) i el «40 L», de **25 mm** (10 L cada una). *(§6.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-05 · ⚫ Molt difícil**
Per una conducció circula aigua a **2 m/s**. En un tram, la conducció s'estreny fins a la **meitat del diàmetre**. Què passa a l'estretor?
- A) La velocitat puja a 4 m/s, la pressió dinàmica és d'uns 0,08 bar i la pressió estàtica augmenta.
- B) La velocitat puja a 8 m/s, la pressió dinàmica és d'uns 0,32 bar i la pressió estàtica disminueix.
- C) La velocitat puja a 8 m/s, la pressió dinàmica és d'uns 0,32 bar i la pressió estàtica augmenta.
- D) La velocitat puja a 4 m/s, la pressió dinàmica és d'uns 0,08 bar i la pressió estàtica disminueix.

*Solució:* **B)** — la secció depèn del **quadrat del diàmetre**: a la meitat de diàmetre, la secció és **una quarta part**, i per **continuïtat** (`S₁·v₁ = S₂·v₂`) la velocitat es multiplica per 4: **8 m/s**. La pressió dinàmica és `½·ρ·v²` = 500 · 64 = 32.000 Pa = **0,32 bar**. I per **Bernoulli** (efecte **Venturi**), el que guanya la pressió dinàmica ho perd l'**estàtica**, que **disminueix**. Els paranys: fer la velocitat proporcional al diàmetre i no a la secció (4 m/s → 0,08 bar), i creure que en estrènyer-se la conducció la pressió estàtica puja. *(§4.2.2 · §4.3 · §4.5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-06 · 🔴 Avançat**
Segons el manual, com circula a la pràctica l'aigua per les mànegues de 25 i de 70 mm?
- A) Igual de ràpid a totes dues, perquè el cabal que hi circula és el mateix.
- B) Més lenta a la de 25 mm, per les grans pèrdues de càrrega.
- C) A uns 2,5 m/s a totes dues, la velocitat de referència.
- D) Més ràpida a la de 25 mm (6 m/s o més) que a la de 70 (uns 4 m/s).

*Solució:* **D)** — a la pràctica, a les mànegues de **Ø25** l'aigua acostuma a circular **més ràpid (fins a 6 m/s o més)** per compensar la menor secció; a les de **Ø70** la velocitat és més moderada (**sovint ~4 m/s**). Els 2,5 m/s són només la velocitat de l'exercici de la taula de cabals. *(§4.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-07 · 🔴 Avançat**
Una conducció de 600 l/min es bifurca en dues branques. Què es pot afirmar del cabal de cada branca?
- A) Cada branca porta exactament 300 l/min, perquè el cabal sempre es conserva.
- B) La suma de les dues és 600 l/min, però el repartiment pot ser desigual.
- C) Cada branca porta 600 l/min, perquè la pressió es transmet igual.
- D) La suma és inferior a 600 l/min per les pèrdues singulars de la bifurcació.

*Solució:* **B)** — per l'**equació de continuïtat**, si la conducció es bifurca **la suma de cabals de sortida és igual al cabal d'entrada**, però **el repartiment a cada branca pot no ser igual**: depèn de com siguin les conduccions després de la bifurcació. *(§4.2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-08 · ⚫ Molt difícil**
Quants litres d'aigua hi ha en una instal·lació plena de 3 mànegues de 70 mm, 2 de 45 mm i 4 de 25 mm, totes de 20 m?
- A) 271 litres.
- B) 331 litres.
- C) 117 litres.
- D) 391 litres.

*Solució:* **B)** — per tram de 20 m: **70 mm ≈ 77 l**, **45 mm ≈ 30 l** i **25 mm ≈ 10 l** → 3 × 77 + 2 × 30 + 4 × 10 = 231 + 60 + 40 = **331 l**. 117 l és sumar un tram de cada; 391 i 271, equivocar-se en el nombre de mànegues de 45 mm. *(§6.1)*

> **PAU** — ⬜ pendent · Feedback:

### 4. Bernoulli i energia del fluid *(§4.3)*

**P13-BER-01 · 🟡 Mitjà**
Quina és la pressió dinàmica de l'aigua que circula a 10 m/s? (ρ = 1.000 kg/m³)
- A) 0,18 bar.
- B) 0,5 bar.
- C) 1,125 bar.
- D) 5 bar.

*Solució:* **B)** — P_din = ½·ρ·v² = 500 · 10² = 50.000 Pa = **0,5 bar**. Amb ρ = 1.000 la fórmula queda simplement `500 · v²`. Els distractors «0,18 bar» i «1,125 bar» són els valors de 6 m/s i 15 m/s de la taula del temari. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-02 · 🔴 Avançat**
Una llança situada **40 m per damunt** de la bomba necessita 6 bar a la punta. Quina pressió mínima ha de donar la bomba, menyspreant les pèrdues de càrrega?
- A) 6 bar.
- B) 4 bar.
- C) 10 bar.
- D) 46 bar.

*Solució:* **C)** — el desnivell es paga a raó d'**1 bar per cada 10 m**: 40 m = 4 bar de pressió potencial a vèncer. Sumats als 6 bar que demana la llança → **10 bar**. El distractor «46 bar» és sumar els metres als bars sense convertir. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-03 · 🔴 Avançat**
Per què, amb cabals normals a 6 m/s, la davallada de pressió per posar l'aigua en moviment es considera insignificant?
- A) Perquè la pressió dinàmica a 6 m/s és només d'uns 0,18 bar.
- B) Perquè a 6 m/s el flux és laminar i no té pèrdues de càrrega.
- C) Perquè la llança recupera tota la pressió dinàmica a la sortida.
- D) Perquè a aquesta velocitat la pressió dinàmica supera l'estàtica.

*Solució:* **A)** — la **pressió dinàmica** és **½·ρ·v²** = 500 · 6² = 18.000 Pa = **0,18 bar**: insignificant. El que sí que fa variar molt la pressió són **els desnivells**, a raó d'**1 bar per cada 10 m**. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-04 · 🔴 Avançat**
En una canonada horitzontal que s'eixampla, què passa amb la pressió estàtica?
- A) Baixa, perquè l'aigua s'accelera en una secció més gran.
- B) No canvia, perquè la canonada és horitzontal.
- C) Baixa, perquè en eixamplar-se augmenten les pèrdues de càrrega lineals.
- D) Puja, perquè l'aigua es frena i guanya pressió.

*Solució:* **D)** — on la secció és **més gran** el líquid **es frena**: l'energia cinètica es transforma en pressió (**baixa la dinàmica, puja l'estàtica**), i la pressió total es manté constant. A la secció estreta passa a l'inrevés. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-05 · ⚫ Molt difícil**
Una bomba a peu d'un edifici dona 12 bar. La llança és 50 m més amunt i la instal·lació té 4 mànegues amb 0,5 bar de pèrdua cadascuna. Quina pressió arriba a la llança?
- A) 7 bar.
- B) 5 bar.
- C) 10 bar.
- D) 3 bar.

*Solució:* **B)** — cal restar el **desnivell** (1 bar per cada 10 m → **50 m = 5 bar**) i les **pèrdues de càrrega** (4 × 0,5 = **2 bar**): 12 − 5 − 2 = **5 bar**. 7 bar és oblidar les pèrdues; 10 bar, oblidar el desnivell; 3 bar, comptar les pèrdues dues vegades. *(§4.3 · §4.4)*

> **PAU** — ⬜ pendent · Feedback:

### 5. Pèrdues de càrrega *(§4.4)*

**P13-PDC-01 · 🟡 Mitjà**
Si en una instal·lació es duplica el cabal, què li passa a les pèrdues de càrrega?
- A) Es dupliquen.
- B) Es mantenen igual.
- C) Es redueixen a la meitat.
- D) Es multipliquen per 4.

*Solució:* **D)** — les pèrdues són directament proporcionals al **quadrat de la velocitat** i, per tant, al quadrat del cabal: doblar Q les multiplica per 2² = **4**. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-02 · 🟡 Mitjà**
Les pèrdues de càrrega lineals són **inversament** proporcionals a…
- A) la cinquena potència del diàmetre.
- B) el diàmetre.
- C) el quadrat del diàmetre.
- D) la longitud de la instal·lació.

*Solució:* **A)** — ΔH_L ∝ 1/D⁵. Per això augmentar una mica el diàmetre redueix moltíssim les pèrdues (és la raó de passar de 45 a 70 mm en trams llargs). El parany és la **longitud**: d'aquesta, les pèrdues són **directament** proporcionals, no inversament. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-03 · 🔴 Avançat**
Una bomba dona **14 bar**. La instal·lació té **5 mànegues** amb 0,6 bar de pèrdua cadascuna i puja un desnivell de **30 m**. Quina pressió arriba a la llança?
- A) 11 bar.
- B) 8 bar.
- C) 5 bar.
- D) 9,5 bar.

*Solució:* **B)** — les mànegues estan **en sèrie**, o sigui que les pèrdues se sumen: 5 · 0,6 = 3 bar. El desnivell ascendent són 30 m = 3 bar més. Total a restar: 6 bar → 14 − 6 = **8 bar**. El distractor «11 bar» oblida el desnivell i el «5 bar» compta el desnivell com si fossin 30 m.c.a. de pèrdua addicional. *(§4.4 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-04 · ⚫ Molt difícil**
En una instal·lació de mànegues **es duplica el cabal** i, alhora, es canvien les mànegues per unes del **doble de diàmetre**, amb la mateixa longitud. Com varien les pèrdues de càrrega lineals?
- A) Es mantenen iguals.
- B) Es dupliquen.
- C) Es redueixen a una vuitena part.
- D) Es redueixen a una setzena part.

*Solució:* **C)** — les pèrdues lineals són proporcionals al **quadrat del cabal** i **inversament proporcionals a la 5a potència del diàmetre**. Doblar el cabal les multiplica per **2² = 4**; doblar el diàmetre les divideix per **2⁵ = 32**: 4 / 32 = **1/8**. Els paranys: dividir pel quadrat del diàmetre (4 / 4 = iguals); dividir pel diàmetre (4 / 2 = el doble); o tractar el cabal com a lineal (2 / 32 = 1/16). Per això augmentar una mica el diàmetre redueix molt les pèrdues. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-05 · 🔴 Avançat**
Segons el manual, quina diferència de pèrdua hi ha entre una mànega de 45 mm i una de 70 mm a 8 bar i 700 l/min?
- A) La de 45 perd gairebé 1,8 bar; la de 70, poc més de 0,2 bar.
- B) Totes dues perden el mateix, perquè el cabal és el mateix.
- C) La de 70 perd gairebé 1,8 bar; la de 45, poc més de 0,2 bar.
- D) La de 45 perd uns 0,56 bar; la de 70, uns 0,16 bar.

*Solució:* **A)** — a 8 bar i 700 l/min, una de **45 mm** perd **gairebé 1,8 bar** i una de **70 mm**, **poc més de 0,2 bar**: **entre 8 i 9 vegades menys**, perquè les pèrdues són inversament proporcionals a la 5a potència del diàmetre. Els 0,56 i 0,16 bar són l'exemple de les dues mànegues de 70 en paral·lel. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-06 · 🔴 Avançat**
Quins accessoris poden donar pèrdues singulars molt notables, segons el manual?
- A) Els trams llargs i rectes de mànega de 70 mm ben estesa pel terra.
- B) Les llances automàtiques en posició FLUSH.
- C) Una T, una vàlvula mig oberta o un plec en la mànega.
- D) Els ràcords Barcelona, per la junta de goma.

*Solució:* **C)** — les **pèrdues singulars** solen ser petites i es poden negligir, però certs accessoris en poden produir de **molt notables**: **bifurcacions en T, una vàlvula mig oberta o un escanyament/plec** en una mànega flexible. Els trams llargs i rectes donen pèrdues **lineals**. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-07 · ⚫ Molt difícil**
S'allarga una instal·lació al triple de longitud i, alhora, el cabal es redueix a la meitat. Com varien les pèrdues de càrrega?
- A) Es multipliquen per 1,5.
- B) Es multipliquen per 6.
- C) No varien gens.
- D) Per 0,75.

*Solució:* **D)** — les pèrdues són **proporcionals a la longitud** (× 3) i **al quadrat del cabal** ((½)² = × ¼): 3 × ¼ = **× 0,75**. Multiplicar per 1,5 és tractar el cabal com a lineal; per 6, multiplicar per 2 en lloc de dividir. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-08 · ⚫ Molt difícil**
Quina afirmació sobre posar dues mànegues de 70 mm en paral·lel entre dos punts és correcta, segons l'exemple del manual?
- A) Cada mànega perd 0,56 bar i entre totes dues passen 600 l/min.
- B) Cada una perd 0,16 bar i entre totes dues passen 1.200 l/min.
- C) Cada mànega perd 0,16 bar i entre totes dues passen 600 l/min.
- D) La pèrdua total és la suma: 0,32 bar per a 1.200 l/min.

*Solució:* **B)** — en **paral·lel** les pèrdues baixen dràsticament i el cabal gairebé es duplica: amb 600 l/min per mànega, **0,16 bar de pèrdua per mànega** passant **1.200 l/min en total**, davant dels **0,56 bar** d'una sola mànega. Sumar les pèrdues és el que passa en **sèrie**, no en paral·lel. *(§4.4)*

> **PAU** — ⬜ pendent · Feedback:

## Teòrics

### 6. Propietats dels líquids *(§2)*

**P13-PROP-01 · 🟢 Bàsic**
Quina és la densitat aproximada de l'aigua de mar?
- A) 1.000 kg/m³.
- B) 1.013 kg/m³.
- C) 1.025 kg/m³.
- D) 1.400 kg/m³.

*Solució:* **C)** — l'aigua de mar, amb les sals dissoltes, fa **1.025 kg/m³**, una mica més que l'aigua dolça (1.000 kg/m³ a 4 °C). El 1.400 és la densitat relativa de la mel (1,4) i el 1.013 ve del 1,013 bar de l'atmosfera. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-02 · 🟢 Bàsic**
Què li passa a la viscositat d'un **líquid** quan augmenta la temperatura?
- A) Disminueix.
- B) Augmenta.
- C) No varia.
- D) Només depèn de la densitat.

*Solució:* **A)** — en els **líquids** la viscositat **disminueix** amb la temperatura (l'oli calent flueix millor); en els **gasos** és a l'inrevés, augmenta. I no s'ha de confondre viscositat amb densitat: són independents (l'oli és molt viscós i **poc** dens). *(§2.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-03 · 🟡 Mitjà**
Per què a 3.000 m d'altitud l'aigua bull a uns 90 °C i no a 100 °C?
- A) Perquè l'aigua és menys densa en altitud.
- B) Perquè la viscositat disminueix amb l'altitud.
- C) Perquè la pressió de vapor de l'aigua augmenta amb l'altitud.
- D) Perquè la pressió ambient és menor i la pressió de vapor s'hi iguala a menys temperatura.

*Solució:* **D)** — el **punt d'ebullició** és la temperatura a la qual la pressió de vapor s'iguala a la **pressió de l'ambient**. Si l'ambient té menys pressió, l'igualem abans. El parany és «Perquè la pressió de vapor de l'aigua augmenta amb l'altitud»: la pressió de vapor depèn de la **temperatura** del líquid, no de l'altitud. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-04 · 🟡 Mitjà**
Quin efecte busquem afegint humectants i tensioactius (sabons) a l'aigua d'extinció?
- A) Augmentar la tensió superficial.
- B) Reduir la tensió superficial.
- C) Augmentar la densitat de l'aigua.
- D) Reduir la viscositat de l'aigua.

*Solució:* **B)** — **reduint** la tensió superficial l'aigua penetra més fàcilment en materials sòlids porosos i es poden formar bombolles (escumes d'extinció). *(§2.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-05 · 🔴 Avançat**
Per què a temperatura ambient l'aigua no bull, però sí que ho fa si fem el buit dins d'un recipient?
- A) Perquè en fer el buit augmenta la temperatura de l'aigua fins als 100 °C.
- B) Perquè la seva pressió de vapor és de 0,0316 bar; amb el buit per sota, bull.
- C) Perquè en fer el buit desapareix del tot la tensió superficial de l'aigua del recipient.
- D) Perquè el buit fa augmentar la densitat de l'aigua per sobre de 1.000 kg/m³.

*Solució:* **B)** — el **punt d'ebullició** és la temperatura en què la pressió de vapor iguala la de l'ambient. A temperatura ambient la **pressió de vapor de l'aigua és de només 0,0316 bar**, per això no bull; però si fem el buit **per sota de 0,0316 bar**, començarà a bullir. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-06 · 🔴 Avançat**
Què indica una densitat relativa superior a 1?
- A) Que la substància és més viscosa que l'aigua.
- B) Que la substància sura en aigua dolça, com el gasoil.
- C) Que s'enfonsa en aigua dolça, com la mel.
- D) Que la substància bull per sota dels 100 °C.

*Solució:* **C)** — la **densitat relativa** compara amb l'aigua dolça i no té unitats: **> 1 s'enfonsa** (la **mel**, ≈ 1,4) i < 1 sura (el **gasoil**, 0,85). La densitat i la viscositat són conceptes diferents. *(§2.1)*

> **PAU** — ⬜ pendent · Feedback:

### 7. Circulació i fenòmens hidrodinàmics *(§4.1 · §4.5–§4.7)*

**P13-FEN-01 · 🟢 Bàsic**
Quin tipus de circulació de fluids és el més comú a bombers?
- A) La forçada, en què el líquid és impulsat per una bomba.
- B) La lliure, en què el fluid es mou per gravetat.
- C) La lliure amb superfície lliure, com en rius i canals.
- D) Cap en concret: depèn del diàmetre de la conducció.

*Solució:* **A)** — la **circulació forçada** permet impulsar l'aigua a grans distàncies i superar desnivells, i és la més comuna en intervenció. La **lliure** es mou només per **gravetat** (un dipòsit elevat que descarrega cap a una planta baixa) i és **poc habitual** en emergències. *(§4.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-02 · 🟢 Bàsic**
Quin règim de flux és el més habitual a les instal·lacions de bombers i què implica?
- A) El laminar, amb menys pèrdues d'energia.
- B) El laminar, amb més pèrdues d'energia.
- C) El turbulent, amb més pèrdues d'energia.
- D) El turbulent, amb menys pèrdues d'energia.

*Solució:* **C)** — el **flux turbulent** es dona a velocitat elevada, amb remolins i moviment desordenat; l'energia es dissipa més ràpid i per tant hi ha **més pèrdues**. El **laminar** (capes paral·leles, sense barrejar-se, a velocitat baixa) és **poc freqüent** en sistemes de bombers. *(§4.1.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-03 · 🟢 Bàsic**
Quan un fluid passa per un estretament d'un conducte tancat (efecte Venturi), què passa?
- A) La velocitat baixa i la pressió puja.
- B) Pugen totes dues.
- C) La velocitat puja i la pressió baixa.
- D) Baixen totes dues.

*Solució:* **C)** — a l'estretament la velocitat **augmenta** (continuïtat) i la pressió estàtica **disminueix** (Bernoulli). Es pot dissenyar perquè la pressió arribi a ser negativa i produeixi **succió**: és el principi del premesclador en línia, que aspira l'escumogen. *(§4.5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-04 · 🟡 Mitjà**
Segons el teorema de Torricelli, de què depèn la velocitat de sortida d'un líquid per un forat?
- A) Només de l'alçada de columna de líquid per damunt del forat.
- B) De la mida del forat.
- C) De la densitat del líquid.
- D) Del volum total del dipòsit.

*Solució:* **A)** — la velocitat de sortida **no depèn de la mida del forat**, només de l'alçada de columna. Només aplica amb superfície lliure en contacte amb l'atmosfera i pèrdues de càrrega negligibles. *(§4.5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-05 · 🟡 Mitjà**
A la pràctica, quina alçada màxima d'aspiració es pot aconseguir amb les bombes de bombers?
- A) 10,33 m.
- B) 5 m.
- C) 15 m.
- D) 7–8 m.

*Solució:* **D)** — a la pràctica **no es pot passar de 7 o 8 metres** d'aspiració, per la suma de quatre factors: la variació de la pressió atmosfèrica, la impossibilitat de fer el **buit absolut**, la conversió d'energia en velocitat i les pèrdues de càrrega. Els **10,33 m** són el valor **teòric** a nivell del mar, que **mai** s'assoleix. *(§4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-06 · 🟡 Mitjà**
En una maniobra d'aspiració, què fa pujar realment l'aigua pel manegot?
- A) El buit, que estira l'aigua cap amunt.
- B) La pressió atmosfèrica, que empeny l'aigua.
- C) La força centrífuga del rodet, que la xucla.
- D) La tensió superficial de l'aigua.

*Solució:* **B)** — el que fem amb la bomba és crear una **depressió** dins de la conducció; qui empeny l'aigua cap amunt és la **pressió atmosfèrica** exterior. El buit no "estira" res: per això com menys pressió atmosfèrica hi ha (més altitud), menys alçada d'aspiració tenim. *(§4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-07 · 🟡 Mitjà**
Quant s'ha de trigar, aproximadament, a tancar una vàlvula de bola d'una mànega de 70 mm per evitar el cop d'ariet?
- A) 1 segon.
- B) 3 segons.
- C) Uns 8 segons.
- D) 30 segons.

*Solució:* **C)** — les **vàlvules de bola** són les perilloses (les de rosca ja triguen prou per si soles) i s'han de tancar lenta i progressivament, **uns 8 segons en mànegues de 70 mm**, i més com més gran és el cabal. *(§4.6)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-08 · 🔴 Avançat**
On és més probable que es produeixi la cavitació dins d'una bomba centrífuga?
- A) A l'entrada axial i al dors dels àleps del rodet.
- B) A la sortida tangencial del col·lector.
- C) A la voluta.
- D) Als ràcords de sortida.

*Solució:* **A)** — la cavitació apareix on la pressió és **més baixa**, i això és l'**entrada axial i el dors dels àleps del rodet**. A mesura que el fluid avança pel rodet la pressió augmenta, les bombolles de vapor **imploden** i arranquen material. Es dona sobretot en operacions d'aspiració. *(§4.7)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-09 · 🔴 Avançat**
Com s'han de tancar les vàlvules de bola d'una instal·lació?
- A) Lentament, sobretot com més gran sigui el cabal.
- B) De cop, per evitar que l'aigua es buidi de la mànega.
- C) De cop només a les de 25 mm, i lentament a les de 45 mm.
- D) Igual que les de rosca, perquè el cop d'ariet no hi afecta.

*Solució:* **A)** — les **vàlvules de bola** s'han de tancar **lenta i progressivament**, sobretot com més gran és el cabal (uns **8 segons en mànegues de 70 mm**), per evitar el **cop d'ariet**. Amb les **vàlvules de rosca** no hi ha problema perquè es triga prou a tancar-les. *(§4.6)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-10 · 🔴 Avançat**
Quin d'aquests NO és un dels usos de l'efecte Venturi que recull el manual?
- A) Els premescladors en línia que aspiren l'escumogen.
- B) Els carburadors, on l'aire accelerat aspira el combustible.
- C) Els ejectors i les bombes de buit.
- D) Les vàlvules de peu o «pinya» dels manegots.

*Solució:* **D)** — l'**efecte Venturi** s'aplica en **carburadors**, **mesuradors de cabal**, **ejectors i bombes de buit** i **premescladors en línia**. La **vàlvula de peu o «pinya»** fa de filtre i d'antiretorn; no aprofita l'efecte Venturi. *(§4.5.1 · §6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-FEN-11 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre els límits pràctics de l'aspiració:
- A) No és el buit el que estira l'aigua, sinó la pressió atmosfèrica que l'empeny.
- B) L'aigua de mar costa més de fer pujar perquè té més densitat.
- C) Amb un buit perfecte les nostres bombes poden aspirar fins a uns 10 metres.
- D) Com més alçada d'aspiració hi ha, menys cabal dona la bomba.

*Solució:* **C)** — és falsa perquè a la pràctica **no es pot arribar a més de 7 o 8 metres** d'aspiració, entre altres raons per la **impossibilitat del buit absolut** (sempre queden restes d'aire), la pressió de vapor, la conversió en velocitat i les pèrdues de càrrega. La resta és literal: **la pressió atmosfèrica empeny**, l'**aigua de mar** pesa més i **més alçada, menys cabal**. *(§4.5.3)*

> **PAU** — ⬜ pendent · Feedback:

### 8. Bombes *(§5)*

**P13-BOM-01 · 🟢 Bàsic**
Quin tipus de bomba és el més utilitzat pels bombers?
- A) Centrífuga.
- B) Volumètrica de pistó.
- C) Peristàltica.
- D) De membrana.
 
*Solució:* **A)** — les **centrífugues** són les més utilitzades: senzilles i robustes, econòmiques de fabricar i mantenir, i donen **grans cabals a pressions moderades**. Les peristàltiques i de membrana les portem al furgó de risc químic, per a líquids agressius. *(§5.1 · §5.2.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-02 · 🟡 Mitjà**
Què passa si es **tanca la sortida** d'una bomba en funcionament?
- A) Totes dues, centrífuga i volumètrica, s'aturen soles.
- B) Totes dues poden seguir funcionant sense cap problema.
- C) La centrífuga s'atura i la volumètrica segueix.
- D) La centrífuga segueix girant i escalfa l'aigua; la volumètrica necessita un by-pass.

*Solució:* **D)** — a la **centrífuga** el rodet pot seguir girant i aportant energia, però l'agitació del fluid es converteix en calor i l'escalfa. A la **volumètrica** la pressió creixeria indefinidament, així que s'atura o cal un **by-pass / vàlvula de sobrepressió**. *(§5.1 · §5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-03 · 🟡 Mitjà**
Com s'aconsegueix **més pressió** en una bomba centrífuga?
- A) Fent el rodet més ample axialment.
- B) Fent passar l'aigua de la sortida d'un rodet a l'entrada axial d'un altre.
- C) Tancant parcialment l'aspiració.
- D) Substituint el rodet tancat per un d'obert.

*Solució:* **B)** — és la **bomba de dues etapes**, repetible (**multietapa o multicel·lular**). El parany és «Fent el rodet més ample axialment»: un rodet amb més amplada axial (mateix diàmetre) dona **més cabal**, no més pressió. I el rodet obert de «Substituint el rodet tancat per un d'obert» és més barat i admet sediments, però té **pitjor** rendiment. *(§5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-04 · 🟡 Mitjà**
Què caracteritza una **turbobomba**?
- A) És una bomba volumètrica de paletes.
- B) L'acciona un motor elèctric submergit i necessita encebament.
- C) L'acciona un motor hidràulic amb aigua, és submergible i no li cal encebament.
- D) Està optimitzada per a cabals petits a molta alçada d'impulsió.

*Solució:* **C)** — la turbobomba és un cas particular de **centrífuga** accionada per un **motor hidràulic amb aigua**. En ser submergible, no li cal encebament ni la limita l'alçada d'aspiració. Les habituals són per a esgotament: **grans cabals a poca alçada** (per això «Està optimitzada per a cabals petits a molta alçada d'impulsió» és fals). La turbina motora treballa a l'inrevés del rodet: l'aigua entra per la perifèria i surt pel centre. *(§5.1.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-05 · 🟡 Mitjà**
Com és la corba característica pressió/cabal d'una bomba **centrífuga**?
- A) A més cabal, més pressió.
- B) A més cabal, menys pressió.
- C) La pressió es manté constant sigui quin sigui el cabal.
- D) El cabal es manté constant sigui quina sigui la pressió.

*Solució:* **B)** — **a més cabal, menys pressió, i viceversa**. Hi ha una corba diferent **per a cada velocitat de gir** del rodet. A cabal zero (sortides tancades) s'assoleix la pressió màxima, i en obrir una sortida la pressió comença a caure notablement. Mantenir el **cabal constant** sigui quina sigui la pressió és la corba d'una bomba **volumètrica**. *(§5.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-06 · 🟡 Mitjà**
Quina forma té la corba pressió/cabal d'una bomba **volumètrica**?
- A) La mateixa que la d'una centrífuga.
- B) Una recta horitzontal: la pressió no varia mai.
- C) Una corba descendent suau.
- D) Gairebé una recta vertical: el cabal es manté pràcticament constant sigui quina sigui la pressió.

*Solució:* **D)** — el **desplaçament positiu** fa que el cabal no depengui de la pressió. La pressió puja fins a un límit (la vàlvula de sobrepressió, o el trencament d'un component) mentre el cabal es manté, amb només una lleugera disminució a pressions molt altes per les **fuites internes**. *(§5.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-07 · 🔴 Avançat**
Què és el **punt de funcionament** d'una instal·lació?
- A) La intersecció entre la corba característica de la bomba i la corba resistent de la instal·lació.
- B) La pressió màxima que dona la bomba amb les sortides tancades.
- C) El cabal màxim que pot donar la bomba.
- D) El punt del circuit on comença la cavitació.

*Solució:* **A)** — és on el cabal i la pressió que dona la bomba s'igualen amb els que el sistema necessita: el punt de treball **real**. Compte amb la intuïció: en una instal·lació que dona 17 bar i 340 l/min, afegir 100 m de desnivell (10 bar) **no** porta a 27 bar, sinó a **22 bar i 270 l/min**, perquè amb menys cabal les pèrdues també baixen. *(§5.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-08 · 🔴 Avançat**
Què ens interessa **sobretot** d'un hidrant?
- A) La seva capacitat de proveir cabal.
- B) La pressió que dona en estàtic.
- C) La seva velocitat de gir.
- D) El diàmetre del ràcord de sortida.

*Solució:* **A)** — la pressió ja l'aconseguim amb les nostres bombes; el que l'hidrant ha d'aportar és **cabal**. *Un hidrant que doni molta pressió en estàtic no implica que sigui bo:* n'hi ha que passen de 5 bar en estàtic però, en demanar aigua, cauen en picat i no donen més de **500 l/min** (canonada petita o llarga), davant d'un altre amb menys pressió estàtica que en subministra **2.500**. La seva corba és de l'estil de la d'una centrífuga, però només n'hi ha **una** (no hi ha velocitats de gir), per això «La seva velocitat de gir» no té sentit. *(§5.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-09 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre les bombes:
- A) En una bomba centrífuga no hi ha estanquitat entre el rodet i la carcassa, i dona grans cabals a pressions moderades.
- B) En una bomba volumètrica el cabal és gairebé constant independentment de la pressió, i la seva corba P/Q és gairebé una línia vertical.
- C) La turbobomba és accionada per un motor hidràulic amb aigua i, com que és submergible, no necessita encebament.
- D) Si, amb la mateixa instal·lació, s'augmenta la velocitat de gir de la bomba centrífuga, el nou punt de funcionament té més pressió però menys cabal.

*Solució:* **D)** — la falsa és la del punt de funcionament: en augmentar la velocitat de gir (per exemple, de 2.400 a 2.800 rpm) amb la mateixa instal·lació, el punt passa de 17 bar i 340 l/min a **26 bar i 325 l/min**: augmenten **la pressió i també el cabal**. Les altres són certes: la **centrífuga** no té estanquitat entre rodet i carcassa i dona **grans cabals a pressions moderades**; la **volumètrica** manté el **cabal gairebé constant** i la seva corba és gairebé **vertical**; i la **turbobomba** la mou un **motor hidràulic** i, com que és **submergible**, no li cal **encebament**. *(§5.1 · §5.1.1 · §5.3.3 · §5.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-10 · 🔴 Avançat**
Què és una bomba de dues etapes?
- A) Una bomba amb dos rodets en paral·lel per doblar el cabal.
- B) L'aigua d'un rodet passa a l'entrada axial d'un altre: més pressió.
- C) Una bomba centrífuga accionada per un motor hidràulic d'aigua.
- D) Una bomba volumètrica amb dos pistons per suavitzar el flux polsant.

*Solució:* **B)** — si es vol **més pressió**, l'aigua que surt d'un rodet es fa passar a l'**entrada axial d'un altre**: és una **bomba de dues etapes** (i, repetint-ho, multietapa o multicel·lular). Un rodet amb més amplada axial dona **més cabal**; l'accionament hidràulic és el de la turbobomba. *(§5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-11 · 🔴 Avançat**
Quina diferència hi ha entre un rodet obert i un de tancat?
- A) L'obert és més car i eficient; el tancat, per a líquids amb sediments.
- B) L'obert és més senzill i per a sediments; el tancat, més eficient i car.
- C) L'obert dona més pressió; el tancat, més cabal a poca alçada.
- D) L'obert és propi de les bombes volumètriques; el tancat, de les centrífugues.

*Solució:* **B)** — el **rodet obert** és **més senzill i econòmic**, adequat per a **líquids amb sediments**; el **rodet tancat** és **més eficient**, amb millor rendiment, però **més car**. Tots dos són de bombes centrífugues. *(§5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-12 · 🔴 Avançat**
Què passa si es tanca la sortida d'una bomba volumètrica sense by-pass ni vàlvula de sobrepressió?
- A) El rodet continua girant i l'aigua s'escalfa per l'agitació.
- B) La bomba deixa de cebar i aspira aire.
- C) La pressió augmentaria indefinidament.
- D) El cabal baixa a zero i la pressió es manté a la de treball.

*Solució:* **C)** — a diferència de les centrífugues, les **volumètriques** fan avançar el líquid costi el que costi: si es tanca la sortida s'aturen o han de tenir un **by-pass o vàlvula de sobrepressió**, perquè si no **la pressió augmentaria infinitament**. L'escalfament per agitació és el de la **centrífuga** amb la sortida tancada. *(§5.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-13 · ⚫ Molt difícil**
Una bomba centrífuga treballa a 2.400 rpm en una instal·lació horitzontal: 17 bar i 340 l/min. Si la mateixa instal·lació ha de superar 100 m de desnivell, on s'equilibra el punt de funcionament?
- A) 27 bar i 340 l/min: la pressió puja exactament 10 bar.
- B) 27 bar i 180 l/min, el cabal que dona la bomba a 27 bar.
- C) 26 bar i 325 l/min, igual que si augmentés la velocitat de gir.
- D) 22 bar i 270 l/min.

*Solució:* **D)** — amb 100 m de desnivell (10 bar estàtics) el nou punt **no** és 10 bar per sobre: a 27 bar la bomba només dona ~180 l/min i, amb tan poc cabal, les **pèrdues disminueixen**; s'equilibra a **22 bar i 270 l/min**. Els 26 bar i 325 l/min són el resultat de pujar a 2.800 rpm sense desnivell. *(§5.3.4)*

> **PAU** — ⬜ pendent · Feedback:

### 9. Instal·lacions: mànegues, manegots i llances *(§6)*

**P13-INS-01 · 🟢 Bàsic**
Assenyala la resposta **CORRECTA** respecte al **ràcord Barcelona**:
- A) És asimètric: cal un ràcord mascle i un de femella.
- B) Necessita 2 claus de ganxo per acoblar-lo.
- C) Es pot desconnectar amb la mànega sota pressió.
- D) És simètric i sota pressió no es pot desconnectar.

*Solució:* **D)** — el **ràcord Barcelona** és **simètric** —qualsevol ràcord de la mateixa mida connecta amb un altre—, s'acobla **sense eines**, és estanc gràcies a la junta de goma i **sota pressió no es pot desconnectar**, que és precisament la seva garantia de seguretat. Les **2 claus de ganxo** són del ràcord **Storz**, el dels manegots d'aspiració. *(§6.1 · §6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-02 · 🟡 Mitjà**
Per què als manegots d'aspiració no s'hi fa servir el ràcord Barcelona?
- A) Perquè no aguantaria les pressions de treball de la bomba.
- B) Perquè no garanteix l'estanquitat amb pressions relatives **negatives.**
- C) Perquè pesa massa per a un manegot semirígid.
- D) Perquè no és simètric i costa d'acoblar.

*Solució:* **B)** — en aspiració treballem amb **depressió** (pressió relativa negativa) i el Barcelona no hi és estanc; per això s'usen els **ràcords Storz**, que necessiten 2 claus de ganxo. I per això mateix les mànegues flexibles no serveixen per aspirar: **col·lapsarien**. *(§6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-03 · 🟡 Mitjà**
Quina funció fa la **vàlvula de peu** ("pinya") a l'extrem del manegot?
- A) Regular el cabal d'entrada a la bomba.
- B) Mantenir la secció circular del manegot.
- C) Fer de filtre i de vàlvula antiretorn.
- D) Mesurar la depressió d'aspiració.

*Solució:* **C)** — fa de **filtre** (evita l'entrada d'objectes) i de **vàlvula antiretorn** (evita que es buidi la columna d'aigua i s'hagi de tornar a cebar cada cop que s'atura la bomba). El que manté la secció circular són les **espires de fil d'acer** del manegot, i qui mesura la depressió és el **manovacuòmetre**. *(§6.2 · §3.1.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-04 · 🟡 Mitjà**
Quines pressions corresponen a cada diàmetre de mànega?
- A) 25 mm → 18 bar · 45 mm → 20 bar · 70 mm → 40 bar.
- B) Les tres treballen a 20 bar.
- C) 25 mm → 40 bar de treball · 45 mm → 20 bar de prova · 70 mm → 18 bar de prova.
- D) 25 mm → 20 bar · 45 mm → 40 bar · 70 mm → 18 bar.

*Solució:* **C)** — les mànegues de **25 mm** poden anar amb bombes d'**alta pressió**, amb **40 bar de treball**; les de **45** i **70 mm** són de **baixa pressió**, amb pressió de **prova** de **20** i **18 bar** respectivament. La regla que ho fixa tot és que com més **gran** és el diàmetre, **menys** pressió admet: qualsevol combinació que posi els 40 bar al 70 mm té l'ordre invertit. *(§6.1.1 · §6.1.2 · §6.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-05 · 🟡 Mitjà**
Quina diferència hi ha entre una llança de **cabal variable** i una **selectora**?
- A) La variable permet regular el cabal i la forma del raig per separat.
- B) La variable té un únic mecanisme que canvia cabal i forma del raig alhora; la selectora els regula de manera independent.
- C) La selectora manté la pressió constant a la punta.
- D) La variable només serveix per a incendis forestals.

*Solució:* **B)** — a la de **cabal variable**, girant el capçal es modifiquen **simultàniament** el cabal i la forma. La **selectora** sol tenir **tres comandaments** independents: vàlvula de bola, capçal giratori i selector de cabal (amb una posició **FLUSH** de màxima obertura que **no és cabal de treball**, serveix per expulsar brutícia). El parany és «La selectora manté la pressió constant a la punta»: la que manté la **pressió constant a la punta** és l'**automàtica**. *(§6.3.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-06 · 🟡 Mitjà**
Quina forma de raig és la que **absorbeix més calor** de l'incendi?
- A) El con d'atac.
- B) El raig tens.
- C) La cortina de protecció.
- D) Totes tres igual.

*Solució:* **A)** — el **con d'atac** (fins a uns **50°** d'obertura) abasta més superfície que el raig tens i és la forma en què **s'absorbeix més calor**. El raig tens dona màxima distància i força d'impacte però poca àrea; la **cortina de protecció** (de 50° fins a 120°–130°) serveix per protegir de la **radiació**, no per extingir. *(§6.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-07 · 🟡 Mitjà**
A quina pressió es refereix habitualment el **cabal nominal** amb què es classifiquen les llances?
- A) A 3 bar.
- B) A 10 bar.
- C) A la pressió que doni la bomba en cada moment.
- D) A 6 bar.

*Solució:* **D)** — les llances es classifiquen pel seu cabal nominal referit habitualment a **6 bar**. Si la pressió real de treball és superior, el cabal efectiu serà **més gran** que el nominal. *(§6.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-08 · 🔴 Avançat**
Quina limitació tenen els **monitors portàtils**?
- A) Poden treballar en qualsevol angle sempre que la pressió no passi de 6 bar.
- B) Han d'anar ancorats i no poden treballar per sota d'uns 30°–35° respecte a l'horitzontal.
- C) No cal ancorar-los si el cabal és baix.
- D) Només es poden fer servir amb mànegues de 25 mm.

*Solució:* **B)** — els portàtils **han d'estar ancorats** a un punt fix o estaca abans de posar-los en servei, i el moviment vertical està limitat: per sobre dels **30°–35°** la component vertical de la reacció empeny el monitor contra el terra i el fregament evita que llisqui enrere; per sota, no. Habitualment es munten amb mànegues de **45 o 70 mm**. *(§6.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-09 · 🔴 Avançat**
En les llances d'escuma, què diferencia la **baixa** de la **mitja expansió**?
- A) La baixa incorpora més aire i genera molt més volum d'escuma.
- B) La mitja té més distància de projecció que la baixa.
- C) La baixa només es pot fer servir amb mànegues de 70 mm.
- D) La baixa incorpora poc aire, arriba més lluny i s'adhereix bé a superfícies verticals; la mitja incorpora més aire i fa molt més volum, però arriba menys lluny.

*Solució:* **D)** — per la mànega arriba l'**escumant** (aigua + escumogen) i és a la mateixa llança on s'hi afegeix l'**aire** que genera l'escuma; el **grau d'expansió** és justament la quantitat d'aire incorporada. La **baixa** en porta poca: més distància de projecció (encara que menys que amb aigua sola) i bona adherència vertical. La **mitja** en porta més: molt més volum, menys abast. Atribuir **més volum** a la baixa o **més abast** a la mitja és invertir exactament les dues característiques. ⚠️ Per obtenir escuma de qualitat cal treballar amb la **pressió d'entrada recomanada pel fabricant**, que és el que condiciona la correcta incorporació d'aire. *(§6.3.5)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-10 · 🔴 Avançat**
Assenyala la resposta **CORRECTA** respecte a les obertures de les formes de raig:
- A) El con d'atac arriba fins als 120°, i la cortina de protecció fins als 50°.
- B) El **con d'atac** s'obre fins a uns **50°**, i la **cortina de protecció** va **dels 50° als 120°–130°**.
- C) Totes dues formes comparteixen la mateixa obertura i es diferencien pel cabal.
- D) La cortina de protecció és la forma que absorbeix més calor de l'incendi.

*Solució:* **B)** — el **con d'atac** s'eixampla fins a uns **50°**: abasta més superfície però menys distància, i és **la forma en què s'absorbeix més calor** de l'incendi. La **cortina de protecció** —ventall o pantalla— és un con molt més obert, **a partir dels 50° i fins als 120°–130°**, i el seu propòsit és un altre: **protegir persones, béns o zones de la radiació** del foc. *(§6.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-11 · 🔴 Avançat**
Quin requisit tenen els **monitors portàtils** abans de posar-los en servei, i com funciona el seu sistema d'oscil·lació?
- A) Només cal connectar-los a una línia de 70 mm; l'oscil·lació és sempre manual.
- B) Cal purgar la línia; l'oscil·lació la mou un motor elèctric independent.
- C) Han d'anar **ancorats a un punt fix o estaca**, i l'oscil·lació la mou una **turbina accionada per la mateixa aigua**.
- D) Han d'anar lastrats amb sacs de sorra; l'oscil·lació es controla per ràdio.

*Solució:* **C)** — els monitors portàtils **han d'estar ancorats a un punt fix o a una estaca** abans d'entrar en servei, perquè treballen amb **grans cabals** i la reacció és massa elevada per controlar-la manualment. Alguns incorporen **sistema d'oscil·lació** —moviment continu de costat a costat entre dos límits— accionat per una **turbina moguda per la mateixa aigua**. Per això el seu moviment vertical està limitat i **no poden treballar per sota de 30°–35°** respecte de l'horitzontal. *(§6.3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-12 · ⚫ Molt difícil**
Assenyala la resposta **CORRECTA** sobre les mànegues i les llances:
- A) La mànega de 45 mm té una pressió de prova de 20 bar, i hi caben gairebé 4 litres per metre lineal.
- B) El con d'atac arriba fins a uns 50° d'obertura, i és la forma de raig amb què s'absorbeix menys calor de l'incendi.
- C) Les llances es classifiquen pel cabal nominal a 6 bar, i amb raig tens la reacció és menor que amb un con molt obert.
- D) La mànega de 25 mm té una pressió de treball de 40 bar, i la de 70 mm una pressió de prova de 18 bar.

*Solució:* **D)** — la de **25 mm** treballa a **40 bar** (bombes d'alta pressió) i la de **70 mm** té una pressió de prova de **18 bar**. Els paranys: la de 45 mm sí que té **20 bar** de prova, però els **gairebé 4 litres per metre** són de la de **70 mm**; el **con d'atac** sí que arriba a uns **50°**, però és la forma amb què s'absorbeix **més** calor; i les llances sí que es classifiquen pel **cabal nominal a 6 bar**, però la reacció és **màxima amb raig tens**, perquè tota la força va cap endavant. *(§6.1.1 · §6.1.2 · §6.1.3 · §6.3.1 · §6.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-13 · 🔴 Avançat**
Quina forma de raig fa una cortina de protecció i per a què s'utilitza?
- A) Un con de fins a 50°, per absorbir el màxim de calor.
- B) Un raig tens, per arribar lluny i remoure el combustible.
- C) Un con de 50° a 120–130°, per protegir de la radiació.
- D) Un con de 30° a 35°, per evitar que el monitor llisqui enrere.

*Solució:* **C)** — la **cortina de protecció** (ventall o pantalla) és un **con molt obert, a partir dels 50° fins a la màxima obertura (120°–130°)**, i protegeix persones, béns o zones de la **radiació** del foc. El con d'atac (fins a 50°) és el que absorbeix més calor. *(§6.3.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-14 · 🔴 Avançat**
Quins diàmetres de manegot té Bombers i amb quin ràcord es connecten?
- A) De 110 mm a les autobombes i 80 mm a les motobombes, amb ràcord Storz.
- B) De 70 mm a totes les bombes, amb ràcord Barcelona.
- C) De 110 mm a les motobombes i 80 mm a les autobombes, amb ràcord Barcelona.
- D) De 45 i 70 mm, amb ràcords Storz que no necessiten claus.

*Solució:* **A)** — els manegots són de **110 mm per a les autobombes** i de **80 mm per a les motobombes**, i porten **ràcords Storz** (calen **2 claus de ganxo**): el Barcelona no garanteix l'estanquitat amb pressions relatives negatives. *(§6.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-INS-15 · ⚫ Molt difícil**
Indica la resposta INCORRECTA sobre les mànegues de bombers:
- A) Les de 25 mm treballen fins a 40 bar i hi cap mig litre per metre.
- B) Les de 45 mm tenen pressió de prova de 20 bars i hi caben 30 litres per tram.
- C) Les de 70 mm, amb prova de 18 bars, són les més usades amb llança.
- D) Les capes 1a i 3a són impermeables, i la 2a dona la resistència a la pressió.

*Solució:* **C)** — és falsa perquè les de **70 mm** són les més utilitzades per **alimentar cisternes i monitors**; el seu pes i poca maniobrabilitat les fan **poc adequades per a línies d'atac amb llança**. La resta és literal: 25 mm a **40 bar** i **0,5 l/m**, 45 mm amb prova de **20 bars** i **30 l** per tram, i les **capes 1a i 3a** impermeables amb la **2a** resistent. *(§6.1)*

> **PAU** — ⬜ pendent · Feedback:
