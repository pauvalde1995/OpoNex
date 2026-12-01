---
tags: [meta]
description: Informe de V-10(b) — text del PDF enganxat al banc de preguntes. APLICAT el 10/07/26.
---

# V-10 (b) — Text del PDF enganxat a les preguntes

> ✅ **APLICAT el 2026-07-10**, amb el vistiplau d'en Pau. Es van netejar els **28 camps**
> (**29 fragments**) del diff de sota. Backups: `*.pre-v10b.bak` al costat de cada JSON i
> CSV. Verificat després: **0 residus**, `check_vault.py` sense errors, i el contingut
> legítim intacte (`81/24#101 opcio_a` segueix sencera).
>
> Registre de la decisió: `Class-Decisions.md` *(retirat: la classificació es refà a la Fase 2)* `V-10`.

## Resum

**28 preguntes** (un camp cadascuna) arrosseguen un fragment del PDF **enganxat al final**
del text. Cap altre camp queda tocat.

| Fragment | Camps | Què és |
|---|---:|---|
| `i Seguretat Pública` | 25 | Cua del **peu de pàgina** de l'examen (el nom complet de la Direcció General parteix la línia) |
| `PREGUNTES DE RESERVA A LA PÀGINA SEGÜENT` | 4 | Avís tipogràfic al final de la pregunta **95** de cada convocatòria |

Sumen 29 perquè **`81/25#95` porta els dos** (primer l'avís, i darrere el peu).

## ⚠️ Dues correccions al que teníem anotat

1. **No són 48 preguntes, són 28.** El recompte antic (22 capçaleres + 25 peus) comptava
   **aparicions legítimes** com si fossin brutícia. «Generalitat de Catalunya» i
   «Direcció General» surten **dins l'enunciat** de moltes preguntes de dret i d'organització
   perquè *formen part de la pregunta* (el Decret 276/2016, l'Estatut, la DGPEIS…).
   `81/24#101 opcio_a` = «Direcció General de Prevenció, Extinció d'Incendis i Salvaments»
   és una **resposta vàlida**, no un residu. **Cap capçalera està enganxada a cap camp.**
2. **`81/24#95` escriu «SEGUENT» sense dièresi.** Qualsevol neteja ha de contemplar-ho, o
   se'n deixarà una.

## Criteri de detecció

Només es considera contaminació el fragment que apareix **al final del camp** (`$`), mai
enmig. És el que distingeix el residu tipogràfic del contingut real:

```python
FOOT = re.compile(r"\s+i Seguretat P[úu]blica\s*$")
RES  = re.compile(r"\s*PREGUNTES DE RESERVA A LA P[ÀA]GINA SEG[ÜU]ENT\s*$", re.I)
# Iteratiu: 81/25#95 en porta dos encadenats.
```

Verificat: després de netejar, **0 residus**.

## Riscos

- **25 de les 28 són del hold-out cec de 2025.** Netejar-les no toca cap `correcta`
  (no en tenen) → risc mínim.
- Les **3 del consolidat** (`81/21#95`, `81/23#95`, `81/24#95`) només perden l'avís del
  final d'`opcio_d`; el sentit de l'opció no canvia gens.
- El text de la pregunta oficial **no s'altera**: només se'n treu allò que el tribunal no
  va escriure, sinó la maquetació del PDF.

## Diff proposat (28 camps)

| Origen | Id | Camp | Fragment | Abans (cua) | Després (cua) |
|---|---|---|---|---|---|
| consolidat | `81/21#95` | `opcio_d` | reserva | …e la seva alçada. PREGUNTES DE RESERVA A LA PÀGINA SEGÜENT | …cceleració de la gravetat i de la seva alçada. |
| consolidat | `81/23#95` | `opcio_d` | reserva | …pecífics (blanc). PREGUNTES DE RESERVA A LA PÀGINA SEGÜENT | …reactivitat (blau), riscos específics (blanc). |
| consolidat | `81/24#95` | `opcio_d` | reserva | …oviment circular. PREGUNTES DE RESERVA A LA PÀGINA SEGUENT | …ió, moviment longitudinal i moviment circular. |
| hold-out 2025 | `81/25#4` | `opcio_d` | peu | …98 m/s. i Seguretat Pública | …98 m/s. |
| hold-out 2025 | `81/25#9` | `opcio_d` | peu | …Formigó armat. i Seguretat Pública | …Formigó armat. |
| hold-out 2025 | `81/25#14` | `opcio_d` | peu | …pida i l'exterior al gir va més lenta. i Seguretat Pública | …a més ràpida i l'exterior al gir va més lenta. |
| hold-out 2025 | `81/25#18` | `opcio_d` | peu | …irculació i estacionament de vehicles. i Seguretat Pública | …s a la circulació i estacionament de vehicles. |
| hold-out 2025 | `81/25#23` | `opcio_d` | peu | …Unes alicates universals. i Seguretat Pública | …Unes alicates universals. |
| hold-out 2025 | `81/25#26` | `opcio_d` | peu | …lsevol de les formes de discriminació. i Seguretat Pública | …itar qualsevol de les formes de discriminació. |
| hold-out 2025 | `81/25#30` | `opcio_d` | peu | … cavalls de vapor (CV) o en watts (W). i Seguretat Pública | …ressa en cavalls de vapor (CV) o en watts (W). |
| hold-out 2025 | `81/25#35` | `opcio_d` | peu | …l·lació amb un tram de mànega de 25 m. i Seguretat Pública | …la instal·lació amb un tram de mànega de 25 m. |
| hold-out 2025 | `81/25#39` | `opcio_d` | peu | …L’índex de càrrega. i Seguretat Pública | …L’índex de càrrega. |
| hold-out 2025 | `81/25#43` | `opcio_d` | peu | …freqüència respiratòria en sedestació. i Seguretat Pública | …La freqüència respiratòria en sedestació. |
| hold-out 2025 | `81/25#47` | `opcio_d` | peu | … se situarà a la part baixa del local. i Seguretat Pública | …ocació i se situarà a la part baixa del local. |
| hold-out 2025 | `81/25#52` | `opcio_d` | peu | … prèvia en cap cas, només comunicació. i Seguretat Pública | …rització prèvia en cap cas, només comunicació. |
| hold-out 2025 | `81/25#56` | `opcio_d` | peu | …Aiguamolls de l'Empordà. i Seguretat Pública | …Aiguamolls de l'Empordà. |
| hold-out 2025 | `81/25#60` | `opcio_d` | peu | …ari és el de la inhibició de la flama. i Seguretat Pública | …l secundari és el de la inhibició de la flama. |
| hold-out 2025 | `81/25#65` | `opcio_d` | peu | …intètica i resistent a líquids polars. i Seguretat Pública | …b base sintètica i resistent a líquids polars. |
| hold-out 2025 | `81/25#69` | `opcio_d` | peu | …disposin de vestíbuls d’independència. i Seguretat Pública | …cal que disposin de vestíbuls d’independència. |
| hold-out 2025 | `81/25#73` | `opcio_d` | peu | …’acceleració vertical que experimenta. i Seguretat Pública | …laça i l’acceleració vertical que experimenta. |
| hold-out 2025 | `81/25#77` | `opcio_d` | peu | …Una reacció de neutralització. i Seguretat Pública | …Una reacció de neutralització. |
| hold-out 2025 | `81/25#82` | `opcio_d` | peu | …Als laterals del vehicle. i Seguretat Pública | …Als laterals del vehicle. |
| hold-out 2025 | `81/25#86` | `opcio_d` | peu | …1/1. i Seguretat Pública | …1/1. |
| hold-out 2025 | `81/25#90` | `opcio_d` | peu | …Propà. i Seguretat Pública | …Propà. |
| hold-out 2025 | `81/25#94` | `opcio_d` | peu | …Control de tracció. i Seguretat Pública | …Control de tracció. |
| hold-out 2025 | `81/25#95` | `opcio_d` | peu + reserva | …EGUNTES DE RESERVA A LA PÀGINA SEGÜENT i Seguretat Pública | …itjançant elements amb resistència al foc R30. |
| hold-out 2025 | `81/25#99` | `opcio_d` | peu | …Blocs o pavès de vidre. i Seguretat Pública | …Blocs o pavès de vidre. |
| hold-out 2025 | `81/25#103` | `opcio_d` | peu | …mell, serra de l’Obac, serra de Rodes. i Seguretat Pública | …del Montmell, serra de l’Obac, serra de Rodes. |

## Com aplicar-ho (si decideixes que sí)

Fer **backup** (`*.pre-v10b.bak`) dels dos fitxers, aplicar les dues regexs de sobre de
manera iterativa a `enunciado` i `opcio_[a-d]`, regenerar el CSV, i comprovar amb
`check_vault.py`. Cap altre camp del JSON canvia.

---

Relacionat: [[VALIDACIO_CLASSIFICACIO]] · [[ESTADO]]