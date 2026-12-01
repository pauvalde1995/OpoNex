# Arxiu

Documents i scripts **superats**, conservats només per traça històrica. **No consultar per
treballar.**

## Documents

| Fitxer | Substituït per | Data |
|---|---|---|
| `Estado.SUPERAT.md` | `Bombers_GENE/ESTADO.md` | 2026-07-09 |
| `Reclassificacions.SUPERAT.md` | `Bombers_GENE/_Validacio/Class-Log.md` | 2026-07-09 |

## Scripts (`scripts_temari_antic/`)

Retirats el **19/07/2026** en tancar la Fase 1. Tots dos estaven escrits contra el **temari
antic de 32 temes** i **ja no funcionen**.

| Script | Per què s'ha retirat |
|---|---|
| `check_vault.SUPERAT.py` | 🔴 **Donava resultats falsos.** Esperava **32 notes** i n'hi ha 34; buscava a `ESTADO.md` una taula d'estat per tema i uns comptadors que ja no existeixen; comprovava la **invariant d'Òptim** (`font: Òptim` sobre les notes 🔧/📚), i Òptim es va esborrar el 16/07; i localitzava les notes per la **numeració antiga**, cosa que li feia denunciar comentaris `> PAU` inexistents. L'última execució: **5 errors i 7 avisos, tots falsos.** |
| `gen_dossiers.SUPERAT.py` | Generava `_Validacio/Dossiers/`, **esborrat el 17/07/2026**. El mètode dels dossiers està superat: avui les preguntes d'un tema es consulten amb **`preguntes_tema.py N`**. |

> **Si algun dia cal tornar a tenir una comprovació automàtica del vault**, cal **reescriure
> `check_vault.py` de zero** contra el temari 2026: 34 notes, estats `esborrany`/`revisat`/
> `complet`, les tres seccions complementàries (convenció 8), l'invariant que la capa 📋 de
> `_Index_Temari` reconstrueix el text literal del DOGC, i els quatre controls de
> `VALIDACIO.md` §1. **No intentar adaptar l'antic.**

## Scripts que SÍ segueixen servint

A `Bombers_GENE/_Validacio/`: **`preguntes_tema.py`** (volca les preguntes oficials d'un tema)
i **`extract_pdf.py`** (extracció de text de PDF). **`gen_estadistiques.py`** funciona però
genera amb la **numeració antiga**: cal adaptar-lo a la Fase 2.
