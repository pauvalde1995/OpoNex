# -*- coding: utf-8 -*-
"""Eines d'edició del banc de preguntes (04_Preguntas_IA).

Totes treballen per **ID de pregunta**, de manera que no cal reproduir el text
original. Ús des d'aquesta carpeta:

    import eines_banc as E
    E.prepend({"P18-AUTO-03": u"la **BUL** porta entre 1.000 i 1.650 litres. "})
    E.patch({"P18-LOG-01": u"<cos sencer nou de l'explicacio>"})
    E.sub([(u"text vell", u"text nou")])
    E.dump("P18")                 # totes les preguntes d'un fitxer
    E.dump_flag("P18")            # nomes les que el verificador marca

⚠️ Veure `REGLES.md` §2.0.1 i §2.0.2. I compte amb el reprocessament: si
s'afegeix la justificacio dues vegades, l'explicacio queda DUPLICADA
(`E.dups()` ho detecta).
"""
import io
import re
import glob

SOL = re.compile(r"(?m)^(\*Solució:\* \*\*([A-D])\)\*\*.*?— )(.*)$")
_ID = re.compile(r"\*\*(P\d\d-[A-Z]+-\d+)")


def _blocs(text):
    return re.split(r"(?m)^(?=\*\*P\d\d-)", text)


def prepend(canvis):
    """Insereix text al COMENÇAMENT del cos de l'explicacio. canvis: {qid: text}"""
    fets = set()
    for f in sorted(glob.glob("P*.md")):
        t = io.open(f, encoding="utf-8").read()
        bl = _blocs(t)
        tocat = False
        for i, b in enumerate(bl):
            m = _ID.match(b)
            if not m or m.group(1) not in canvis:
                continue
            s = SOL.search(b)
            assert s, m.group(1)
            bl[i] = b[:s.end(1)] + canvis[m.group(1)] + b[s.end(1):]
            fets.add(m.group(1))
            tocat = True
        if tocat:
            io.open(f, "w", encoding="utf-8").write("".join(bl))
    falten = set(canvis) - fets
    assert not falten, u"no trobades: %s" % sorted(falten)
    return len(fets)


def patch(canvis):
    """Substitueix TOT el cos de l'explicacio. canvis: {qid: cos nou}"""
    fets = set()
    for f in sorted(glob.glob("P*.md")):
        t = io.open(f, encoding="utf-8").read()
        bl = _blocs(t)
        tocat = False
        for i, b in enumerate(bl):
            m = _ID.match(b)
            if not m or m.group(1) not in canvis:
                continue
            s = SOL.search(b)
            assert s, m.group(1)
            bl[i] = b[:s.start(3)] + canvis[m.group(1)] + b[s.end(3):]
            fets.add(m.group(1))
            tocat = True
        if tocat:
            io.open(f, "w", encoding="utf-8").write("".join(bl))
    falten = set(canvis) - fets
    assert not falten, u"no trobades: %s" % sorted(falten)
    return len(fets)


def sub(parells):
    """Substitucions de text literal amb comprovacio d'unicitat. [(vell, nou), ...]"""
    pendents = {o for o, _ in parells}
    for f in sorted(glob.glob("P*.md")):
        t = io.open(f, encoding="utf-8").read()
        orig = t
        for o, n in parells:
            if o in t:
                assert t.count(o) == 1, u"ambigu: %s" % o[:60]
                t = t.replace(o, n)
                pendents.discard(o)
        if t != orig:
            io.open(f, "w", encoding="utf-8").write(t)
    assert not pendents, u"no trobats:\n" + u"\n".join(u"  · " + p[:70] for p in sorted(pendents))
    return len(parells)


def _mostra(b, ample=130):
    m = SOL.search(b)
    opts = dict(re.findall(r"(?m)^- ([A-D])\) (.*)$", b))
    qid = _ID.match(b).group(1)
    out = [u"━ " + qid, u"  P: " + b.split("\n")[1][:ample]]
    if m:
        out.append(u"  ✔: " + opts.get(m.group(2), "")[:ample])
        out.append(u"  E: " + re.sub(r"\*\(§[^)]*\)\*\s*$", "", m.group(3)).strip()[:ample])
    return u"\n".join(out)


def dump(*prefixos):
    """Imprimeix pregunta, opcio correcta i explicacio dels fitxers indicats ('P18'...)."""
    for f in sorted(glob.glob("P*.md")):
        if prefixos and f[:3] not in prefixos:
            continue
        for b in _blocs(io.open(f, encoding="utf-8").read())[1:]:
            print(_mostra(b) + "\n")


def dump_flag(*prefixos):
    """Nomes les preguntes que `verifica_banc.py` marca com a no justificades."""
    import verifica_banc as V
    for f in sorted(glob.glob("P*.md")):
        if prefixos and f[:3] not in prefixos:
            continue
        t = io.open(f, encoding="utf-8").read()
        marcades = set(V.justifica_correcta(t))
        for b in _blocs(t)[1:]:
            if _ID.match(b).group(1) in marcades:
                print(_mostra(b) + "\n")


def dups():
    """🔴 Detecta explicacions amb el prefix REPETIT (justificacio aplicada dues vegades)."""
    trobats = []
    for f in sorted(glob.glob("P*.md")):
        for b in _blocs(io.open(f, encoding="utf-8").read())[1:]:
            m = SOL.search(b)
            if not m:
                continue
            e = m.group(3)
            for n in range(30, min(len(e) // 2, 260)):
                if e[:n] == e[n:2 * n]:
                    trobats.append((_ID.match(b).group(1), e[:70]))
                    break
    for qid, pre in trobats:
        print(u"   %-16s %s…" % (qid, pre))
    print(u"explicacions amb prefix duplicat: %d" % len(trobats))
    return trobats
