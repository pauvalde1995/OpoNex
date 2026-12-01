---
tema_numero: 13
bloc: 7
titol: Electricitat. Magnituds elèctriques
font: Bases oficials 2025 (DOGC) · electrotècnia · normativa (REBT, RD 614/2001) · coneixement tècnic
plantilla: "[[plantilla-tema]]"
estat: esborrany   # esborrany | revisat | complet
tags: [temari, bloc-7]
---

# T13 — Electricitat. Magnituds elèctriques

> **Font:** estructura segons les **bases oficials 2025**. Contingut redactat de
> nou a partir d'electrotècnia bàsica i normativa pública (REBT, RD 614/2001,
> ITC-BT). Tema amb força càlcul (llei d'Ohm, potència).

## Índex

1. [[#1. Conceptes bàsics|Conceptes bàsics]]
2. [[#2. Magnituds elèctriques|Magnituds elèctriques]]
3. [[#3. Llei d'Ohm i potència|Llei d'Ohm i potència]]
4. [[#4. Tipus de circuits|Tipus de circuits]]
5. [[#5. Corrent continu, altern i trifàsic|Corrent continu, altern i trifàsic]]
6. [[#6. Seguretat amb risc elèctric|Seguretat amb risc elèctric]]
7. [[#7. Electricitat estàtica|Electricitat estàtica]]

---

## 1. Conceptes bàsics

L'**electricitat** és el fenomen associat al moviment i la interacció de
**càrregues elèctriques** (electrons). Es manifesta en els **conductors** quan
s'aplica una diferència de potencial.

- L'**electró** té càrrega elemental negativa **−1,6·10⁻¹⁹ C**; per tant **1 C =
  6,24·10¹⁸ electrons**.
- **Llei de Coulomb** — la força entre dues càrregues en repòs és proporcional al
  producte de les càrregues i **inversament proporcional al quadrat de la
  distància**.

**Materials segons la conducció:**

| Tipus | Característiques |
|---|---|
| **Conductors** | Baixa resistència; 1–3 electrons de valència (metalls) |
| **Semiconductors** | Es comporten com a conductors o aïllants segons les condicions |
| **Aïllants (dielèctrics)** | No deixen circular els electrons (plàstics, SF₆) |
| **Superconductors** | Resistència ~nul·la per sota de la temperatura crítica |

La **plata** és el material menys resistiu, seguida del **coure** (el més usat per
relació cost/conductivitat).

---

## 2. Magnituds elèctriques

| Magnitud | Definició | Unitat | Símil hidràulic |
|---|---|---|---|
| **Càrrega (Q)** | Quantitat d'electricitat; Q = I·t | coulomb (C) | aigua acumulada |
| **Intensitat (I)** | Càrrega que circula per segon | ampere (A) | cabal |
| **Tensió / voltatge (V)** | Energia per moure la càrrega entre dos punts | volt (V = J/C) | pressió |
| **Resistència (R)** | Oposició al pas del corrent | ohm (Ω) | pèrdua de càrrega |

- **Resistivitat (ρ)** — oposició intrínseca del material; la **conductivitat** és
  la seva inversa.
- **FEM (força electromotriu)** — manté la diferència de potencial; s'indueix quan
  un camp magnètic variable travessa un conductor (**llei de Faraday**). Unitat: volt.
- **Impedància (Z)** — oposició total en corrent altern (part resistiva + reactiva,
  inductiva **XL** o capacitiva **XC**).

**Aparells de mesura** (connexió clau per a l'examen):

| Magnitud | Aparell | Connexió |
|---|---|---|
| Intensitat | Amperímetre | En **sèrie** |
| Tensió | Voltímetre | En **paral·lel** |
| Resistència | Ohmímetre | Paral·lel, sense tensió |
| Potència | Wattímetre | V en paral·lel + A en sèrie |
| Diverses | Multímetre | Segons la magnitud |

---

## 3. Llei d'Ohm i potència

**Llei d'Ohm:** **V = I · R** (es compleix en conductors òhmics, relació lineal).
Si augmenta la intensitat amb la tensió constant, la resistència disminueix.

**Potència elèctrica:**

| Tipus | Fórmula | Unitat |
|---|---|---|
| **Activa (P)** | P = V·I·cos Φ (= I²·R en CC) | W / kW |
| **Reactiva (Q)** | Q = V·I·sin Φ (no fa treball útil) | VAr |
| **Aparent (S)** | S = V·I; **S² = P² + Q²** | VA |

- **Factor de potència (cos Φ)** — entre 0 i 1; com més a prop d'1, més rendiment.
- **Efecte Joule** — la calor dissipada en un conductor: **E = I²·R·t** [J]. És
  l'efecte que fa escalfar un conductor pel qual circula corrent.

---

## 4. Tipus de circuits

| Circuit | Trets |
|---|---|
| **Sèrie** | Receptors un rere l'altre; **I comuna**; **R_T = R₁ + R₂ + …**; si en falla un, s'obre tot |
| **Paral·lel** | Terminals units; **V comuna**; **1/R_T = 1/R₁ + 1/R₂ + …**; R_T menor que la R més petita; si en falla un, la resta segueix |
| **Mixt** | Combinació de sèrie i paral·lel |
| **Curtcircuit** | Unió sense resistència → R → 0, **I → ∞** |

---

## 5. Corrent continu, altern i trifàsic

| | Continu (CC) | Altern (CA) |
|---|---|---|
| Sentit dels electrons | Sempre el mateix | Cíclic (sinusoïdal) |
| Generació | Piles, cèl·lules fotovoltaiques, dinamo | Alternadors (centrals) |
| Transport | Poc rendible | La forma habitual de transport |
| Perillositat | Menys | **Més** (interfereix amb el ritme cardíac) |

- **Freqüència** — cicles per segon (**Hz**). A **Espanya/Europa: 50 Hz** →
  període de **20 ms**.
- **Trifàsic** — 3 fases desfasades **120°** (L1, L2, L3). Tensions habituals:
  **400 V** entre fases i **230 V** fase-neutre. Si falla una fase, les altres dues
  mantenen el subministrament. S'usa en indústria i grans consums, i permet
  **repartir el consum** entre fases per equilibrar la línia.
- **Generador** — converteix energia mecànica en elèctrica (alternador → CA;
  dinamo → CC); velocitat **n = 60·f / p** (p = parells de pols).

---

## 6. Seguretat amb risc elèctric

El **xoc elèctric** pot provocar **tetanització** (contracció que impedeix
deixar anar), **fibril·lació ventricular** (sovint mortal), asfíxia, cremades i
caigudes.

**Factors de perillositat:** intensitat, temps de contacte, tensió, **resistència
del cos** (la humitat la redueix), **recorregut** del corrent (els que travessen
el cor són els pitjors) i **freqüència** (50 Hz és més perillós que el CC).

**Efectes segons la intensitat (50–60 Hz):**

| Intensitat | Efecte |
|---|---|
| 1–15 mA | Formigueig → tetanització |
| 15–25 mA | Irregularitats cardíaques |
| 25–50 mA | Fibril·lació; problemes respiratoris |
| > 50 mA | Fibril·lació + cremades |

> L'**interruptor diferencial** talla el circuit davant una fuita de fins a **30 mA**
> (intensitat diferencial-residual màxima en habitatge, **REBT ITC-BT-25**), gràcies a la
> posada a terra. El detall del dispositiu, a
> [[T27_Installacions_electriques|T27 §6]].

**Contacte directe / indirecte (ITC-BT-24):**
- **Directe** — contacte amb parts **actives** en tensió (ex.: un cable pelat).
- **Indirecte** — contacte amb una massa posada en tensió per **fallada
  d'aïllament** (ex.: la carcassa metàl·lica d'un aparell).

> [!warning] El diferencial NO ho protegeix tot
> Si el corrent entra per la fase i **torna sencer pel neutre** —perquè estem aïllats de
> terra— el balanç del diferencial és **zero** i **no dispara**. Vegeu
> [[T27_Installacions_electriques|T27 §8.3]] (`81/19.1#63`).

**Molt baixa tensió (REBT, ITC-BT-36):** els sistemes **MBTS/MBTP** treballen a
**≤ 50 V** en corrent altern i **≤ 75 V** en corrent continu.
**Tensió de contacte límit:** **24 V** en locals humits o conductors · **50 V** en la resta.

> El **catàleg complet de les 52 ITC-BT**, amb el seu títol oficial i on es fa servir cada
> una, és a [[T27_Installacions_electriques|T27 §10]].

**Les 5 regles d'or** (treball sense tensió — RD 614/2001):
1. **Desconnectar** totes les fonts (tall visible).
2. **Prevenir la realimentació** (bloquejar els elements de tall).
3. **Verificar l'absència de tensió**.
4. **Posar a terra i en curtcircuit** les fonts.
5. **Protegir i senyalitzar** la zona de treball.

---

## 7. Electricitat estàtica

Acumulació de càrregues a la superfície d'un material que, en contacte amb un
conductor, es descarrega en forma d'**espurna**. Es genera per **fricció**
(conducció) o per **inducció** (apropament a un cos carregat).

**Prevenció:** roba i calçat antiestàtic, **humitat ambiental > 60%**, posada a
terra i connexió equipotencial, sòls dissipadors. És un **risc d'ignició** en
atmosferes inflamables.

---

<!--
Per a IA: aquest tema és l'ÚNICA font de veritat per generar les seves
preguntes. Cada pregunta generada ha de citar l'apartat concret d'aquí.
Estructura basada en les bases oficials 2025; contingut redactat de nou.
Frontera: la MAGNITUD i el FENOMEN, aquí; la INSTAL·LACIÓ i els DISPOSITIUS, a T27.

REGISTRE DE CANVIS
2026-07-10 · §6 ancorat al text consolidat del REBT (`00_Raw/Annexos/REBT.pdf`, edició BOE
  03/09/2025): la sensibilitat de l'ID és la «intensitat diferencial-residual màxima» de
  30 mA (ITC-BT-25) · MBTS/MBTP ≤ 50 V CA i ≤ 75 V CC (ITC-BT-36) · tensió de contacte
  límit 24 V / 50 V. Afegit l'avís que el diferencial NO dispara si el corrent torna
  sencer pel neutre, amb enllaç a T27 §8.3.
PENDENT: aquesta nota encara no té la secció `## N. Vocabulari` (convenció del 10/07/26).
-->
