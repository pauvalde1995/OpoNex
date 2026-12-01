---
tags: [meta]
description: Manual de estilo y reglas del vault (fuente de verdad, nomenclatura, campos, clasificación)
---

# Convenciones del vault — OpoVault (Bombers Generalitat)

Manual de estilo del vault. Si dentro de 3 meses dudas cómo se nombra o clasifica algo, la
respuesta está aquí. El pipeline de generación de preguntas también sigue estas reglas.

Relacionado: [[ESTADO]] · [[PLAN]] · [[VALIDACIO_TEMARI]] · [[VALIDACIO_CLASSIFICACIO]] · [[VALIDACIO_PREGUNTES]] · [[Diseno-BD]]

> ⚠️ **Actualizado el 19/07/2026** tras el cambio de temario. La versión anterior describía el
> temario **antiguo de 32 temas** con Òptim como fuente. Todo eso está superado: ver
> [[01_Temario/_Delta_Temari_2026|_Delta_Temari_2026]].

---

## 1. Fuente de verdad (regla de oro)

- **Preguntas oficiales:** la fuente canónica es
  `Bombers_GENE/02_Examenes/Banco/examenes_oficiales_consolidado.json`. Es lo que alimenta
  Supabase. Los `.md` por examen (`Examen-2023.md`, …) son una **vista legible generada desde
  el JSON**. No se editan a mano: si un `.md` y el JSON no coinciden, **manda el JSON**.
- **Temario:** las **34 notas** `T01`–`T34` de `01_Temario/`, del temario oficial 2026
  (Resolució ISP/2428/2026). Cada nota se redacta **desde su fuente primaria**:
  - **T8–T34** → el **manual oficial** de `00_Raw/New/` (reproducir todo el texto).
  - **T1–T7** → las **leyes** de `00_Raw/Annexos/` (articulado que citan las bases, con
    definiciones y cifras literales).
- **Estructura de temas:** la fuente es [[01_Temario/_Index_Temari|_Index_Temari]], cuya capa
  📋 **Bases es cita literal del DOGC** y **no se resume nunca**.
- **Un dato, un sitio.** Nada de duplicar ficheros en dos carpetas.

## 2. Estructura de carpetas

```
OPOVAULT/
├── _Meta/                    reglas, plantillas, diseño de BD
│   ├── Templates/            plantillas reutilizables
│   ├── Convenciones.md       este fichero
│   ├── Diseno-BD.md          schema Supabase (tablas questions/reports)
│   └── _Arxiu/               documentos superados (no consultar para trabajar)
├── Scripts/                  herramientas del vault (preguntes_tema, extract_pdf, gen_estadistiques)
└── Bombers_GENE/
    ├── ESTADO.md             punto de entrada del proyecto
    ├── PLAN.md               hoja de ruta de la migración al temario 2026
    ├── VALIDACIO_TEMARI.md         cola V-xx + validación de los 34 temas + buits
    ├── VALIDACIO_CLASSIFICACIO.md  remapeo del banco al temario 2026
    ├── VALIDACIO_PREGUNTES.md      validación de las preguntas generadas por IA
    ├── ESTADISTICAS.md       peso por tema (derivado; provisional hasta la Fase 2)
    ├── 00_Raw/
    │   ├── New/              los 27 manuales oficiales + Nou_temari.pdf
    │   ├── Annexos/          leyes y normas (PDF)
    │   └── Oficials/         PDFs de exámenes y soluciones
    ├── 01_Temario/           T01–T34 + _Index_Temari + _Delta_Temari_2026 + _Fronteres
    │   └── _Arxiu_Antic/     las 32 notas viejas (SOLO para comparar al hacer el Annex)
    ├── 02_Examenes/
    │   └── Banco/            JSON/CSV canónico (alimenta Supabase)
    ├── Registre_banc/        traza de modificaciones sobre el banco (informe V-10b)
    └── _Validacio_2025/      examen 2025 reservado (validación a ciegas)
```

> ⚠️ `03_Simulacros/` y `04_Preguntas_IA/` **aún no existen**: se crearán cuando entren
> simulacros y en la **Fase 3** (generación IA).

## 3. Nomenclatura de ficheros

- **Temas:** `TNN_Titol.md`, dos dígitos y número **oficial 2026** → `T01_Constitucio_Estatut_Administracio.md`
  … `T34_Inundacions.md`.
- **Exámenes:** `Examen-AAAA[-N].md` (`Examen-2019-1`, `Examen-2019-2`).
- **Preguntas IA:** `TNN_preguntes.md` (una nota por tema).

## 4. Campos de metadata (alineados al schema de Supabase)

Las **claves** van en español y coinciden con la tabla `questions` (ver [[Diseno-BD]]). El
**contenido** (enunciados, opciones) va en **catalán**.

| Campo | Valores válidos | Notas |
|---|---|---|
| `id` | `examen#num` (p. ej. `81/19.1#1`) | identificador único |
| `origen` | `oficial` \| `ia` | — |
| `tema_numero` | **1–34** | ancla canónica al temario **2026** |
| `bloc` | A–I | bloque del temario 2026 (ver [[01_Temario/_Index_Temari|_Index_Temari]]) |
| `correcta` | A \| B \| C \| D | una sola respuesta |
| `examen_origen` | p. ej. `81/19.1` | solo oficiales |
| `estat` | `valida` \| `anulada` \| `norma_derogada` | validez del **contenido** |
| `status` | `pending` \| `approved` \| `rejected` | ciclo de vida en BD |
| `tema_confirmat` | `true` \| `false` | **true solo si revisado a mano** |

> ⚠️ El campo **`confianza` se eliminó** del JSON/CSV el 08/07/2026: era ruido (nunca bajaba
> de 75 y no discriminaba). El sello real de «clasificación revisada» es **`tema_confirmat`**.
>
> 🔴 **`tema_numero` sigue con la numeración ANTIGA (1–32) en el banco** hasta que se ejecute
> la **Fase 2** (remapeo). Ver [[VALIDACIO_CLASSIFICACIO]].

## 5. Bloques del temario 2026

Nueve bloques, **A–I**. La asignación tema↔bloque está en
[[01_Temario/_Index_Temari|_Index_Temari]] («Blocs del temari»), que es la fuente de verdad.

> ⚠️ El mapa antiguo de **13 bloques sobre 32 temas** quedó obsoleto con el cambio de temario.

## 6. Reglas de clasificación de temas fronterizos

🔴 **La fuente de verdad es [[01_Temario/_Fronteres|_Fronteres]]**, que tiene una sección por
tema («qué NO es de este tema») más una tabla de reglas por concepto. Se rellena a medida que
se redacta cada tema y es la **semilla de las reglas de clasificación de la Fase 2**.

Regla general que se mantiene: las preguntas de enunciado genérico («assenyala l'afirmació
CORRECTA») **se clasifican por las opciones**, no por el enunciado.

> 🗑️ ``Class-Regles.md`` (las reglas con la **numeración antigua**) se **retiró el
> 19/07/2026**. El registro de *cómo* se clasificó el banco sigue en
> `Class-Log.md` *(retirat: la classificació es refà a la Fase 2)* y `Class-Decisions.md` *(retirat: la classificació es refà a la Fase 2)*.

## 7. Flujo de trabajo

- **Oficiales:** ya procesados en el JSON, **630/630 clasificadas y selladas** con la
  numeración antigua. Pendiente el remapeo al esquema 2026 (Fase 2).
- **IA:** se generan desde el temario (las oficiales, solo como referencia de estilo). Entran
  en `status: pending` → Pau veta → `approved` → la app las lee. **Cita del temario +
  explicación obligatorias** (CHECK en BD).
- **Ninguna pregunta se genera desde un tema que no haya pasado la validación** de
  [[VALIDACIO_TEMARI]] — en particular el control **V2** (cruce contra el banco).

## 8. Enlaces a la fuente (Obsidian)

Cada nota enlaza a su **fuente** para tener origen y contenido a un clic. Requiere activar
*«Detect all file extensions»* en Obsidian.

- Nota de tema **T8–T34** → `font: "[[Tema-NN-MAN.XXXX.NNN.pdf]]"` (manual en `00_Raw/New/`).
- Nota de tema **T1–T7** → `font:` con las leyes de `00_Raw/Annexos/`.
- Vista de examen → `font_pdf` (examen) + `font_solucions` (plantilla oficial), en
  `00_Raw/Oficials/`.
- Incrustar una página: `![[Tema-08-MAN.GRAL.008.pdf#page=3]]`.
- Enlaces entre notas: siempre por **nombre de fichero**.

> ⚠️ El campo **`font_pdf`** y la carpeta `00_Raw/Temari/` eran del temario de Òptim, que se
> **borró el 16/07/2026**. No usarlos.

## 9. Datos a verificar (`#verificar`)

Cuando un dato (sobre todo **tablas numéricas**) se extrae con dudas de fiabilidad, se marca
con el tag **`#verificar`** y se apunta en **[[VALIDACIO_TEMARI]] §4**. **Ningún dato `#verificar` se
usa para generar preguntas hasta confirmarlo.**

> 🗑️ El fichero ``Temari-Verificacions.md`` se **retiró el 19/07/2026**: estaba
> escrito contra el temario antiguo. Las verificaciones que seguían vivas se rescataron a
> [[VALIDACIO_TEMARI]] §4.

> ✅ **Al 19/07/2026 ninguna de las 34 notas tiene tags `#verificar`.**

## 9 bis. Discrepancias entre fuentes (`R-DISCREPÀNCIA`)

**Decisión de Pau (20/07/2026, al cerrar `V-13`).** Cuando dos fuentes dicen cosas distintas
sobre el mismo punto —típicamente una norma consolidada y una ley de medidas posterior que
todavía no está incorporada—, **el temario recoge las dos**, con norma y artículo de cada una.
**No se elige una en silencio.** La decisión de cuál manda se toma después.

- **Dónde:** bloque **`⚠️ Discrepàncies i punts a vigilar`** del Annex de la nota.
- **Formato mínimo por fila:** qué discrepa · qué dice la fuente A (norma + art.) · qué dice la
  fuente B · estado (⚖️ sin resolver / ✅ resuelta y por qué).
- ⚠️ **Un punto en discrepancia sin resolver no genera preguntas** hasta cerrarse. Bloquea ese
  punto concreto en [[VALIDACIO_PREGUNTES]], no el tema entero.

> Es distinto de `#verificar` (§9): ahí **dudamos del dato**; aquí el dato es cierto en las dos
> fuentes y lo que falta es saber **cuál prevalece**. Una discrepancia entre normas es material
> de examen de primera, así que hacerla explícita es contenido, no solo higiene de fuentes.

## 10. Convenciones de nota

La plantilla es [[plantilla-tema]] y las convenciones completas están en [[PLAN]] §Convencions.
Lo esencial:

1. **Bloques grandes** que agrupen los apartados, siguiendo el **orden natural** del tema.
2. **Bullets y tablas**, no párrafos largos. **Fórmulas escritas**, no descritas.
3. **`## Índex`**, nunca «Sumari». Enlazar los temas relacionados desde el cuerpo.
4. **Bloques `> [!tip] Clau d'examen`**: qué cae, cuál es la trampa y qué pregunta oficial lo
   demuestra. Son la **traza del control V2**.
5. **Tres secciones complementarias** al final, en orden fijo y **sin numerar**:
   **`## Fórmules i xifres clau` → `## Vocabulari` → `## Annex`**. Que vayan sin numerar es el
   invariante que hace la nota parseable: `## N.` significa «esto viene de la fuente oficial».
6. **`## Vocabulari`** mantiene columnas fijas `| Terme | Definició | Apartat |` porque
   **se exporta a la app**.
7. **Fronteras** → [[01_Temario/_Fronteres|_Fronteres]], nunca dentro de la nota.
8. **Pie `REGISTRE DE CANVIS`** en comentario HTML, una línea `AAAA-MM-DD · qué y por qué`.
