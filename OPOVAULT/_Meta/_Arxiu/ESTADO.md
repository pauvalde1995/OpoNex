---
tags: [meta]
description: Punt d'entrada del projecte — què hem fet, on som i què toca ara
---

# ESTADO — Bombers Generalitat

> **Llegeix això primer.** És el punt d'entrada: què s'ha fet, on som i **què toca ara**.
> Full de ruta detallat → [[PLAN]] · Validació → [[VALIDACIO_TEMARI]] · [[VALIDACIO_CLASSIFICACIO]] · [[VALIDACIO_PREGUNTES]] · Normes → [[01_Temario/NORMATIVA|NORMATIVA]].

**Última actualització:** 2026-07-28 *(banc tancat · comença la generació de preguntes)*

> ⚠️ **Reescrit el 19/07/2026.** El contingut anterior descrivia el projecte **abans del canvi
> de temari** (32 temes, reautoria des d'Òptim, cua de regeneració). Tot allò està **superat**:
> el temari oficial va canviar el **16/07/2026** i el temari s'ha regenerat sencer des dels
> manuals i les lleis oficials. S'han conservat les **lliçons de mètode**, que segueixen valent.

---

## ▶️ PROPERA SESSIÓ — comença aquí

### 1. 🔴 REVISAR LES PREGUNTES GENERADES

| Fitxer | Preg. | Estat |
|---|---:|---|
| [[04_Preguntas_IA/P09_Fisica\|P09 · Física]] | 73 | ⬜ pendents des del 25/07 |
| [[04_Preguntas_IA/P08_Teoria_del_foc\|P08 · Teoria del foc]] | 37 | ⬜ pendents (generat el 28/07) |

Pau canvia `⬜ pendent` per **✅ aprovada** o **❌ descartada** amb el seu feedback. **No es toca cap
pregunta fins que avisi.** Amb el feedback s'afina la fitxa del tema a [[04_Preguntas_IA/REGLES|REGLES]] §7
i es passa al següent tema.

### 2. Generar el tema següent

Les regles són a **[[04_Preguntas_IA/REGLES|REGLES]]** (font de veritat). Objectiu: **30 per tema a
la 1a volta**, després voltes fins a **50 mínim per tema**.

Ordre acordat: es va començar per **T8** (67 oficials al banc = molt model de tipus i dificultat).
El següent el tria Pau.

### 3. ✅ El banc, tancat

**556 preguntes · 533 servibles.** Cap decisió pendent → [[02_Examenes/Banc_2026/REVISIO_FRONTERES|REVISIO_FRONTERES]].
Tres passades fetes: fronteres, veredictes de Pau i **reclassificació contra les bases actuals**.

🔴 **Deute conegut:** l'examen del **2023 està mal tagejat d'origen** (40,4 % fora de perfil vs
23–34 % de la resta; els 11 errors trobats eren tots seus). Es va decidir **opció C: parar-ho aquí
de moment**, perquè no afecta la generació. Si algun dia cal: llegir les 94 del 2023 senceres.

### 4. Manteniment pendent

- Regenerar [[ESTADISTICAS]] — cal adaptar `Scripts/gen_estadistiques.py` al banc nou.
- Pujar `_Meta/Diseno-BD.md` de **32 a 34 temes** (`tema_numero between 1 and 32` és obsolet).
- Control **V2** del temari: escriure les `Clau d'examen` i omplir el camp `ancora`.

---

## On som

| | |
|---|---|
| **Temari 2026** | ✅ **34/34 notes redactades i donades per bones** (27/07) · totes `estat: revisat` |
| **Validació del temari** | 🔄 **V1 34/34 ✅ · V3 34/34 ✅** · V2 7/34 · V4 5/34 → [[VALIDACIO_TEMARI]] |
| **Banc de preguntes** | ✅ **TANCAT** (28/07): **556** preguntes · **533** servibles · cap decisió pendent → [[02_Examenes/Banc_2026/REVISIO_FRONTERES\|REVISIO_FRONTERES]] |
| **Pes per tema** | ✅ **Recalculat** sobre el banc nou (al RESUM) · ⏳ falta regenerar [[ESTADISTICAS]] |
| **Normativa** | ✅ **20 normes verificades** contra el text consolidat → [[01_Temario/NORMATIVA|NORMATIVA]] |
| **Generació de preguntes** | 🔄 **2 temes de 34** generats (P08 · P09) · **110 preguntes** esperant revisió de Pau |
| **Deute obert** | El tagejat del **2023** (ajornat, opció C) · `V-15` en estat `temari_obert` · cap tag `#verificar` a cap nota |

---

## Les fases del projecte

| # | Fase | Estat |
|:--:|---|---|
| **0** | **Organització** — índex dels 34 temes, delta vell↔nou | ✅ *(16/07)* |
| **1** | **Regenerar el temari** — 34 notes des de manuals oficials i lleis | ✅ **34/34** *(19/07)* |
| **2** | **Remapejar el banc** — classificar les 630 preguntes a l'esquema nou i recalcular pesos | ✅ *(28/07, fronteres incloses)* |
| **3** | **Generar el banc propi** — 30/tema a la 1a volta, després fins a 50 mínim → [[04_Preguntas_IA/REGLES\|REGLES]] | 🔄 **2/34** |
| **4** | **Feature de Test** — pantalla de fer test a l'app; tancar `appendHours(h, 'test')` | ⬜ |

**Transversal:** **validació dels 34 temes** (`A-03`) → [[VALIDACIO_TEMARI]].

> **El canvi de temari (16/07/2026).** La Resolució **ISP/2428/2026** (DOGC 9709) va substituir
> l'estructura antiga de 32 temes per **34 temes** reordenats, amb el pes desplaçat cap a
> l'**operatiu**. Mapa complet vell↔nou → [[01_Temario/_Delta_Temari_2026|_Delta_Temari_2026]].
>
> **Regla de regeneració:** **T8–T34** només des dels **manuals oficials** de `00_Raw/New/`;
> **T1–T7** des de les **lleis** de `00_Raw/Annexos/`. Les notes velles són **només per
> comparar**, mai font de redacció.

---

## 🔑 Les lliçons de mètode

> Aquestes són les que han costat errors reals. **Valen per a tot el que queda.**

### 1. El tribunal COPIA LÍNIES LITERALS de la norma

- **ADR:** `81/19.2#80` i `81/21#23` són la línia de l'ADR 5.3.2.3.2 **paraula per paraula**.
- **CTE:** `81/19.2#13` i `81/23#47` són **la mateixa definició de l'Annex A, girada**.
- **Igualtat:** el distractor de `81/25#31` és el Vuitè principi de la Llei 17/2015 **amb una
  sola paraula canviada** («androcèntric» en lloc d'«estereotipat»).

**Conseqüència:** a cada tema amb norma darrere, **dona les definicions LITERALS de
l'articulat**, no una reformulació pròpia per elegant que sigui.

### 2. Els distractors surten del MATEIX article

A T4 està verificat una a una: les preguntes d'«accions positives» i d'«equitat de gènere**»**
construeixen **tots** els distractors amb **altres lletres del mateix article** (art. 4 de la
19/2020, art. 2 de la 17/2015). **No n'hi ha prou de saber una definició: cal distingir-la de
les seves veïnes.**

### 3. Redactar bé NO garanteix respondre el que l'examen pregunta

El vell T12 estava **ben redactat i tot i així era fals**: contradeia tres preguntes oficials
sobre el cop d'ariet. **D'aquí surt el control V2**: creuar la nota acabada contra **cada**
pregunta oficial, una a una, i deixar-ne constància en un bloc `> [!tip] Clau d'examen`.

### 4. Un document amb el número correcte no és la font correcta

- El `Decret 123/1997` era el decret correcte, però **no és cap «reglament del cos»**: és el
  **reglament de provisió de llocs**, i el seu art. 62 és la **permanència mínima de 2 anys**.
- Les **euroclasses** no són al RD 842/2013 sinó a l'**Annex A del DB-SI**.
- Les **categories d'EPI** no són al RD 773/1997 —**zero ocurrències**— sinó a l'**Annex I del
  Reglament (UE) 2016/425**.
- El **Protocol d'assetjament** que hi ha en línia té el títol correcte i **és anterior a les
  lleis que hauria de desplegar** (`V-12`).

**Regla:** en rebre una font nova, **obre-la i creua-la contra les preguntes oficials que la
citen** abans de fer-la servir.

### 5. No llegeixis mai les fonts amb les línies truncades

Les taules de T22 (vell) es van escriure sobre una extracció tallada a 118 caràcters i **el
calibre de les BIE va sortir al revés**. **Extreu complet abans d'escriure cap taula.**

### 6. No resumeixis mai les bases oficials

La capa 📋 de l'Índex era un **resum** i havia perdut tres apartats sencers de T3. Des del
19/07 és **cita literal del DOGC**, verificada programàticament als 34. **La suma dels punts ha
de reconstruir el text oficial paraula per paraula.**

---

## Convencions de nota

> Font de veritat completa → [[PLAN#Convencions de nota (template, fixat amb T8)|PLAN §Convencions]].
> Aquí, el resum operatiu.

1. **Reproduir TOT el text del manual** (T8–T34): definicions, explicacions i exemples resolts.
   **No resumir.** Als temes legals (T1–T7), **recorregut de l'articulat que citen les bases**,
   amb definicions i xifres **literals**.
2. **Blocs grans** que agrupin els apartats, seguint l'**ordre natural** del tema.
3. **Bullets i taules**, no paràgrafs llargs. **Fórmules escrites**, no descrites.
4. **`## Índex`**, mai «Sumari». **Enllaçar els temes relacionats** des del cos.
5. **Blocs `> [!tip] Clau d'examen`** a cada apartat que el banc pregunta: **què cau, quin és el
   parany i quina pregunta oficial ho demostra** (`81/xx#nn`). Variant `> [!warning]` per a
   confusions. **Són la traça visible del control V2.**
6. **Fronteres** → fitxer central [[01_Temario/_Fronteres|_Fronteres]], mai dins la nota.
7. **Tres seccions complementàries** al final, en ordre fix: **`## Fórmules i xifres clau` →
   `## Vocabulari` → `## Annex`**. Van **sense numerar**, perquè `## N.` continuï significant
   «això ve del manual» — és l'invariant que fa la nota parsejable per a l'app.
   - **Vocabulari** manté el format fix `| Terme | Definició | Apartat |` perquè **s'exportarà
     a l'app**.
   - **Annex** = el delta vell→nou i tot el que **no ve de la font oficial**, sempre marcat.
8. **Peu `REGISTRE DE CANVIS`** en comentari HTML, una línia `AAAA-MM-DD · què i per què`.
9. **Llegenda de símbols** **entre els metadados (frontmatter) i el títol `# Tnn ·`**, idèntica a
   tots els temes (34/34). ⚠️ **Avís YAML:** el que «els tags no es veien» a T06 no era per la
   llegenda sinó per un **`:` sense cometes dins d'un valor del frontmatter** (`revisat: … Pau:
   enumeració …`), que trenca el parsing de propietats a Obsidian. **Regla:** si un valor del
   frontmatter conté `: ` (dos punts + espai), **posa'l entre cometes** (`"…"`).
   ```
   | | Significat |
   |:--:|---|
   | 🔴 | Alt rendiment: això cau |
   | ⚠️ | Parany / matís que enganya |
   | 🔑 | Clau d'examen (amb ID) |
   | ⚖️ | Discrepància entre fonts |
   | 🔥 | Definició estrella |
   ```

---

## Estructura del vault

| Ruta | Què hi ha |
|---|---|
| **`ESTADO.md`** | Aquest fitxer: punt d'entrada |
| **`PLAN.md`** | Full de ruta de la migració al temari 2026 |
| **`VALIDACIO_TEMARI.md`** | Cua `V-xx` · **taula de validació dels 34 temes** · buits i verificacions |
| **`VALIDACIO_CLASSIFICACIO.md`** | Remapeig del banc oficial al temari 2026 |
| **`VALIDACIO_PREGUNTES.md`** | Validació de les preguntes generades per IA *(no arrencada)* |
| **`01_Temario/NORMATIVA.md`** | Taula central de normes: número, títol, tema, **vigència** |
| **`ESTADISTICAS.md`** | Pes per tema ⚠️ **provisional** fins al remapeig · derivat, no editar a mà |
| `01_Temario/` | Les **34 notes** + `_Index_Temari` (bases **literals**) + `_Delta_Temari_2026` + `_Fronteres` + `_Arxiu_Antic/` |
| `02_Examenes/` | Banc de preguntes (JSON+CSV) i vistes per examen |
| `00_Raw/New/` | Els **27 manuals oficials** + `Nou_temari.pdf` |
| `00_Raw/Annexos/` | Les **lleis i normes** (24 PDF) |
| `Registre_banc/` | Scripts (`preguntes_tema.py`, `extract_pdf.py`, `gen_estadistiques.py`), logs de classificació i traces de sessió |
| `_Meta/` | Meta transversal: `Diseno-BD.md`, `Convenciones.md`, `Templates/` |

> ✅ **Neteja feta el 19/07:** `check_vault.py` i `gen_dossiers.py` s'han **retirat** a
> `_Meta/_Arxiu/scripts_temari_antic/` — estaven escrits contra el temari antic i donaven
> resultats falsos (el primer, **5 errors i 7 avisos inventats**; el segon generava una
> carpeta esborrada el 17/07). El motiu i què caldria per refer-los, al README de l'arxiu.
> **Segueixen servint:** `preguntes_tema.py` i `extract_pdf.py`. **`gen_estadistiques.py`**
> funciona però genera amb la **numeració antiga**: adaptar-lo a la Fase 2.
>
> ⚠️ **Pendents de remapeig (no de retirada), amb avís a la capçalera:**
> ``Class-Regles.md`` (numeració antiga; per al temari nou mana
> [[01_Temario/_Fronteres|_Fronteres]]), `Temari-Buits.md` i `Temari-Verificacions.md`.

---

## 📊 El titular de les estadístiques

Calculat sobre les **3 últimes convocatòries** (2023·2024·2025) i amb la **numeració antiga**:
**16 temes estables** cobrien el **73%** de l'examen, i tres famílies —Ciències base · Foc i
extinció · Electricitat i gas— sumaven el **51%** amb 11 temes. Els **8 temes legals** valien
només l'**11%**: molt volum, pocs punts.

> 🔴 **Aquest titular és PROVISIONAL.** El temari 2026 ha reordenat, fusionat i eliminat temes,
> i ha desplaçat el pes cap a l'**operatiu** (~14 temes nous d'«Intervenció bàsica en…»). Els
> pesos reals **no es coneixeran fins a la Fase 2**. Detall → [[ESTADISTICAS]].
