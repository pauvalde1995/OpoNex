---
tema_numero: 8
bloc: 3
titol: Física
font: Bases oficials 2025 (DOGC) · Sistema Internacional (CGPM/BIPM) · coneixement tècnic
plantilla: "[[plantilla-tema]]"
estat: esborrany   # esborrany | revisat | complet
tags: [temari, bloc-3]
---

# T08 — Física

> **Font:** estructura segons les **bases oficials 2025**. Contingut redactat de
> nou a partir de coneixement tècnic i definicions estàndard del **Sistema
> Internacional (SI)**. Tema de resolució numèrica: ~40% de les preguntes
> oficials porten càlcul, per això s'inclouen fórmules i exemples resolts.

## Índex

1. [[#1. Sistema internacional de mesures|Sistema internacional de mesures]]
2. [[#2. Cinemàtica|Cinemàtica]]
3. [[#3. Dinàmica: lleis de Newton|Dinàmica: lleis de Newton]]
4. [[#4. Força i pes|Força i pes]]
5. [[#5. Vectors|Vectors]]
6. [[#6. Moment d'una força|Moment d'una força]]
7. [[#7. Acció i reacció|Acció i reacció]]
8. [[#8. Treball, potència i energia|Treball, potència i energia]]
9. [[#9. Energia cinètica i potencial|Energia cinètica i potencial]]
10. [[#10. Conservació de l'energia|Conservació de l'energia]]
11. [[#11. Annex: unitats derivades del SI|Annex: unitats derivades del SI]]

---

## 1. Sistema internacional de mesures

Un **sistema d'unitats** assigna a cada magnitud una única unitat de referència.
L'estàndard mundial és el **Sistema Internacional (SI)**, hereu del sistema
mètric decimal i construït sobre la base **MKS** (metre, quilogram, segon).

### 1.1. Magnitud física

Una **magnitud** és tota propietat que es pot quantificar mesurant-la o
calculant-la. Segons com queden definides:

| Tipus | Queda definida amb | Exemples |
|---|---|---|
| **Escalar** | Un valor numèric + la unitat | Massa, temps, temperatura, energia |
| **Vectorial** | Valor + **direcció + sentit** | Velocitat, acceleració, força, pes |
| **Tensorial** | Un conjunt de valors que depenen del sistema de coordenades | Tensió mecànica, camp electromagnètic |

### 1.2. Magnituds fonamentals del SI

El SI defineix **7 magnituds fonamentals**, cadascuna amb la seva unitat bàsica;
totes les altres unitats en deriven.

| Magnitud | Unitat | Símbol |
|---|---|---|
| Longitud | metre | m |
| Massa | quilogram | kg |
| Temps | segon | s |
| Corrent elèctric | ampere | A |
| Temperatura | kelvin | K |
| Intensitat lluminosa | **candela** | cd |
| Quantitat de substància | mol | mol |

> Distinció útil de cara a l'examen: el **corrent elèctric** és fonamental
> (**ampere**), però la **càrrega** o "quantitat d'electricitat" és derivada
> (**coulomb**); l'**activitat radioactiva** és derivada (**becquerel**).

### 1.3. Prefixos (múltiples i submúltiples)

| Múltiple | Símb. | Factor | Submúltiple | Símb. | Factor |
|---|---|---|---|---|---|
| Tera | T | 10¹² | Deci | d | 10⁻¹ |
| Giga | G | 10⁹ | Centi | c | 10⁻² |
| Mega | M | 10⁶ | Mili | m | 10⁻³ |
| Kilo | k | 10³ | Micro | μ | 10⁻⁶ |
| Hecto | h | 10² | Nano | n | 10⁻⁹ |
| Deca | da | 10¹ | Pico | p | 10⁻¹² |

*(Escala completa fins a Exa 10¹⁸ i Atto 10⁻¹⁸.)*

### 1.4. Factors de conversió

Es multiplica la dada per fraccions equivalents a 1 fins arribar a la unitat
demanada. Exemple: **144 km/h → m/s**

`144 (km/h) · (1000 m / 1 km) · (1 h / 3600 s) = 40 m/s`

---

## 2. Cinemàtica

Estudia el **moviment** sense atendre'n les causes (forces, massa).

- **Desplaçament:** Δx = x_f − x_i **[m]**
- **Velocitat mitjana:** v = Δx / Δt **[m/s]**
- **Acceleració:** a = Δv / Δt **[m/s²]** — indica **com varia la velocitat** amb el temps.
- **Moviment uniformement accelerat:** x = x₀ + v₀t + ½at² · v = v₀ + at

| Moviment | Velocitat | Acceleració |
|---|---|---|
| Rectilini uniforme (**MRU**) | Constant | **0** |
| Rectilini uniformement accelerat (**MRUA**) | Variable | Constant |

**Tir parabòlic:** l'eix horitzontal és MRU i el vertical MRUA amb a = g.
L'**abast màxim** s'obté amb un angle de sortida de **45°**.

---

## 3. Dinàmica: lleis de Newton

La dinàmica explica **per què** es mou un cos, mitjançant les tres lleis de Newton:

| Llei | Nom | Expressió | Idea |
|---|---|---|---|
| **1a** | Inèrcia | ΣF = 0 | Sense força neta, el cos manté el seu estat de repòs o moviment |
| **2a** | Fonamental | **ΣF = m·a** | L'acceleració és proporcional a la força i inversa a la massa |
| **3a** | Acció-reacció | F₁₂ = −F₂₁ | Les forces apareixen en parells iguals i oposats |

---

## 4. Força i pes

- **Força** — causa capaç de modificar l'estat de moviment d'un cos o de
  deformar-lo. Magnitud **vectorial**; unitat el **newton (N)**. Per la 2a llei:
  **F = m·a**, on 1 N = 1 kg·m/s².
- **Massa** — quantitat de matèria; unitat **kg**; **invariable**.
- **Pes** — força amb què la gravetat atrau la massa; unitat **N**; **depèn de g**.
  **P = m·g** → 1 kg · 9,81 m/s² = **9,81 N**.

No confondre massa (kg, constant) amb pes (N, varia amb la gravetat).

---

## 5. Vectors

Un **vector** és un segment orientat definit per quatre elements:

- **Mòdul** — longitud o valor numèric.
- **Direcció** — la recta que el conté.
- **Sentit** — cap a on apunta.
- **Punt d'aplicació** — el seu origen.

Suma i resta gràfiques: **mètode del paral·lelogram** i **mètode del cap i cua**.

**Descomposició** (assimilant el vector a la hipotenusa d'un triangle rectangle):

- Component **oposada** a l'angle: mòdul · **sin α**
- Component **contigua** a l'angle: mòdul · **cos α**

| Raó | Quocient |
|---|---|
| sin α | catet oposat / hipotenusa |
| cos α | catet adjacent / hipotenusa |
| tg α | catet oposat / catet adjacent |

---

## 6. Moment d'una força

**Moment (o torque)** és l'efecte de gir que produeix una força aplicada a
distància d'un punt (eix), quan la seva direcció no passa per aquest punt.

- **M = F · d** (força × braç). Unitat SI: **newton metre (N·m)**.
- És una magnitud vectorial (producte vectorial de la distància per la força).

---

## 7. Acció i reacció

Concreció de la **3a llei de Newton**: com que les forces són fruit de la
interacció entre cossos, sempre es presenten **per parells**.

- A tota **acció** li correspon una **reacció** d'igual mòdul i sentit contrari
  (**F_acció = −F_reacció**), aplicades sobre cossos diferents.

---

## 8. Treball, potència i energia

### 8.1. Treball

Energia transferida a un cos en aplicar-li una força al llarg d'un desplaçament:

**W = F · Δx · cos σ** **[J]**, on σ és l'angle entre la força i el moviment.

| Força vs. moviment | σ | cos σ | Treball |
|---|---|---|---|
| Mateix sentit | 0° | 1 | Màxim (W = F·Δx) |
| Perpendicular | 90° | 0 | Nul (W = 0) |
| Sentit contrari (fregament) | 180° | −1 | Negatiu |

### 8.2. Potència

Treball (energia) per unitat de temps: **P = W / t** **[W = J/s]**.

| Unitat | Equivalència |
|---|---|
| Watt (SI) | 1 W = 1 J/s |
| Cavall de vapor (CV) | 1 CV ≈ 736 W |
| Horsepower (HP) | 1 HP ≈ 746 W |

> El **kWh** no és potència sinó **energia** (potència × temps): 1 kWh = 3,6 MJ.

### 8.3. Energia

Capacitat d'un cos per fer treball; unitat **joule [J]**. L'**energia mecànica**
és la suma de la cinètica i la potencial: **E_m = E_c + E_p**.

---

## 9. Energia cinètica i potencial

### 9.1. Energia cinètica

Energia associada al **moviment**: **E_c = ½ · m · v²** [J].

**Teorema de les forces vives:** el treball de la força resultant és igual a la
variació d'energia cinètica → W = ΔE_c.

### 9.2. Energia potencial

Energia **emmagatzemada** segons la posició dins un camp de forces:

| Tipus | Fórmula | Notes |
|---|---|---|
| Gravitatòria | E_p = m·g·h | depèn de l'alçada h |
| Elàstica | E_p = ½·k·x² | k = constant del ressort |
| Elèctrica | E_p = k·Q·q / r | k ≈ 9·10⁹ N·m²/C² |

---

## 10. Conservació de l'energia

**Principi:** l'energia no es crea ni es destrueix, només es transforma.

Amb **forces conservatives** (sense fregament) l'energia mecànica es manté:

- E_c(A) + E_p(A) = E_c(B) + E_p(B)
- ½·m·v²_A + m·g·h_A = ½·m·v²_B + m·g·h_B

És la base de problemes de rampes i caigudes lliures sense fregament: tota
l'energia potencial inicial es converteix en cinètica.

---

## 11. Annex: unitats derivades del SI

| Magnitud | Unitat | Símbol | En unitats bàsiques |
|---|---|---|---|
| Freqüència | hertz | Hz | s⁻¹ |
| Força | newton | N | kg·m·s⁻² |
| Pressió | pascal | Pa | kg·m⁻¹·s⁻² |
| Treball / energia | joule | J | kg·m²·s⁻² |
| Potència | watt | W | kg·m²·s⁻³ |
| Càrrega elèctrica | coulomb | C | A·s |
| Potencial elèctric | volt | V | kg·m²·s⁻³·A⁻¹ |
| Resistència elèctrica | ohm | Ω | kg·m²·s⁻³·A⁻² |
| Activitat radioactiva | becquerel | Bq | s⁻¹ |
| Flux lluminós | lumen | lm | cd |
| Il·luminació | lux | lx | m⁻²·cd |

**Unitats de pressió** (útils per comparar): 1 bar = 100.000 Pa · 1 atm ≈
101.325 Pa ≈ 1,013 bar · 1 mmHg ≈ 133 Pa. El **bar** i l'**atm** són molt més
grans que el **pascal**.


---

<!--
Per a IA: aquest tema és l'ÚNICA font de veritat per generar les seves
preguntes. Cada pregunta generada ha de citar l'apartat concret d'aquí.
Estructura basada en les bases oficials 2025; contingut redactat de nou.
-->

