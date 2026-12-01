---
tags: [meta, validacio]
description: Validació de les preguntes generades per IA — criteris d'acceptació, cua de decisions i progrés
---

# VALIDACIÓ · 3 · PREGUNTES GENERADES

> **Tercera de les tres validacions.** Valida les preguntes que **generem nosaltres** (les
> oficials no es toquen: aquelles es classifiquen a [[VALIDACIO_CLASSIFICACIO]]).
>
> 1. [[VALIDACIO_TEMARI]] → 2. [[VALIDACIO_CLASSIFICACIO]] → **3. PREGUNTES** (aquest fitxer)

> ⬜ **NO ARRENCADA** (20/07/2026). `04_Preguntas_IA/` és buida. Aquest fitxer és l'esquelet:
> els criteris de la §1 són la proposta de partida i **s'han de ratificar** abans de generar
> el primer lot.
>
> 🔴 **Dependència dura:** no es genera res fins que el tema estigui **validat**
> ([[VALIDACIO_TEMARI]], controls V1–V4) **i** el banc oficial d'aquell tema **remapejat**
> ([[VALIDACIO_CLASSIFICACIO]]). Generar contra una nota sense validar multiplica l'error:
> una nota amb un forat produeix un lot sencer de preguntes amb el mateix forat.

> ℹ️ Els ids `V-xx` són **globals als tres fitxers** i continuen la numeració històrica.
> L'històric complet d'ids tancats és a [[VALIDACIO_TEMARI]] §5.

---

## §0 · Cua oberta *(preguntes generades)*

**Obertes ara mateix: 0.**

*(Buida fins que arrenqui la generació.)*

---

## §1 · Criteris d'acceptació *(proposta — a ratificar)*

Una pregunta generada **no entra al banc** si falla qualsevol d'aquests. Cada criteri ha de
poder-se comprovar **sense opinar**.

| # | Criteri | Què vol dir |
|:--:|---|---|
| **P1** | **Ancoratge al temari** | La resposta correcta és **literalment sostenible** amb el text d'una nota concreta. Es guarda la referència (tema + secció). Si no es pot ancorar, fora. |
| **P2** | **Una sola correcta** | Les 3 distractores són **inequívocament falses**. Res de «la més correcta». |
| **P3** | **Distractores plausibles** | Del mateix camp semàntic i la mateixa longitud. Res de farciment obvi ni «totes les anteriors». |
| **P4** | **Vigència** | Si cita norma, la norma és **vigent** segons [[01_Temario/NORMATIVA\|NORMATIVA]]. |
| **P5** | **No duplica l'oficial** | No repeteix una pregunta del banc oficial ni n'és una reformulació trivial. |
| **P6** | **Estil d'examen** | Registre, longitud i format dels enunciats de les convocatòries reals (`02_Examenes/`). |

**Camps mínims per pregunta:** `tema` · `bloc` · `font` (tema + secció que l'ancora) ·
`dificultat` · `origen = ia` · `validada` (bool). Model complet: [[_Meta/Diseno-BD|Diseno-BD]].

---

## §2 · Progrés per tema

**Llegenda:** ⬜ no generada · 🔄 generada, sense validar · ✅ validada

*(Taula a omplir en arrencar. Un tema només hi entra quan els seus prerequisits estan ✅.)*

| Tema | Prereq. temari | Prereq. banc | Generades | Validades | Estat |
|---|:--:|:--:|:--:|:--:|:--:|
| — | — | — | — | — | ⬜ |

---

## §3 · Lliçons

*(Buida. S'omple amb els errors sistemàtics que aparegui a cada lot — el patró equivalent a les
dues lliçons de [[VALIDACIO_CLASSIFICACIO]] §4.)*

---

## Com es fa servir aquest fitxer

- Un dubte sobre **si una pregunta generada val o no** → **§0** amb un id `V-xx` (numeració global).
- Un criteri nou d'acceptació → **§1**, i dir-ho explícitament perquè invalida els lots anteriors.
- Un error que es repeteix lot rere lot → **§3**, no a la cua.
- Un forat de **contingut** que la generació destapa → [[VALIDACIO_TEMARI]] §4.
