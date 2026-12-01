# -*- coding: utf-8 -*-
"""Eina de volta: insereix preguntes, actualitza l'historial i el frontmatter, i verifica.
Ús:  from volta import q, AV, MI, BA, apply_volta"""
import io, re, sys

PAU = u"> **PAU** — ⬜ pendent · Feedback:"
AV, MI, BA = u"🔴 Avançat", u"🟡 Mitjà", u"🟢 Bàsic"
ORD = {1: u"1a", 2: u"2a", 3: u"3a", 4: u"4a", 5: u"5a"}


def q(qid, dif, enunciat, opts, sol):
    assert len(opts) == 4, qid
    # un parèntesi final amb les dades del càlcul no compta: "...? (M = 18 g/mol)"
    _e = re.sub(r"\s*\([^()]*\)\s*$", "", enunciat.rstrip()).rstrip()
    assert _e.endswith(u"?") or _e.endswith(u":"), qid
    for o in opts:
        assert o.rstrip().endswith((u".", u")", u"*")), (qid, o)
    o = u"\n".join(u"- %s) %s" % (l, t) for l, t in zip("ABCD", opts))
    return u"**%s · %s**\n%s\n%s\n\n*Solució:* %s\n\n%s\n" % (qid, dif, enunciat, o, sol, PAU)


def _count(text):
    return len(re.findall(r"^\*\*P\d\d-", text, re.M))


def apply_volta(fname, inserts, data, terra=50, nota=None):
    with io.open(fname, encoding="utf-8") as fh:
        t = fh.read()
    abans = _count(t)

    # 1) inserir les preguntes
    for marker, qs in inserts:
        if not qs:
            continue
        block = u"\n".join(qs)
        if marker is None:
            t = t.rstrip(u"\n") + u"\n\n" + block
        else:
            assert t.count(marker) == 1, (fname, marker, t.count(marker))
            i = t.index(marker)
            t = t[:i] + block + u"\n" + t[i:]
    despres = _count(t)
    noves = despres - abans

    # 2) historial: desnegretar l'última fila i afegir-ne una
    m = re.search(r"(> \| Volta \| Data \| Noves \| Acumulat \|\n> \|---\|---\|---\|---\|\n)((?:> \|.*\n)+)", t)
    assert m, fname
    files = m.group(2)
    files_net = files.replace(u"| **%d** |" % despres, u"| %d |")  # per si de cas
    files_net = re.sub(r"\| \*\*(\d+)\*\* \|\n", r"| \1 |\n", files)
    nova = u"> | **%s** | %s | +%d | **%d** |\n" % (ORD[len(files.strip().split("\n")) + 1], data, noves, despres)
    t = t[:m.start(2)] + files_net + nova + t[m.end(2):]

    # 3) línia del terra
    estat = (u"✅ **Assolit.**" if despres >= terra else u"🔴 **Hi falten %d.**" % (terra - despres))
    t = re.sub(r"(\*Terra de `REGLES\.md` §6: \*\*%d per tema\*\*\.\* ).*" % terra,
               lambda mm: mm.group(1) + estat, t, count=1)

    # 4) frontmatter
    t = re.sub(r"^voltes: \d+$", u"voltes: %d" % (len(files.strip().split("\n")) + 1), t, count=1, flags=re.M)
    t = re.sub(r"^preguntes: \d+$", u"preguntes: %d" % despres, t, count=1, flags=re.M)
    t = re.sub(r'^ultima_volta: ".*"$', u'ultima_volta: "%s"' % data, t, count=1, flags=re.M)

    # 5) nota opcional a la capçalera
    if nota:
        anchor = u"\n>\n> ### 🔁 Historial de voltes"
        assert anchor in t, fname
        t = t.replace(anchor, u"\n>\n> " + nota + anchor, 1)

    with io.open(fname, "w", encoding="utf-8") as fh:
        fh.write(t)
    return abans, despres, noves


def _claus_opcio(opt):
    """Claus de l'opcio correcta: cada terme en negreta (trossejat pels separadors) i cada xifra."""
    termes = []
    for x in re.findall(r"\*\*(.+?)\*\*", opt):
        x = re.sub(r"[*`]", "", x)
        for tros in re.split(r"\s*(?:,|;|·|\bi\b|\bo\b|/)\s*", x):
            tros = tros.strip().lower().strip(u".,;:!?()\u00ab\u00bb\u00ab\"'\u2014\u2013 ")
            tros = re.sub(u"^(?:el|la|els|les|l'|un|una|d'|de|del)\\s+", "", tros)
            if len(tros) > 3:
                termes.append(tros)
    xif = {m.group(0) for m in re.finditer(r"\d+(?:[.,]\d+)?", opt)}
    if not termes:
        # opcio sense negretes: es fan servir les seves paraules significatives
        net = re.sub(r"[*`\[\]()]", " ", opt)
        termes = [w.lower() for w in re.findall(u"[0-9A-Za-z\u00c0-\u00fa\u00b7]{5,}", net)]
    return termes, xif


_STOP = set(u"""amb per del dels que una uns unes com mes aixo tambe quan sobre entre cada tots totes
seva seus seves son els les sense sota dins fora cap molt poca pocs""".split())


def _cobert(terme, expl):
    """un terme es considera justificat si hi apareix, o si hi son la majoria de les seves paraules"""
    if terme in expl:
        return True
    mots = [w for w in re.findall(u"[0-9a-za-\u00fa\u00ef\u00fc\u00b7]{4,}", terme) if w not in _STOP]
    if not mots:
        return terme[:4] in expl
    encerts = sum(1 for w in mots if w in expl or w[:max(4, len(w) - 2)] in expl)
    return encerts >= (len(mots) + 1) // 2


def justifica_correcta(text):
    """REGLES §2.0.2: IDs on l'explicacio no justifica gens el contingut de l'opcio correcta."""
    fora = []
    for b in re.split(r"(?m)^(?=\*\*P\d\d-)", text)[1:]:
        qid = re.match(r"\*\*(P\d\d-[A-Z]+-\d+)", b).group(1)
        m = re.search(r"(?m)^\*Solució:\* \*\*([A-D])\)\*\*(.*?)— (.*)$", b)
        if not m:
            continue
        expl = re.sub(r"\*\(§[^)]*\)\*\s*$", "", m.group(3)).strip().lower()
        opts = dict(re.findall(r"(?m)^- ([A-D])\) (.*)$", b))
        bona = opts.get(m.group(1), "")
        # opcions "meta": no descriuen contingut propi, no es poden verificar per termes
        if re.match(u"^(tot(s|es)? (els|les) (anteriors|respostes)|cap de les|la primera |les dues )",
                    re.sub(r"[*`]", "", bona).strip().lower()):
            continue
        termes, xif = _claus_opcio(bona)
        if not (termes or xif):
            continue
        if any(_cobert(x, expl) for x in termes) or any(x in expl for x in xif):
            continue
        fora.append(qid)
    return fora


def verifica(fname, terra=50):
    with io.open(fname, encoding="utf-8") as fh:
        t = fh.read()
    L = t.split(u"\n")
    ids = re.findall(r"^\*\*(P\d\d-[A-Z]+-\d+) · ", t, re.M)
    sols = re.findall(r"^\*Solució:\* \*\*([A-D])\)", t, re.M)
    opts = [l for l in L if re.match(r"^- [A-D]\) ", l)]
    # compta qualsevol estat de revisió: ⬜ pendent, ✅ aprovada o ❌ descartada
    pau = [l for l in L if l.startswith(u"> **PAU** — ")]
    err = []
    n = len(ids)
    if len(set(ids)) != n:
        err.append(u"IDs duplicats: %s" % [i for i in ids if ids.count(i) > 1])
    if len(opts) != 4 * n:
        err.append(u"opcions %d ≠ 4×%d" % (len(opts), n))
    if len(sols) != n:
        err.append(u"solucions %d ≠ %d" % (len(sols), n))
    if len(pau) != n:
        err.append(u"línies PAU %d ≠ %d" % (len(pau), n))
    for l in opts:
        if not re.search(u"[.)*\u2026]$", l):
            err.append(u"opció sense punt final: %s" % l[:60])
        if re.match(r"^- [a-d]\)", l):
            err.append(u"etiqueta d'opció en minúscula: %s" % l[:60])
    # cap explicació no pot citar la lletra d'una opció
    for sol in re.findall(r"^\*Solució:\* \*\*[A-D]\)\*\* — (.*)$", t, re.M):
        if re.search(u"(?:[Ll]'opci[oó]|[Ll]es opcions|[Ll]a lletra|[Ll]a resposta|[Oo]pci[oó])\s+[A-D]\)", sol):
            err.append(u"explicació que cita una lletra: %s" % sol[:70])
    # §2.0.2: cada explicació ha de justificar l'opció correcta
    for qid in justifica_correcta(t):
        err.append(u"explicació que no justifica la correcta: %s" % qid)
    # frontmatter sincronitzat
    fm = re.search(r"^preguntes: (\d+)$", t, re.M)
    if not fm or int(fm.group(1)) != n:
        err.append(u"frontmatter 'preguntes' desincronitzat")
    rep = {l: sols.count(l) for l in "ABCD"}
    difs = {d: len(re.findall(d, t)) for d in (u"🔴 Avançat", u"🟡 Mitjà", u"🟢 Bàsic")}
    motlle = len(re.findall(r"^(?:Indica|Assenyala) la resposta \*\*(?:IN)?CORRECTA\*\*", t, re.M))
    return dict(n=n, rep=rep, difs=difs, motlle=motlle, pct=round(100.0 * motlle / n, 1),
                terra=(u"✅" if n >= terra else u"🔴 falten %d" % (terra - n)), err=err)


if __name__ == "__main__":
    import json
    for f in sys.argv[1:]:
        r = verifica(f)
        print(u"%-36s n=%3d  %s  motlle=%d (%.1f%%)  %s  %s  %s" % (
            f, r["n"], r["rep"], r["motlle"], r["pct"],
            {k.split()[1]: v for k, v in r["difs"].items()}, r["terra"],
            (u"✗ " + u" | ".join(r["err"])) if r["err"] else u"✓"))
