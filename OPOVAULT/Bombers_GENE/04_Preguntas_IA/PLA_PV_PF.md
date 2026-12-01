---
tags: [meta, preguntes, pla]
description: Pla de les Preguntes de Vocabulari (PV) i de Fórmules (PF) — i què falta a l'Estudi per treure l'app
---

# Pla · Preguntes de Vocabulari (PV) i de Fórmules (PF)

> **30/11/2026 (v2).** Pau vol treure l'app; a l'Estudi falten **Vocabulari**, **Fórmules i
> magnituds** i acabar els **Simulacres**. 🔴 **El pilot v1 (PV09/PF09 amb preguntes redactades)
> NO li va agradar**: a vocabulari ha de sortir **només la paraula** i les respostes són
> definicions; fórmules **no és un test, és una xuleta** consultable amb filtres. Model: el seu
> full de l'opo passada (pestanyes *Vocabulari*, *Formules*, *Propietats físiques*).
> Els fitxers `PV/PV09_Fisica.md` i `PF/PF09_Fisica.md` queden com a **descartats** (no es pugen).

---

## 1. Vocabulari = paraula → definició

- **Pregunta = només el terme** (p. ex. **«Crugia»**). **Opcions = 4 definicions**. Un sol sentit.
- **Font: les taules `## Vocabulari` del temari** (`Terme | Definició | Apartat`), que ja hi són als
  34 temes (~1.700 termes). **Es generen soles, no es redacten a mà**: distractors = definicions
  d'altres termes del **mateix `###`** (si n'hi ha < 4, del mateix tema).
- Fora: termes ⚠️ (Annex) i entrades que no són paraula (comparatives tipus «Massa vs pes»).
- Definicions netes per a l'opció: sense negretes, i si és llarga, retallada a la 1a frase
  (perquè la llargada no delati la correcta).
- Selector per tema (com el test normal). No dona nota per a la mitjana.
- 💡 Les paraules del full de Pau que no surten al temari (tàlveg, inselberg, bauma, crugia,
  epistaxi…) → afegir-les a la taula Vocabulari del tema que toqui.

## 2. Fórmules i magnituds = XULETA (no test)

- Pantalla de consulta amb **totes les fórmules de tots els temes**, i un **filtre**:
  **Fórmules · Propietats físiques · Unitats i constants · Xifres clau** + filtre per tema/bloc
  i cercador.
- **Font: les seccions `## Fórmules i xifres clau` del temari**, que ja estan a Supabase
  (`temari_seccions`). Cada `###` es classifica en una de les 4 categories (p. ex. «Poder
  calorífic inferior», «Límits d'inflamabilitat» → Propietats físiques; «Constants i
  equivalències» → Unitats i constants).
- Agrupat per matèria com al full de Pau (Física, Hidràulica, Química, Mecànica, Electricitat…).
- Tocar una fórmula → obre el tema a l'apartat (§) com ja fa «Veure més al temari».

## 3. Què cal a l'app i a la BD

1. **Vocabulari**: script que llegeix les taules i genera les preguntes (`tipus = 'vocabulari'`,
   `grup` = el `###`) → les puja amb l'ETL. La BD ja ho admet. Pau revisa una mostra.
2. 🔴 **Els tests normals i els simulacres han de filtrar `tipus = 'test'`**.
3. **Xuleta**: pantalla nova de lectura sobre `temari_seccions` + taula/camp de categoria per `###`.
4. A `/study/test`: Vocabulari llança test-run amb selector de temes; Fórmules obre la xuleta.
5. Decidir (Pau): els tests de vocabulari donen punts per al casc?

## 4. Simulacres a l'app

Avui el simulacre de l'app agafa **70 preguntes a l'atzar de tots els temes**. Per treure l'app
hauria de fer el mateix que els simulacres en paper:
- **Repartiment per tema** que imiti l'examen: pesos de `examStats.ts` (què cau més) + quota fixa
  per als 13 temes sense històric. Mai adaptat a qui el fa ([[simulacre_predir_examen]]).
- **Dificultat del S3: 20 % 🟡 · 50 % 🔴 · 30 % ⚫** (o el que surti del feedback complet del S3).
- Les 7 de reserva? → el simulacre complet passa a **77 preguntes**, i les 7 últimes no puntuen
  (com l'examen). **Decidir (Pau).**

## 5. Examen oficial — recomanació

**Deixar-lo, amb avís**, perquè són preguntes reals del tribunal i això no ho té ningú més:
- Avís fix a dalt: *«Preguntes reals de convocatòries anteriors a les bases 81/26. El format
  (70 + 7 en 80 min) i part del temari han canviat.»*
- **Fora les preguntes del contingut que el manual 2026 ha eliminat** (`Banc_2026/EXCLOSES.md`,
  62 preguntes): són les que confondrien de debò.
- 🔴 **L'examen 2025 no s'hi posa** mentre sigui la reserva per validar el generador a cegues.
- No dona nota per a la mitjana (ja és així). Selector per convocatòria (ja existeix).

## 6. Ordre de feina proposat

1. ~~Pilot PV09 + PF09~~ → descartat (v2 a dalt).
2. ✅ (30/11) Generador (`supabase/gen_vocabulari.py`, 1.144 a `PV/`) + ETL + filtre `tipus` + test de vocabulari a l'app. 🔜 Pau revisa una mostra → desplegar app → pujar.
3. ✅ (30/11) Xuleta `app/xuleta.tsx` (proposta, a validar per Pau).
4. Simulacre de l'app amb repartiment i dificultat.
5. Examen oficial amb avís i sense les excloses.
6. Afegir al temari les paraules del full de Pau que hi falten.
