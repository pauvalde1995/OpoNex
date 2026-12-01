---
tema: 13
nom: Hidràulica i bombes
temari: "[[T13_Hidraulica_i_bombes]]"
estat: esborrany
voltes: 3
preguntes: 55
ultima_volta: "21/11/2026"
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
> ### 🔁 Historial de voltes
>
> | Volta | Data | Noves | Acumulat |
> |---|---|---|---|
> | **1a** | 02/08/2026 | 48 | 48 |
> | **2a** | 10/10/2026 | +2 | 50 |
> | **3a · ⚫** | 21/11/2026 | +5 | **55** |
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

*Solució:* **B)** — P = F / S = 300 / 0,5 = 600 Pa. El distractor A) és l'error típic de **multiplicar** en comptes de dividir (300 · 0,5 = 150). *(§3.1)*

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

*Solució:* **C)** — cal fer servir la densitat de l'**aigua de mar (1.025 kg/m³)**, no la de l'aigua dolça: P = 1.025 · 9,8 · 20 = 200.900 Pa ≈ **2,01 bar**. El distractor B) és exactament el resultat d'usar 1.000 kg/m³. *(§3.2 · §2.1)*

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

*Solució:* **B)** — principi d'Arquimedes: E = ρ · g · V = 1.000 · 9,8 · 0,2 = **1.960 N**. El distractor D) és quedar-se a la **massa** d'aigua desplaçada (200 kg) sense multiplicar per g. Fixa't que **no** intervé la densitat de l'objecte: l'empenta només depèn del fluid i del volum desplaçat. *(§3.4)*

> **PAU** — ⬜ pendent · Feedback:

**P13-HST-05 · ⚫ Molt difícil**
Un bomber bussejador treballa a **20 m de profunditat** en un embassament d'aigua dolça. Quina pressió **relativa** suporta i quina pressió **absoluta**? (ρ = 1.000 kg/m³, g = 9,8 m/s², pressió atmosfèrica = 1,013 bar.)
- A) Uns 1,96 bar de pressió relativa i uns 2,97 bar de pressió absoluta.
- B) Uns 2,97 bar de pressió relativa i uns 1,96 bar de pressió absoluta.
- C) Uns 1,96 bar de pressió relativa i uns 0,95 bar de pressió absoluta.
- D) Uns 0,196 bar de pressió relativa i uns 1,21 bar de pressió absoluta.

*Solució:* **A)** — per la **llei de Stevin**, la pressió relativa és `P = ρ · g · h` = 1.000 · 9,8 · 20 = 196.000 Pa ≈ **1,96 bar**. L'**absoluta** és la relativa **més** l'atmosfèrica: 1,96 + 1,013 ≈ **2,97 bar**. Els paranys: intercanviar-les (l'absoluta sempre és la més gran, perquè es mesura des del buit); **restar** l'atmosfèrica en lloc de sumar-la (0,95 bar); o equivocar-se en un factor 10 en passar de pascals a bar (1 bar = 100.000 Pa). *(§3.1.1 · §3.1.3 · §3.2)*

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

*Solució:* **A)** — una mànega de 70 mm de 20 m conté **77 L** (gairebé 4 L per metre lineal): 77 · 4 = **308 L**. El distractor B) són 4 mànegues de **45 mm** (30 L cada una) i el D), de **25 mm** (10 L cada una). *(§6.1.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-CAB-05 · ⚫ Molt difícil**
Per una conducció circula aigua a **2 m/s**. En un tram, la conducció s'estreny fins a la **meitat del diàmetre**. Què passa a l'estretor?
- A) La velocitat puja a 4 m/s, la pressió dinàmica és d'uns 0,08 bar i la pressió estàtica augmenta.
- B) La velocitat puja a 8 m/s, la pressió dinàmica és d'uns 0,32 bar i la pressió estàtica disminueix.
- C) La velocitat puja a 8 m/s, la pressió dinàmica és d'uns 0,32 bar i la pressió estàtica augmenta.
- D) La velocitat puja a 4 m/s, la pressió dinàmica és d'uns 0,08 bar i la pressió estàtica disminueix.

*Solució:* **B)** — la secció depèn del **quadrat del diàmetre**: a la meitat de diàmetre, la secció és **una quarta part**, i per **continuïtat** (`S₁·v₁ = S₂·v₂`) la velocitat es multiplica per 4: **8 m/s**. La pressió dinàmica és `½·ρ·v²` = 500 · 64 = 32.000 Pa = **0,32 bar**. I per **Bernoulli** (efecte **Venturi**), el que guanya la pressió dinàmica ho perd l'**estàtica**, que **disminueix**. Els paranys: fer la velocitat proporcional al diàmetre i no a la secció (4 m/s → 0,08 bar), i creure que en estrènyer-se la conducció la pressió estàtica puja. *(§4.2.2 · §4.3 · §4.5.1)*

> **PAU** — ⬜ pendent · Feedback:

### 4. Bernoulli i energia del fluid *(§4.3)*

**P13-BER-01 · 🟡 Mitjà**
Quina és la pressió dinàmica de l'aigua que circula a 10 m/s? (ρ = 1.000 kg/m³)
- A) 0,18 bar.
- B) 0,5 bar.
- C) 1,125 bar.
- D) 5 bar.

*Solució:* **B)** — P_din = ½·ρ·v² = 500 · 10² = 50.000 Pa = **0,5 bar**. Amb ρ = 1.000 la fórmula queda simplement `500 · v²`. Els distractors A) i C) són els valors de 6 m/s i 15 m/s de la taula del temari. *(§4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BER-02 · 🔴 Avançat**
Una llança situada **40 m per damunt** de la bomba necessita 6 bar a la punta. Quina pressió mínima ha de donar la bomba, menyspreant les pèrdues de càrrega?
- A) 6 bar.
- B) 4 bar.
- C) 10 bar.
- D) 46 bar.

*Solució:* **C)** — el desnivell es paga a raó d'**1 bar per cada 10 m**: 40 m = 4 bar de pressió potencial a vèncer. Sumats als 6 bar que demana la llança → **10 bar**. El distractor D) és sumar els metres als bars sense convertir. *(§4.3)*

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

*Solució:* **B)** — les mànegues estan **en sèrie**, o sigui que les pèrdues se sumen: 5 · 0,6 = 3 bar. El desnivell ascendent són 30 m = 3 bar més. Total a restar: 6 bar → 14 − 6 = **8 bar**. El distractor A) oblida el desnivell i el C) compta el desnivell com si fossin 30 m.c.a. de pèrdua addicional. *(§4.4 · §4.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PDC-04 · ⚫ Molt difícil**
En una instal·lació de mànegues **es duplica el cabal** i, alhora, es canvien les mànegues per unes del **doble de diàmetre**, amb la mateixa longitud. Com varien les pèrdues de càrrega lineals?
- A) Es mantenen iguals.
- B) Es dupliquen.
- C) Es redueixen a una vuitena part.
- D) Es redueixen a una setzena part.

*Solució:* **C)** — les pèrdues lineals són proporcionals al **quadrat del cabal** i **inversament proporcionals a la 5a potència del diàmetre**. Doblar el cabal les multiplica per **2² = 4**; doblar el diàmetre les divideix per **2⁵ = 32**: 4 / 32 = **1/8**. Els paranys: dividir pel quadrat del diàmetre (4 / 4 = iguals); dividir pel diàmetre (4 / 2 = el doble); o tractar el cabal com a lineal (2 / 32 = 1/16). Per això augmentar una mica el diàmetre redueix molt les pèrdues. *(§4.4)*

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

*Solució:* **D)** — el **punt d'ebullició** és la temperatura a la qual la pressió de vapor s'iguala a la **pressió de l'ambient**. Si l'ambient té menys pressió, l'igualem abans. El parany és C): la pressió de vapor depèn de la **temperatura** del líquid, no de l'altitud. *(§2.3)*

> **PAU** — ⬜ pendent · Feedback:

**P13-PROP-04 · 🟡 Mitjà**
Quin efecte busquem afegint humectants i tensioactius (sabons) a l'aigua d'extinció?
- A) Augmentar la tensió superficial.
- B) Reduir la tensió superficial.
- C) Augmentar la densitat de l'aigua.
- D) Reduir la viscositat de l'aigua.

*Solució:* **B)** — **reduint** la tensió superficial l'aigua penetra més fàcilment en materials sòlids porosos i es poden formar bombolles (escumes d'extinció). *(§2.4)*

> **PAU** — ⬜ pendent · Feedback:

### 7. Circulació i fenòmens hidrodinàmics *(§4.1 · §4.5–§4.7)*

**P13-FEN-01 · 🟢 Bàsic**
Quin tipus de circulació de fluids és el més comú a bombers?
- A) La forçada, en què el líquid és impulsat per una bomba.
- B) La lliure, en què el fluid es mou per gravetat.
- C) La lliure amb superfície lliure, com en rius i canals.
- D) Cap de les dues: depèn del diàmetre de la conducció.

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

*Solució:* **B)** — és la **bomba de dues etapes**, repetible (**multietapa o multicel·lular**). El parany és A): un rodet amb més amplada axial (mateix diàmetre) dona **més cabal**, no més pressió. I el rodet obert de D) és més barat i admet sediments, però té **pitjor** rendiment. *(§5.1)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-04 · 🟡 Mitjà**
Què caracteritza una **turbobomba**?
- A) És una bomba volumètrica de paletes.
- B) L'acciona un motor elèctric submergit i necessita encebament.
- C) L'acciona un motor hidràulic amb aigua, és submergible i no li cal encebament.
- D) Està optimitzada per a cabals petits a molta alçada d'impulsió.

*Solució:* **C)** — la turbobomba és un cas particular de **centrífuga** accionada per un **motor hidràulic amb aigua**. En ser submergible, no li cal encebament ni la limita l'alçada d'aspiració. Les habituals són per a esgotament: **grans cabals a poca alçada** (per això D) és fals). La turbina motora treballa a l'inrevés del rodet: l'aigua entra per la perifèria i surt pel centre. *(§5.1.1)*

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

*Solució:* **A)** — la pressió ja l'aconseguim amb les nostres bombes; el que l'hidrant ha d'aportar és **cabal**. *Un hidrant que doni molta pressió en estàtic no implica que sigui bo:* n'hi ha que passen de 5 bar en estàtic però, en demanar aigua, cauen en picat i no donen més de **500 l/min** (canonada petita o llarga), davant d'un altre amb menys pressió estàtica que en subministra **2.500**. La seva corba és de l'estil de la d'una centrífuga, però només n'hi ha **una** (no hi ha velocitats de gir), per això C) no té sentit. *(§5.3.2)*

> **PAU** — ⬜ pendent · Feedback:

**P13-BOM-09 · ⚫ Molt difícil**
Indica la resposta **INCORRECTA** sobre les bombes:
- A) En una bomba centrífuga no hi ha estanquitat entre el rodet i la carcassa, i dona grans cabals a pressions moderades.
- B) En una bomba volumètrica el cabal és gairebé constant independentment de la pressió, i la seva corba P/Q és gairebé una línia vertical.
- C) La turbobomba és accionada per un motor hidràulic amb aigua i, com que és submergible, no necessita encebament.
- D) Si, amb la mateixa instal·lació, s'augmenta la velocitat de gir de la bomba centrífuga, el nou punt de funcionament té més pressió però menys cabal.

*Solució:* **D)** — la falsa és la del punt de funcionament: en augmentar la velocitat de gir (per exemple, de 2.400 a 2.800 rpm) amb la mateixa instal·lació, el punt passa de 17 bar i 340 l/min a **26 bar i 325 l/min**: augmenten **la pressió i també el cabal**. Les altres són certes: la **centrífuga** no té estanquitat entre rodet i carcassa i dona **grans cabals a pressions moderades**; la **volumètrica** manté el **cabal gairebé constant** i la seva corba és gairebé **vertical**; i la **turbobomba** la mou un **motor hidràulic** i, com que és **submergible**, no li cal **encebament**. *(§5.1 · §5.1.1 · §5.3.3 · §5.3.4)*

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

*Solució:* **B)** — a la de **cabal variable**, girant el capçal es modifiquen **simultàniament** el cabal i la forma. La **selectora** sol tenir **tres comandaments** independents: vàlvula de bola, capçal giratori i selector de cabal (amb una posició **FLUSH** de màxima obertura que **no és cabal de treball**, serveix per expulsar brutícia). El parany és C): la que manté la **pressió constant a la punta** és l'**automàtica**. *(§6.3.3)*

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
