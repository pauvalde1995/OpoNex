---
tags: [meta, estadistiques]
description: Temes més preguntats als exàmens oficials — global i per convocatòria
---

# ESTADÍSTIQUES — temes més preguntats

> Generat automàticament des de `examenes_oficiales_consolidado.json` (525) i
> `_Validacio_2025/` (105). **Total: 630 preguntes** de **6 convocatòries**.
> Tota la classificació està **segellada** (`tema_confirmat=True` a les 630).
> Entrada al projecte: [[ESTADO]].

> [!danger] 🔴 AQUESTES XIFRES SÓN PROVISIONALS I FAN SERVIR LA NUMERACIÓ ANTIGA (19/07/2026)
> El **temari oficial va canviar el 16/07/2026** (Resolució ISP/2428/2026): de **32 temes a
> 34**, amb fusions, eliminacions i el pes desplaçat cap a l'**operatiu**. Tot aquest document
> està calculat sobre l'esquema **vell**, així que:
>
> - Els **números de tema NO corresponen** als del temari vigent. «T9» aquí és *Naturalesa del
>   foc*; al temari 2026, **T9 és Física**. Mapa vell↔nou → [[01_Temario/_Delta_Temari_2026|_Delta_Temari_2026]].
> - Els pesos **ja no són definitius**: ~49 preguntes són de temes **eliminats** (Meteorologia,
>   Vegetació, Geografia física i humana) i han d'anar a `fora-2026`; d'altres canvien de tema
>   per fusió o *split*.
> - Els **~14 temes operatius nous** («Intervenció bàsica en…») **no tenen cap històric**:
>   sortiran amb pes 0 i **no vol dir que no caiguin**.
>
> **Es regenera a la Fase 2**, un cop remapejat el banc, amb `Scripts/gen_estadistiques.py`.
> Fins llavors, fer servir aquestes xifres **només com a orientació de l'època anterior**.

> \* El **2025** és el *hold-out cec*: es fa servir per validar el model, no com a contingut.

> ✅ **Què s'hi compta — decisió de l'usuari (`V-10a`, 09/07).** Les taules inclouen les
> **630** preguntes: les **17 anul·lades**, les **4 de norma derogada** i les **60 de reserva**
> (núms. 96–105 de cada convocatòria; cada examen té 95 regulars + 10 de reserva).
>
> **Per què:** totes les va escriure el tribunal sobre el mateix temari, així que mesuren
> igual de bé **què es pregunta**. La distinció que sí importa és una altra i ja existeix:
> `estat` decideix què es **genera** en un test, no què es **compta** en una estadística.
> *(Si algun dia es volen filtrar les de reserva: `num >= 96`.)*

---

## Global — les 6 convocatòries

| # | Tema | Nom | 2019·1 | 2019·2 | 2021 | 2023 | 2024 | 2025* | **Total** | % |
|---:|:---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | **T9** | Naturalesa del foc | 7 | 7 | 6 | 6 | 7 | 5 | **38** | 6.0% |
| 2 | **T8** | Física | 4 | 7 | 7 | 8 | 6 | 4 | **36** | 5.7% |
| 3 | **T21** | Risc químic | 6 | 6 | 5 | 5 | 5 | 6 | **33** | 5.2% |
| 4 | **T22** | Protecció contra incendis | 5 | 5 | 6 | 6 | 5 | 6 | **33** | 5.2% |
| 5 | **T25** | Construcció II — Edificació | 6 | 8 | 7 | 4 | 4 | 4 | **33** | 5.2% |
| 6 | **T27** | Instal·lacions elèctriques | 4 | 2 | 8 | 5 | 9 | 5 | **33** | 5.2% |
| 7 | **T11** | Química | 5 | 5 | 5 | 5 | 5 | 6 | **31** | 4.9% |
| 8 | **T23** | Atenció sanitària | 6 | 6 | 6 | 4 | 5 | 4 | **31** | 4.9% |
| 9 | **T10** | Mètodes i agents extintors | 4 | 5 | 5 | 6 | 5 | 5 | **30** | 4.8% |
| 10 | **T12** | Hidràulica | 7 | 6 | 5 | 4 | 4 | 4 | **30** | 4.8% |
| 11 | **T17** | Mecànica | 7 | 5 | 5 | 5 | 3 | 5 | **30** | 4.8% |
| 12 | **T18** | Motors | 6 | 6 | 2 | 4 | 3 | 4 | **25** | 4.0% |
| 13 | **T24** | Construcció I — Materials | 4 | 3 | 4 | 4 | 4 | 5 | **24** | 3.8% |
| 14 | **T28** | Gasos (instal·lacions de gas) | · | · | 7 | 5 | 4 | 4 | **20** | 3.2% |
| 15 | **T30** | Geografia física de Catalunya | 6 | 4 | 1 | 3 | 2 | 3 | **19** | 3.0% |
| 16 | **T29** | Cartografia | 6 | 6 | 3 | 1 | 1 | 1 | **18** | 2.9% |
| 17 | **T13** | Electricitat. Magnituds elèctriques | · | 2 | 4 | 3 | 3 | 5 | **17** | 2.7% |
| 18 | **T6** | Llei de bombers (5/1994) i de protecció civil (4/1997) | 4 | 3 | 2 | 2 | 2 | 2 | **15** | 2.4% |
| 19 | **T7** | Decret de guàrdia (276/2016) i Decret d'Interior (12/2023) | · | 5 | 3 | 2 | 2 | 2 | **14** | 2.2% |
| 20 | **T15** | Conceptes mèdics bàsics | · | · | · | 5 | 4 | 4 | **13** | 2.1% |
| 21 | **T3** | PRL i EPIS | 3 | 3 | 2 | 1 | 2 | 1 | **12** | 1.9% |
| 22 | **T20** | Mecànica de vehicles | · | · | 2 | 2 | 5 | 3 | **12** | 1.9% |
| 23 | **T26** | Components i aparells elèctrics | 2 | 1 | 1 | 4 | 1 | 3 | **12** | 1.9% |
| 24 | **T14** | Meteorologia | 3 | 3 | 2 | 1 | 1 | 1 | **11** | 1.7% |
| 25 | **T2** | Funció pública | 3 | 3 | 1 | · | 1 | 2 | **10** | 1.6% |
| 26 | **T19** | Elements d'instal·lacions de fluids | · | · | · | 2 | 4 | 4 | **10** | 1.6% |
| 27 | **T1** | Constitució i Estatut | 3 | 2 | 1 | 1 | 1 | 1 | **9** | 1.4% |
| 28 | **T32** | Organització administrativa a Catalunya | · | 1 | 2 | 2 | 2 | 2 | **9** | 1.4% |
| 29 | **T31** | Geografia humana de Catalunya | 2 | 1 | 2 | 1 | 1 | 1 | **8** | 1.3% |
| 30 | **T16** | Vegetació | 2 | · | · | 1 | 2 | 1 | **6** | 1.0% |
| 31 | **T5** | Llei d'igualtat de gènere (17/2015) | · | · | 1 | 2 | 1 | 1 | **5** | 0.8% |
| 32 | **T4** | Llei d'igualtat de tracte i no-discriminació (19/2020) | · | · | · | 1 | 1 | 1 | **3** | 0.5% |

**Cua de temes** (0 preguntes): cap — els 32 temes han sortit

### Lectura ràpida

- **Els 5 temes més pesats** concentren el **27%** de l'examen: **T9** Naturalesa del foc (38) · **T8** Física (36) · **T21** Risc químic (33) · **T22** Protecció contra incendis (33) · **T25** Construcció II — Edificació (33).
- **10 temes dels 32** (31%) ja cobreixen la **meitat** de les preguntes.
- Els 32 temes **no** pesen igual: del més preguntat (**38**) al menys (**3**).
- ⚠️ **Hi ha empats**: T21, T22, T25 i T27 tenen **33** preguntes cadascun. El «top 5» és arbitrari a partir d'aquí.

### ⚠️ El temari de l'examen **no és estable**

Hi ha temes que **no existien** a les primeres convocatòries i després pesen molt.
Això vol dir que **la mitjana de les 6 convocatòries infravalora** els temes recents.

| Tema | Nom | 1a aparició | Total | Des de la 1a aparició |
|:---:|---|:---:|---:|---|
| **T5** | Llei d'igualtat de gènere (17/2015) | 2021 | 5 | 5 preg. en 4 convocatòries (**1.2/examen**) |
| **T20** | Mecànica de vehicles | 2021 | 12 | 12 preg. en 4 convocatòries (**3.0/examen**) |
| **T28** | Gasos (instal·lacions de gas) | 2021 | 20 | 20 preg. en 4 convocatòries (**5.0/examen**) |
| **T4** | Llei d'igualtat de tracte i no-discriminació (19/2020) | 2023 | 3 | 3 preg. en 3 convocatòries (**1.0/examen**) |
| **T15** | Conceptes mèdics bàsics | 2023 | 13 | 13 preg. en 3 convocatòries (**4.3/examen**) |
| **T19** | Elements d'instal·lacions de fluids | 2023 | 10 | 10 preg. en 3 convocatòries (**3.3/examen**) |


> Els més afectats: **T28** (Gasos (instal·lacions de gas), 5.0 preg./examen des del 2021) i **T15** (Conceptes mèdics bàsics, 4.3 preg./examen des del 2023). Si es prioritza per la **mitjana global**, aquests temes surten
> artificialment baixos. Per estudiar, pesa més **les convocatòries recents**.

> ⚠️ **T19** és un cas a part: apareix el 2023 perquè fins llavors les seves preguntes
> (bombes, turbines, vàlvules) es classificaven a T12. Es va corregir a la validació (`V-04`),
> però no es pot descartar que en quedi alguna d'abans del 2023 a un altre tema.

---

## Últimes 3 convocatòries — 2023 · 2024 · 2025

**315 preguntes.** És la foto **més rellevant per estudiar**: el temari de l'examen ha
canviat (veure «el temari no és estable» més amunt), i les convocatòries antigues
arrosseguen temes que ja no pesen igual.

La columna **Δ** compara amb el pes global de les 6 convocatòries: ⬆️ el tema puja,
⬇️ baixa. Ordenada de més a menys preguntat.

| # | Tema | Nom | 2023 | 2024 | 2025 | **Total** | % | Global % | Δ |
|---:|:---:|---|---:|---:|---:|---:|---:|---:|:--:|
| 1 | **T27** | Instal·lacions elèctriques | 5 | 9 | 5 | **19** | 6.0% | 5.2% | ⬆️ |
| 2 | **T8** | Física | 8 | 6 | 4 | **18** | 5.7% | 5.7% | · |
| 3 | **T9** | Naturalesa del foc | 6 | 7 | 5 | **18** | 5.7% | 6.0% | · |
| 4 | **T22** | Protecció contra incendis | 6 | 5 | 6 | **17** | 5.4% | 5.2% | · |
| 5 | **T10** | Mètodes i agents extintors | 6 | 5 | 5 | **16** | 5.1% | 4.8% | · |
| 6 | **T11** | Química | 5 | 5 | 6 | **16** | 5.1% | 4.9% | · |
| 7 | **T21** | Risc químic | 5 | 5 | 6 | **16** | 5.1% | 5.2% | · |
| 8 | **T15** | Conceptes mèdics bàsics | 5 | 4 | 4 | **13** | 4.1% | 2.1% | ⬆️ |
| 9 | **T17** | Mecànica | 5 | 3 | 5 | **13** | 4.1% | 4.8% | ⬇️ |
| 10 | **T23** | Atenció sanitària | 4 | 5 | 4 | **13** | 4.1% | 4.9% | ⬇️ |
| 11 | **T24** | Construcció I — Materials | 4 | 4 | 5 | **13** | 4.1% | 3.8% | · |
| 12 | **T28** | Gasos (instal·lacions de gas) | 5 | 4 | 4 | **13** | 4.1% | 3.2% | ⬆️ |
| 13 | **T12** | Hidràulica | 4 | 4 | 4 | **12** | 3.8% | 4.8% | ⬇️ |
| 14 | **T25** | Construcció II — Edificació | 4 | 4 | 4 | **12** | 3.8% | 5.2% | ⬇️ |
| 15 | **T13** | Electricitat. Magnituds elèctriques | 3 | 3 | 5 | **11** | 3.5% | 2.7% | ⬆️ |
| 16 | **T18** | Motors | 4 | 3 | 4 | **11** | 3.5% | 4.0% | · |
| 17 | **T19** | Elements d'instal·lacions de fluids | 2 | 4 | 4 | **10** | 3.2% | 1.6% | ⬆️ |
| 18 | **T20** | Mecànica de vehicles | 2 | 5 | 3 | **10** | 3.2% | 1.9% | ⬆️ |
| 19 | **T26** | Components i aparells elèctrics | 4 | 1 | 3 | **8** | 2.5% | 1.9% | ⬆️ |
| 20 | **T30** | Geografia física de Catalunya | 3 | 2 | 3 | **8** | 2.5% | 3.0% | · |
| 21 | **T6** | Llei de bombers (5/1994) i de protecció civil (4/1997) | 2 | 2 | 2 | **6** | 1.9% | 2.4% | · |
| 22 | **T7** | Decret de guàrdia (276/2016) i Decret d'Interior (12/2023) | 2 | 2 | 2 | **6** | 1.9% | 2.2% | · |
| 23 | **T32** | Organització administrativa a Catalunya | 2 | 2 | 2 | **6** | 1.9% | 1.4% | · |
| 24 | **T3** | PRL i EPIS | 1 | 2 | 1 | **4** | 1.3% | 1.9% | ⬇️ |
| 25 | **T5** | Llei d'igualtat de gènere (17/2015) | 2 | 1 | 1 | **4** | 1.3% | 0.8% | · |
| 26 | **T16** | Vegetació | 1 | 2 | 1 | **4** | 1.3% | 1.0% | · |
| 27 | **T1** | Constitució i Estatut | 1 | 1 | 1 | **3** | 1.0% | 1.4% | · |
| 28 | **T2** | Funció pública | · | 1 | 2 | **3** | 1.0% | 1.6% | ⬇️ |
| 29 | **T4** | Llei d'igualtat de tracte i no-discriminació (19/2020) | 1 | 1 | 1 | **3** | 1.0% | 0.5% | · |
| 30 | **T14** | Meteorologia | 1 | 1 | 1 | **3** | 1.0% | 1.7% | ⬇️ |
| 31 | **T29** | Cartografia | 1 | 1 | 1 | **3** | 1.0% | 2.9% | ⬇️ |
| 32 | **T31** | Geografia humana de Catalunya | 1 | 1 | 1 | **3** | 1.0% | 1.3% | · |

**Temes sense cap pregunta a les 3 últimes** (0): —

- **Guanyen pes**: **T15** Conceptes mèdics bàsics (+2.1 pt) · **T19** Elements d'instal·lacions de fluids (+1.6 pt) · **T20** Mecànica de vehicles (+1.3 pt)
- **Perden pes**: **T29** Cartografia (-1.9 pt) · **T25** Construcció II — Edificació (-1.4 pt) · **T12** Hidràulica (-1.0 pt)

> ⚠️ Inclou el **2025**, que és el *hold-out cec*. Si el vols excloure, les 3 últimes
> convocatòries **de contingut** són 2021 · 2023 · 2024.

---

## 🎯 Per a qui es presenta a la convocatòria de 2026

> **La conclusió en una frase:** hi ha **16 temes estables** que surten sempre i cobreixen
> el **73%** de l'examen; els altres 16 només en valen el 27%.

Tot el que segueix es calcula sobre les **3 últimes convocatòries** (2023 · 2024 · 2025, 315 preguntes),
no sobre les 6: el temari de l'examen ha canviat i les convocatòries velles enganyen.

### 1. Els 16 temes que **mai fallen**

Tenen **≥ 3 preguntes a cadascuna** de les 3 últimes convocatòries. No són una aposta:
són el terra de l'examen.

|  Tema   | Nom                                 | 2023 | 2024 | 2025 | Mitjana | Rang |
| :-----: | ----------------------------------- | ---: | ---: | ---: | ------: | :--: |
| **T27** | Instal·lacions elèctriques          |    5 |    9 |    5 | **6.3** | 5–9  |
| **T8**  | Física                              |    8 |    6 |    4 | **6.0** | 4–8  |
| **T9**  | Naturalesa del foc                  |    6 |    7 |    5 | **6.0** | 5–7  |
| **T22** | Protecció contra incendis           |    6 |    5 |    6 | **5.7** | 5–6  |
| **T10** | Mètodes i agents extintors          |    6 |    5 |    5 | **5.3** | 5–6  |
| **T11** | Química                             |    5 |    5 |    6 | **5.3** | 5–6  |
| **T21** | Risc químic                         |    5 |    5 |    6 | **5.3** | 5–6  |
| **T15** | Conceptes mèdics bàsics             |    5 |    4 |    4 | **4.3** | 4–5  |
| **T17** | Mecànica                            |    5 |    3 |    5 | **4.3** | 3–5  |
| **T23** | Atenció sanitària                   |    4 |    5 |    4 | **4.3** | 4–5  |
| **T24** | Construcció I — Materials           |    4 |    4 |    5 | **4.3** | 4–5  |
| **T28** | Gasos (instal·lacions de gas)       |    5 |    4 |    4 | **4.3** | 4–5  |
| **T12** | Hidràulica                          |    4 |    4 |    4 | **4.0** | 4–4  |
| **T25** | Construcció II — Edificació         |    4 |    4 |    4 | **4.0** | 4–4  |
| **T13** | Electricitat. Magnituds elèctriques |    3 |    3 |    5 | **3.7** | 3–5  |
| **T18** | Motors                              |    4 |    3 |    4 | **3.7** | 3–4  |

**Cobreixen 231 de 315 preguntes = 73%.** Amb els **10 temes més preguntats** ja tens la **meitat**.

### 2. On és realment el pes: per famílies

| Família                     | Temes                           | Preg. |     % | Per examen |
| --------------------------- | ------------------------------- | ----: | ----: | ---------: |
| **Ciències base**           | T8, T11, T12, T17               |    59 | 18.7% |       19.7 |
| **Foc i extinció**          | T9, T10, T22                    |    51 | 16.2% |       17.0 |
| **Electricitat i gas**      | T13, T26, T27, T28              |    51 | 16.2% |       17.0 |
| **Legals + organització**   | T1, T2, T3, T4, T5, T6, T7, T32 |    35 | 11.1% |       11.7 |
| **Motors i vehicles**       | T18, T19, T20                   |    31 |  9.8% |       10.3 |
| **Sanitari**                | T15, T23                        |    26 |  8.3% |        8.7 |
| **Construcció**             | T24, T25                        |    25 |  7.9% |        8.3 |
| **Risc químic**             | T21                             |    16 |  5.1% |        5.3 |
| **Geografia i cartografia** | T29, T30, T31                   |    14 |  4.4% |        4.7 |
| **Vegetació i meteo**       | T14, T16                        |     7 |  2.2% |        2.3 |

- **Ciències base, Foc i extinció, Electricitat i gas** sumen el **51%** de l'examen amb només 11 temes.
- ⚠️ **Els 8 temes legals** (T1–T7, T32) són molt volum d'estudi i valen només el **11%** (11.7 preg./examen).
  No són prescindibles, però **no compensen** com a prioritat: són memorístics i cauen pocs punts.

### 3. La cua llarga: 12 temes, 15% de l'examen

Amb **≤ 2 preguntes de mitjana**: **T1** (1.0) · **T2** (1.0) · **T4** (1.0) · **T14** (1.0) · **T29** (1.0) · **T31** (1.0) · **T3** (1.3) · **T5** (1.3) · **T16** (1.3) · **T6** (2.0) · **T7** (2.0) · **T32** (2.0)

Són l'últim lloc on invertir temps. Però **cap tema val zero**: els 32 han sortit alguna vegada.

### 4. Què vigilar

**Tendència a la baixa** (cauen les 3 convocatòries seguides):
- **T8** Física: 8 → 6 → 4. No és soroll, és una caiguda sostinguda.

**Tendència a l'alça** (pugen les 3 seguides):
- **T2** Funció pública: 0 → 1 → 2.

**Volatilitat sense direcció** (rang ≥ 3, però sense tendència — això sí és soroll):
- **T27** Instal·lacions elèctriques: 5 → 9 → 5. Mitjana 6.3, però pot ser 5 o 9.
- **T20** Mecànica de vehicles: 2 → 5 → 3. Mitjana 3.3, però pot ser 2 o 5.
- **T26** Components i aparells elèctrics: 4 → 1 → 3. Mitjana 2.7, però pot ser 1 o 4.

> Amb **3 punts de dades** no es pot distingir una tendència real d'una coincidència.
> Tracta-ho com un **avis de vigilància**, no com una prediccio.

> ⚠️ **Tres advertències honestes.**
> 1. Això descriu **el que va caure**, no el que caurà. Les **bases oficials de 2026** manen;
>    si canvia el temari, aquestes taules queden obsoletes.
> 2. Els comptatges inclouen les **anul·lades** i les **de reserva** (decisió `V-10a`), o sigui
>    sobre conjunts de **105**, no de les 95 regulars. Serveixen per **ordenar**, no com a
>    número exacte de preguntes que et cauran.
> 3. **T19** apareix baix i tard per un artefacte nostre: fins al 2023 les seves preguntes es
>    classificaven a T12. El seu pes real dels primers anys és desconegut.

---

## Per convocatòria

Cada taula, ordenada de més a menys preguntat. 105 preguntes per convocatòria.

### 2019·1 — `81/19.1`

| # | Tema | Nom | Preg. | % |
|---:|:---:|---|---:|---:|
| 1 | **T9** | Naturalesa del foc | 7 | 6.7% |
| 2 | **T12** | Hidràulica | 7 | 6.7% |
| 3 | **T17** | Mecànica | 7 | 6.7% |
| 4 | **T18** | Motors | 6 | 5.7% |
| 5 | **T21** | Risc químic | 6 | 5.7% |
| 6 | **T23** | Atenció sanitària | 6 | 5.7% |
| 7 | **T25** | Construcció II — Edificació | 6 | 5.7% |
| 8 | **T29** | Cartografia | 6 | 5.7% |
| 9 | **T30** | Geografia física de Catalunya | 6 | 5.7% |
| 10 | **T11** | Química | 5 | 4.8% |
| 11 | **T22** | Protecció contra incendis | 5 | 4.8% |
| 12 | **T6** | Llei de bombers (5/1994) i de protecció civil (4/1997) | 4 | 3.8% |
| 13 | **T8** | Física | 4 | 3.8% |
| 14 | **T10** | Mètodes i agents extintors | 4 | 3.8% |
| 15 | **T24** | Construcció I — Materials | 4 | 3.8% |
| 16 | **T27** | Instal·lacions elèctriques | 4 | 3.8% |
| 17 | **T1** | Constitució i Estatut | 3 | 2.9% |
| 18 | **T2** | Funció pública | 3 | 2.9% |
| 19 | **T3** | PRL i EPIS | 3 | 2.9% |
| 20 | **T14** | Meteorologia | 3 | 2.9% |
| 21 | **T16** | Vegetació | 2 | 1.9% |
| 22 | **T26** | Components i aparells elèctrics | 2 | 1.9% |
| 23 | **T31** | Geografia humana de Catalunya | 2 | 1.9% |

**Temes sense cap pregunta** (9): T4, T5, T7, T13, T15, T19, T20, T28, T32

### 2019·2 — `81/19.2`

| # | Tema | Nom | Preg. | % |
|---:|:---:|---|---:|---:|
| 1 | **T25** | Construcció II — Edificació | 8 | 7.6% |
| 2 | **T8** | Física | 7 | 6.7% |
| 3 | **T9** | Naturalesa del foc | 7 | 6.7% |
| 4 | **T12** | Hidràulica | 6 | 5.7% |
| 5 | **T18** | Motors | 6 | 5.7% |
| 6 | **T21** | Risc químic | 6 | 5.7% |
| 7 | **T23** | Atenció sanitària | 6 | 5.7% |
| 8 | **T29** | Cartografia | 6 | 5.7% |
| 9 | **T7** | Decret de guàrdia (276/2016) i Decret d'Interior (12/2023) | 5 | 4.8% |
| 10 | **T10** | Mètodes i agents extintors | 5 | 4.8% |
| 11 | **T11** | Química | 5 | 4.8% |
| 12 | **T17** | Mecànica | 5 | 4.8% |
| 13 | **T22** | Protecció contra incendis | 5 | 4.8% |
| 14 | **T30** | Geografia física de Catalunya | 4 | 3.8% |
| 15 | **T2** | Funció pública | 3 | 2.9% |
| 16 | **T3** | PRL i EPIS | 3 | 2.9% |
| 17 | **T6** | Llei de bombers (5/1994) i de protecció civil (4/1997) | 3 | 2.9% |
| 18 | **T14** | Meteorologia | 3 | 2.9% |
| 19 | **T24** | Construcció I — Materials | 3 | 2.9% |
| 20 | **T1** | Constitució i Estatut | 2 | 1.9% |
| 21 | **T13** | Electricitat. Magnituds elèctriques | 2 | 1.9% |
| 22 | **T27** | Instal·lacions elèctriques | 2 | 1.9% |
| 23 | **T26** | Components i aparells elèctrics | 1 | 1.0% |
| 24 | **T31** | Geografia humana de Catalunya | 1 | 1.0% |
| 25 | **T32** | Organització administrativa a Catalunya | 1 | 1.0% |

**Temes sense cap pregunta** (7): T4, T5, T15, T16, T19, T20, T28

### 2021 — `81/21`

|   # |  Tema   | Nom                                                        | Preg. |    % |
| --: | :-----: | ---------------------------------------------------------- | ----: | ---: |
|   1 | **T27** | Instal·lacions elèctriques                                 |     8 | 7.6% |
|   2 | **T8**  | Física                                                     |     7 | 6.7% |
|   3 | **T25** | Construcció II — Edificació                                |     7 | 6.7% |
|   4 | **T28** | Gasos (instal·lacions de gas)                              |     7 | 6.7% |
|   5 | **T9**  | Naturalesa del foc                                         |     6 | 5.7% |
|   6 | **T22** | Protecció contra incendis                                  |     6 | 5.7% |
|   7 | **T23** | Atenció sanitària                                          |     6 | 5.7% |
|   8 | **T10** | Mètodes i agents extintors                                 |     5 | 4.8% |
|   9 | **T11** | Química                                                    |     5 | 4.8% |
|  10 | **T12** | Hidràulica                                                 |     5 | 4.8% |
|  11 | **T17** | Mecànica                                                   |     5 | 4.8% |
|  12 | **T21** | Risc químic                                                |     5 | 4.8% |
|  13 | **T13** | Electricitat. Magnituds elèctriques                        |     4 | 3.8% |
|  14 | **T24** | Construcció I — Materials                                  |     4 | 3.8% |
|  15 | **T7**  | Decret de guàrdia (276/2016) i Decret d'Interior (12/2023) |     3 | 2.9% |
|  16 | **T29** | Cartografia                                                |     3 | 2.9% |
|  17 | **T3**  | PRL i EPIS                                                 |     2 | 1.9% |
|  18 | **T6**  | Llei de bombers (5/1994) i de protecció civil (4/1997)     |     2 | 1.9% |
|  19 | **T14** | Meteorologia                                               |     2 | 1.9% |
|  20 | **T18** | Motors                                                     |     2 | 1.9% |
|  21 | **T20** | Mecànica de vehicles                                       |     2 | 1.9% |
|  22 | **T31** | Geografia humana de Catalunya                              |     2 | 1.9% |
|  23 | **T32** | Organització administrativa a Catalunya                    |     2 | 1.9% |
|  24 | **T1**  | Constitució i Estatut                                      |     1 | 1.0% |
|  25 | **T2**  | Funció pública                                             |     1 | 1.0% |
|  26 | **T5**  | Llei d'igualtat de gènere (17/2015)                        |     1 | 1.0% |
|  27 | **T26** | Components i aparells elèctrics                            |     1 | 1.0% |
|  28 | **T30** | Geografia física de Catalunya                              |     1 | 1.0% |

**Temes sense cap pregunta** (4): T4, T15, T16, T19

### 2023 — `81/23`

| # | Tema | Nom | Preg. | % |
|---:|:---:|---|---:|---:|
| 1 | **T8** | Física | 8 | 7.6% |
| 2 | **T9** | Naturalesa del foc | 6 | 5.7% |
| 3 | **T10** | Mètodes i agents extintors | 6 | 5.7% |
| 4 | **T22** | Protecció contra incendis | 6 | 5.7% |
| 5 | **T11** | Química | 5 | 4.8% |
| 6 | **T15** | Conceptes mèdics bàsics | 5 | 4.8% |
| 7 | **T17** | Mecànica | 5 | 4.8% |
| 8 | **T21** | Risc químic | 5 | 4.8% |
| 9 | **T27** | Instal·lacions elèctriques | 5 | 4.8% |
| 10 | **T28** | Gasos (instal·lacions de gas) | 5 | 4.8% |
| 11 | **T12** | Hidràulica | 4 | 3.8% |
| 12 | **T18** | Motors | 4 | 3.8% |
| 13 | **T23** | Atenció sanitària | 4 | 3.8% |
| 14 | **T24** | Construcció I — Materials | 4 | 3.8% |
| 15 | **T25** | Construcció II — Edificació | 4 | 3.8% |
| 16 | **T26** | Components i aparells elèctrics | 4 | 3.8% |
| 17 | **T13** | Electricitat. Magnituds elèctriques | 3 | 2.9% |
| 18 | **T30** | Geografia física de Catalunya | 3 | 2.9% |
| 19 | **T5** | Llei d'igualtat de gènere (17/2015) | 2 | 1.9% |
| 20 | **T6** | Llei de bombers (5/1994) i de protecció civil (4/1997) | 2 | 1.9% |
| 21 | **T7** | Decret de guàrdia (276/2016) i Decret d'Interior (12/2023) | 2 | 1.9% |
| 22 | **T19** | Elements d'instal·lacions de fluids | 2 | 1.9% |
| 23 | **T20** | Mecànica de vehicles | 2 | 1.9% |
| 24 | **T32** | Organització administrativa a Catalunya | 2 | 1.9% |
| 25 | **T1** | Constitució i Estatut | 1 | 1.0% |
| 26 | **T3** | PRL i EPIS | 1 | 1.0% |
| 27 | **T4** | Llei d'igualtat de tracte i no-discriminació (19/2020) | 1 | 1.0% |
| 28 | **T14** | Meteorologia | 1 | 1.0% |
| 29 | **T16** | Vegetació | 1 | 1.0% |
| 30 | **T29** | Cartografia | 1 | 1.0% |
| 31 | **T31** | Geografia humana de Catalunya | 1 | 1.0% |

**Temes sense cap pregunta** (1): T2

### 2024 — `81/24`

| # | Tema | Nom | Preg. | % |
|---:|:---:|---|---:|---:|
| 1 | **T27** | Instal·lacions elèctriques | 9 | 8.6% |
| 2 | **T9** | Naturalesa del foc | 7 | 6.7% |
| 3 | **T8** | Física | 6 | 5.7% |
| 4 | **T10** | Mètodes i agents extintors | 5 | 4.8% |
| 5 | **T11** | Química | 5 | 4.8% |
| 6 | **T20** | Mecànica de vehicles | 5 | 4.8% |
| 7 | **T21** | Risc químic | 5 | 4.8% |
| 8 | **T22** | Protecció contra incendis | 5 | 4.8% |
| 9 | **T23** | Atenció sanitària | 5 | 4.8% |
| 10 | **T12** | Hidràulica | 4 | 3.8% |
| 11 | **T15** | Conceptes mèdics bàsics | 4 | 3.8% |
| 12 | **T19** | Elements d'instal·lacions de fluids | 4 | 3.8% |
| 13 | **T24** | Construcció I — Materials | 4 | 3.8% |
| 14 | **T25** | Construcció II — Edificació | 4 | 3.8% |
| 15 | **T28** | Gasos (instal·lacions de gas) | 4 | 3.8% |
| 16 | **T13** | Electricitat. Magnituds elèctriques | 3 | 2.9% |
| 17 | **T17** | Mecànica | 3 | 2.9% |
| 18 | **T18** | Motors | 3 | 2.9% |
| 19 | **T3** | PRL i EPIS | 2 | 1.9% |
| 20 | **T6** | Llei de bombers (5/1994) i de protecció civil (4/1997) | 2 | 1.9% |
| 21 | **T7** | Decret de guàrdia (276/2016) i Decret d'Interior (12/2023) | 2 | 1.9% |
| 22 | **T16** | Vegetació | 2 | 1.9% |
| 23 | **T30** | Geografia física de Catalunya | 2 | 1.9% |
| 24 | **T32** | Organització administrativa a Catalunya | 2 | 1.9% |
| 25 | **T1** | Constitució i Estatut | 1 | 1.0% |
| 26 | **T2** | Funció pública | 1 | 1.0% |
| 27 | **T4** | Llei d'igualtat de tracte i no-discriminació (19/2020) | 1 | 1.0% |
| 28 | **T5** | Llei d'igualtat de gènere (17/2015) | 1 | 1.0% |
| 29 | **T14** | Meteorologia | 1 | 1.0% |
| 30 | **T26** | Components i aparells elèctrics | 1 | 1.0% |
| 31 | **T29** | Cartografia | 1 | 1.0% |
| 32 | **T31** | Geografia humana de Catalunya | 1 | 1.0% |

**Temes sense cap pregunta** (0): —

### 2025 — `81/25`  *(hold-out cec)*

| # | Tema | Nom | Preg. | % |
|---:|:---:|---|---:|---:|
| 1 | **T11** | Química | 6 | 5.7% |
| 2 | **T21** | Risc químic | 6 | 5.7% |
| 3 | **T22** | Protecció contra incendis | 6 | 5.7% |
| 4 | **T9** | Naturalesa del foc | 5 | 4.8% |
| 5 | **T10** | Mètodes i agents extintors | 5 | 4.8% |
| 6 | **T13** | Electricitat. Magnituds elèctriques | 5 | 4.8% |
| 7 | **T17** | Mecànica | 5 | 4.8% |
| 8 | **T24** | Construcció I — Materials | 5 | 4.8% |
| 9 | **T27** | Instal·lacions elèctriques | 5 | 4.8% |
| 10 | **T8** | Física | 4 | 3.8% |
| 11 | **T12** | Hidràulica | 4 | 3.8% |
| 12 | **T15** | Conceptes mèdics bàsics | 4 | 3.8% |
| 13 | **T18** | Motors | 4 | 3.8% |
| 14 | **T19** | Elements d'instal·lacions de fluids | 4 | 3.8% |
| 15 | **T23** | Atenció sanitària | 4 | 3.8% |
| 16 | **T25** | Construcció II — Edificació | 4 | 3.8% |
| 17 | **T28** | Gasos (instal·lacions de gas) | 4 | 3.8% |
| 18 | **T20** | Mecànica de vehicles | 3 | 2.9% |
| 19 | **T26** | Components i aparells elèctrics | 3 | 2.9% |
| 20 | **T30** | Geografia física de Catalunya | 3 | 2.9% |
| 21 | **T2** | Funció pública | 2 | 1.9% |
| 22 | **T6** | Llei de bombers (5/1994) i de protecció civil (4/1997) | 2 | 1.9% |
| 23 | **T7** | Decret de guàrdia (276/2016) i Decret d'Interior (12/2023) | 2 | 1.9% |
| 24 | **T32** | Organització administrativa a Catalunya | 2 | 1.9% |
| 25 | **T1** | Constitució i Estatut | 1 | 1.0% |
| 26 | **T3** | PRL i EPIS | 1 | 1.0% |
| 27 | **T4** | Llei d'igualtat de tracte i no-discriminació (19/2020) | 1 | 1.0% |
| 28 | **T5** | Llei d'igualtat de gènere (17/2015) | 1 | 1.0% |
| 29 | **T14** | Meteorologia | 1 | 1.0% |
| 30 | **T16** | Vegetació | 1 | 1.0% |
| 31 | **T29** | Cartografia | 1 | 1.0% |
| 32 | **T31** | Geografia humana de Catalunya | 1 | 1.0% |

**Temes sense cap pregunta** (0): —

---

## Com es regenera

Aquest document és **derivat**: no s'edita a mà. Si canvia la classificació d'alguna
pregunta, es torna a generar comptant `tema_sugerido` sobre els dos fitxers de dades.
La classificació és a [[VALIDACIO_CLASSIFICACIO]]; les fronteres, a [[01_Temario/_Fronteres|_Fronteres]].
