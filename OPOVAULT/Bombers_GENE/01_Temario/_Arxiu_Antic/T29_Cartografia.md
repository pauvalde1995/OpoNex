---
tema_numero: 29
bloc: 12
titol: Cartografia
font: Òptim 2023 (Ed. 3)
font_pdf: "[[T29.pdf]]"
plantilla: "[[plantilla-tema]]"
estat: esborrany   # esborrany | revisat | complet
tags: [temari, bloc-12]
---

# T29 — Cartografia

> **Font:** `[[T29.pdf]]` (Temari Bombers Generalitat, Òptim 2023). Notes
> redactades per apartats amb la numeració oficial del temari, per citar la
> font exacta en generar preguntes.

## Índex

1. [[#1. Introducció|Introducció]]
2. [[#2. Escales|Escales]]
3. [[#3. Simbologia|Simbologia]]
4. [[#4. Corbes de nivell|Corbes de nivell]]
5. [[#5. Projeccions i coordenades|Projeccions i coordenades]]
6. [[#6. Els mapes|Els mapes]]

---

## 1. Introducció

**Cartografia** — representa la Terra sobre un mapa. **Geodèsia** — estudia la
forma i dimensions de la Terra.

- **Geoide** — forma **real**, superfície irregular equipotencial (nivell mitjà del
  mar). **El·lipsoide** — forma **geomètrica** aproximada (el·lipsoide d'**Hayford**:
  semieix major 6.378.388 m, aplatament 1/297). Per representar la Terra s'usa
  l'el·lipsoide.
- **Dàtum** — sistema de referència (el·lipsoide + punt on és tangent al geoide):
  **WGS84** (mundial, GPS per defecte), **ED50** (obsolet), **ETRS89** (oficial a
  Espanya des del 2015, el·lipsoide GRS80). **Vèrtexs geodèsics** (~4.500 a
  Catalunya).

**Moviments:** **rotació** (dia/nit) i **translació** (365,25 dies, estacions).
**Obaga** (vessant N, ombra i humitat) vs. **solana** (vessant S, més sol).

**El Nord:** **magnètic (NM)** (brúixola), **geogràfic (NG)** (pol nord, direcció
dels meridians), **de projecció (NP)** (quadrícula del mapa). Conceptes: **declinació
magnètica** (NG↔NM), **convergència** (NG↔NP), **rumb** (D↔NM), **azimut** (D↔NG =
**rumb ± declinació**), **orientació** (D↔NP).

---

## 2. Escales

**Escala** — relació entre la distància al mapa i la real; **adimensional**,
constant per a tot el mapa.

| Escala | Denominador | Detall | Representa |
|---|---|---|---|
| **Petita** | > 100.000 | Baix | Països, continents |
| **Mitjana** | 10.000–100.000 | Mitjà | Comarques, municipis |
| **Gran** | < 10.000 | Alt | Pobles i voltants |

Tipus: **numèrica** (fracció; reducció 1:10.000, ampliació 50:1, natural 1:1),
**textual** ("1 cm = 500 cm"), **gràfica** (línia amb **cos** + **taló**). En
**superfícies** s'aplica l'escala **2 vegades** (magnitud quadrada).

---

## 3. Simbologia

Símbols de l'**ICGC** (Institut Cartogràfic i Geològic de Catalunya):
- **Per forma:** línies (vies), punts (elements concrets), àrees (zones).
- **Per color:** **marró** (terreny/relleu), **blau** (aigua), **negre** (elements
  humans), **verd** (vegetació), **blanc** (bosc caminable), **groc** (zones sense
  vegetació).

---

## 4. Corbes de nivell

**Altimetria** — mesura l'altitud (referència: nivell mitjà del mar a **Alacant**).
**Cota** — xifra de l'altitud d'un punt.

**Corbes de nivell (isohipses)** — línies que uneixen punts de la **mateixa
altitud**. **Equidistància** — diferència d'altitud entre corbes (constant per
mapa). Cada **5 corbes** hi ha una **corba mestra** (4 normals + 1 mestra).

| Escala | Equidistància |
|---|---|
| 1:250.000 | 100 m |
| 1:50.000 | 20 m |
| 1:25.000 | 10 m |
| 1:10.000 | 5 m |

**Isolínies:** isohipsa (altitud), isòbara (pressió), isòbata (profunditat marina),
isohieta (pluja), isoterma (temperatura), isotaca (vent), isògona (angle).

**Formes de relleu:** pendent pronunciat (corbes **molt juntes**) / suau
(separades); **cim** (corbes concèntriques); **coll** (part baixa entre dos cims);
**fons de vall** (corbes en "**V**" amb el vèrtex cap a les cotes altes = curs
d'aigua); **carena** (forma de "**U**", divisòria d'aigües); **congost/cingleres**
(corbes superposades).

**Distàncies:** **natural** (real, amb irregularitats), **geomètrica** (recta),
**reduïda** (al mapa). **Pendent** = desnivell/distància horitzontal (% o angle;
**100% = 45°**).

---

## 5. Projeccions i coordenades

**Meridians** (línies **N-S**, semicercles de 180°, origen **Greenwich**) vs.
**paral·lels** (línies **E-O**, cercles de 360°, l'**Equador** és el major).

- **Coordenades geogràfiques** — **longitud** (angle al meridià de Greenwich, 0–180°
  E/O) i **latitud** (angle a l'Equador, 0–90° N/S); en graus, minuts, segons (1° =
  60' = 3.600''). **Antípodes** — 180° de longitud, latitud simètrica (~20.000 km).
- **Coordenades cartesianes** — projecció plana, en **metres** (X, Y, Z).

**Projeccions** (no es poden mantenir formes, angles i distàncies alhora):

| Tipus | Manté | Exemples |
|---|---|---|
| **Conformes** | Angles, formes | **UTM**, Lambert |
| **Equivalents** | Àrees | Peters |
| **Equidistants** | Distància | Azimutal |
| **Afilàctiques** | Res (minimitzen) | Robinson |

Segons la figura: **azimutals/planes**, **còniques** (Lambert), **cilíndriques**
(UTM, Peters).

**Projecció UTM** (Universal Transverse Mercator) — cilindre horitzontal,
**conforme**, coordenades mètriques X/Y, **mai negatives**. No s'usa sobre **84° N**
ni sota **80° S** (es complementa amb la UPS polar).
- **60 fusos** verticals de **6°** (Catalunya = **fus 31**, 0°–6° E). **20 zones**
  horitzontals de 8° de latitud (lletres C→X, sense I ni O; Catalunya = **zona T**).
- Origen: **X = 500 km** (meitat del fus), **Y = 0** a l'Equador (HN) / 10.000.000 m
  (HS). Precisió segons el nombre de xifres: 7 = km, 9 = hm, 11 = dam, 13 = m.
  **MGRS** — sistema simplificat en quadrícules de 100 km.

---

## 6. Els mapes

**Parts d'un mapa** (IGN): **llegenda**, **escala**, **projecció**, **sistema de
coordenades**.

- **Ortofotomapa** — fotos aèries verticals **rectificades** (ortofotos) a escala
  uniforme, ajustades a una xarxa geodèsica (**georeferenciat**), amb toponímia i
  cotes. Més precís que l'ortofoto sola.
- **Fotografia aèria** — projecció perspectiva des d'un centre elevat (vertical,
  obliqua o horitzontal); té **distorsions** (a diferència de l'ortofoto,
  corregida).
- **Altres:** **general/topogràfic** (relleu, corbes de nivell), **temàtic/físic**,
  **polític** (divisions administratives).

---

<!--
Per a IA: aquest tema és l'ÚNICA font de veritat per generar les seves
preguntes. Cada pregunta generada ha de citar l'apartat concret d'aquí.
-->
