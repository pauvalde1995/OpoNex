---
tema_numero: 17
bloc: 3
titol: Mecànica
font: Bases oficials 2025 (DOGC) · mecànica clàssica · coneixement tècnic
plantilla: "[[plantilla-tema]]"
estat: esborrany   # esborrany | revisat | complet
tags: [temari, bloc-3]
---

# T17 — Mecànica

> **Font:** estructura segons les **bases oficials 2025** (Màquines simples,
> palanques i politges, cargols i rosques, torns i plans inclinats). Contingut
> redactat de nou a partir de mecànica clàssica. Els factors de força de les
> politges es dedueixen per fórmula, no es transcriuen.

> [!info] Numeració oficial: T17
> El número **oficial** d'aquest tema a les bases és **T17** (algunes edicions de
> temari el numeren diferent). Mapat sempre per contingut. Vegeu [[_Índex Temari]].

## Índex

1. [[#1. Màquines simples i avantatge mecànic|Màquines simples i avantatge mecànic]]
2. [[#2. Palanques|Palanques]]
3. [[#3. Politges|Politges]]
4. [[#4. Cargols i rosques|Cargols i rosques]]
5. [[#5. Torn, pla inclinat i cargol de banc|Torn, pla inclinat i cargol de banc]]
6. [[#6. Màquines eines i engranatges|Màquines eines i engranatges]]

---

## 1. Màquines simples i avantatge mecànic

La **mecànica** estudia el moviment i el repòs dels cossos sota l'acció de les
forces. Una **màquina simple** és un dispositiu que facilita un treball aplicant
una **sola força**: pot **amplificar o reduir** la força i, sovint, **canviar-ne
la direcció**.

**Avantatge mecànic (AM)** — relació **adimensional** entre la resistència a
vèncer i la força aplicada: **AM = R / F**.

| AM | Efecte |
|---|---|
| **> 1** (favorable) | La màquina **amplifica** la força |
| **= 1** | Només canvia la direcció, no la magnitud |
| **< 1** (desfavorable) | La màquina **redueix** la força (guanya recorregut/velocitat) |

L'**AM real** sempre és inferior al **teòric** (el rendiment mai és del 100%).

Dos conceptes de rotació:
- **Moment d'una força** — **M = F · d** [N·m]; tendència d'una força a fer girar
  un cos respecte a un eix. En equilibri, moment motor i resistent són iguals i
  de sentit contrari.
- **Parell de forces** — dues forces d'igual mòdul, paral·leles i de sentit
  contrari amb rectes d'aplicació diferents (resultant nul·la, gir pur).

---

## 2. Palanques

Barra rígida que gira al voltant d'un punt fix (**fulcre**). Parts: **braç de
potència (Bp)** = distància del fulcre a la força; **braç de resistència (Br)** =
distància del fulcre a la càrrega.

**Condició d'equilibri:** **F · Bp = R · Br** → **AM = Bp / Br**. Com més llarg
el braç de potència respecte al de resistència, més favorable l'AM.

| Gènere | Posició del fulcre | AM possible | Exemples |
|---|---|---|---|
| **1r** | Fulcre **entre** F i R | > 1 o < 1 | Balança, tisores, balancí |
| **2n** | R **entre** fulcre i F | sempre ≥ 1 (favorable) | Carretó, trencanous |
| **3r** | F **entre** fulcre i R | sempre ≤ 1 (desfavorable) | Autoescala, braç humà, canya de pescar |

---

## 3. Politges

Disc acanalat (corriola) que gira sobre un eix. Dos tipus bàsics:

- **Fixa** — ancorada; **no dona AM (AM = 1)**, només **canvia el sentit** de la
  força. Equilibri: **F = R**.
- **Mòbil** — es desplaça amb la càrrega; la càrrega es reparteix en dues cordes
  → **F = R/2 (AM = 2)**. Sol combinar-se amb una fixa per estirar cap avall.

### 3.1. Politges amb cordes no paral·leles

Quan les dues cordes formen un angle **θ** entre elles, l'angle penalitza:

- **Fixa:** la força continua sent **F = R**; el que varia és la càrrega a
  l'**ancoratge**: **F_ancoratge = 2·R·cos(θ/2)** → 0°: 2R · 120°: R · 180°: 0.
- **Mòbil:** varia la força necessària: **F = R / (2·cos(θ/2))**.

Factor sobre R/2 segons l'angle (deduït de la fórmula `1/cos(θ/2)`):

| θ | 0° | 30° | 60° | 90° | 120° |
|---|---|---|---|---|---|
| Factor | 1,00 | 1,04 | **1,15** | 1,41 | 2,00 |

*(A 120° la força mòbil ja iguala R; a partir d'aquí creix ràpidament i tendeix a infinit a 180°.)*

### 3.2. Sistemes de politges

- **Simple obert** — una corda amb un extrem lliure. **AM = nombre de cordes**
  que sostenen la càrrega. Per maximitzar-lo: amb nombre **parell** de politges,
  l'extrem fix es lliga a la càrrega; amb nombre **senar**, a l'ancoratge.
- **Simple tancat** — amb sistema de retenció (**tràctel**) que tracciona.
- **Compost / polispast** — dos grups de politges (fixes a dalt, mòbils a baix).
  L'AM creix geomètricament: **AM = 2^(nº de politges mòbils)**.

| Tipus | Força | AM |
|---|---|---|
| Fixa | F = R | 1 |
| Mòbil | F = R/2 | 2 |
| Compost / polispast | segons muntatge | 2^(politges mòbils) |

**Longitud de corda:** **L = AM · d** (fer menys força implica recórrer més distància).

---

## 4. Cargols i rosques

### 4.1. Cargols

Element d'**unió desmuntable**: cilindre amb rosca helicoidal, tija i cap.

| Criteri | Tipus |
|---|---|
| Forma del cap | Cilíndric, avellanat, hexagonal, rodó |
| Funció | Cargol, pern, espàrrec, presoner, autoroscant |
| Sentit del gir | **Dextrogir** (dreta, el comú) · **levogir** (esquerra) |
| Ranura | De ranura, Allen, Phillips (estrella), pozidriv |

> La **volandera Grower** (arandela de presión) és una anella oberta i elàstica
> que evita que la unió roscada s'afluixi per vibracions.

### 4.2. Rosques

Pla inclinat enrotllat helicoïdalment. Parts: **filet**, **flanc**, **cresta**
(exterior), **vall/fons** (interior), **pas** i **avanç**.

- **Pas** — distància entre dues crestes consecutives.
- **Avanç** — distància axial recorreguda en **una volta** completa:
  **Avanç = Pas × nº de filets** (amb un sol filet, avanç = pas).

| Sistema | Àmbit | Perfil / angle |
|---|---|---|
| **Mètrica ISO** (M) | Europa | Triangle equilàter, **60°** |
| **Whitworth** (W) | Anglosaxó | Triangle isòsceles, **55°** |
| **Sellers** (NC/NF) | EUA | Triangle equilàter, **60°**, vèrtexs truncats |

Nomenclatura (ex. `M 12 × 1,5 × 50`): sistema · diàmetre exterior × pas × longitud
· norma DIN · acabat · resistència del material.

---

## 5. Torn, pla inclinat i cargol de banc

### 5.1. Torn (cabrestant)

Maneta llarga solidària a un cilindre de radi petit on s'enrotlla el cable.
**AM = Bp (llargada de maneta) / Br (radi del cilindre)**. En enrotllar-se el
cable, el radi efectiu creix i cal **més força**.

### 5.2. Pla inclinat i falca

Superfície inclinada un angle α respecte a l'horitzontal. Dona AM (menys força
que en vertical) a canvi de **més recorregut** i **fregament**:

- Component normal: **N = m·g·cos α**
- Força a vèncer (paral·lela): **F = m·g·sin α**
- Fregament: **Ff = μ·N**
- AM = **L / h** (longitud de la rampa / alçada).

### 5.3. Cargol de banc

Transforma el **gir** de la maneta en **avanç lineal** de la mordassa.

- **F · 2π·r = R · p** → **AM = 2π·r / p** (recorregut de la maneta per volta /
  pas de la rosca).

---

## 6. Màquines eines i engranatges

*(Ampliació: no consten literalment a les bases però s'han preguntat en exàmens.)*

### 6.1. Màquines eines

Donen forma a materials sòlids. Les **d'arrencada d'encenall**: **torn** (peça
gira, eina fixa; peces de revolució), **trepant** (forats), **fresadora**,
**polidora**, **rectificadora**. Altres: **premses** (tall, premsat, estirat).

Moviments de treball del **torn**: de **tall** (rotació de la peça), d'**avanç**
i de **penetració** de l'eina.

### 6.2. Engranatges

Rodes dentades que encaixen: la **motriu** arrossega la **conduïda**; la gran és
**corona**, la petita **pinyó**. Dues rodes contigües giren en **sentit oposat**;
una **roda boja** intercalada iguala els sentits d'entrada i sortida.

- **Mòdul = d_primitiu / z** (diàmetre primitiu / nombre de dents). Dues rodes
  engranen si tenen el **mateix mòdul**.
- **Relació de transmissió:** **n_e · z_e = n_s · z_s** (n = velocitat de gir,
  z = nombre de dents; e = entrada, s = sortida).
- Segons les dents: **rectes** (eixos paral·lels), **helicoïdals** (silenciosos),
  **còniques** (eixos que es tallen).

---

<!--
Per a IA: aquest tema és l'ÚNICA font de veritat per generar les seves
preguntes. Cada pregunta generada ha de citar l'apartat concret d'aquí.
Estructura basada en les bases oficials 2025; contingut redactat de nou.
-->
