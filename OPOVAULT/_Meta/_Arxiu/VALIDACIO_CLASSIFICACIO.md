---
tags: [meta, validacio]
description: Reclassificació del banc de preguntes oficials al temari 2026 — a quin dels 34 temes pertany cada pregunta
---

# VALIDACIÓ · 2 · CLASSIFICACIÓ DEL BANC

> **Segona de les tres validacions.** Valida a **quin tema pertany cada pregunta oficial**.
> És el nucli de l'app: la generació de tests i les estadístiques en depenen.
>
> 1. [[VALIDACIO_TEMARI]] → **2. CLASSIFICACIÓ** (aquest fitxer) → 3. [[VALIDACIO_PREGUNTES]]

> ⚠️ **Fitxer nou (20/07/2026).** La classificació anterior es va tancar sencera contra el
> **temari antic de 32 temes** i el **16/07/2026 el temari oficial va passar a 34** amb
> reagrupacions profundes: **aquella feina ja no serveix com a resultat**, només com a punt de
> partida. Aquí es refà de zero contra el temari 2026.

> ℹ️ Els ids `V-xx` són **globals als tres fitxers** i continuen la numeració històrica.
> L'històric complet d'ids tancats és a [[VALIDACIO_TEMARI]] §5.

---

## §0 · Cua oberta *(classificació)*

**Obertes ara mateix: 2.**

### V-14 · La mecànica interna del motor, ¿fora del temari 2026?

🔴 **Oberta (27/07/2026).** El remapeig ha destapat un **bloc sencer sense tema**: **15 preguntes**
(14 vàlides + 1 anul·lada) de **mecànica INTERNA del motor de combustió** — cicle de 2 i 4 temps,
cigonyal, culata, col·lectors, cambra de combustió, carburació i injecció, turbocompressor i
compressor Roots, lubricació, volant d'inèrcia.

**El conflicte.** Les bases de **T19** només inclouen «mecànica bàsica per a **conductors**»
(cadena cinemàtica, tracció, frenada, suspensió, diferencials, reductora, presa de força) i el
manual **EQIP.002 ha eliminat la mecànica del motor**. **Cap dels 34 temes la recull.** El
[[PLAN]] ja avisava que és un dels blocs a recuperar **si el temari resulta ser obert**.

**Proposta:** `fora-2026`, registrades a [[02_Examenes/Banc_2026/EXCLOSES|EXCLOSES]] §2 perquè es
puguin recuperar en un minut si decideixes el contrari.

- **La teva decisió:**

---

### V-11 · Les preguntes de BLEVE: ¿T8 o T27?

🔴 **Oberta.** Detectada el 10/07/26 amb la numeració antiga (T09 vs T21); **replantejada** amb
el temari 2026 com **T8 (Teoria del foc) vs T27 (Riscos NRBQ)**.

**El conflicte.** Les bases posen el fenomen de la BLEVE a **T27**; les de **T8** enumeren
els fenòmens extrems (*backdraft i flashover*) i **no hi inclouen la BLEVE**. Però el banc té
les **4 preguntes** classificades al vell T09 → nou **T8**, amb `tema_confirmat = True`.

| Pregunta | Enunciat (resum) | Tema al banc |
|---|---|---|
| `81/19.2#65` | Evaporació sobtada de tota la massa d'un líquid | vell T09 → T8 |
| `81/21#74` | És un tipus d'explosió **mecànica** | vell T09 → T8 |
| `81/23#85` | Cal una **baixada sobtada** de pressió al recipient | vell T09 → T8 |
| `81/24#75` | «Vaporització sobtada, brusca i violenta…» = BLEVE | vell T09 → T8 |

**Argument a favor de moure-les a T27:** les bases manen, i la regla del projecte és que el
tema segueix **sempre** les bases oficials. **El manual de T8 no tracta la BLEVE.**
**Argument en contra:** `81/24#75` i `81/25#50` **contraposen** la BLEVE al *flashover* i al
*backdraft*, que sí són de T8.

**Estat actual (sense decisió):** **les dues notes la cobreixen sense duplicar-la** — T27 té el
fenomen i les claus d'examen; T8, el mecanisme i la comparació. Registrat a
[[01_Temario/_Fronteres|_Fronteres]] com «BLEVE → T27».

- **La teva decisió:**

---

## §1 · Punt de partida

| | Preg. | |
|---|---:|---|
| Total al banc | **630** | ⚠️ recomptat el 27/07 des dels 6 `.md`: **613 amb tag + 17 anul·lades sense tag** |
| `estat = valida` | **609** | |
| `estat = anulada` | 17 | fora de generació, **sí** compten a estadístiques |
| `estat = norma_derogada` | 4 | ídem — Decret 243/2007 |
| Confirmades contra el temari **antic** | 630 / 630 | ✅ tancat el 09/07/26, **ara caducat** |
| Confirmades contra el temari **2026** | ✅ **630 / 630** | tancat el **27/07/2026** → [[02_Examenes/Banc_2026/RESUM\|RESUM]] |

**La regla:** el tema d'una pregunta segueix **sempre les bases oficials** del temari 2026.
Quan una pregunta encaixa a dos temes, mana [[01_Temario/_Fronteres|_Fronteres]]
(el `Class-Regles.md` antic està retirat: era numeració vella).

---

## §2 · Propostes ja preparades

Feina heretada que entra directament al remapeig. **Cap està aplicada encara.**

| Proposta | Origen | Preguntes | Estat |
|---|---|---|---|
| **Marcar `fora-2026` la geografia del vell T32** | Annex de **T1** | les 8 | ✅ **aplicada** (27/07) |
| **Temes eliminats** (Meteorologia, Vegetació, Geografia física/humana) | Decisió de Pau (18/07) | 57 revisades una a una | ✅ **aplicada**: 11 recuperades · 46 fora |
| **BLEVE** | `V-11` | 4 preg. | 🔴 segueixen a **T8** fins que Pau decideixi |
| **Split vehicles** (T18 / T19) | [[PLAN]] | 38 | ✅ **aplicada** → cap va a T18; 14 a T19, la resta reassignades o `V-14` |
| **Split sanitari** (T28 / T29) | [[PLAN]] | 44 | ✅ **aplicada** → **42 a T28, cap a T29** |

---

## §3 · Progrés del remapeig

**Llegenda:** ⬜ pendent · 🔄 en curs · ✅ confirmada

| Tanda | Preg. | Al banc | Excloses | Estat |
|---|:--:|:--:|:--:|:--:|
| 19.1 | 105 | 91 | 14 | ✅ |
| 19.2 | 105 | 91 | 14 | ✅ |
| 21 | 105 | 99 | 6 | ✅ |
| 23 | 105 | 96 | 9 | ✅ |
| 24 | 105 | 96 | 9 | ✅ |
| 25 (hold-out) | 105 | 95 | 10 | ✅ |
| **Total** | **630** | **568** | **62** | ✅ **27/07/2026** |

> **Mètode (27/07):** banc **nou** construït des dels 6 `Examen-*.md` (els `.md` són la font; el
> consolidat vell de `Banco/` tenia 525 files, numeració antiga i li faltava el 2025). 438
> preguntes pel mapa directe del delta, **114 revisades a mà** (112 splits + captures), 57 de
> temes eliminats contrastades contra les bases i 17 anul·lades classificades des de zero.
> Resultat i pesos → [[02_Examenes/Banc_2026/RESUM\|RESUM]].

⏳ **Queda:** regenerar [[ESTADISTICAS]] amb els pesos nous i reomplir la columna **Preg.** de
[[VALIDACIO_TEMARI]] §2.

---

## §4 · Les dues lliçons del procés anterior

Es van pagar cares la primera vegada. **Apliquen igual al remapeig.**

1. **`tema_sugerido` sense segellar no val res.** La taxa d'error oscil·lava entre el 3,5% i
   el **32%** segons la tanda.
2. **Un segell antic tampoc val**, si es va posar abans de ratificar la regla. 5 errors vivien
   en preguntes ja `tema_confirmat=True`. D'aquí va sortir `V-09`.

---

## Com es fa servir aquest fitxer

- Una pregunta que **no saps a quin tema va** → **§0** amb un id `V-xx` (numeració global).
- Una **regla de frontera** entre dos temes → [[01_Temario/_Fronteres|_Fronteres]], no aquí.
- El **progrés per tanda** → taula de la **§3**.
- Un concepte preguntat que **no és al temari** → no és aquí: [[VALIDACIO_TEMARI]] §4.
