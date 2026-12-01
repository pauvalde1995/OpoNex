#!/usr/bin/env python3
"""
Treu totes les preguntes oficials d'un tema, llestes per llegir abans de regenerar-lo
(passos 1 i 3 del mètode a ESTADO.md).

    python3 _Validacio/preguntes_tema.py 25              # a pantalla
    python3 _Validacio/preguntes_tema.py 25 --md > /tmp/T25.md

Inclou el consolidat (amb `correcta`) i el hold-out de 2025 (cec, sense `correcta`:
serveix per a COBERTURA de temes, mai per validar respostes).
"""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / 'Bombers_GENE'
CONSOLIDAT = ROOT / "02_Examenes" / "Banco" / "examenes_oficiales_consolidado.json"
HOLDOUT = ROOT / "_Validacio_2025" / "validacion_2025_preguntas.json"


def load(path):
    if not path.exists():
        return []
    d = json.loads(path.read_text())
    return d["preguntas"] if isinstance(d, dict) else d


def render(q, md):
    cor = q.get("correcta")
    lines = []
    if md:
        estat = q.get("estat", "?")
        flag = "" if estat == "valida" else f" · ⚠️ `{estat}`"
        lines.append(f"### `{q['id']}`{flag}")
        lines.append("")
        lines.append(q["enunciado"].strip())
        lines.append("")
        for o in "abcd":
            txt = q.get(f"opcio_{o}")
            if txt is None:
                continue
            mark = " ✅" if cor and cor.lower() == o else ""
            lines.append(f"- **{o})** {str(txt).strip()}{mark}")
        if not cor:
            lines.append("")
            lines.append("> Hold-out cec: sense resposta correcta. Només per a cobertura.")
        lines.append("")
    else:
        lines.append(f"{'=' * 72}")
        lines.append(f"{q['id']}  ·  estat: {q.get('estat')}  ·  correcta: {cor or '— (cec)'}")
        lines.append(q["enunciado"].strip())
        for o in "abcd":
            txt = q.get(f"opcio_{o}")
            if txt is not None:
                mark = " <<<" if cor and cor.lower() == o else ""
                lines.append(f"   {o}) {str(txt).strip()}{mark}")
    return "\n".join(lines)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("tema", type=int, help="número de tema oficial (1-32)")
    ap.add_argument("--md", action="store_true", help="sortida en Markdown")
    a = ap.parse_args()

    cons = [q for q in load(CONSOLIDAT) if q.get("tema_sugerido") == a.tema]
    hold = [q for q in load(HOLDOUT) if q.get("tema_sugerido") == a.tema]

    if a.md:
        print(f"# T{a.tema:02d} — preguntes oficials\n")
        print(f"**{len(cons)}** al banc consolidat (2019–2024) · "
              f"**{len(hold)}** al hold-out cec de 2025.\n")
        print("> Creua CADA pregunta contra la nota abans de donar-la per bona. "
              "Redactar bé des de fonts lliures no garanteix respondre el que l'examen "
              "pregunta (lliçó de T12 §7, 09/07/26).\n")
        if cons:
            print("## Banc consolidat\n")
            for q in cons:
                print(render(q, True))
        if hold:
            print("## Hold-out 2025 (cec — només cobertura)\n")
            for q in hold:
                print(render(q, True))
    else:
        for q in cons + hold:
            print(render(q, False))
        print()
        print(f"T{a.tema:02d}: {len(cons)} consolidat + {len(hold)} hold-out "
              f"= {len(cons) + len(hold)} preguntes")


if __name__ == "__main__":
    main()
