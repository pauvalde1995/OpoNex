---
titol: PLAN — Migració al temari 2026
font_temari: Resolució ISP/2428/2026 (DOGC 9709, 16.7.2026)
creat: 2026-07-16
estat: viu (actualitzar a mesura que avança)
---

# PLAN — Migració al temari 2026

Full de ruta únic per adaptar OpoNex al **temari nou de 34 temes**.
Referències: [[01_Temario/_Index_Temari]] · [[01_Temario/_Delta_Temari_2026]] · [[01_Temario/_Fronteres]].
Punt d'entrada: [[ESTADO]] · Validació: [[VALIDACIO_TEMARI]] · [[VALIDACIO_CLASSIFICACIO]] · [[VALIDACIO_PREGUNTES]] · Normes: [[01_Temario/NORMATIVA|NORMATIVA]].

## Fases

- [x] **Fase 0 · Organització** — Índex de 34 temes, Delta vell↔nou, memòria. *(16/07)*
- [x] **Fase 1 · Regenerar el temari** — 34 notes noves des de fonts primàries. ✅ **34/34** *(19/07)*. ✅ **Totes revisades i donades per bones per Pau el 27/07** → `estat: revisat`.
- [x] **Fase 2 · Remapejar el banc** — ✅ *(27/07)* **Banc 2026**: 568 preguntes als 34 temes, 62 excloses amb motiu → [[02_Examenes/Banc_2026/RESUM|RESUM]]. ⏳ falta regenerar [[ESTADISTICAS]].
- [ ] **Fase 3 · Feature de Test** — pantalla de fer test; tancar `appendHours(h, 'test')`.

> [!note] Per continuar (propera sessió) — actualitzat 27/07/2026
> ✅ **TEMARI TANCAT** (V1 i V3, 34/34) · ✅ **BANC REMAPEJAT** (Banc 2026, 568 preguntes).
> **PRIMER DE TOT, decisions d'en Pau** → [[02_Examenes/Banc_2026/RESUM|RESUM]] §3:
> 1. 🔴 **`V-14`** · les **15 preguntes de mecànica interna del motor** que no tenen cap tema → proposta `fora-2026`.
> 2. 🔴 **31 fronteres** del remapeig (§B del RESUM).
> 3. 🔴 **`V-11`** · les 4 de **BLEVE**: bases → T27, banc → T8.
>
> **I després:**
> 4. **Estratègia del BANC DE PREGUNTES** — la decisió clau és **amb quin criteri es fixa el volum
>    dels 15 temes nous**, que tenen pes històric zero. → [[VALIDACIO_PREGUNTES]] (P1–P6 per
>    ratificar) · pilot `04_Preguntas_IA/P09_Fisica.md`.
> 5. **V2** · creuar cada nota amb les seves preguntes del banc i escriure els blocs
>    `Clau d'examen` + omplir el camp `ancora`. És l'últim control obert del temari i alimenta P1.
> 6. **Manteniment**: regenerar [[ESTADISTICAS]] (cal adaptar `gen_estadistiques.py` al banc nou)
>    i pujar `_Meta/Diseno-BD.md` de 32 a **34 temes**.

> [!warning] Pendents detectats en fer les seccions complementàries
> - 🔴 **Blocs sencers que el temari 2026 ha eliminat** i que caldria recuperar **si el temari resulta ser obert**: mecànica del motor i sistemes (**T19**) · càlcul estructural, CTE, arcs/voltes/cobertes (**T15**) · anatomia i fisiologia (**T28**) · extintors, BIE i factor K (**T23**) · components elèctrics (**T12**, vella T26) · les 13 classes ADR i la BLEVE (**T27**).
> - ⚠️ **Temes eliminats que fan de forat**: **T14 Meteorologia** (afecta T31 i **T34**) · **T16 Vegetació** (afecta T25) · **T30 Geografia física** (afecta **T34**). Decisió de Pau (18/07): **no reubicar-los**.
> - ⚠️ **Contradicció manual↔llei a T21**: el manual diu 3 autoritats de PC; la **Llei 4/1997 art. 40 en diu 2** a Catalunya. En preguntes que citin articles, **mana el text legal**.
> - ⚠️ **T18 no tenia predecessor real** (el PLAN deia «part T20» però la vella T20 era mecànica → T19). Corregit a la taula.

### Estat de les seccions complementàries (convenció 8) — ✅ **28/28 COMPLET**

Pau va aprovar el pilot (T13, T28) el 18/07 i va demanar aplicar-ho a totes.
`F` = Fórmules i xifres clau · `V` = Vocabulari · `A` = Annex · 🆕 = sense predecessor (Annex breu).

| Tema | Vell | Estat | Nota |
|---|---|---|---|
| **T04 Igualtat** | T04+T05 | ✅ F·V·A | 🆕 bloc legal. «Fórmules» = 40–60% paritària, terminis i recomptes. 🔴 §12 Protocol pendent de font |
| **T03 PRL i EPI** | T03 (part legal) | ✅ F·V·A | 🆕 **bloc legal**: «Fórmules» = llindars de plantilla, terminis i categories. Annex des de l'inventari «→ T3» de T20 |
| T08 Teoria del foc | T09+T10 | ✅ F·V·A | 4 reaccions químiques; BLEVE→T27, forestal→T25 |
| T09 Física | T08+T17 | ✅ F·V·A | ~70 fórmules, el tema amb més; factor per angle de politges |
| T10 Química | T11 | ✅ F·V·A | taula de **reaccions químiques** (font de l'eina de tests); ADR dels gasos |
| T11 Electricitat | T13 | ✅ F·V·A | aparells de mesura; bloc d'instal·lació marcat **→ T12** |
| T12 Instal·lacions | T27+T26+T28 | ✅ F·V·A | ✅ resol la remissió «→T12» de T11. ✅ 2 comentaris `> PAU` aplicats (19/07). Falta el bloc de COMPONENTS (vella T26) |
| T13 Hidràulica | T12+T19 | ✅ F·V·A | **pilot** |
| T14 Cartografia | T29 | ✅ F·V·A | el manual APORTA (COE/SOC/SIG) però PERD teoria (geoide, projeccions, 3 nords) |
| T15 Construcció | T24+T25 | ✅ F·V·A | 🔴 Annex de màxim risc; ~110 termes; 25 refs. d'examen |
| T16 Assist. tècniques | 🆕 | ✅ F·V·A | Annex breu (🆕). Distàncies motoserra, eines per porta |
| T17 Comunicacions | 🆕 | ✅ F·V·A | ⚠️ els `## Annexos` del manual renombrats `## Annexos del manual` per desambiguar |
| T18 Vehicles | — | ✅ F·V·A | 🔴 CORRECCIÓ: no té predecessor real (la vella T20 era mecànica → T19). Taula de les 4 autobombes |
| T19 Conducció i mecànica | T18+T20 | ✅ F·V·A | 🔴 Annex més gran del bloc E: el manual ha eliminat TOTA la mecànica del motor i els sistemes |
| T20 EPI | part T03 | ✅ F·V·A | 🔴 la vella T03 barrejava LLEI de PRL + EPI: l'Annex recull només EPI/toxicologia; bloc legal llistat «→ T3» ✅ **consumit el 19/07 en redactar T3** |
| T21 Gestió d'emergències | part T06 | ✅ F·V·A | mateix cas que T20: la vella T06 era llei pura → Annex només amb les precisions legals útils; articulat «→ T6» |
| T22 Comandament | 🆕 | ✅ F·V·A | Annex breu (🆕). Jerarquia equip→…→comandament |
| T23 Prevenció incendis | T22 | ✅ F·V·A | manual actualitzat (RSCIEI 2025) però la vella té blocs sencers que falten: extintors, BIE/factor K, DB-SI, evacuació. 12 refs. d'examen |
| T24 Incendis estructurals | 🆕 | ✅ F·V·A | Annex breu (🆕). Supervivència i ordre de recerca; màximes del decàleg |
| T25 Incendis forestals | 🆕 | ✅ F·V·A | 🟢 comparat amb la vella T09 §9: el manual HO COBREIX TOT I MILLOR, sense delta. ⚠️ el vell T16 Vegetació (eliminat) era el complement natural |
| T26 Incendis diversos | 🆕 | ✅ F·V·A | Annex breu (🆕). Taula de **contraindicacions per propulsió** |
| T27 Riscos NRBQ | T21 | ✅ F·V·A | ✅ resol les remissions de T8 (BLEVE, 4 refs. d'examen) i T10 (ADR dels gasos). Les 13 classes ADR |
| T28 Assist. sanitària | T15+T23 | ✅ F·V·A | **pilot** · 🔴 el manual ha eliminat tota l'anatomia |
| T29 Múltiples víctimes | 🆕 | ✅ F·V·A | Annex breu (🆕). **Algorisme START** en diagrama |
| T30 Estructures col·lapsades | 🆕 | ✅ F·V·A | Annex breu (🆕). Apuntalaments 1m/1000kg; senyalització V/L/D |
| T31 Medi natural | 🆕 | ✅ F·V·A | Annex breu. ⚠️ el vell T14 Meteorologia (eliminat) era el complement; teoria de polispastos → T9 |
| T32 Mobilitat viària | 🆕 | ✅ F·V·A | Annex breu. Ec=½mV², indicadors alta energia; Rautek→T28 |
| T33 Rescat urbà | 🆕 | ✅ F·V·A | Annex breu. Comparativa dels 3 ascensors; PRL→T3 ✅ (ja redactat) |
| T34 Inundacions | 🆕 | ✅ F·V·A | Annex breu. 🔴 on més es noten els temes ELIMINATS (T14 Meteo + T30 Geografia) |

**Temes eliminats del temari 2026** (Meteorologia, Vegetació, Geografia física/humana): Pau va decidir **no reubicar-los** (opció "delta vell→nou", no "delta + temes eliminats"). Queden a `_Arxiu_Antic/` i les seves ~49 preguntes s'han de marcar `fora-2026` a la Fase 2.

> [!important] Regla de regeneració (Fase 1)
> - **T8–T34** → NOMÉS des dels **manuals** de `00_Raw/New/` (Òptim esborrat).
> - **T1–T7** → des de les **lleis** de `00_Raw/Annexos/` (no tenen manual).
> - Les notes velles (`01_Temario/_Arxiu_Antic/`) són **només per comparar** al final, no font de redacció.

---

## Taula de regeneració (Fase 1)

**Estat:** ⬜ pendent · 🔄 en curs · ✅ redactada (esborrany) · 🔵 revisada per Pau
**Base:** 🟢 sòlida (nota vella `revisat`) · 🟡 adaptar/fusionar · 🔴 de zero (només manual)

| Tema | Bloc | Estat | Base | Font | Vell (comparar) | Notes |
|------|:---:|:---:|:---:|------|------|------|
| T1 · Constitució/Estatut/Adm | A | 🔵 | 🟡 | CE, Estatut | T01+T32 | redactada. 🔴 les 9 preguntes de l'antic T32 són GEOGRAFIA → proposta `fora-2026` |
| T2 · Funció pública | A | 🔵 | 🟡 | DL 1/1997 (CAT), TREBEP | T02 | redactada (10 preg. creuades). ⚠️ el consolidat **no incorpora la Llei 11/2026** |
| T3 · PRL i EPI | A | 🔵 | 🟡 | Llei 31/1995, RD 773/97, **Reg. UE 2016/425** | T03 | redactada (3 blocs; 12/12 preguntes creuades). 🔴 categories d'EPI = Reglament UE, **no** el RD 773/97 |
| T4 · Igualtat | A | 🔵 | 🟡 | Llei 19/2020, 17/2015 | T04+T05 | redactada (8/8 preguntes creuades). ✅ §12 Protocol d'assetjament redactat (font vigent aportada el 20/07) |
| T5 · Política lingüística 🆕 | A | 🔵 | 🔴 | Llei 1/1998 (CAT) | — | redactada. ⚠️ **cap pregunta oficial**: tema nou. Art. 7 (aranès) «No vigent» |
| T6 · SPEIS i PC | B | 🔵 | 🟡 | Llei 5/1994, 4/1997 | T06 | redactada (15 preg., el més preguntat). 🆕 **escala de SUPORT** nova (DL 14/2025) |
| T7 · Guàrdia i Interior | B | 🔵 | 🟡 | D. 276/2016, 12/2023 | T07 | redactada (14 preg.). D. 12/2023 ✅ verificat, vigència 06/02/2026 |
| T8 · Teoria del foc | C | 🔵 | 🟡 | GRAL.008 | T09+T10 | fet (Annex al pas final) |
| T9 · Física | C | 🔵 | 🟡 | GRAL.003 | T08+T17 | inclou màquines simples · redactada, pendent revisió |
| T10 · Química | C | 🔵 | 🟡 | GRAL.004 | T11 | redactada, pendent revisió |
| T11 · Electricitat | C | 🔵 | 🟡 | GRAL.005 | T13 | redactada, pendent revisió |
| T12 · Instal·lacions | D | 🔵 | 🟡 | GRAL.007 | T27+T26+T28 | redactada (elec+aigua+gas des del manual) |
| T13 · Hidràulica i bombes | D | 🔵 | 🟢 | GRAL.009 | T12+T19 | redactada (manual V.2, fórmules reconstruïdes) |
| T14 · Cartografia | D | 🔵 | 🟡 | GRAL.002 | T29 | redactada (inclou GNSS/SIG/COE/SOC) |
| T15 · Construcció | D | 🔵 | 🟡 | GRAL.006 | T24+T25 | redactada |
| T16 · Assistències tècniques 🆕 | E | 🔵 | 🔴 | ATXX.000 | — | redactada (animals, motoserra, obertures, alarmes) |
| T17 · Comunicacions per ràdio 🆕 | E | 🔵 | 🔴 | COMU.000 | — | redactada (TETRA/Rescat + 2 annexos: marcadors i ZULU) |
| T18 · Vehicles d'intervenció 🆕 | E | 🔵 | 🔴 | EQIP.000 | (part T20) | redactada |
| T19 · Conducció i mecànica | E | 🔵 | 🟡 | EQIP.002 | T18+T20 | redactada |
| T20 · EPI | E | 🔵 | 🔴 | SEGU.000 | (part T03) | redactada (EN 469/15614, ERA, contaminants) |
| T21 · Gestió d'emergències 🆕 | F | 🔵 | 🔴 | GRAL.001 | (part T06) | redactada (4R, protecció civil, plans, grups actuants) |
| T22 · Sistema de Comandament 🆕 | F | 🔵 | 🔴 | COMD.001 | — | redactada (SISCOM/ICS, manual V.2) |
| T23 · Prevenció bàsica d'incendis | F | 🔵 | 🟡 | SP.000 | T22 | redactada (CTE/RSCIEI/RIPCI, FOER, glossari) |
| T24 · Incendis estructurals 🆕 | G | 🔵 | 🔴 | INES.000 | — | redactada (lectura del fum, ventilació, CACE, entrada segura) |
| T25 · Incendis forestals 🆕 | G | 🔵 | 🔴 | INVE.000 | — | redactada (CPS, LACES, foc tècnic, GRAF) |
| T26 · Incendis diversos 🆕 | G | 🔵 | 🔴 | INXX.000 | — | redactada (vehicles/contenidors/urbans) |
| T27 · Riscos NRBQ | G | 🔵 | 🟢 | RRTT.000 | T21 | redactada (ADR/NFPA, Font-Flux-Diana, descontaminació) |
| T28 · Assistència sanitària | H | 🔵 | 🟡 | SANI.000 | T15+T23 | redactada (manual V.2, XABCDE, RCP, maniobres) |
| T29 · Múltiples víctimes 🆕 | H | 🔵 | 🔴 | SANI.001 | — | redactada (triatge START/META, APCAT, zonatge) |
| T30 · Estructures col·lapsades 🆕 | I | 🔵 | 🔴 | SVES.000 | — | redactada (INSARAG/USAR, apuntalaments, LACES) |
| T31 · Medi natural terrestre 🆕 | I | 🔵 | 🔴 | SVMN.000 | — | redactada (GRAE/GRCR, cordes, recerques/UPA) |
| T32 · Mobilitat viària 🆕 | I | 🔵 | 🔴 | SVVH.000 | — | redactada (vehicles/autobús/camió/tren, biomecànica, excarceració) |
| T33 · Rescat urbà 🆕 | I | 🔵 | 🔴 | SVXX.000 | — | redactada (alçada: SAS/AEA/cordes + ascensors) |
| T34 · Inundacions 🆕 | I | 🔵 | 🔴 | SVMN.001 | — | redactada (medi aquàtic, període de retorn, LACES aquàtic) |

**Progrés:** 🎉 **34/34 — FASE 1 COMPLETA i VALIDADA** (27/07: les 34 🔵 revisades per Pau, `estat: revisat`). El forat del **Protocol d'assetjament** de T4 §12 va quedar tancat el 20/07 amb la font vigent (`V-12`).

**Ordre suggerit** (base disponible + pes antic com a proxy; el pes nou el confirma la Fase 2):
1. **Amb base** (aprofiten feina): T13, T27, T15, T12, T23, ~~T11~~.
2. **Fusions legals/científiques:** ~~T8~~, ~~T9~~, ~~T10~~, T1, T4, T3, T6, T7, T2, T14, T19, T28.
3. **Operatius nous** (des del manual): T16, T17, T18, T20, T21, T22, T24, T25, T26, T29, T30, T31, T32, T33, T34.
4. Aconseguir la **Llei 1/1998** per tancar T5.

---

## Convencions de nota (template, fixat amb [[01_Temario/T08_Teoria_del_foc|T8]])
1. **Reproduir TOT el text del manual** — definicions, explicacions i **exemples resolts** inclosos. **No resumir ni ometre frases.** Només netejar artefactes d'extracció i reconstruir fórmules. *(Lliçó de T9: condensar deixa forats; Pau vol el text complet.)*
2. **Frontmatter** amb metadata de versió (`manual_versio`, `manual_data_versio`, `manual_canvis`) — pàg. 2 del PDF.
3. **Índex** llista només fins a nivell **X.1**; al **cos**, però, s'hi posen tots els encapçalaments numerats del manual, inclosos **X.X.X i X.X.X.X** (`####` / `#####`).
4. **Figures** que el text no captura: si el contingut és **estàndard o reconstruïble** (fórmules d'àrees/volums, taules), **reconstruir-lo** com a taula; només marcar amb 📄 els **diagrames genuïnament visuals** (esquemes, dibuixos).
5. **Fronteres** → fitxer central [[01_Temario/_Fronteres]] (NO dins la nota).
6. **`## Annex`** (només al pas final): contingut que **NO ve del manual**, marcat com a tal. Només categoria **C** (absent però útil); la **D** (detall d'Òptim omès pel manual) es deixa fora.
7. **Peu de `REGISTRE DE CANVIS`** (petició de Pau, 17/07) al final de **cada** nota, en comentari HTML `<!-- … -->`: una línia `AAAA-MM-DD · què i per què` per canvi important (redacció inicial, revisió de Pau, correccions). Ja aplicat a T8–T11.
8. **Tres seccions complementàries al final** (decidit amb Pau el 18/07; pilot fet a [[01_Temario/T13_Hidraulica_i_bombes|T13]] i [[01_Temario/T28_Assistencia_sanitaria|T28]]). Van **sense numerar**, perquè `## N.` continuï significant "això ve del manual" — és l'invariant que fa parsejable la nota per a l'app. Ordre fix: **Fórmules → Vocabulari → Annex**, i s'anuncien a l'Índex en un bloc a part.
    - **`## Fórmules i xifres clau`** — alimenta els **tests de només fórmules** de l'app. Nom **sempre igual**, encara que el tema no tingui fórmules: llavors recull els **valors numèrics preguntables** (constants vitals a T28, cabals i pressions a T13). Subseccions `### Fórmules` (`Fórmula · Expressió · Variables i unitats · Apartat`), `### Constants…` i les taules de dades que el tema demani. Als temes de química, afegir-hi `### Reaccions químiques` (`Reacció · Equació · Context`).
    - **`## Vocabulari`** — manté el **format fix del 10/07** (`Terme · Definició · Apartat`) perquè l'eina de vocabulari de l'app ja el pot llegir. Prioritzar els termes **difícils de recordar**; als temes densos (sanitari, construcció) partir-lo en **taules temàtiques** amb `###`.
    - **`## Annex`** — el **delta complet vell→nou**: tot el que la nota de `_Arxiu_Antic/` tenia i el manual 2026 **no** recull. **Canvi de política respecte del 17/07:** ara hi entren **C i D** (abans només C), perquè **encara no se sap si el temari 2026 és tancat**. Cada entrada porta categoria (**C** = absent però preguntable · **D** = detall menor) i, si es coneix, la **pregunta d'examen** que la justificava. Es tanca amb una taula de **⚠️ Discrepàncies** manual↔nota vella; en conflicte **preval sempre el manual 2026**.
    - **Marcatge creuat:** el que ve de l'Annex es marca amb **⚠️** allà on aparegui a Fórmules o Vocabulari, perquè d'un cop d'ull se sàpiga què és oficial i què no.
9. **Llegenda de símbols** (decidit amb Pau el 26/07): taula fixa **entre els metadados i el títol `# Tnn ·`**, idèntica als 34 temes. ⚠️ Avís YAML: un `:` sense cometes dins d'un valor del frontmatter trenca les propietats a Obsidian → posa el valor entre `"…"` (passà a T06 amb `revisat:`). Explica els marcadors del cos: **🔴** alt rendiment (això cau) · **⚠️** parany o matís que enganya · **🔑** clau d'examen (amb ID) · **⚖️** discrepància entre fonts · **🔥** definició estrella. Format exacte a [[ESTADO#Convencions de nota|ESTADO §Convencions, punt 9]].

### Workflow per tema
1. **Extreure:** venv al scratchpad (`python3 -m venv env && env/bin/pip install pypdf`) + `Scripts/extract_pdf.py <manual.pdf> > TNN.txt`. *(El venv no persisteix; recrear.)*
2. **Metadata de versió:** pàg. 2 del PDF.
3. **Redactar** `01_Temario/TNN_titol.md` seguint les convencions.
4. **Validar:** `grep` de dades clau + comptar `##`/`###` vs l'índex del manual.
5. **Fronteres:** afegir el que NO és seu a [[01_Temario/_Fronteres]].
6. **Comparar** amb la nota vella de `_Arxiu_Antic/` → buidar-la a la secció **`## Annex`** de la nota (C **i** D; vegeu la convenció 8). Ja no cal la llista *Complement pendent*: l'Annex es fa **al moment**, no al pas final.
7. **Afegir** `## Fórmules i xifres clau` i `## Vocabulari` (convenció 8).
8. **Presentar a Pau** (`> PAU`) abans del següent.

### Complement pendent per a l'Annex

> ⚠️ **Superat parcialment (18/07).** Amb la convenció 8, l'Annex es redacta **dins de cada
> nota i al moment**, no al pas final, i inclou **C i D**. Aquesta llista queda només com a
> feina pendent de **T8, T9, T10 i T11**, que encara no tenen secció `## Annex`. En fer-la,
> incorporar-hi també les entrades **D** que aquí es descartaven.
- **T8** ← velles T09+T10. **C (Annex):** Fourier pel nom · PCS vs PCI · flama premescla/difusió · taula ampliada de gasos (H₂S, SO₂, NO₂, NH₃, fosgen). **D (fora):** colors flama/fum, noms comercials (Inergen, MET-L-X), codis haló 1211/1301, valors CO₂/N₂. *(BLEVE→T27, forestal→T25; **calor latent 80/540 és de T10**, no Annex.)*
- **T10** ← vella T11 (Química). *Pendent de comparar en detall al pas final; el manual GRAL.004 és molt complet (afegeix punt crític, teoria cinètico-molecular, termoquímica/entalpia, que la nota vella no tenia).*
- **T9** ← velles T08+T17. **C (Annex):** cargols i rosques (volandera Grower, rosca mètrica ISO 60°, DIN) · engranatges (mòdul, relació de transmissió) · falca · politges amb cordes no paral·leles (factor per angle). **D (fora):** màquines eines (torn/fresadora/trepant, detall d'oficina tècnica). *(El manual GRAL.003 només inclou palanca, pla inclinat, torn i politges com a màquines simples.)*
- **T11** ← vella T13 (Electricitat). **C (Annex, absent al manual GRAL.005 però útil):** llei de Coulomb (força ∝ q₁q₂/d²) · resistivitat (ρ) i conductivitat, la plata com a material menys resistiu i el coure per cost/conductivitat · FEM i llei de Faraday pel nom · impedància (Z), reactància inductiva Xʟ / capacitiva Xᴄ · superconductors (Tc) · **aparells de mesura i la seva connexió** (amperímetre en **sèrie**, voltímetre en **paral·lel**, ohmímetre, wattímetre, multímetre) — molt preguntable · velocitat del generador **n = 60·f/p** · **electricitat estàtica** (fricció/inducció, prevenció, humitat >60 %, risc d'ignició) — secció sencera que el manual no té (valorar si va a T11 o a T27). **Fora de T11 (→ altres temes, ja a _Fronteres):** instal·lació i proteccions (ITC-BT, ID/diferencial, contacte directe/indirecte, MBTS/MBTP, tensió de contacte límit) → **T12**; les **5 regles d'or** (RD 614/2001) → T12/seguretat.

---

## Fase 2 · Remapejar el banc
1. Aplicar el mapeig del [[01_Temario/_Delta_Temari_2026|Delta]] als tags `tema:` dels 6 `.md` d'examen (grup A, determinista).
2. Resoldre els **splits** pregunta-a-pregunta amb el temari nou: vehicles (T18/T19), sanitari (T28/T29).
3. Marcar les **~49 preguntes** dels temes eliminats com a `fora-2026`: Meteorologia (vell T14), Vegetació (T16), Geografia física (T30), Geografia humana (T31).
4. Regenerar el consolidat (JSON/CSV) amb la numeració nova i recalcular estadístiques.

## Fase 3 · Feature de Test
1. Pantalla de fer test (la que falta; ara tot acaba en `console.log`).
2. Connectar el temps de test a `appendHours(h, 'test')`.
