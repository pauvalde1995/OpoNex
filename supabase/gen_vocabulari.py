#!/usr/bin/env python3
"""
Genera les preguntes de VOCABULARI a partir de les taules `## Vocabulari` del temari.

    python3 gen_vocabulari.py            # escriu 04_Preguntas_IA/PV/PV<nn>_<Nom>.md
    python3 gen_vocabulari.py --stats    # només compta, no escriu

Format (Pau, 30/11/2026): la pregunta és NOMÉS EL TERME i les 4 opcions són
definicions. No es redacten a mà: surten de les taules del temari.

- Distractors = definicions d'altres termes del MATEIX `###` (són els que es
  confonen). Si el grup no en té prou, de la resta del tema.
- Entre els candidats es trien els de LLARGADA més semblant a la correcta, perquè
  la llargada no delati la resposta.
- Fora: termes ⚠️ (Annex) i comparatives («X vs Y»), que no són una paraula.
- DETERMINISTA: la mateixa taula dona sempre les mateixes preguntes (llavor =
  codi), i el codi surt del terme (no d'un número) perquè afegir un terme al
  temari no canviï el codi dels altres i no es perdi l'historial de respostes.
- Les lletres correctes es reparteixen A/B/C/D per torns dins de cada tema.
"""
from __future__ import annotations
import hashlib
import random
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / 'OPOVAULT' / 'Bombers_GENE'
TEMARI = ROOT / '01_Temario'
OUT = ROOT / '04_Preguntas_IA' / 'PV'

# Termes que Pau ha tret del vocabulari (no cal preguntar-los). Un codi per línia;
# el que va després de # és només per llegir. El terme segueix servint de distractor.
FORA_FILE = OUT / '_FORA.txt'
FORA = {l.split('#')[0].strip() for l in FORA_FILE.read_text().splitlines()} - {''} if FORA_FILE.exists() else set()

MAX_DEF = 150     # opció més llarga que això → es retalla a la 1a frase


def plain(s: str) -> str:
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", s)
    s = re.sub(r"(?<!\w)\*(.+?)\*(?!\w)", r"\1", s)
    s = s.replace('`', '').replace('\\|', '|')
    return " ".join(s.split())


EMOJI = re.compile(r"[\u2600-\u27BF\U0001F300-\U0001FAFF]\ufe0f?")


def short_def(d: str) -> str:
    """Opció de resposta: la definició sencera si és curta; si no, fins a la 1a frase.
    Els avisos ⚠️/🔴 del temari van fora: a l'opció delatarien la correcta."""
    m = EMOJI.search(d)
    if m and m.start() >= 15:
        d = d[:m.start()]
    d = EMOJI.sub('', d).strip().rstrip('.;:,— ').strip()
    if len(d) <= MAX_DEF:
        return d.rstrip('.')
    m = re.match(r"(.{30,}?[.;])\s", d)
    out = m.group(1) if m and len(m.group(1)) <= MAX_DEF + 40 else d
    return out.rstrip('.;')


def slug(s: str) -> str:
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    s = re.sub(r"[^A-Za-z0-9]+", '-', s).strip('-').upper()
    return s[:32].rstrip('-')


def parse_tema(path: Path) -> tuple[int, str, list[dict]]:
    txt = path.read_text()
    tema = int(re.search(r"^tema:\s*(\d+)", txt, re.M).group(1))
    titol = re.search(r"^titol:\s*(.+)$", txt, re.M).group(1).strip().strip('"')
    sec = re.search(r"^## Vocabulari\s*\n(.*?)(?=^## )", txt, re.M | re.S)
    if not sec:
        return tema, titol, []
    entries, grup = [], 'General'
    for line in sec.group(1).splitlines():
        if line.startswith('### '):
            grup = plain(line[4:]).strip()
            continue
        if not line.startswith('|') or re.match(r"^\|\s*:?-", line):
            continue
        cells = [c.strip() for c in re.split(r"(?<!\\)\|", line.strip())[1:-1]]
        if len(cells) < 2 or cells[0] in ('Terme', 'Sigla') or cells[1] in ('Definició', 'Significat'):
            continue
        raw_term, raw_def = cells[0], cells[1]
        apartat = cells[-1] if len(cells) >= 3 and re.match(r"^§|^Annex", plain(cells[-1])) else ''
        if '⚠️' in raw_term or 'Annex' in apartat:
            continue
        term = plain(raw_term).strip()
        if re.search(r"\bvs\.?\b", term, re.I) or not term:
            continue
        d = plain(raw_def)
        # Una «definició» que és una llista (I, H, L, U, T) o una cadena de fletxes no és
        # vocabulari: ni com a pregunta ni com a distractor
        if len(re.findall(r"[A-Za-zÀ-ÿ·]{3,}", EMOJI.sub('', d))) < 3 or d.count('→') >= 2:
            continue
        entries.append({'term': term, 'def': d, 'opt': short_def(d), 'grup': grup, 'apartat': plain(apartat)})
    return tema, titol, entries


def build(tema: int, entries: list[dict]) -> list[dict]:
    qs, used = [], set()
    order = sorted(entries, key=lambda e: slug(e['term']))
    for i, e in enumerate(order):
        base = f"PV{tema:02d}-{slug(e['term'])}"
        codi, k = base, 2
        while codi in used:
            codi, k = f"{base}-{k}", k + 1
        used.add(codi)
        if codi in FORA:
            continue
        rnd = random.Random(int(hashlib.md5(codi.encode()).hexdigest(), 16))

        def cands(pool):
            seen, out = {e['opt'].lower()}, []
            for o in pool:
                if o is e or o['opt'].lower() in seen or o['term'].lower() == e['term'].lower():
                    continue
                seen.add(o['opt'].lower())
                out.append(o)
            return out

        same = cands([o for o in entries if o['grup'] == e['grup']])
        rest = cands([o for o in entries if o['grup'] != e['grup']])
        L = len(e['opt'])
        pick = []
        for pool in (same, rest):
            need = 3 - len(pick)
            if need <= 0:
                break
            pool = [o for o in pool if o['opt'].lower() not in {p['opt'].lower() for p in pick}]
            # els 6 de llargada més semblant, i d'aquests 3 a l'atzar (determinista)
            near = sorted(pool, key=lambda o: abs(len(o['opt']) - L))[:max(need * 2, 6)]
            pick += rnd.sample(near, min(need, len(near)))
        if len(pick) < 3:
            continue
        # La definició correcta repeteix el terme i cap distractor no → regalada: fora
        # (el terme segueix servint de distractor per als altres)
        words = [w.lower() for w in re.findall(r"[A-Za-zÀ-ÿ]{5,}", e['term'])]
        hit = lambda o: any(w[:max(5, len(w) - 2)] in o.lower() for w in words)
        if hit(e['opt']) and not any(hit(p['opt']) for p in pick):
            continue
        letter = len(qs) % 4
        opts = [p['opt'] for p in pick]
        rnd.shuffle(opts)
        opts.insert(letter, e['opt'])
        qs.append({**e, 'codi': codi, 'opcions': opts, 'sol': 'ABCD'[letter]})
    # barrejar l'ordre de lectura (si no, la lletra seria A,B,C,D,A… seguit)
    random.Random(tema).shuffle(qs)
    return qs


def write(tema: int, titol: str, qs: list[dict]) -> Path:
    name = slug(titol).title().replace('-', '_')
    p = OUT / f"PV{tema:02d}_{name}.md"
    lines = [
        '---',
        f'tema: {tema}',
        f'nom: "{titol}"',
        'tipus: vocabulari',
        f'temari: "[[{next(TEMARI.glob(f"T{tema:02d}_*.md")).stem}]]"',
        'estat: generat',
        f'preguntes: {len(qs)}',
        'generat_per: supabase/gen_vocabulari.py',
        '---',
        '',
        f'# PV{tema:02d} · Vocabulari · {titol}',
        '',
        '> 🤖 **Generat automàticament** de la taula `## Vocabulari` del temari. No editar a mà:',
        '> si una definició està malament, corregir-la AL TEMARI i tornar a generar.',
        '> Pregunta = el terme; opcions = definicions del mateix `###`.',
        '',
    ]
    for q in qs:
        lines += [
            f"**{q['codi']} · {q['grup']}**",
            f"**{q['term']}**",
            *[f"- {'ABCD'[j]}) {o}." for j, o in enumerate(q['opcions'])],
            '',
            f"*Solució:* **{q['sol']})** — {q['term']}: {EMOJI.sub('', q['def']).strip().rstrip('.')}. *({q['apartat'] or 'Vocabulari'})*",
            '> **PAU** — ⬜ pendent · Feedback:',
            '',
        ]
    p.write_text('\n'.join(lines))
    return p


def main() -> None:
    stats = '--stats' in sys.argv
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    for f in sorted(TEMARI.glob('T[0-9][0-9]_*.md')):
        tema, titol, entries = parse_tema(f)
        qs = build(tema, entries)
        total += len(qs)
        letters = ''.join(q['sol'] for q in qs)
        longest = sum(1 for q in qs if max(q['opcions'], key=len) is q['opcions']['ABCD'.index(q['sol'])])
        print(f"T{tema:02d} {titol[:30]:<30} termes {len(entries):3d} → preguntes {len(qs):3d}"
              f"  A{letters.count('A')} B{letters.count('B')} C{letters.count('C')} D{letters.count('D')}"
              f"  correcta=més llarga {longest}")
        if not stats and qs:
            write(tema, titol, qs)
        elif not stats:
            # tema sense cap terme (tots a _FORA): fora el fitxer vell, o l'ETL el pujaria
            for old in OUT.glob(f'PV{tema:02d}_*.md'):
                old.unlink()
    print(f"\nTotal: {total} preguntes de vocabulari")


if __name__ == '__main__':
    main()
