---
titol: Delta del temari — canvis 2026 vs estructura antiga
font_nou: Resolució ISP/2428/2026 (DOGC 9709, 16.7.2026)
temes_antic: 32
temes_nou: 34
index: "[[_Index_Temari]]"
estat: document de referència per a la migració
---

# Delta del temari 2026

> Comparativa entre l'estructura **antiga (32 temes, `T01`–`T32`)** i la
> **nova (34 temes)** de la Resolució ISP/2428/2026. Serveix per migrar el
> banc de preguntes i planificar la reautoria del temari.
> Índex complet dels temes nous: [[_Index_Temari]].

## Resum del canvi

- **Direcció**: el temari gira cap a l'**operatiu**. Desapareixen temes
  acadèmics (meteorologia, vegetació, geografia) i entren ~14 temes
  d'**"Intervenció bàsica en…"** amb manual oficial propi.
- **32 → 34 temes**, amb reordenació i fusions importants.
- **27 manuals oficials** nous (T8–T34) a `00_Raw/New/` com a font de veritat.

---

## 🆕 Temes NOUS (no existien)

| Nou | Tema | Manual |
|-----|------|--------|
| T5 | Política lingüística (Llei 1/1998) | — |
| T16 | Assistències tècniques (animals, motoserra, accés) | ATXX.000 |
| T17 | Comunicacions per ràdio (Xarxa Rescat) | COMU.000 |
| T18 | Vehicles d'intervenció | EQIP.000 |
| T21 | Gestió d'emergències i protecció civil | GRAL.001 |
| T22 | Sistema de Comandament (SISCOM/ICS) | COMD.001 |
| T24 | Incendis estructurals | INES.000 |
| T25 | Incendis forestals | INVE.000 |
| T26 | Incendis diversos | INXX.000 |
| T29 | Incidents de múltiples víctimes (triatge) | SANI.001 |
| T30 | Estructures col·lapsades | SVES.000 |
| T31 | Salvaments al medi natural terrestre | SVMN.000 |
| T32 | Accidents de mobilitat viària (excarceració) | SVVH.000 |
| T33 | Rescat urbà | SVXX.000 |
| T34 | Inundacions | SVMN.001 |

> Nota: T20 (EPI) i T23 (Prevenció) i T27 (NRBQ) no són "nous del tot":
> reformulen contingut que abans vivia dins d'altres temes (veure sota).

---

## ❌ Temes ELIMINATS (fora de temari 2026)

| Antic | Tema | Preg. al banc* |
|-------|------|----------------|
| T14 | Meteorologia | 11 |
| T16 | Vegetació | 8 |
| T30 | Geografia física | 20 |
| T31 | Geografia humana | 10 |

*Recompte sobre 5 exàmens (2019-1, 2019-2, 2021, 2023, 2024); falta 2025.
Aquestes preguntes queden **fora de temari** → marcar com a arxivades, no esborrar.

---

## 🔀 Mapa de correspondència ANTIC → NOU

| Antic                              | →   | Nou     | Observació                                                              |
| ---------------------------------- | --- | ------- | ----------------------------------------------------------------------- |
| T01 Constitució/Estatut            | →   | T1      | fusiona amb T32                                                         |
| T02 Funció pública                 | →   | T2      | —                                                                       |
| T03 PRL/EPIS                       | →   | T3      | la part EPI operativa passa a T20                                       |
| T04 Igualtat 19/2020               | →   | T4      | fusiona amb T05                                                         |
| T05 Igualtat 17/2015               | →   | T4      | **fusionat a T4**                                                       |
| T06 Bomber/PC (5/1994, 4/1997)     | →   | T6      | part de PC s'amplia a T21                                               |
| T07 Decret guàrdia                 | →   | T7      | afegeix Decret 12/2023                                                  |
| T08 Física                         | →   | T9      | —                                                                       |
| T09 Naturalesa del foc             | →   | T8      | fusiona amb T10                                                         |
| T10 Mètodes/agents extintors       | →   | T8      | **fusionat a T8**                                                       |
| T11 Química                        | →   | T10     | —                                                                       |
| T12 Hidràulica                     | →   | T13     | —                                                                       |
| T13 Electricitat                   | →   | T11     | —                                                                       |
| T14 Meteorologia                   | →   | ❌       | eliminat                                                                |
| T15 Conceptes mèdics               | →   | T28     | fusiona amb T23 (repartir amb T29)                                      |
| T16 Vegetació                      | →   | ❌       | eliminat                                                                |
| T17 Mecànica                       | →   | **T9**  | ⚠️ màquines simples: el DOGC les posa a **Física** (no a T19)           |
| T18 Motors                         | →   | T19     | mecànica de vehicles                                                    |
| T19 Elements instal·lacions fluids | →   | **T13** | ⚠️ bombes/turbines/vàlvules: el DOGC posa "Bombes" a **T13** (no a T12) |
| T20 Mecànica vehicles              | →   | T18/T19 | **split** segons contingut                                              |
| T21 Risc químic                    | →   | T27     | s'amplia a NRBQ complet                                                 |
| T22 Prevenció incendis             | →   | T23     | —                                                                       |
| T23 Atenció sanitària              | →   | T28     | fusiona amb T15 (repartir amb T29)                                      |
| T24 Construcció I                  | →   | T15     | fusiona amb T25                                                         |
| T25 Construcció II                 | →   | T15     | **fusionat a T15**                                                      |
| T26 Components elèctrics           | →   | T12     | fusió d'instal·lacions                                                  |
| T27 Instal·lacions elèctriques     | →   | T12     | fusió d'instal·lacions                                                  |
| T28 Instal·lacions gas             | →   | T12     | fusió d'instal·lacions                                                  |
| T29 Cartografia                    | →   | T14     | s'amplia amb GNSS/SIG                                                   |
| T30 Geografia física               | →   | ❌       | eliminat                                                                |
| T31 Geografia humana               | →   | ❌       | eliminat                                                                |
| T32 Org. administrativa            | →   | T1      | **fusionat a T1**                                                       |

---

## Fusions clau (varis antics → un de nou)

- **T1 (Constitució/Estatut)** ← T01 (Const/Estatut) + T32 (Org. adm.)
- **T4 (Igualtat)** ← T04 (19/2020) + T05 (17/2015)
- **T8 (Teoria del foc)** ← T09 (Naturalesa del foc) + T10 (Agents extintors)
- **T9 (Física)** ← T08 (Física) + T17 (Mecànica/màquines simples) ⚠️ *corregit*
- **T12 (Instal·lacions)** ← T26 (Components elèctrics) + T27 (Instal. elèctriques) + T28 (Gas) ⚠️ *sense T19*
- **T13 (Hidràulica i bombes)** ← T12 (Hidràulica) + T19 (Elements de fluids) ⚠️ *corregit*
- **T15 (Construcció)** ← T24 (Construcció I) + T25 (Construcció II)
- **T28 (Assistència sanitària)** ← T15 (Conceptes mèdics) + T23 (Atenció sanitària)

## Splits que necessiten criteri pregunta-a-pregunta

- **Vehicles**: T18 (Motors) + T20 (Mecànica vehicles) antics es reparteixen entre
  **T18 Vehicles d'intervenció** i **T19 Conducció/mecànica**. *(L'antic T17 NO
  entra aquí: màquines simples → T9 Física.)*
- **Sanitari**: T15 (Conceptes mèdics) + T23 (Atenció sanitària) antics es
  reparteixen entre **T28 Assistència sanitària** i **T29 IMV**.

---

## Implicacions per a OpoNex

1. **Banc de preguntes** (~613, tag `tema:` antic): remapejar amb aquesta
   taula; marcar les ~49+ preguntes de temes eliminats com a fora de temari;
   recalcular estadístiques de "què cau més".
2. **Reautoria del temari**: renumerar els supervivents i **redactar ~15 temes
   operatius nous** des dels manuals de `00_Raw/New/`.
3. **Feature de Test**: construir directament sobre l'estructura de 34 temes.
