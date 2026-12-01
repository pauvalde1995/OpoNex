#!/usr/bin/env python3
"""
Genera un dossier de preparació per tema a `_Validacio/Dossiers/Tnn.md`.

    python3 _Validacio/gen_dossiers.py            # tots els ⬜ pendents
    python3 _Validacio/gen_dossiers.py 25 27      # només aquests

El dossier és la capa 🎯 **Exàmens** del pipeline, feta de dades: què pregunta
realment l'examen d'aquest tema, quins buits s'han d'omplir i quines dades estan
marcades `#verificar`. Amb això, regenerar la nota és llegir i escriure.

DERIVAT: no editar a mà. Es regenera amb aquest script.
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "_Validacio" / "Dossiers"

# Paraules buides catalanes: no diuen res sobre el contingut d'una pregunta.
STOP = set("""a al als amb aquest aquesta aquestes aquests cap com correcta d de del dels
des dins dos e el els en entre es és esta està following ha han hi i incorrecta la les lo
los mai més no per pel pels que qui quin quina quines quins resposta respostes seg seguent
següent sense ser seu seva si sobre son són tot tota totes tots un una unes uns va van
segons quan quantes quant assenyaleu trieu indica following opcions següents afirmacions
afirmació següent següents no NO cas casos pot poden dir sempre mai altres altre
""".split())


def load(p):
    if not p.exists():
        return []
    d = json.loads(p.read_text())
    return d["preguntas"] if isinstance(d, dict) else d


CONS = load(ROOT / "02_Examenes" / "Banco" / "examenes_oficiales_consolidado.json")
HOLD = load(ROOT / "_Validacio_2025" / "validacion_2025_preguntas.json")


def estat_tema(tema):
    txt = (ROOT / "ESTADO.md").read_text()
    m = re.search(rf"^\| T{tema:02d} \|[^|]*\| ([^|]+) \|", txt, re.M)
    return m.group(1).strip() if m else "?"


def files_de(fitxer, tema):
    """Files de Temari-Buits / Temari-Verificacions que parlen d'aquest tema."""
    txt = (ROOT / "_Validacio" / fitxer).read_text()
    obert = re.split(r"^## (?:Buits tancats|Tancades)", txt, flags=re.M)[0]
    return [l for l in obert.splitlines()
            if l.startswith("| **T") and re.match(rf"\| \*\*T{tema:02d}\*\*", l)]


def keywords(qs, n=18):
    c = Counter()
    for q in qs:
        words = re.findall(r"\b[a-zàéèíïóòúüç·']{4,}\b", q["enunciado"].lower())
        c.update(w for w in set(words) if w not in STOP)
    return [w for w, k in c.most_common(n) if k > 1]


def render(tema):
    cons = [q for q in CONS if q.get("tema_sugerido") == tema]
    hold = [q for q in HOLD if q.get("tema_sugerido") == tema]
    if not cons and not hold:
        return None

    L = [f"---", "tags: [meta, dossier]",
         f"description: Dossier de preparació de T{tema:02d} — derivat, no editar a mà",
         "---", "",
         f"# Dossier T{tema:02d} — preparació per regenerar",
         "",
         "> **DERIVAT.** El genera `_Validacio/gen_dossiers.py`. No l'editis a mà.",
         "> És la capa 🎯 **Exàmens** del pipeline: què pregunta realment l'examen.",
         "",
         f"**Estat:** {estat_tema(tema)} · **Pes:** {len(cons)} preguntes al consolidat "
         f"(2019–2024) + {len(hold)} al hold-out cec de 2025.", ""]

    L += ["## ⚠️ Abans de donar la nota per bona", "",
          "Creua **cada pregunta d'aquest dossier** contra la nota acabada. Redactar bé des",
          "de fonts lliures **no garanteix** respondre el que l'examen pregunta: el T12 va",
          "quedar ben escrit i contradeia tres preguntes oficials (§7, cop d'ariet).", ""]

    buits = files_de("Temari-Buits.md", tema)
    verif = files_de("Temari-Verificacions.md", tema)
    if buits or verif:
        L += ["## Deute obert d'aquest tema", ""]
        if buits:
            L += [f"### Buits a redactar ({len(buits)}) → [[Temari-Buits]]", "",
                  "| Tema | Estat | Buit | Preg. | Detectat |", "|---|---|---|---|---|"] + buits + [""]
        if verif:
            L += [f"### Dades a verificar ({len(verif)}) → [[Temari-Verificacions]]", "",
                  "| Tema | Estat nota | Apartat | Què cal verificar | Contra què |",
                  "|---|---|---|---|---|"] + verif + [""]
    else:
        L += ["## Deute obert d'aquest tema", "", "*Cap buit ni cap `#verificar`.*", ""]

    kw = keywords(cons + hold)
    if kw:
        L += ["## Vocabulari més freqüent als enunciats", "",
              "Orientatiu — indica on es concentra l'examen.", "",
              "> " + " · ".join(f"`{w}`" for w in kw), ""]

    anul = [q for q in cons if q.get("estat") != "valida"]
    if anul:
        L += ["## ⚠️ Preguntes no generables", "",
              "Compten per a estadística, però **no** per generar tests "
              "(`estat != valida`):", ""]
        L += [f"- `{q['id']}` — {q.get('estat')}" for q in anul] + [""]

    for titol, grup, cec in [("Banc consolidat (2019–2024)", cons, False),
                             ("Hold-out 2025 — cec, només cobertura", hold, True)]:
        if not grup:
            continue
        L += [f"## {titol}", ""]
        if cec:
            L += ["> Sense `correcta`: serveix per saber **què entra**, mai per validar "
                  "una resposta.", ""]
        for q in grup:
            cor = q.get("correcta")
            flag = "" if q.get("estat") == "valida" else f" · ⚠️ `{q.get('estat')}`"
            L += [f"### `{q['id']}`{flag}", "", q["enunciado"].strip(), ""]
            for o in "abcd":
                v = q.get(f"opcio_{o}")
                if v is None:
                    continue
                mark = " ✅" if cor and cor.lower() == o else ""
                L.append(f"- **{o})** {str(v).strip()}{mark}")
            L.append("")
    L += ["---", "", "Relacionat: [[ESTADO]] · [[Temari-Buits]] · [[Temari-Verificacions]]"]
    return "\n".join(L)


def main():
    OUT.mkdir(exist_ok=True)
    if len(sys.argv) > 1:
        temes = [int(a) for a in sys.argv[1:]]
    else:  # tots els ⬜ pendents
        txt = (ROOT / "ESTADO.md").read_text()
        temes = [int(t[1:]) for t, s in re.findall(r"^\| (T\d\d) \|[^|]*\| ([^|]+) \|", txt, re.M)
                 if "⬜" in s]
    fets = 0
    for t in sorted(temes):
        md = render(t)
        if md is None:
            print(f"  T{t:02d}: cap pregunta, saltat")
            continue
        (OUT / f"T{t:02d}.md").write_text(md)
        fets += 1
    print(f"{fets} dossiers a {OUT.relative_to(ROOT)}/")


if __name__ == "__main__":
    main()
