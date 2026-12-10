# Estratègia: revisió ràpida del temari (proposta, 09/12/2026)

## On em vaig equivocar (feedback de Pau a `_Errates_Revisio_2026-12.md`)

| Error meu | Exemple | Regla nova |
|---|---|---|
| Llegir malament una notació correcta | √1/2 = 0,5 · 1 kV = 1.000 V | Abans de reportar, provar la lectura alternativa. |
| Veure contradicció on hi ha un exemple o dos casos | fum turbulent · línia de defensa · àrees funcionals | Només és contradicció si una pregunta pot tenir dues respostes. |
| Reportar precisió sense pes d'examen | decimals manual/annex · pèrdues de càrrega · 1 CV = 735,5/736 | Si no canvia cap resposta, no es reporta. |
| Reportar fronteres | 35 °C · 30 rpm · 20:1 | No es reporten: les preguntes no fan servir mai el valor frontera. |
| Reports que no s'entenen | «el butà no hi cap» · «Totxana surt de l'Annex» | Cada punt: què diu · on · per què importa, en una frase. |

El que sí va tenir valor: xifres incompatibles (murs 20/30 cm, O₂ 16/14 %), errors contra la norma
(calç apagada, X423, kg/cm², categoria III), **contingut que només és a les imatges del PDF**
(fases INFOCAT, sentit dels sectors) i sigles sense desplegar (PEV, CCB).

## La passada (un agent Sonnet per tema, 34 temes, ~1 nit)

Cada agent té davant la nota `Tnn` i el PDF `00_Raw/New/Tema-NN-*.pdf` (text + **imatges extretes**). Busca **només** 4 coses:

1. **Imatges amb contingut** que no és al text de la nota → l'afegeix al text (és contingut oficial).
2. **Dues xifres incompatibles** dins el tema → bloc `> ⚠️ **Discrepància al temari oficial:**` i llista de preguntes del P afectades.
3. **Dada contra norma vigent** (amb norma i article) → `> ⚠️ **Errada al temari oficial:**`.
4. **Sigla o llista sense desplegar** que una pregunta podria demanar → si la font és segura, `> ➕ **Complement (fora del manual):**`; si no, només a l'informe.

Aplica directament els blocs al temari (no reescriu el manual) i treu del banc només les preguntes que quedin impugnables.
**Informe d'una pantalla** per tema: una línia per canvi + «Dubtes per a Pau».

## Cost i ordre

- 34 agents Sonnet en lots de 6 en paral·lel. Primer els temes amb més imatges (T25, T22, T24, T29, T31, T33, T34) i els que tenen més preguntes al banc.
- Pau revisa només els informes (34 pantalles) i el `git diff` dels temes que vulgui.
- Després: ETL del temari (`supabase/etl_temari.py`) i del banc (`etl_preguntes.py`).

⬜ **Pendent de Pau:** dir si li sembla bé i si vol el pilot en un tema abans.

## Pilot T24 (09/12, Sonnet, només informe → `Temari_T24.md`, ~1,5 min)
- 0 xifres incompatibles, 0 errades de norma (la taula de supervivència ja estava corregida).
- **5 continguts només a imatges** (ocupació per hores, classificació d'espais per planta, mètode de barrit, atac combinat, notació PB±X) → el tipus 1 és el que més rendeix.
- Sigles sense desplegar (AEA, BIE, EI, AGO) que surten a moltes preguntes: l'agent proposa expansions però no les pot confirmar al manual → decisió de Pau.
- 1 fals positiu (P24-VAL-10: la C és el distractor d'una INCORRECTA). Afegir al prompt: «a les preguntes INCORRECTA, l'opció falsa és intencionada».
