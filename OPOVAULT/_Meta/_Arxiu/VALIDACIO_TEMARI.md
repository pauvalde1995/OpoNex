---
tags: [meta, validacio]
description: Validació dels 34 temes del temari 2026 — els quatre controls, la cua de decisions i els buits oberts
---

# VALIDACIÓ · 1 · TEMARI

> **Primera de les tres validacions.** L'ordre és estricte perquè cada una alimenta la següent:
>
> **1. TEMARI** (aquest fitxer) → 2. [[VALIDACIO_CLASSIFICACIO]] → 3. [[VALIDACIO_PREGUNTES]]
>
> Estat general i full de ruta: [[ESTADO]] · [[PLAN]]

> ℹ️ **Els ids `V-xx` són globals als tres fitxers** i continuen la numeració històrica
> (`V-01`…`V-13` ja existien). Aquí hi viuen només els que van de **contingut del temari**.
> Els ids tancats abans del 20/07/2026 estan a la taula final.

---

## §0 · Cua oberta *(temari)*

**Cua buida.** ✅ Cap decisió teva pendent en aquest fitxer.

---


## §1 · Els quatre controls

|   #    | Control                                       | Què comprova                                                                                                        | Com es fa                                                              |
| :----: | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **V1** | ✅ **Revisió de Pau** *(tancada 27/07, 34/34)* | Que el contingut, l'organització i el nivell de detall siguin els que vols                                          | Comentaris `> PAU…` dins del `.md` → **taula de la §3**                |
| **V2** | 🔴 **Creuament contra el banc**               | Que la nota **respongui cada pregunta oficial** del seu tema, i que quedi traçat amb blocs `> [!tip] Clau d'examen` | `preguntes_tema.py N` + lectura una a una                              |
| **V3** | **Cobertura bases ↔ nota**                    | Que la nota cobreixi **tot** el que demanen les bases literals del DOGC                                             | Comparar amb la capa 📋 de [[01_Temario/_Index_Temari\|_Index_Temari]] |
| **V4** | **Fonts i vigència**                          | Que les normes citades siguin **vigents i correctament atribuïdes**                                                 | [[01_Temario/NORMATIVA\|NORMATIVA]]                                    |

> 🔴 **EL FORAT MÉS GRAN, detectat el 19/07:** **el control V2 no s'ha fet mai als 27 temes de
> manual.** Es van redactar reproduint el manual sencer, que és una altra cosa. La prova és
> objectiva: **els 7 temes legals tenen entre 2 i 11 blocs `Clau d'examen`; els 27 de manual en
> tenen ZERO.**
>
> ⚠️ **I hi ha una dependència:** el banc encara està classificat amb la **numeració antiga**,
> així que el creuament dels temes de manual **no es pot fer bé fins que estigui feta la
> validació de classificació** ([[VALIDACIO_CLASSIFICACIO]]). Els **7 legals ja estan creuats**
> perquè el mapeig vell→nou dels temes de llei és directe i es va poder fer a mà.

### Ordre recomanat

1. **V1 (revisió de Pau)** — es pot fer **ja** i en paral·lel a tot. És el control que no
   depèn de res.
2. **V3 (bases ↔ nota)** — es pot fer **ja**: les bases de l'Índex són literals des del 19/07.
   Sondeigs fets a T14, T15, T24 i T27: **cap forat**. Falta fer-ho sistemàtic.
3. **V4 (fonts)** — es pot fer ja per als temes amb norma darrere ([[01_Temario/NORMATIVA\|NORMATIVA]]).
4. **V2 (creuament amb el banc)** — 🔴 **depèn de [[VALIDACIO_CLASSIFICACIO]]** per als 27 temes
   de manual. És el control de més valor i el que està més verd.

---

## §2 · Taula de validació — 34 temes

**Llegenda:** ⬜ pendent · 🔄 en curs · ✅ fet · ➖ no aplica · **V1 (la teva revisió) → §3**
**Preg.** = preguntes oficials del tema al **[[02_Examenes/Banc_2026/RESUM|Banc 2026]]** (remapeig tancat el 27/07).

> ✅ **V3 tancat als 34 (27/07/2026).** Comprovació programàtica de la nota contra la capa 📋
> Bases de [[01_Temario/_Index_Temari|_Index_Temari]] (cita literal del DOGC): **1.236 termes,
> 98,1% de coincidència literal**; les 24 diferències són **variants de vocabulari del manual**
> (zonatge/zonificació, maquinària pesada/pesant, «unitats canines» dins de recerca…) —
> revisades una a una, **cap forat de contingut**. ⚠️ Els **buits de la §4 no són de V3**:
> surten de preguntes oficials velles (bloc de components de l'antiga T26), no de les bases 2026.

|    #    | Tema                                 | Preg. | V2 Banc | V3 Bases | V4 Fonts | Obert                                                                 |
| :-----: | ------------------------------------ | :---: | :-----: | :------: | :------: | --------------------------------------------------------------------- |
| **T1**  | Constitució, Estatut i Administració |   15  |    ✅    |    ✅     |    ✅     | ✅ la geografia del vell T32 ja és `fora-2026` (27/07)                  |
| **T2**  | Funció pública                       |   12  |    ✅    |    ✅     |    ⚠️    | Contrastar amb la Llei 11/2026 (`R-DISCREPÀNCIA`)                     |
| **T3**  | PRL i EPI                            |   12  |    ✅    |    ✅     |    ✅     | —                                                                     |
| **T4**  | Igualtat                             |   7   |    ✅    |    ✅     |    ✅     | ✅ Protocol redactat (§7) i ordre dels blocs = ordre de les bases      |
| **T5**  | Política lingüística 🆕              |   0   |    ➖    |    ✅     |    ✅     | Tema nou: **cap pregunta oficial**                                    |
| **T6**  | SPEIS i protecció civil              |   12  |    ✅    |    ✅     |    ✅     | 🆕 escala de suport (DL 14/2025) sense històric                       |
| **T7**  | Guàrdia i Interior                   |   8   |    ✅    |    ✅     |    ✅     | 4 preg. citen el D. 243/2007 **derogat**                              |
| **T8**  | Teoria del foc i agents extintors    |   68  |    ⬜    |    ✅     |    ⬜     | 🔴 **`V-11`** BLEVE → [[VALIDACIO_CLASSIFICACIO]]                     |
| **T9**  | Física                               |   67  |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T10** | Química                              |   33  |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T11** | Electricitat                         |   34  |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T12** | Instal·lacions                       |   52  |    ⬜    |    ✅     |    ⬜     | 🔴 3 buits oberts (§4) — falta el bloc de COMPONENTS (vella T26)      |
| **T13** | Hidràulica i bombes                  |   41  |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T14** | Cartografia i orientació             |   19  |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T15** | Construcció                          |   57  |    ⬜    |    ✅     |    ⬜     | 🔴 Annex de màxim risc (25 refs. d'examen)                            |
| **T16** | Assistències tècniques 🆕            |   0   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T17** | Comunicacions per ràdio 🆕           |   0   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T18** | Vehicles d'intervenció 🆕            |   0   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T19** | Conducció i mecànica                 |   14  |    ⬜    |    ✅     |    ⬜     | 🔴 el manual ha eliminat tota la mecànica del motor                   |
| **T20** | EPI                                  |   0   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T21** | Gestió d'emergències 🆕              |   2   |    ⬜    |    ✅     |    ⚠️    | ⚠️ diu **3 autoritats** de PC; la Llei 4/1997 en diu **2**            |
| **T22** | Sistema de Comandament 🆕            |   0   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T23** | Prevenció bàsica d'incendis          |   33  |    ⬜    |    ✅     |    ⬜     | vella T22 té blocs que falten: extintors, BIE, DB-SI · verificació §4 |
| **T24** | Incendis estructurals 🆕             |   0   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T25** | Incendis forestals 🆕                |   2   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T26** | Incendis diversos 🆕                 |   1   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T27** | Riscos NRBQ                          |   32  |    ⬜    |    ✅     |    ⬜     | 🔴 **`V-11`** BLEVE → [[VALIDACIO_CLASSIFICACIO]]                     |
| **T28** | Assistència sanitària                |   42  |    ⬜    |    ✅     |    ⬜     | 🔴 el manual ha eliminat tota l'anatomia                              |
| **T29** | Múltiples víctimes 🆕                |   0   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T30** | Estructures col·lapsades 🆕          |   0   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T31** | Medi natural terrestre 🆕            |   0   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T32** | Mobilitat viària 🆕                  |   4   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T33** | Rescat urbà 🆕                       |   0   |    ⬜    |    ✅     |    ⬜     | —                                                                     |
| **T34** | Inundacions 🆕                       |   1   |    ⬜    |    ✅     |    ⬜     | —                                                                     |

**Recompte:** V2 **6/34** + 1 ➖ · V3 **34/34 ✅** *(tancat el 27/07)* · V4 **5/34**. · **V1 → §3 (34/34 ✅)**
**Preguntes** = pes real sobre el Banc 2026 (568 preguntes). ⚠️ **11 temes tenen 0**: són els
nous del 2026, mai s'han preguntat.

---

## §3 · Revisió de Pau (V1)

> **Aquesta taula és teva.** Posa-hi ✅ quan donis un tema per bo. És l'**única** font de
> l'estat de V1: la §2 ja no el duplica.
>
> **Llegenda:** ⬜ pendent · 🔄 comentaris aplicats, per revalidar · ✅ OK
>
> ✅ **V1 TANCADA EL 27/07/2026 — 34/34.** Decisió de Pau: **T1–T7** donats per bons després
> d'aplicar tot el seu feedback; **T8–T34** donats per bons perquè són **reproducció fidel dels
> manuals oficials** del temari 2026, amb una **comprovació de cobertura** contra la capa 📋
> Bases (cita literal del DOGC): **1.236 termes, 98,1% literal i 100% conceptual** — les 24
> diferències són variants de vocabulari del manual (zonatge/zonificació, maquinària
> pesada/pesant, unitats canines, biomecànica…), no forats de contingut.
> Totes les notes passen a `estat: revisat`. **Queda obert el control V2** (creuament amb el
> banc) als 27 temes de manual: no depèn de tu, depèn de la Fase 2.

| # | Tema | OK | Data | Comentaris |
|:--:|---|:--:|---|---|
| **T1** | Constitució, Estatut i Administració | ✅ | 27/07 | **Feedback de Pau aplicat** — 7 comentaris aplicats (23/07) |
| **T2** | Funció pública | ✅ | 27/07 | **Feedback de Pau aplicat** — Reestructurat + Llei 21/1987 i Llei 11/2026 |
| **T3** | PRL i EPI | ✅ | 27/07 | **Feedback de Pau aplicat** — Reestructurat + exhaustivitat de les 3 normes |
| **T4** | Igualtat | ✅ | 27/07 | **Feedback de Pau aplicat** — Reestructurat + creuament amb el banc |
| **T5** | Política lingüística 🆕 | ✅ | 27/07 | **Feedback de Pau aplicat** — Reestructurat (article al títol) |
| **T6** | SPEIS i protecció civil | ✅ | 27/07 | **Feedback de Pau aplicat** — 3 rondes de comentaris aplicades |
| **T7** | Guàrdia i Interior | ✅ | 27/07 | **Feedback de Pau aplicat** — 2 rondes + organigrama DGPEIS vigent |
| **T8** | Teoria del foc i agents extintors | ✅ | 27/07 | Revisat abans del 19/07 · cobertura de bases verificada |
| **T9** | Física | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T10** | Química | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T11** | Electricitat | ✅ | 27/07 | Revisat abans del 19/07 · cobertura de bases verificada |
| **T12** | Instal·lacions | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T13** | Hidràulica i bombes | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T14** | Cartografia i orientació | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T15** | Construcció | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T16** | Assistències tècniques 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T17** | Comunicacions per ràdio 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T18** | Vehicles d'intervenció 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T19** | Conducció i mecànica | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T20** | EPI | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T21** | Gestió d'emergències 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T22** | Sistema de Comandament 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T23** | Prevenció bàsica d'incendis | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T24** | Incendis estructurals 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T25** | Incendis forestals 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T26** | Incendis diversos 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T27** | Riscos NRBQ | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T28** | Assistència sanitària | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T29** | Múltiples víctimes 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T30** | Estructures col·lapsades 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T31** | Medi natural terrestre 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T32** | Mobilitat viària 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T33** | Rescat urbà 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |
| **T34** | Inundacions 🆕 | ✅ | 27/07 | Reproducció del manual oficial — cobertura de bases verificada |

**Com fer-ho:** escriu els comentaris **`> PAU…`** dins de `01_Temario/Tnn_*.md`, a l'apartat
que toca, marca aquí 🔄 i avisa'm. Fins que avisis no toco la nota. Quan els apliqui, poso la
data i ho deixo **per revalidar** perquè hi donis el ✅.

---

## §4 · Buits i verificacions

Dues categories que **no s'han de barrejar**: un **buit** es *redacta* (el contingut no hi és);
una **verificació** es *comprova* (el contingut hi és però és dubtós).

> ✅ **Cap nota del temari 2026 té avui cap tag `#verificar`** (comprovat el 19/07: 0 de 34).

### Buits oberts

Contingut que **una pregunta oficial exigeix** i que **no és a cap nota del temari 2026**.

| Tema | Buit | Preg. origen | Estat |
|:--:|---|---|---|
| **T12** Instal·lacions | **Mecanismes d'accionament elèctric**: teleruptor, contactor, relé, interruptor de **final de cursa** | `81/23#62` | 🔴 obert · l'Annex de T12 ja registra que falta el **bloc de COMPONENTS** de la vella T26 |
| **T12** Instal·lacions | **Polsador de parada d'emergència**: enclavament, contactes **normalment obert (NO)** i **normalment tancat (NC)** | `81/25#41` | 🔴 obert |
| **T12** Instal·lacions | **Soldadura de coure** (unions): decapant, estany, preparació del porus | `81/23#19` | 🔴 obert · era de la vella T28 (gas), que avui és part de T12 |

> ⚠️ **Els tres buits cauen tots a T12** i venen del mateix lloc: el **bloc de components
> elèctrics de la vella T26**, que el manual GRAL.007 **no recull**. Decidir a la revisió de T12
> si s'afegeixen com a Annex (categoria C) o es deixen fora.

### Verificacions obertes

| Tema | Què cal verificar | Contra què |
|:--:|---|---|
| **T23** Prevenció d'incendis | **Repartiment TRIMESTRAL vs SEMESTRAL** de cada operació de manteniment. La **Taula I del RIPCI** marca la columna amb una **creu dins la cel·la** i el PDF del BOE **no exposa aquestes marques** a la capa de text: les operacions són correctes com a conjunt, però el «cada quant» de cadascuna no està verificat. *(Les periodicitats anual, quinquennal i de vida útil SÍ estan verificades.)* | **BOE en HTML** (`BOE-A-2017-6606`, annex II, taula I), que sí renderitza les cel·les |
| **T8** Teoria del foc | **Límits d'inflamabilitat** (LII/LSI) i **densitats relatives** per substància: metà, propà, butà, hidrogen, acetilè, CO, amoníac, acetona, gasolina, gas natural… | NTP de l'**INSST** · *NIOSH Pocket Guide* |
| **T12** Instal·lacions | **Taula comparativa de bateries** (Wh/kg, cicles, temps de càrrega, autodescàrrega) per a Pb, Ni-Fe, Ni-Cd, Ni-MH, Li-ió, Li-Po | Fitxa tècnica de fabricant / IEC |

### Fonts legals

✅ **Cap deute.** Les 34 notes tenen la seva font primària a `00_Raw/` — 27 manuals a `New/` i
les lleis a `Annexos/`, **inclòs el Protocol d'assetjament 2023** (aportat el 20/07).

> ⚠️ **Lliçó que es manté:** el número correcte no garanteix la font correcta. El
> `Decret 123/1997` era el decret que tocava, però el vault el descrivia com «reglament del
> cos» i li atribuïa la uniformitat a l'art. 62 — i és el **reglament de provisió de llocs**,
> amb la permanència mínima de **2 anys**. **Creua sempre la font nova contra les preguntes
> oficials que la citen.**

---

## §5 · Ids tancats *(històric compartit pels tres fitxers)*

| Id | Estat | Assumpte |
|---|---|---|
| **V-01** | ✅ tancada | `81/23#69` bomba centrífuga → vell T19 |
| **V-02** | → **A-01** | Duplicació del contingut de bombes T12/T19 |
| **V-03** | → **A-02** | Seqüència: validar el banc abans de regenerar |
| **V-04** | ❌ premissa falsa | «El pes de T19 és fals per la numeració d'Òptim» |
| **V-05** | ✅ tancada | Deute de fonts legals — les 3 fonts aportades i verificades |
| **V-06** | ✅ tancada | Frontera T30 / T31 / T32 (comarques, espais naturals) |
| **V-07** | ✅ tancada | Estructura del Dept. d'Interior → T7 |
| **V-08** | ✅ tancada | Font derogada i cites legals → camp `estat` |
| **V-09** | ✅ tancada | Revalidació completa de la tanda 2025 (105/105) |
| **V-10** | ✅ tancada | (a) reserva → **es compten** · (b) 28 preg. netejades → [[V10b-Informe\|informe]] *(arxivat)* |
| **A-01** | ✅ executada | Repartir bombes entre T12 i T19 *(numeració antiga; amb el temari 2026 tot és T13, la fusió ja està feta)* |
| **A-02** | ✅ completada | Validar el banc abans de regenerar |
| **A-03** | 🔄 **en curs** | **Validar els 34 temes del temari 2026** → §2 d'aquest fitxer · **V1 i V3 tancats 34/34 el 27/07**; queda **V2** (banc) i **V4** als de manual |
| **V-11** | 🔴 oberta | BLEVE → viu a [[VALIDACIO_CLASSIFICACIO]] |
| **V-12** | ✅ tancada 20/07 | Protocol d'assetjament (T4 §12) — font aportada: `00_Raw/Annexos/protocol-assetjament-sexual-2023.pdf` (Acord de Govern 28/03/2023). Queda redactar §12. |
| **V-13** | ✅ tancada 20/07 | DL 1/1997 vs Llei 11/2026 → regla **`R-DISCREPÀNCIA`**: les dues fonts es recullen totes dues a l'Annex, no se'n tria una en silenci ([[Convenciones]] §9 bis). Queda la feina de contrastar T2. |

---

## Com es fa servir aquest fitxer

- Qualsevol cosa de **contingut del temari** que necessiti el teu vistiplau → **§0** amb un id
  `V-xx` (numeració global, continua des de l'últim usat a qualsevol dels tres fitxers).
- El **progrés dels 34 temes** → taula de la **§2**, una casella per control.
- Un concepte que un examen pregunta i **no és al temari** → **§4, buits**.
- Una dada del temari de la qual **no ens fiem** → **§4, verificacions**.
- Una **norma** que canvia de vigència → [[01_Temario/NORMATIVA\|NORMATIVA]].
- A **quin tema** pertany una pregunta → no és aquí: [[VALIDACIO_CLASSIFICACIO]].
