---
tema_numero: 26
bloc: 7
titol: Components i aparells elèctrics
font: Òptim 2023 (Ed. 3)
font_pdf: "[[T26.pdf]]"
plantilla: "[[plantilla-tema]]"
estat: esborrany   # esborrany | revisat | complet
tags: [temari, bloc-7]
---

# T26 — Components i aparells elèctrics

> **Font:** `[[T26.pdf]]` (Temari Bombers Generalitat, Òptim 2023). Notes
> redactades per apartats amb la numeració oficial del temari, per citar la
> font exacta en generar preguntes.

> [!warning] Pendents de verificar (`#verificar`) — índex a `Temari-Verificacions.md` (retirat 19/07/2026)
> - **§6 — Taula comparativa de bateries:** valors numèrics (Wh/kg, nº de cicles,
>   temps de càrrega, autodescàrrega) transcrits amb reserva; l'extracció va
>   ajuntar dígits → `[[T26.pdf]]` p. 14

## Índex

1. [[#1. Cablejat i aïllament|Cablejat i aïllament]]
2. [[#2. Tipus d'interruptors|Tipus d'interruptors]]
3. [[#3. Transformador|Transformador]]
4. [[#4. Alternador|Alternador]]
5. [[#5. Condensador|Condensador]]
6. [[#6. Bateria|Bateria]]
7. [[#7. Panells fotovoltaics|Panells fotovoltaics]]
8. [[#8. Il·luminació|Il·luminació]]

---

## 1. Cablejat i aïllament

Un **cable elèctric** = conductor (canalitza el corrent) + aïllament (el conté) +
elements auxiliars. Parts: **conductor**, **aïllament**, **capa de farciment**
(manté l'aspecte circular), **coberta** (protecció externa).

**Materials del conductor:**

| Material | Característiques |
|---|---|
| **Coure** | Alta conductivitat; resistència a la tracció ~**2× l'alumini**; part final de distribució a usuaris |
| **Alumini** | Conductivitat **60%** del coure; **3× més lleuger**; més barat; transport i distribució |

**Classificació dels cables:** per nombre de conductors (unipolar, bipolar,
multipolar), posició (trenat, dúplex, de cinta), mal·leabilitat (rígid, flexible),
protecció (coaxial, blindat).

**Aïllament** (recobriment que evita fugues):

| Grup | Trets | Exemples (Tª servei) |
|---|---|---|
| **Termoplàstics** | Els més usuals; sense transformació química | PVC (màx. **70 °C**), Z1 (poliolefines), PE, PU |
| **Termoestables** | Es transformen a l'extrusió; més estables; Tª superiors | EPR (màx. **90 °C**), XLPE, EVA, silicona, PCP (neoprè), SBR (cautxú) |

**Tensió assignada** (baixa tensió): **450/750 V** (UNE 20434, harmonitzat
CENELEC, comú a Europa) i **600/1.000 V** (no harmonitzat). Ex: `ES07Z1-K 3G4
(AS)` — l'aïllant apareix a la **3a posició** de la nomenclatura.

---

## 2. Tipus d'interruptors

L'interruptor obre/tanca un circuit; **sempre actua sobre la fase** i es col·loca
**abans** del receptor.

| Interruptor | Configuració | Ús |
|---|---|---|
| **Simple** | 1 entrada, 1 sortida | Manipular des d'**1 punt** |
| **Commutat** | 1 entrada + 2 sortides (o al revés) | Manipular des de **2 punts** |
| **D'encreuament** | 2 entrades + 2 sortides (distribueix, no talla) | **3+ punts** (sempre entre dos commutats) |

**Interruptors automàtics** — dispositius de **protecció** que tallen el
subministrament davant una sobrecàrrega o curtcircuit (rearmament manual):

- **2.4.1. Magnetotèrmic** (protegeix el **circuit**):
  - **Efecte tèrmic — sobrecàrrega** (corrent > nominal): una **làmina
    bimetàl·lica** es dilata i corba fins a obrir el circuit.
  - **Efecte magnètic — curtcircuit** (impedància ~0, corrent > 3× la nominal):
    una **bobina** atrau una tija i provoca la desconnexió **instantània**.
  - Exemples (tema 27): ICP, IGA, PIA.
- **2.4.2. Diferencial** — únic dispositiu que protegeix les **persones** dels
  contactes indirectes (i complementàriament directes); obre els contactes quan el
  **corrent diferencial** assoleix un valor donat (típicament 30 mA).

---

## 3. Transformador

Màquina **estàtica** de CA que varia el **voltatge i la intensitat** mantenint la
**freqüència i la potència** (cas ideal; a la pràctica hi ha pèrdues). Unitat:
**kVA**.

- **Components:** **nucli** (xapes d'acer al silici aïllades, condueix el flux
  magnètic) + **debanats** (fil de coure, primari i secundari). Es munten a les
  **columnes** i s'uneixen per les **culates**.
- **Funcionament** — inducció electromagnètica (**Faraday**); cal **CA** (per la
  llei de Lenz, **no funciona amb CC**). El flux del primari indueix corrent al
  secundari.
- **Relació de transformació** = **Np/Ns = Vp/Vs = Is/Ip**.

| Tipus | Efecte | Voltes |
|---|---|---|
| **Elevador** | ↑ voltatge, ↓ intensitat a la sortida | Np < Ns |
| **Reductor** | ↓ voltatge, ↑ intensitat a la sortida | Np > Ns |

(Qualsevol elevador connectat al revés actua com a reductor i viceversa.) Els
transformadors **trifàsics** (3 bobines sobre un nucli comú) són més barats i
eficients que 3 monofàsics.

- **Aplicacions:** a les centrals, **elevar** la tensió per reduir les pèrdues per
  efecte Joule al transport; després **reduir**-la per a les instal·lacions
  receptores.
- **Pèrdues:** resistència del conductor (coure), corrents de **Foucault**
  (paràsits al nucli), **histèresi**, fluxos de dispersió.
- **Subestacions** (ST) i **centres de transformació** (CT): transformen tensió,
  freqüència o fases. De **transformació** (elevadores a la sortida de centrals,
  reductores prop del consum) o de **maniobra** (connecten/desconnecten circuits,
  sense transformar tensió).

---

## 4. Alternador

**Generador de corrent altern** — transforma energia mecànica rotativa en
elèctrica per inducció (màquina **síncrona**). Necessita una font de **CC**
(**excitatriu**) per alimentar l'inductor (rotor): **excitació independent**
(font exterior) o **autoexcitació**. El voltatge és proporcional a la intensitat
del camp magnètic del rotor (llei de Faraday).

| Rotor | Revolucions | Ús |
|---|---|---|
| **Pols sortints** (roda polar) | Baixes | Turbines hidràuliques, motors tèrmics |
| **Pols llisos** | Altes (1000/1500/3000 rpm) | Turbines de vapor/gas, aerogeneradors |

---

## 5. Condensador

Component que **emmagatzema energia elèctrica**; es carrega/descarrega molt més
ràpid que una bateria. Dues **armadures** metàl·liques separades per un
**dielèctric** (ceràmica, aire, plàstic, mica). **Funció:** estabilitzar el pas
d'electrons i evitar pics de voltatge (té un voltatge màxim que perforaria
l'aïllant).

- En **CA** presenta oposició (**reactància capacitiva**): **Xc = 1/(2·π·f·C)** i
  desfasa el voltatge **90° enrere** respecte al corrent.
- **Capacitància** — unitat **Faraday (F)** (se solen usar submúltiples: mF, μF,
  nF, pF). **C = Q/V**.

---

## 6. Bateria

Acumulador d'energia elèctrica de **CC** (generador electroquímic). **Funció:**
aportar corrent un cert temps amb energia emmagatzemada.

- **Funcionament** — procés reversible **redox**: **ànode** (pol **negatiu**,
  s'oxida, cedeix electrons) i **càtode** (pol **positiu**, es redueix, guanya
  electrons); **electròlit** conductor.
- **Capacitat** en **A·h** (autonomia). Connexió en **sèrie** → se sumen els
  **voltatges**; en **paral·lel** → se sumen els **A·h**.

Tensions nominals de referència: **plom 2 V**, **níquel (Ni-Fe/Cd/Mh) ~1,2 V**,
**ió-liti ~3,6 V**, **polímer de liti ~3,7 V**. Densitat energètica: les de
**liti** són les més altes; les de **níquel** són les úniques que admeten càrrega
ràpida (~30 min), a costa de vida útil i escalfament.

> ⚠️ Els valors detallats de la taula comparativa (Wh/kg, nº de cicles, temps de
> càrrega, autodescàrrega mensual per a Pb, Ni-Fe, Ni-Cd, Ni-Mh, Li-ió, Li-Po)
> es van extreure amb **dígits ajuntats** — **verificar amb `[[T26.pdf]]` (p.
> 14)** abans d'usar-los en preguntes. #verificar

---

## 7. Panells fotovoltaics

Aprofiten l'energia solar (**fotons**) per generar electricitat en **CC** via
**efecte fotoelèctric**; material més usat: **silici**. Les cèl·lules tenen dues
capes de silici **dopat** (una negativa, una positiva); els fotons desprenen
electrons que una reixa metàl·lica condueix.

**Elements d'una instal·lació domèstica:** **inversor** (transforma CC → CA),
**bateries** (acumulen per a la nit/dies ennuvolats), **generador auxiliar**,
elements de protecció. Tipus (de més a menys eficients): **monocristal·lí >
policristal·lí > amorf**.

> ⚠️ Encara que es desconnectin els magnetotèrmics, els conductors que surten dels
> panells **poden seguir en tensió**.

---

## 8. Il·luminació

| | Incandescència | Fluorescent | LED |
|---|---|---|---|
| **Funcionament** | Filament de **tungstè** que s'escalfa | Tub amb **vapor de mercuri** a baixa pressió (0,8 Pa) + gas inert | Díodes emissors de llum (estat sòlid, **CC**) |
| **Eficàcia lluminosa** | 7,5–20 lm/W | 38–91 lm/W | **160 lm/W** |
| **Durada** | 1.000–2.000 h | 5.000–7.000 h | **25.000–50.000 h** |
| **Eficiència** | **15%** (molt baixa) | 80–90% | 80–90% |

**Incandescència** — tipus: **halògena** (filament 2500 °C, pèrdues per convecció
i radiació), **de gas inert** (argó, 2100 °C) i **al buit** (2100 °C). Els **LED**
necessiten circuits interns per operar des de CA i **dissipadors** (es fan malbé
amb la calor).

---

<!--
Per a IA: aquest tema és l'ÚNICA font de veritat per generar les seves
preguntes. Cada pregunta generada ha de citar l'apartat concret d'aquí.
-->
