---
tema_numero: 28
bloc: 8
titol: Gasos (instal·lacions de gas)
font: Òptim 2023 (Ed. 3)
font_pdf: "[[T28.pdf]]"
plantilla: "[[plantilla-tema]]"
estat: esborrany   # esborrany | revisat | complet
tags: [temari, bloc-8]
---

# T28 — Gasos (instal·lacions de gas)

> **Font:** `[[T28.pdf]]` (Temari Bombers Generalitat, Òptim 2023). Notes
> redactades per apartats amb la numeració oficial del temari, per citar la
> font exacta en generar preguntes.

> [!note] Abast de la nota
> La **taula completa de distàncies de seguretat dels dipòsits de GLP** (categories
> A-1 a A-2000, E-1 a E-500) es resumeix amb les regles i files clau; per al
> detall consultar `[[T28.pdf]]` p. 9.

## Índex

1. [[#1. Els gasos|Els gasos]]
    - 1.1. Definicions (densitat relativa, poder calorífic)
    - 1.2. Lleis dels gasos
    - 1.3. Gasos combustibles (índex de Wobbe, famílies)
    - 1.4. Odorant
2. [[#2. Xarxes i distribució|Xarxes i distribució]]
    - 2.1. GLP
    - 2.2. Gas natural (transport, ERM, distribució)
    - 2.3. Canalitzacions segons MOP
    - 2.4. Escomesa
3. [[#3. Instal·lacions receptores (IR)|Instal·lacions receptores]]
    - 3.1. Parts (EI, IRC, IRI) i claus
    - 3.2. Conjunts de regulació i comptadors
    - 3.3. Canonades
4. [[#4. Aparells de gas|Aparells de gas]]

---

## 1. Els gasos

Normativa: **Reglament tècnic de distribució i utilització de combustibles
gasosos** (**RD 919/2006**). El gas no té forma ni volum propi.

**Característiques:** compressibilitat, difusibilitat, dilatació, contracció,
**asfíxia** (gas > 40% en espai tancat → O₂ incompatible amb la vida), toxicitat,
fluïdesa.

### 1.1. Densitat relativa i poder calorífic
- **Densitat relativa (ρ)** — quocient de densitats (referència: **aire a 0 °C i 1
  atm**). **ρ > 1** → més dens que l'aire → **baixa**; **ρ < 1** → **puja**. Aire ≈
  **29 g/mol**.
- **Poder calorífic:** **PCS** (calor total de la combustió) i **PCI** (la
  realment aprofitable, resta la calor per mantenir en vapor l'aigua). Relació
  **PCI/PCS ≈ 0,9** (gas natural, butà, propà). Les calderes de **condensació**
  aprofiten aquesta calor.

### 1.2. Lleis dels gasos
Repàs (vegeu [[T11_Quimica]]): **Boyle-Mariotte** (T ct: P·V=k), **Charles** (P ct:
V/T=k), **Gay-Lussac** (V ct: P/T=k), **Avogadro** (V=k·n), **gasos ideals**
(P·V=n·R·T, R=0,082 atm·L/mol·K).

### 1.3. Gasos combustibles (inflamables)
- **Índex de Wobbe** — relació entre el **poder calorífic per unitat de volum** i
  l'**arrel quadrada de la densitat relativa** respecte a l'aire. Superior (PCS,
  el més habitual) o inferior (PCI).
- **Famílies** (UNE-EN 437, per l'Índex de Wobbe superior Ws) — els de la mateixa
  família són **intercanviables** sense adaptar els cremadors:

  | Família | Ws (MJ/m³) | Gasos |
  |---|---|---|
  | **1a** | 22,4–24,8 | Gas manufacturat, de coqueria |
  | **2a** | 39,1–54,7 | **Gas natural**, aire propanat |
  | **3a** | 72,9–87,3 | **GLP** (propà i butà) |

  > Un aparell de **GLP (3a família)** s'ha d'**adaptar** per funcionar amb **gas
  > natural (2a família)**.

Propietats dels gasos principals:

| Gas | Densitat relativa | Pes molecular | Tª crítica |
|---|---|---|---|
| **Gas natural** (metà 75–95%) | 0,6 | 18,2 g/mol | −82,5 °C |
| **Butà** (C₄H₁₀) | **1,96** | 58 g/mol | 152 °C |
| **Propà** (C₃H₈) | **1,52** | 44 g/mol | 94 °C |

### 1.4. Odorant
Substància que s'afegeix als gasos **inodors** per identificar-los. El gas natural
s'ha de detectar per l'olor quan la concentració **no superi el 20% del límit
inferior d'explosivitat**. Ex: **etil mercaptà (EtSH)**, THT.

---

## 2. Xarxes i distribució

### 2.1. GLP (gas liquat del petroli)
De la **destil·lació del petroli**, emmagatzemat líquid a baixes pressions
(**butà** i **propà**). Producció: 60% de l'extracció de gas natural/petroli, 40%
del refinat.

| | Butà | Propà |
|---|---|---|
| Passar a líquid (Tª ambient) | 2 atm | 8 atm |
| Passar a líquid (pressió atm) | < −0,5 °C | < −42,2 °C |

**Emmagatzematge en dipòsits fixos (UNE 60250):** omplir **màxim 85%**. Dipòsits
de **superfície** (màx. 2.000 m³) o **subterranis** (30–50 cm sota terra, màx. 500
m³). Connexió a terra **< 80 Ω** (independent). Dipòsits > 60 m³ (superfície):
refredament automàtic **3 L/min·m²**.

Distàncies de seguretat (segons volum): p. ex. A-1 (≤ 1 m³) → 1,5 m als orificis /
1 m a les parets; A-2000 (≤ 2.000 m³) → 30 m / 20 m. **Es poden reduir fins al 50%**
amb murs rectes, sense obertures i **RF 120 (REI 120)**.

**Envasos:** ≤ 15 kg (domèstic, conjunt màx. 300 kg, no soterrani) · > 15 kg (màx.
1.000 kg, a l'exterior dins caseta; si > 350 kg, 2 extintors).

### 2.2. Gas natural
Barreja majoritàriament de **metà (75–95%)**. **Xarxes de transport:**

| Xarxa | Pressió màxima |
|---|---|
| **Bàsica/primària** | ≥ 60 bar |
| **Secundària** | 16–60 bar |
| **Distribució** | ≤ 16 bar |

**ERM (estacions de regulació de pressió i mesura)** — filtren, redueixen,
regulen i mesuren; per a MOP > 5 bar. Categories: **I** (5 < MOP ≤ 16) · **II**
(MOP > 16). Components: filtre, regulador **principal** + **monitor**, **VIS**
(vàlvula d'interrupció, rearmament manual), **VES** (escapament), comptador,
sistema d'escalfament. **No** poden situar-se en soterrani ni sota una escala
d'única sortida. Recintes segons cabal (Qn): **A** (< 2.000), **B**
(2.000–10.000), **C** (≥ 10.000 m³/h).

**Xarxes de distribució:** **ramal/ramificada** o **mallada** (més cara però més
fiable). Pressió de lliurament: < 0,05 bar (domèstic) fins a > 40 bar (industrial).

### 2.3. Canalitzacions segons la MOP

| MOP | Materials |
|---|---|
| **0 – 5 bar** | Fosa dúctil (≤ 0,4 bar), polietilè (no exterior), coure (exterior/enterrat) |
| **5 – 16 bar** | Polietilè (≤ 10 bar, no exterior), **acer** (totes les MOP) |

Polietilè: normalment **taronja**, treballa entre −20 i 40 °C. Profunditat de
canonades enterrades: MOP 5–16 bar **≥ 0,8 m**; MOP < 5 bar **≥ 0,5 m** (escomeses
≥ 0,3 m, sota vies ferroviàries ≥ 1 m).

### 2.4. Escomesa
Tram entre la xarxa de distribució (exclosa) i la **vàlvula d'escomesa** (inclosa).
La **clau d'escomesa** (de connexió de servei) talla el gas des de l'exterior.
Preferiblement **enterrada** a ≥ 30 cm. **L'escomesa NO forma part de la
instal·lació receptora.**

---

## 3. Instal·lacions receptores (IR)

Segons el subministrament: des de **xarxa de distribució (XD)**, **dipòsits fixos
(DF)** o envasos **> 15 kg**, o envasos **< 15 kg**. Es **revisen cada 5 anys**;
ús domèstic **MOP ≤ 5 bar**.

Denominacions de MOP: **5** (2–5 bar) · **2** (0,4–2) · **0,4** (0,15–0,4) ·
**0,15** (0,05–0,15) · **0,05** (0–0,05 bar).

### 3.1. Parts (EI, IRC, IRI) i claus
- **Escomesa interior (EI)** — de la clau d'escomesa (exclosa) a la clau d'edifici
  (inclosa). Només en instal·lacions de **múltiples usuaris** amb comptadors no al
  límit de propietat.
- **Instal·lació receptora comuna (IRC)** — de la clau d'edifici a les claus
  d'usuari.
- **Instal·lació receptora individual (IRI)** — de la clau d'usuari a les claus de
  connexió dels aparells.

**Claus** (de la xarxa cap a l'aparell): escomesa → edifici → regulador → muntant
col·lectiu → **usuari/abonat** → comptador → **habitatge** → aparells. **Graus
d'accessibilitat:** 1 (accés directe), 2 (armari amb clau normalitzada), 3 (escala
o mitjans especials).

### 3.2. Conjunts de regulació i comptadors
- **Conjunt de regulació** — redueix la pressió (com un transformador reductor);
  grau d'accessibilitat 2 (gas natural); ventilació mínima 5 cm². Vàlvules:
  **VISMAX** (màxima pressió, MOP > 0,15 bar, rearmament **manual**), **VISMIN**
  (mínima, MOP > 0,05 bar, **automàtic**), **VAS** (alleujament/sobrepressió a
  l'exterior). Per a cabals > 200 m³/h o > 5 bar → **ERM**.
- **Comptadors** — nomenclatura **G** + (cabal màxim / 1,6):

  | Principi | Tipus |
  |---|---|
  | **Velocitat** | Turbina |
  | **Pressió** | Placa d'orifici (pressió diferencial) |
  | **Volumètric** | Diafragma/membrana (baixa pressió, pèrdues baixes), pistó rotatiu (molt precís, MOP > 5 bar) |

- **Centralització de comptadors / local tècnic** — portes cap a fora, clau
  normalitzada (accessibilitat 2), ventilació superior i inferior; cartells
  "Prohibit fumar" i "Comptadors de gas".

### 3.3. Canonades

| Material | Trets |
|---|---|
| **Polietilè** | Preferible; **no a l'exterior**; −20 a 40 °C; econòmic |
| **Coure** | Totes les pressions domèstiques (≤ 5 bar); enterrat, protegit |
| **Acer** | Totes les pressions; el més resistent (inox., corrugat) |
| **Multicapa** | 2 capes plàstiques + 1 d'alumini |

**Unions:** soldadura **forta** (MOP 0,05–5 bar), **tova** (≤ 0,05 bar);
electrofusió (PE), capil·laritat (coure), a topar (acer). **Sistemes:** vistes (≥ 3
cm de separació, no PE), en beines/conductes, enterrades (acer/coure/fosa dúctil),
encastades (≤ 0,4 m, fins a 2,5 m per a conjunts de regulació). **Prohibit** per
forats d'ascensor, locals amb transformadors, conductes d'evacuació.

---

## 4. Aparells de gas

Converteixen l'energia del gas en calor per combustió completa:

| Circuit | Tipus | Evacuació dels productes de combustió |
|---|---|---|
| **Obert** | **A** | **No conduïda** (cocció, frigorífics, estufes mòbils) |
| **Obert** | **B** | **Conduïda** a l'exterior (tir **natural** o **forçat**); pren l'aire del local (escalfadors, calderes) |
| **Estanc** | **C** | Aire i fums **aïllats** del local (escalfadors estancs) |

**Aparells populars** — envàs de GLP < 3 kg (camping gas).

**Instal·lació:** gas natural no sota el **1r soterrani**; GLP (més dens) no sota
el nivell del sòl. Els tipus **A i B** necessiten **ventilació exterior**; el tipus
**C** (estanc) pot anar a qualsevol habitació.

**Ventilació** — **directa** (comunicada amb l'exterior, ≥ **5 cm²/kW**, mínim 125
cm²) o **indirecta** (a una estança amb ventilació directa, que no sigui dormitori/
cuina/bany). Obertures inferior + superior (superior sempre **directa**, a ≥ 1,80 m
del sòl): la inferior a ≤ 50 cm (ρ < 1, gas natural) o ≤ 15 cm (ρ > 1, GLP).

---

<!--
Per a IA: aquest tema és l'ÚNICA font de veritat per generar les seves
preguntes. Cada pregunta generada ha de citar l'apartat concret d'aquí.
-->
