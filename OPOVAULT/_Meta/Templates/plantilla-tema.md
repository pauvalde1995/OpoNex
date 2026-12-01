---
tema: 0
titol: ""
bloc: ""              # p. ex. "C · Foc i ciències"
font: "[[Tema-NN-MAN.XXXX.NNN.pdf]]"   # manual de 00_Raw/New/ (T8–T34) o llei de 00_Raw/Annexos/ (T1–T7)
font_codi: ""         # p. ex. MAN.GRAL.008 (V.1, 2026) · o "Llei 31/1995 · RD 773/1997"
estat: esborrany      # esborrany | revisat | complet
generat: AAAA-MM-DD
manual_versio: ""         # només T8–T34 · pàg. 2 del PDF (control de versions)
manual_data_versio:       # només T8–T34
fidelitat: ""         # p. ex. "molt alta (text complet del manual)" · "alta (articulat literal)"
tags: [temari]
---

# TN · Títol del tema

> **Plantilla del temari 2026** (34 temes, Resolució ISP/2428/2026).
> Estat i mètode → [[ESTADO]] · convencions completes → [[PLAN]] §Convencions ·
> validació → [[VALIDACIO_TEMARI]].

> [!important] Les dues regles de font, segons el bloc
> - **T8–T34** → **NOMÉS des del manual oficial** de `00_Raw/New/`. **Reproduir TOT el text**
>   (definicions, explicacions i **exemples resolts**). **No resumir ni ometre frases.**
> - **T1–T7** (legals) → des de les **lleis** de `00_Raw/Annexos/`. **Recorregut de l'articulat
>   que citen les bases**, amb **definicions i xifres LITERALS**; la resta, en bullets i taules.
>
> ⚠️ Les notes de `01_Temario/_Arxiu_Antic/` són **només per comparar** al fer l'Annex, **mai**
> font de redacció.

> Capçalera de la nota: què cobreix, quin és el repartiment amb els temes veïns i qualsevol
> avís de vigència o d'acotament de les bases.

## Índex

> Agrupa els apartats numerats en **grans blocs** temàtics (2 o 3), amb un nom que expliqui
> *per què* van junts. Si el tema té un ordre natural (un procés, un cicle), **els blocs
> l'han de seguir**. L'índex llista fins a nivell **X.1**; al cos hi van tots els
> encapçalaments numerats del manual, inclosos X.X.X i X.X.X.X.

**Bloc A · <nom del bloc>**
1. [[#1. <Apartat>|<Apartat>]]
2. [[#2. <Apartat>|<Apartat>]]

**Bloc B · <nom del bloc>**
3. [[#3. <Apartat>|<Apartat>]]

**Seccions complementàries**
- [[#Fórmules i xifres clau|Fórmules i xifres clau]]
- [[#Vocabulari|Vocabulari]]
- [[#Annex|Annex]]

---

# Bloc A · <nom del bloc>

## 1. <nom de l'apartat>

- Concepte / definició clau. **Bullets i taules**, no paràgrafs llargs.
- Les **fórmules escrites**, no només descrites.
- **Enllaça els temes relacionats** des del cos: `[[T13_Hidraulica_i_bombes|T13 §2]]`.

> [!tip] Clau d'examen
> Què cau d'aquest apartat, quin és el **parany** i quina **pregunta oficial** ho demostra
> (`81/xx#nn`). **Una per cada apartat que el banc pregunta.**
>
> 🔴 És la **traça visible del control V2** ([[VALIDACIO_TEMARI]]): si has creuat una pregunta
> contra la nota, ha de quedar constància aquí. Una nota sense cap `Clau d'examen` és una
> nota **no creuada amb el banc**.

### 1.1. <sub-apartat>

> [!warning] No confondre
> Per als parells de conceptes que l'examen intercanvia com a distractors.

---

## Fórmules i xifres clau

> **Nom sempre igual**, encara que el tema no tingui fórmules: llavors recull els **valors
> numèrics preguntables** (constants, llindars, terminis, recomptes de llistes).
> Alimenta els **tests de només fórmules** de l'app.

### Fórmules

| Fórmula | Expressió | Variables i unitats | Apartat |
|---|---|---|:--:|
| <nom> | `<expressió>` | <var> = <unitat> | §<n.n> |

### Constants i xifres clau

| Valor | Què és | Ancoratge |
|:--:|---|---|
| <xifra> | <concepte> | <article / apartat del manual> |

*(Als temes de química, afegir-hi `### Reaccions químiques`: `Reacció · Equació · Context`.)*

---

## Vocabulari

> **Format fix, no negociable:** aquesta taula **s'exporta a l'eina de vocabulari de l'app**.
> Terme en negreta amb els sinònims a la mateixa cel·la · definició **d'una sola frase,
> autocontinguda** (s'ha d'entendre sense llegir el tema) · `§N.N` de tornada a la nota.
> Als temes densos (sanitari, construcció), partir-lo en taules temàtiques amb `###`.

| Terme | Definició | Apartat |
|---|---|---|
| **<Terme>** *(o sinònim)* | Definició d'una sola frase, autocontinguda | §<n.n> |

---

## Annex

> El **delta vell→nou**: tot el que la nota de `_Arxiu_Antic/` tenia i la font 2026 **no**
> recull, més el que pertany a un altre tema. Cada entrada porta **categoria** i, si es
> coneix, la **pregunta oficial** que la justificava.
> **C** = absent però preguntable · **D** = detall menor.
> **Marcatge creuat:** el que ve de l'Annex es marca amb ⚠️ allà on aparegui a Fórmules o
> Vocabulari, perquè d'un cop d'ull se sàpiga què és oficial i què no.

| Entrada | Per què és aquí | Cat. | Pregunta |
|---|---|:--:|---|
| <concepte> | <motiu> | C | `81/xx#nn` |

### ⚠️ Discrepàncies

| Punt | Font 2026 | Nota vella / observació |
|---|---|---|
| <punt> | <què diu la font> | <què deia la vella> |

> **En conflicte, preval sempre la font 2026** (manual o llei).

---

> **Fronteres:** el que **NO** és d'aquest tema va al fitxer central
> [[01_Temario/_Fronteres|_Fronteres]], **mai dins la nota**.

<!--
Per a IA: aquesta nota és l'ÚNICA font de veritat per generar les seves preguntes.
Cada pregunta generada ha de citar l'apartat concret d'aquí.

REGISTRE DE CANVIS
AAAA-MM-DD · què s'ha canviat i per què (una línia per canvi important).
-->
