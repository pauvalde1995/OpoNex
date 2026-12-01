#!/usr/bin/env python3
"""
Comprovacions de coherència del vault. Determinista i sense efectes secundaris:
NO escriu res, només informa.

    python3 _Validacio/check_vault.py          # des de Bombers_GENE/

Codi de sortida 1 si hi ha algun error → serveix per a un hook o un pre-commit.

Cada comprovació neix d'un error real detectat a mà (sessió 09/07/26).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent          # Bombers_GENE/
TEMARIO = ROOT / "01_Temario"
VALID = ROOT / "_Validacio"

errors = []
warns = []


def err(msg): errors.append(msg)
def warn(msg): warns.append(msg)


def strip_comments(text):
    """El REGISTRE DE CANVIS viu en comentaris HTML: no és contingut viu."""
    return re.sub(r"<!--.*?-->", "", text, flags=re.S)


def notes():
    return {p.name[:3]: p.read_text() for p in sorted(TEMARIO.glob("T[0-9][0-9]_*.md"))}


def count_rows(path, start, end):
    body = path.read_text().split(start)[1].split(end)[0]
    return sum(1 for l in body.splitlines() if l.startswith("| **T"))


def declared(text, pattern):
    m = re.search(pattern, text)
    return int(m.group(1)) if m else None


# ── 1. Els 32 temes hi són, i l'estat de regeneració és consistent ────────────
estado = (ROOT / "ESTADO.md").read_text()
validacio = (ROOT / "VALIDACIO.md").read_text()
N = notes()

if len(N) != 32:
    err(f"01_Temario/ té {len(N)} notes, n'esperem 32")

tabla = re.findall(r"^\| (T\d\d) \|[^|]*\| ([^|]+) \|", estado, re.M)
if len(tabla) != 32:
    err(f"la taula d'estat d'ESTADO.md té {len(tabla)} files, n'esperem 32")

regen = {t for t, s in tabla if "🔧" in s}
fonts_ok = {t for t, s in tabla if "📚" in s}
pend = {t for t, s in tabla if "⬜" in s}

# Una nota 📚 Fonts-OK també és una nota regenerada: ha passat de 🔧 en saldar el
# deute de font. Compta als «N/32 regenerats» i li apliquem la invariant d'Òptim.
netes = regen | fonts_ok

for name, pat, real in [
    ("ESTADO «N/32 regenerats»", r"\*\*(\d+)/32 regenerats\*\*", len(netes)),
    ("ESTADO fase 5", r"referència d.abast\*? \| 🔄 \*\*(\d+)/32", len(netes)),
    ("ESTADO «Resum»", r"\*\*Resum:\*\* (\d+) 🔧", len(regen)),
    ("ESTADO «Resum» 📚", r"\*\*Resum:\*\*[^\n]*?· (\d+) 📚", len(fonts_ok)),
]:
    got = declared(estado, pat)
    if got != real:
        err(f"{name}: declara {got}, la taula en té {real}")


# ── 2. Deute de copyright: qui encara declara la font de l'acadèmia ───────────
# Regla: una nota 🔧 regenerada no pot conservar `font: Òptim` ni `font_pdf:`.
#
# La capçalera delata l'origen. Una transcripció diu «Notes redactades per apartats
# amb la numeració oficial del temari»; una regeneració, «Contingut redactat de nou»
# o «redactat des del text consolidat». Va ser la prova decisiva amb T01/T02, que
# constaven com a 🔧 sense haver-se regenerat mai.
BOILERPLATE_TRANSCRIPCIO = "Notes redactades per apartats amb la numeració oficial"


def flatten(text):
    """Aplana el blockquote: el salt de línia hi cau on vol."""
    return re.sub(r"\s+", " ", re.sub(r"^>\s?", "", text, flags=re.M))


derivades = {
    t for t, txt in N.items()
    if re.search(r"^font:.*Òptim", txt, re.M)
    or re.search(r"^font_pdf:", txt, re.M)
    or BOILERPLATE_TRANSCRIPCIO in flatten(txt)
}

for t in sorted(netes):
    if BOILERPLATE_TRANSCRIPCIO in flatten(N[t]):
        err(f"{t}: consta 🔧/📚 però té la capçalera d'una transcripció d'Òptim")
for t in sorted(derivades & netes):
    err(f"{t}: consta 🔧/📚 regenerat però encara declara `font: Òptim` / `font_pdf:` "
        f"→ o el frontmatter és obsolet, o la nota mai es va regenerar (obra derivada)")

for t in sorted(pend - derivades):
    warn(f"{t}: consta ⬜ pendent però ja no declara la font d'acadèmia "
         f"→ s'ha esborrat la traça abans de reescriure la nota?")

got = declared(estado, r"Avui en són \*\*(\d+)\*\*")
if got is not None and got != len(derivades):
    err(f"ESTADO «deute Òptim»: declara {got}, realment són {len(derivades)}")

# Cap nota regenerada pot mencionar l'acadèmia al cos.
# Sensible a majúscules: «òptim/òptima» en minúscula és l'adjectiu català, no l'editorial.
for t in sorted(netes - derivades):
    if re.search(r"\b[ÒO]ptim\b", strip_comments(N[t])):
        warn(f"{t}: nota regenerada que encara menciona «Òptim» al cos")


# ── 2b. Secció «Vocabulari»: última secció de tota nota regenerada ───────────
# Convenció d'en Pau (10/07/26). Les taules s'exporten a l'eina de vocabulari de
# l'app, així que la capçalera ha de ser exactament `| Terme | Definició | Apartat |`.
# És un AVÍS, no un error: les notes regenerades abans del 10/07 encara no la tenen.
VOCAB_H = re.compile(r"^##\s+\d+\.\s+Vocabulari\s*$", re.M)
VOCAB_COLS = re.compile(r"^\|\s*Terme\s*\|\s*Definició\s*\|\s*Apartat\s*\|", re.M)

for t in sorted(netes):
    cos = strip_comments(N[t])
    if not VOCAB_H.search(cos):
        warn(f"{t}: nota regenerada sense secció `## N. Vocabulari` (convenció 10/07/26)")
    elif not VOCAB_COLS.search(cos):
        err(f"{t}: la taula de Vocabulari no té les columnes "
            f"`| Terme | Definició | Apartat |` → l'exportació a l'app la ignoraria")


# ── 3. Invariant #verificar: cada nota amb tag té fila, i a la inversa ────────
amb_tag = {t for t, txt in N.items() if "#verificar" in strip_comments(txt)}
tv = (VALID / "Temari-Verificacions.md").read_text()
obertes_txt = tv.split("## Obertes")[1].split("## Tancades")[0]
amb_fila = set(re.findall(r"\*\*(T\d\d)\*\*", obertes_txt))

for t in sorted(amb_tag - amb_fila):
    err(f"{t}: té tags `#verificar` vius però cap fila oberta a Temari-Verificacions")
for t in sorted(amb_fila - amb_tag):
    err(f"{t}: té fila oberta a Temari-Verificacions però cap tag `#verificar` a la nota")

# Un `#verificar` dins d'un comentari HTML és un tag fantasma: Obsidian el pot indexar.
for t, txt in N.items():
    for c in re.findall(r"<!--.*?-->", txt, flags=re.S):
        if "#verificar" in c:
            warn(f"{t}: `#verificar` dins d'un comentari HTML → tag fantasma, reescriu-lo")


# ── 4. Comptadors de deute a ESTADO i VALIDACIO ───────────────────────────────
n_buits = count_rows(VALID / "Temari-Buits.md", "## Buits oberts", "## Buits tancats")
n_verif = count_rows(VALID / "Temari-Verificacions.md", "## Obertes", "## Tancades")

for txt, name, pat, real in [
    (estado, "ESTADO «Deute obert» buits", r"\*\*Deute obert\*\* \| (\d+) buits", n_buits),
    (estado, "ESTADO «Deute obert» verif", r"buits de contingut · (\d+) `#verificar`", n_verif),
    (estado, "ESTADO §2 buits", r"Buits de contingut\*\* — \*\*(\d+) oberts", n_buits),
    (estado, "ESTADO §3 verif", r"`#verificar`\*\* — \*\*(\d+) obertes", n_verif),
    (validacio, "VALIDACIO buits", r"escriure.l\*\* \| \*\*(\d+)\*\*", n_buits),
    (validacio, "VALIDACIO verif", r"font autoritzada \| \*\*(\d+)\*\*", n_verif),
]:
    got = declared(txt, pat)
    if got is None:
        warn(f"{name}: no s'ha trobat el comptador (ha canviat la redacció?)")
    elif got != real:
        err(f"{name}: declara {got}, les taules en tenen {real}")


# ── 5. Enllaços interns i ancoratges ──────────────────────────────────────────
# Obsidian resol per nom de fitxer, adjunts (PDF) inclosos.
targets = {p.stem for p in ROOT.rglob("*.md")} | {p.stem for p in (ROOT.parent / "_Meta").rglob("*.md")}
attachments = {p.name for p in (ROOT.parent).rglob("*") if p.is_file() and p.suffix != ".md"}


def strip_code(text):
    """Els exemples dins de `codi` o ```blocs``` no són enllaços reals."""
    text = re.sub(r"```.*?```", "", text, flags=re.S)
    return re.sub(r"`[^`\n]*`", "", text)


# El `\|` escapat separa el destí de l'àlies dins d'una cel·la de taula.
LINK = re.compile(r"\[\[([^\]\n]+?)\]\]")

def headings_of(stem):
    for p in ROOT.rglob(f"{stem}.md"):
        return set(re.findall(r"^#{1,4} (.+?)\s*$", p.read_text(), re.M))
    return None


for md in sorted(ROOT.rglob("*.md")):
    txt = strip_code(md.read_text())
    rel = md.relative_to(ROOT)
    heads = set(re.findall(r"^#{1,4} (.+?)\s*$", txt, re.M))
    for raw in set(LINK.findall(txt)):
        dest = re.split(r"\\?\|", raw)[0].strip()       # treu l'àlies
        nota, _, ancora = dest.partition("#")           # [[Nota#Apartat]]
        nota, ancora = nota.strip(), ancora.strip()

        if not nota:                                    # ancoratge dins d'aquesta nota
            if ancora not in heads:
                err(f"{rel}: ancoratge trencat [[#{ancora}]]")
            continue

        if nota not in targets and nota not in attachments:
            err(f"{rel}: enllaç trencat [[{nota}]]")
        elif ancora:
            dest_heads = headings_of(nota)
            if dest_heads is not None and ancora not in dest_heads:
                err(f"{rel}: ancoratge trencat [[{nota}#{ancora}]] (la secció no existeix)")


# ── 6. Convencions de format ──────────────────────────────────────────────────
for t, txt in N.items():
    if re.search(r"^## Sumari$", txt, re.M):
        err(f"{t}: encara fa servir `## Sumari` (la convenció és `## Índex`)")
    if re.search(r"^> *PAU", txt, re.M | re.I):
        warn(f"{t}: hi ha comentaris `> PAU...` sense aplicar")


# ── 7. Integritat del banc de preguntes ───────────────────────────────────────
banc = ROOT / "02_Examenes" / "Banco" / "examenes_oficiales_consolidado.json"
if banc.exists():
    d = json.loads(banc.read_text())
    qs = d["preguntas"]
    if len(qs) != d.get("total"):
        err(f"banc: `total` diu {d.get('total')} però hi ha {len(qs)} preguntes")
    ids = [q["id"] for q in qs]
    if len(ids) != len(set(ids)):
        err("banc: hi ha `id` duplicats")
    for q in qs:
        if not (1 <= (q.get("tema_sugerido") or 0) <= 32):
            err(f"banc {q['id']}: tema_sugerido fora de rang ({q.get('tema_sugerido')})")
        if not q.get("tema_confirmat"):
            err(f"banc {q['id']}: `tema_confirmat` no és True (el banc havia d'estar segellat)")
        if (q.get("estat") == "anulada") != bool(q.get("anulada")):
            err(f"banc {q['id']}: `anulada` i `estat` no concorden")
        if q.get("estat") == "valida" and not q.get("correcta"):
            err(f"banc {q['id']}: `estat: valida` però sense resposta `correcta`")
else:
    warn("no s'ha trobat el banc consolidat")


# ── Informe ───────────────────────────────────────────────────────────────────
for w in warns:
    print(f"  ⚠️  {w}")
for e in errors:
    print(f"  ❌ {e}")
print()
print(f"{len(errors)} errors · {len(warns)} avisos"
      f"  |  32 temes · {len(regen)} 🔧 · {len(fonts_ok)} 📚 · {len(pend)} ⬜ · {len(derivades)} amb deute d'Òptim"
      f"  |  {n_buits} buits · {n_verif} verificacions")
sys.exit(1 if errors else 0)
