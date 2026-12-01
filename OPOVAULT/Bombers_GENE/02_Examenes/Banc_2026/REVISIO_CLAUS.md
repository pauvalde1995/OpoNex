---
tags: [banc, revisio, oficial]
description: Estratègia per revisar les 536 claus oficials contra el temari 2026, per lots que Claude fa sol
data: 2026-12-01
---

# Revisió de claus oficials · temari 2026

> **Per a Pau:** per arrencar un lot n'hi ha prou de dir a Claude **«fes el lot N de la revisió de claus»**
> (o «el següent lot»). No cal estar pendent. Quan tots estiguin fets, només has de mirar
> `DUBTES.md` (§5).

## 1. Objectiu

Les 536 preguntes oficials (convocatòries 2019–2025) porten la clau que va donar el tribunal
**aquell any**. Cal comprovar que cada clau segueix sent correcta **segons el temari 2026**
(`01_Temario/T*.md`), i treure les preguntes que el temari 2026 ja no cobreix.

Mentre la revisió no estigui acabada, el mode **Examen oficial** queda amagat a l'app.

## 2. Lots

Agrupats per afinitat i perquè cada lot tingui ~90 preguntes (una sessió).

| Lot | Temes | Preg. | Estat |
|---|---|---:|---|
| L1 | T8 Teoria del foc · T10 Química | 98 | ⬜ |
| L2 | T9 Física · T11 Electricitat | 87 | ⬜ |
| L3 | T12 Instal·lacions · T13 Hidràulica | 90 | ⬜ |
| L4 | T15 Construcció · T14 Cartografia · T19 Conducció · T32 Mobilitat | 89 | ⬜ |
| L5 | T23 Prevenció · T24 · T27 NRBQ · T28 Sanitària · T34 | 111 | ⬜ |
| L6 | T1–T7 Legislació | 61 | ⬜ |
| — | **Examen 2026** (pendent: Pau ha de dir on és el PDF) | ? | ⏸ |

Ordre recomanat: L6 primer (és on més respostes han canviat, per lleis derogades), després L1→L5.

## 3. Mètode (per a Claude)

Per a cada pregunta del lot (`banc_2026.json`, filtre `estat_contingut ∈ {valida, temari_obert}`):

1. Llegir l'apunt del tema (`01_Temario/T<nn>_*.md`) **sencer** abans de començar el tema.
2. Buscar-hi la dada que decideix la resposta i anotar la cita `§x.y`.
3. Assignar **un** veredicte:

| Veredicte | Quan | Què passa després |
|---|---|---|
| `OK` | El temari confirma la clau del tribunal | Res |
| `CANVI` | El temari 2026 dona una **altra** opció com a correcta (llei nova, dada corregida) | Es canvia la clau. Va a `DUBTES.md` perquè Pau ho validi |
| `FORA` | El temari 2026 no cobreix el que es pregunta | S'exclou de l'app (no s'esborra del JSON) |
| `DUBTE` | El temari és ambigu, dues opcions defensables, o contradicció entre fonts ([[regla_discrepancia_fonts]]) | Va a `DUBTES.md` |

Regles:
- **El temari 2026 és la font de veritat**, no la memòria del model. Si la dada no és al temari → `FORA` o `DUBTE`, mai `OK` «perquè és sabut».
- **No es toca `banc_2026.json` durant la revisió.** Els veredictes van a un fitxer a part (§4); s'apliquen tots junts al final.
- Si s'hi detecta un error de transcripció (enunciat o opció mal copiats), anotar-ho a `nota`.
- Es poden fer servir subagents en paral·lel, un per tema, amb aquest mateix mètode.

## 4. Sortida

Un fitxer per lot: `Revisio_Claus/L<n>.json`, una entrada per pregunta:

```json
{ "id": "...", "tema": 8, "clau_tribunal": "B", "veredicte": "OK|CANVI|FORA|DUBTE",
  "clau_2026": "B", "cita": "T08 §3.2", "motiu": "una frase", "nota": "" }
```

En acabar cada lot: marcar-lo ✅ a la taula de §2, afegir els `CANVI`/`DUBTE` a `DUBTES.md`
i fer commit (`Revisió claus L<n>`).

## 5. Tancament (quan tots els lots estiguin ✅)

1. **Pau** revisa `DUBTES.md`: per a cada pregunta, marca ✅ (acceptar proposta), ❌ (deixar la del tribunal) o «treure».
2. **Claude** aplica els veredictes a `banc_2026.json` (camps nous `revisio_2026`, `clau_2026`); les `FORA` passen a `estat_contingut = fora_temari_2026`.
3. `etl_preguntes.py` (`parse_oficials`) llegeix `clau_2026` si existeix i salta les excloses → es torna a pujar a Supabase.
4. Es torna a mostrar el mode **Examen oficial** a l'app i s'actualitzen `CLAUDE.md` i la memòria.
