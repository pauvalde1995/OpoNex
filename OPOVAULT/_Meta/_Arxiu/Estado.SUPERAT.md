# OPONEX — Estado de sesión (para retomar)

## ▶️ EMPEZAR AQUÍ (nueva sesión — reautoría del temari)

**Contexto:** las 32 notas originales se transcribieron desde los PDFs de la
academia **Òptim** → riesgo de copyright. Estamos **regenerándolas limpias** desde
fuentes libres (bases DOGC + Annexos + normativa + conocimiento). Òptim solo como
**referencia de alcance**, nunca copiando su prosa. Detalle: memoria `temario_reautoria`.

**Pipeline por tema (3 capas, se reflejan en `_Índex Temari`):**
- 📋 **Bases** (esqueleto oficial DOGC) · 🎯 **Exàmens** (cobertura minada de los 616
  exámenes 2019–2025 = high-yield) · 🧩 **Complementari** (redondeo, Òptim = alcance).
- Al minar cada tema se **valida la clasificación** leyendo enunciados y se
  **reclasifican** las mal etiquetadas → `_Meta/Reclassificacions.md` (JSON+CSV
  actualizados, `tema_confirmat=True`). Regla T24 vs T25 en `Convenciones §6`.

**Hecho — Batch 1 (high-yield):** T09, T08, T17, T13, T24 (nota regenerada + Índex
3 capas). **41/41 reclasificaciones confirmadas ✅ (0 🟡)** — validadas las 16 de T24
el 05/07/26; todas eran esforços/elements estructurals → T25 (salvo 23#83 legal → T6,
con matiz T6/T7 apuntado en el log para revisar al construir el batch legal).

**Batch 2 (legal) — COMPLETO (05/07/26):** T1, T2 (reautorados 04/07) + **T3, T4, T5,
T6, T7, T32 regenerados el 05/07/26** (nota limpia con 3 capas + Índex actualizado
cada uno). Reclasificaciones detectadas al minar: **21#51** (5 regles d'or) T3→T13,
**23#72** (comarca més poblada) T6→T31, **24#101** (Decret 12/2023) T32→T7 — todas en
JSON+CSV+log (✅). 44 entradas en el log, 44 ✅.

> [!warning] DEUDA DE FUENTES del batch legal (arreglar antes de pasar estos temas a 🟢)
> 1. **T4 — PDF incorrecto:** `00_Raw/Annexos/llei_19_2020.pdf` es en realidad la
>    **Llei 18/2020** (facilitació activitat econòmica), NO la Llei 19/2020 d'igualtat.
>    T4 está redactado provisional (definiciones ancladas a enunciados oficiales +
>    bases). **Conseguir el text consolidat de la Llei 19/2020 (DOGC)** y verificar.
> 2. **T6 — Llei 4/1997 incompleta:** el PDF solo tiene el **preàmbul** (falta el
>    articulat: art. 48, etc.). La parte de PC está redactada desde el preàmbul +
>    datos operativos `#verificar`. Conseguir el articulat completo.
> 3. **T7 — falta Decret 123/1997** (reglament del cos, art. 62 uniformitat) que cita
>    algún examen. Y el detalle del Decret 12/2023 (133 pág.) solo parcialmente leído.
> 4. **T32 — sin ley dedicada:** redactado desde Estatut + règim local + dades IDESCAT;
>    todas las cifras `#verificar`. Preguntas de examen citan Decret 243/2007 (obsoleto).

**Próximo día (por orden):**
1. [HECHO] Validadas las 16 🟡 de T24; batch legal completo (T1–T7, T32).
2. **Arreglar la deuda de fuentes** de arriba (sobre todo conseguir la **Llei 19/2020**
   correcta para T4 y el **articulat de la Llei 4/1997** para T6).
3. **Seguir con el resto de temas** técnicos + territorio/sanitari (los que faltan
   por regenerar: T10, T11, T12, T14, T15, T16, T18, T20, T21, T22, T23, T25, T26,
   T27, T28, T29, T30, T31). Priorizar por peso de examen. Mismo pipeline.
4. **Segunda vuelta** de reclasificaciones (nota [!todo] en el log).
5. Verificar ítems `#verificar` y luego generar preguntas IA.
3. Luego resto de temas (técnicos + territorio/sanitari).
4. **Segunda vuelta** (cuando todo esté reclasificado): revisar preguntas
   reclasificadas desde su tema destino y completar apartados que falten (nota
   `[!todo]` en el log).
5. Verificar ítems `#verificar` (`_Meta/Verificacions_pendents.md`).
6. Con el temario sólido → generar preguntas IA.

> **Nota:** los PDFs de Òptim (`00_Raw/Temari/Tn.pdf`) ya NO son fuente, solo consulta
> de alcance. Las notas regeneradas llevan `font:` de fuentes libres (no `font: Òptim`).

**Cómo re-extraer un PDF a texto** (el venv del scratchpad NO persiste entre
sesiones; hay que recrearlo). En el scratchpad de la sesión:
```
python3 -m venv pdfenv && ./pdfenv/bin/pip install pypdf
# extract.py: recorre las páginas y vuelca el texto con marcadores "===== PAGE N ====="
./pdfenv/bin/python extract.py <ruta PDF en 00_Raw/Temari/Tn.pdf> salida.txt
```
Los PDFs (`00_Raw/Temari/T1.pdf`…`T32.pdf`) tienen capa de texto (no escaneados).
**Nomenclatura:** el fichero `Tn.pdf` va por número **oficial**; ojo que la
portada de Òptim a veces dice otro número (ej. Mecànica = "Tema 19" pero es T17).

---

## TEMARIO — 32/32 notas escritas (esborrany 🟡) ✅
Los 32 temas de Òptim están transcritos a notas `.md` limpias en
`Bombers_GENE/01_Temario/` (`T01…T32`), siguiendo `[[plantilla-tema]]`:
sumari amb enllaços, apartats numerats oficials, taules per a dades tabulars,
propietats `font_pdf` + `plantilla`, i bloc `[!warning]` + tag `#verificar`
on la dada era dubtosa. El MOC `[[_Índex Temari]]` marca tots a 🟡.

**Pipeline usado (repetible):** extracció amb `pypdf` (venv al scratchpad:
`pdfenv`, script `extract.py`) → lectura del `.txt` → redacció a mà per
apartats oficials. Els PDFs tenen capa de text (no escanejats).

**Próximo paso del temario:** pujar de 🟡 a 🟢 = **verificar** els ítems
`#verificar` contra el PDF (índex a [[Verificacions_pendents]]) i una relectura
de qualitat. Després ja es pot **generar preguntes** des d'aquestes notes.

### Aprendizajes del procesado (aplicados a todas las notas)
- **Òptim ≠ numeració oficial** confirmat a la pràctica: la portada del PDF de
  Mecànica diu "Tema 19" (és **T17** oficial) i la d'Elements de fluids també
  diu "Tema 19" (és **T19**). Sempre `tema_numero` per **bases oficials**, no
  per la portada. Casos anotats a [[Verificacions_pendents]].
- **Disciplina amb els números**: quan l'extracció ajunta dígits d'una taula
  (límits d'inflamabilitat T9, factors de politja T17, bateries T26, taula de
  pressions T12), NO s'inventa: es marca `#verificar` o s'usa el valor estàndard
  verificable (constants físiques universals), deixant clar què és què.
- **Temes enormes** (T21, T22, T24, T25, T30): resumir els annexos exhaustius
  (98 codis ADR, 100 cims, tots els carrers) amb la lògica + exemples clau i
  apuntar al PDF; mantenir complet el que és high-yield (classificacions, foc).
- **Taules > text concatenat** sempre per a dades comparatives (confirmat pel
  usuari al pilot T9).

### Feedback del usuario (04/07/26) — NIVEL DE DETALLE
El usuario revisó y detectó que **T01 y T02 estaban demasiado comprimidos**:
capturaban bien la estructura/tablas pero perdían detalle del articulado frente
al PDF. **Reescritos con fidelidad** (T01: art. por art. del Títol Preliminar,
Títol I completo, órganos con su detalle, EAC con institucions detalladas,
administració catalana; T02: 5 clases de personal, todos los permisos con sus
condiciones exactas, todas las excedencias, sistemas extraordinarios de provisión,
disciplinario completo). **Riesgo sistémico:** los demás temas donde condensé
mucho (los legales **T3–T7**, y los grandes **T21, T22, T24, T25, T30, T31**)
probablemente tienen el mismo problema y conviene una pasada de expansión
igual antes de pasarlos a 🟢. Aprendizaje: en temas legales, **transcribir el
articulado con detalle** (no solo tablas-resumen) — es lo que da grano fino para
generar preguntas.

### Verificacions pendents obertes (resum; detall a [[Verificacions_pendents]])
- T9 §7 límits d'inflamabilitat (no transcrita) i §8.4 gasos.
- T17 §2.2.3.2 factors de força de politges (valor 60° no quadra amb la física).
- T19/T17 numeració Òptim "Tema 19" duplicada.
- T26 §6 taula comparativa de bateries (dígits ajuntats).

## Dónde lo dejamos
Banco PROCESADO, LIMPIO, VALIDADO y RECLASIFICADO contra el temario real
completo (32 temes d'Òptim). 613 preguntas clasificadas (511 contenido +
102 del 2025). **Siguiente paso: subir confianza de las preguntas <75**
(22 en contenido). Luego: estadísticas finales, prompt de generación,
encargo a Claude Code.

## Decisiones cerradas (acumulado)
1. Fuentes: oficiales del portal abierto Generalitat → contenido (citando
   fuente) + estilo. Academia: fuera. Temario Òptim: solo para clasificar
   (no copiar texto). Pendiente: licencia exacta del dataset.
2. Formato: tipo test, opción única.
3. Almacenamiento: Postgres/Supabase, revisión en Table Editor.
4. Modelo: UNA tabla `questions`, opciones inline JSONB (array objetos:
   texto/correcta/explicacion), ciclo de vida por columna `status`.
5. Anclaje: `tema_numero` (1-32 canónico) + `bloc` (1-13 OPONEX, derivado).
6. `convocatoria` (81/AA.N) + `anio` (derivado, para filtrar).
7. Cita+explicación obligatorias para IA, forzadas con CHECK en BD.
8. Tabla `reports` para reportes de usuarios (no email).
9. Validación previa: 2025 (81/25) reservado. Procesado y clasificado en
   archivo SEPARADO. NOTA: al clasificarlo lo hemos "visto"; si se quiere
   validación 100% pura más adelante, usar otro examen reservado.
10. Granularidad apartados generación: grano fino (Títol a Títol), nº
    preguntas proporcional al contenido. Dificultad la marca el patrón de
    los oficiales, NO el tamaño del apartado.
11. Generación por apartado: UN prompt plantilla, el script lo dispara por
    cada apartado.
12. Preguntas de RESERVA: se incluyen en el banco SIN distinguir.

## CRITERIOS DE CLASIFICACIÓN AFINADOS (validados con el usuario)
Lo más valioso de la sesión. Reglas de desambiguación de temas fronterizos:
- Canvi d'estat / estats de la matèria (sòlid↔gas, sublimació, agregació) → T11 Química
- Calor latent / específica / capacitat calorífica (energia del canvi) → T9 Naturalesa del foc
- Transmissió/transferència de calor (conducció, convecció, radiació, llei de Fourier) → T9 Foc
- Reacció/resistència al foc NORMATIVA (euroclasses A1-F, s1-s3, d0-d2, REI, CTE) → T22 Prevenció
- Comportament al foc d'un MATERIAL concret (formigó, acer, guix, fusta) → T24 Construcció I (apartat 6)
- Densitat de fluids/materials i propietats elementals de la matèria → T11 Química
- Propietats elementals d'un material que no encaixen en tema concret (ex. punt de fusió) → tema base T11/T8
- "Unitat de X" (kWh, unitat de potència/força...) → T8 Física (magnituds i unitats)
- Producció d'energia / recursos del territori → T31 Geografia humana
- Materials de construcció (incl. higroscopicidad, propietats) → T24
- Estructures/edificació (accions, esforços, façanes, cobertes, fonamentació) → T25
- Bombes (jockey, centrífugues, axials) i elements d'instal·lacions de fluids → T19 o T12 segons context
- Bomba en sistema PCI (jockey, abastament contra incendis) → T22 Prevenció; bomba com element genèric → T19
- Gas de VEHICLE (GNC, dipòsit del motor) → T18 Motors; gas d'EDIFICI → T28
- 5 regles d'or per treballar sense tensió elèctrica → T13 Electricitat
- Codificació de la xarxa de carreteres → T31 Geografia humana (xarxa viària)
- Conductivitat tèrmica de materials de construcció → T24 (propietat del material)
- Densitat de GASOS (respecte a l'aire) → T28; densitat de fluids genèrics → T11
- Preguntas de enunciado genérico ("afirmació CORRECTA"): clasificar por las OPCIONES, no el enunciado.

## INVENTARIO EXÁMENES
6 únicos: 81/19.1, 81/19.2, 81/21, 81/23, 81/24 (contenido) + 81/25
(reservado, en archivo aparte). El "2022" era duplicado de 2021. Modelo A.

## BANCO — estado final
- 511 preguntas de contenido válidas, limpias, clasificadas contra temario.
- Anuladas excluidas: 19.1(0), 19.2(40,61), 21(12,31,37,103),
  23(15,36,42,69), 24(25,48,59,93). [2025: 25,44,46 aparte]
- Confianza media 81.8 | <75: 0 preguntas (todas subidas) | >=85: 29%.
- En la subida de confianza se corrigieron varias MAL clasificadas de raíz
  (cop d'ariet estaba en Carto, materials de gas en Mèdic, cables elèctrics
  en Prev, GNC de vehicle en Gas). Importante: habrían falseado las stats.

## VALIDACIÓN PROFUNDA (hecha en sesiones previas)
4 capas + semántica 18/18. Mapping doble método 100%. Limpiados 149 pies de
página + 77 espacios espurios. Fórmulas químicas reconstruidas Unicode
(23/105 acetileno, 24/94 butà, 24/99 mol, etc.). 10 preguntas con opción
incompleta recuperadas del PDF (19.2 y 21). Todo verificado.

## TEMARIO ÒPTIM — auditoría
32 temas, todos legibles (capa de texto, no escaneados). Contenido coincide
con su tema. OJO: Òptim numera distinto que las bases oficiales (ej: Mecànica
= "tema 19" en Òptim, pero es T17 oficial). Mapear por CONTENIDO, no por el
número que diga la portada de Òptim. T25 viene en 2 partes (T25_1, T25_2).

## REPARTO POR TEMA (6 exámenes — para VOLUMEN del generador y stats app)
Más preguntados: T8 Física, T9 Naturalesa foc, T17 Mecànica, T13
Electricitat, T24 Construcció I (~30-40 cada uno).
Menos: T4 Igualtat, T5 Igualtat gènere, T19 Elements fluids, T26 Components
elèctrics (2-4). Recalcular stats tras subir confianza de las <75.
AVISO sobre tendencias: solo 6 exámenes → frecuencia acumulada es fiable,
tendencias temporales son mayormente ruido. Mostrar acumulado como dato
principal; tendencias solo con etiqueta de cautela.

## Análisis de dificultad (para el generador)
Distribución de la correcta NO uniforme (D menos frecuente), varía por año →
generador SIN sesgo de posición. Cálculo minoritario (~41/511). Dificultad
MEDIA de precisión: distractores cercanos, trampa en el matiz. Enunciados
~129 chars. Consigna en mayúscula. "Cap de les respostes" raro.

## Estructura temario — 13 blocs, 32 temes
B1: T1 Constitució/Estatut, T2 Funció pública
B2: T3 PRL/EPIS, T4 Igualtat 19/2020, T5 Igualtat gènere 17/2015, T6 Bomber
  i PC, T7 Decret guàrdia
B3: T8 Física, T11 Química, T17 Mecànica
B4: T9 Naturalesa del foc, T10 Mètodes i agents extintors
B5: T12 Hidràulica, T19 Elements instal·lacions fluids
B6: T21 Risc químic, T22 Prevenció contra incendis
B7: T13 Electricitat, T26 Components elèctrics
B8: T27 Instal·lacions elèctriques, T28 Instal·lacions de gas
B9: T18 Motors, T20 Mecànica de vehicles
B10: T24 Construcció I, T25 Construcció II
B11: T15 Conceptes mèdics, T23 Atenció sanitària
B12: T14 Meteorologia, T16 Vegetació, T29 Cartografia
B13: T30 Geografia física, T31 Geografia humana, T32 Org. administrativa

## PRÓXIMOS PASOS (orden)
1. [HECHO] Subir confianza de las <75: completado, 0 preguntas <75.
2. [stats] Recalcular estadísticas por tema/bloc con clasificación final.
   Decidir cómo mostrarlas en la app (desarrollo → Claude Code).
3. [generación] PROMPT DE GENERACIÓN (catalán, grano fino por apartado,
   temario única fuente, oficiales solo estilo, JSON, cita literal, generar
   menos antes que inventar, volumen por tema proporcional al reparto).
4. [generación] ENCARGO A CLAUDE CODE (regla del diff).
5. [datos] Marcar tema_confirmat al validar (ya marcadas las revisadas).

## Ubicación de ficheros (todo dentro del vault OPOVAULT)
- `_Meta/Diseno-BD.md` → diseño BD (schema Supabase). Ver [[Diseno-BD]].
- `_Meta/Convenciones.md` → manual de estilo/reglas. Ver [[Convenciones]].
- `_Meta/Estado.md` → este archivo.
- `Bombers_GENE/02_Examenes/Banco/examenes_oficiales_consolidado.json / .csv`
  → 511 preguntas de contenido clasificadas (dato canónico).
- `Bombers_GENE/_Validacio_2025/validacion_2025_preguntas.json / .csv`
  → 102 preguntas (sin respuesta), clasificadas.
- `Bombers_GENE/_Validacio_2025/validacion_2025_plantilla.json`
  → respuestas 2025 (⚠️ apartadas, no mezclar con el banco).
- `Bombers_GENE/00_Raw/{Temari,Oficials,Simulacres}/` → PDFs fuente.

---

## Pendientes de la APP (referencia)
> Tareas de desarrollo de la app OpoNex, no del banco. El seguimiento
> principal vive en la propia app (`App/`); esto es una copia de contexto.

- [ ] Validación de add-score antes de enviar (formato numérico por disciplina, fecha válida) | `fit/add-score`
- [ ] Varias marcas para la misma disciplina el mismo día: ¿reemplazar, acumular, pedir confirmación? | `fit/add-score` + `fit/score-history`
- [ ] Sistema de puntuación de engagement: score por interacción que desbloquea retos a otros usuarios | Cross-feature
- [ ] Datos reales del dashboard: días al examen, horas semanales, delta vs semana anterior | `app/(tabs)/index.tsx` | 🟡 Parcial
- [ ] Sustituir iconos de tab Study/Fit por el icono OpoNex (la "X"), resaltando el trazo de cada disciplina | `(tabs)/_layout.tsx` + `ServiceIcons.tsx`
- [ ] Revisar colores de fondo (`Colors.bgDark`) y cards (`Colors.surface`) — contraste/jerarquía | `src/core/theme/colors.ts`
- [ ] Sistema de **rangos** por rendimiento (Bomber/a → Caporal → Sergent → …): umbrales, combinación media Study+Fit, badge en Perfil/Dashboard, recompensa al ascender | Cross-feature
