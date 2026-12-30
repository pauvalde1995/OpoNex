# Genera els simulacres (enunciat + solucions) en HTML a partir de bank.json
import json, random, re, html, sys, collections, os

HERE = os.path.dirname(os.path.abspath(__file__))
BANK = json.load(open(os.path.join(HERE, "bank.json")))
BY_T = collections.defaultdict(list)
for q in BANK:
    BY_T[q["tema"]].append(q)

NOMS = {1: "Constitució, Estatut i Administració", 2: "Funció pública", 3: "PRL i EPI", 4: "Igualtat",
        5: "Política lingüística", 6: "SPEIS i protecció civil", 7: "Guàrdia i Interior",
        8: "Teoria del foc i agents extintors", 9: "Física", 10: "Química", 11: "Electricitat",
        12: "Instal·lacions", 13: "Hidràulica i bombes", 14: "Cartografia i orientació", 15: "Construcció",
        16: "Assistències tècniques", 17: "Comunicacions per ràdio", 18: "Vehicles d'intervenció",
        19: "Conducció i mecànica", 20: "Equips de protecció individual", 21: "Gestió d'emergències",
        22: "Sistema de comandament", 23: "Prevenció d'incendis", 24: "Incendis estructurals",
        25: "Incendis forestals", 26: "Incendis diversos", 27: "Riscos NRBQ", 28: "Assistència sanitària",
        29: "Múltiples víctimes", 30: "Estructures col·lapsades", 31: "Medi natural terrestre",
        32: "Mobilitat viària", 33: "Rescat urbà", 34: "Inundacions"}

SIMS = {
    "S1": dict(
        titol="Simulacre 1 · Temari complet", n=70, minuts=80,
        quota={1: 1, 2: 1, 3: 2, 4: 1, 5: 1, 6: 1, 7: 1,
               8: 6, 9: 4, 10: 2, 11: 3,
               12: 5, 13: 4, 14: 1, 15: 5,
               16: 2, 17: 1, 18: 2, 19: 2, 20: 2,
               21: 1, 22: 2, 23: 3,
               24: 3, 25: 3, 26: 2, 27: 2,
               28: 2, 29: 1, 30: 1, 31: 1, 33: 1, 34: 1},
        reserva={8: 1, 12: 1, 15: 1, 20: 1, 24: 1, 25: 1, 32: 1}),
    "S2": dict(
        titol="Simulacre 2 · Física, Química, Electricitat i Hidràulica", n=50, minuts=57,
        quota={9: 10, 10: 8, 11: 16, 13: 16}, reserva={}),
}

# Criteri de dificultat des del 21/11/2026: el S1 va resultar fàcil (un 7,21 i un 69 %
# d'encert a les 🔴). Els simulacres nous no porten bàsiques. Afegir-hi "dif": DIF_DEFAULT.
DIF_DEFAULT = {"🟡": 0.30, "🔴": 0.70}
# Des del 22/11/2026 hi ha ⚫ Molt difícil (5 per tema): repartiment 20 % 🟡 · 50 % 🔴 · 30 % ⚫
DIF_MOLT = {"🟡": 0.20, "🔴": 0.50, "⚫": 0.30}
# S4 en endavant (01/12/2026, Pau): més dur — el S3 encara va sortir per sobre del 5.
DIF_DUR = {"🟡": 0.10, "🔴": 0.50, "⚫": 0.40}
# Des de la revisió del banc (09/12/2026, feedback d'en Ferran) l'escala és nova: l'antic ⚫ ara és
# 🔴, l'antic 🔴 és 🟡 i hi ha 15 ⚫ noves per tema, més dures. Per a S5 en endavant.
DIF_2026_12 = {"🟡": 0.20, "🔴": 0.50, "⚫": 0.30}

# S3 (25/11/2026): mateix repartiment de temes que el S1, dificultat DIF_MOLT i sense
# cap pregunta ja sortida al S1 ni al S2 (llista a usades_S1_S2.txt, treta dels PDF de solucions)
SIMS["S3"] = dict(SIMS["S1"], titol="Simulacre 3 · Temari complet", dif=DIF_MOLT,
                  exclou=os.path.join(HERE, "usades_S1_S2.txt"))
# S4 (04/12/2026): mateix repartiment de temes, dificultat DIF_DUR i sense cap pregunta
# del S1, el S2 ni el S3. Llavor 4857: lletres equilibrades i cap parella de preguntes quasi iguals
SIMS["S4"] = dict(SIMS["S1"], titol="Simulacre 4 · Temari complet", dif=DIF_DUR,
                  exclou=" ".join(os.path.join(HERE, f) for f in ("usades_S1_S2.txt", "usades_S3.txt")))
# S5 (10/12/2026, Pau): refet després de la revisió del banc i més dur (feedback d'en Ferran):
# sense 🟡, meitat 🔴 i meitat ⚫. Exclou el S1–S4 i el primer S5 del 09/12 (usades_S5_v1.txt)
DIF_S5 = {"🔴": 0.50, "⚫": 0.50}
SIMS["S5"] = dict(SIMS["S1"], titol="Simulacre 5 · Temari complet", dif=DIF_S5,
                  exclou=" ".join(os.path.join(HERE, f) for f in ("usades_S1_S2.txt", "usades_S3.txt", "usades_S4.txt", "usades_S5_v1.txt")))

# S6 (29/12/2026): mateix repartiment de temes i mateixa dificultat que el S5. Exclou S1–S5
USADES_S1_S5 = " ".join(os.path.join(HERE, f) for f in
                        ("usades_S1_S2.txt", "usades_S3.txt", "usades_S4.txt", "usades_S5_v1.txt", "usades_S5.txt"))
SIMS["S6"] = dict(SIMS["S1"], titol="Simulacre 6 · Temari complet", dif=DIF_S5, exclou=USADES_S1_S5)
# Especial Eudald (29/12/2026, Pau): NO és un simulacre (no prediu l'examen): carrega els temes on
# més falla sumant S1+S3+S5 (T10 17 %, T21 33 %, T8 39 %, T11 44 %, T9/T13/T28 50 %, T12 53 %),
# amb poques lleis (Pau). Dificultat d'entrenament DIF_2026_12, no la del S5. Exclou S1–S6.
SIMS["E1"] = dict(
    titol="Especial Eudald · Els teus punts fluixos", n=50, minuts=57,
    quota={2: 1, 5: 1, 7: 1,
           8: 10, 9: 5, 10: 5, 11: 6, 12: 4, 13: 6, 15: 2,
           21: 3, 23: 1, 25: 1, 28: 3, 24: 1},
    reserva={}, dif=DIF_2026_12,
    exclou=USADES_S1_S5 + " " + os.path.join(HERE, "usades_S6.txt"))


def dif_targets(quota, mix):
    # Reparteix la barreja de dificultat (p. ex. {"🟡": .3, "🔴": .7}) entre els temes amb
    # el mètode del residu més gran, perquè el total quadri exactament amb n.
    n = sum(quota.values())
    want = {d: round(n * p) for d, p in mix.items()}
    want[max(mix, key=mix.get)] += n - sum(want.values())
    out = {t: collections.Counter() for t in quota}
    for d in mix:
        exact = {t: k * mix[d] for t, k in quota.items()}
        base = {t: int(v) for t, v in exact.items()}
        rest = want[d] - sum(base.values())
        for t in sorted(exact, key=lambda t: exact[t] - base[t], reverse=True)[:rest]:
            base[t] += 1
        for t in quota:
            out[t][d] = base[t]
    # si un tema queda descompensat per arrodoniment, ajusta amb la dificultat principal
    top = max(mix, key=mix.get)
    for t, k in quota.items():
        out[t][top] += k - sum(out[t].values())
        # amb quotes d'1 (la reserva) el residu pot donar dos nivells al mateix tema i deixar
        # la principal en negatiu: es treu del nivell que en tingui més fins que quadri
        while out[t][top] < 0:
            out[t][top] += 1
            d = max((d for d in mix if d != top), key=lambda d: out[t][d])
            out[t][d] -= 1
    return out


def pick_dif(rng, tema, need, used):
    # tria per dificultat; si un tema no té prou preguntes d'un nivell, puja (o baixa) al veí
    order = ["⚫", "🔴", "🟡", "🟢"]
    res = []
    for d in order:
        k = need.get(d, 0)
        got = pick(rng, tema, k, used, dif=d)
        res += got
        if len(got) < k:  # falten: es compensen amb el nivell següent
            nxt = order[order.index(d) + 1] if d != "🟢" else None
            if nxt:
                need[nxt] = need.get(nxt, 0) + k - len(got)
    return res


def pick(rng, tema, k, used, dif=None):
    # mostreig estratificat per bloc: round-robin entre blocs barrejats
    blocs = collections.defaultdict(list)
    for q in BY_T[tema]:
        if q["id"] not in used and (dif is None or q["dif"] == dif):
            blocs[q["bloc"]].append(q)
    for v in blocs.values():
        rng.shuffle(v)
    order = list(blocs)
    rng.shuffle(order)
    res = []
    k = min(k, sum(len(v) for v in blocs.values()))
    while len(res) < k:
        for b in order:
            if blocs[b] and len(res) < k:
                res.append(blocs[b].pop())
    for q in res:
        used.add(q["id"])
    return res


def build(key, seed):
    s = SIMS[key]
    assert sum(s["quota"].values()) == s["n"], (key, sum(s["quota"].values()))
    rng = random.Random(seed)
    # "exclou": un o més fitxers (separats per espai) amb IDs ja sortits
    used = {i for f in s.get("exclou", "").split() for i in open(f).read().split()}
    main, res = [], []
    # "dif": barreja de dificultat. Si no n'hi ha (S1, S2), es tria sense mirar-la i el
    # resultat és idèntic al dels PDF del 20/11/2026.
    mix = s.get("dif")
    tq = dif_targets(s["quota"], mix) if mix else None
    for t in sorted(s["quota"]):
        main += pick_dif(rng, t, dict(tq[t]), used) if mix else pick(rng, t, s["quota"][t], used)
    rng.shuffle(main)
    tr = dif_targets(s["reserva"], mix) if mix and s["reserva"] else None
    for t in sorted(s["reserva"]):
        res += pick_dif(rng, t, dict(tr[t]), used) if mix else pick(rng, t, s["reserva"][t], used)
    rng.shuffle(res)
    return s, main, res


def fix(t):
    t = t.replace("desplaçA)", "desplaça)").replace("forçA)", "força)")
    return t[:1].upper() + t[1:]


def md(txt, strip=False):
    t = html.escape(txt, quote=False)
    if strip:
        t = re.sub(r"\*\*(.+?)\*\*", r"\1", t)
        t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"\1", t)
    else:
        t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
        t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<i>\1</i>", t)
    t = re.sub(r"`([^`]+)`", (lambda m: m.group(1)) if strip else (lambda m: "<span class=cite>" + m.group(1) + "</span>"), t)
    return t.replace("\n", "<br>")


CSS = """
@page { size: A4; margin: 16mm 15mm 16mm 15mm; }
* { box-sizing: border-box; }
body { font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif; font-size: 10.5pt; line-height: 1.38; color: #111; margin: 0; }
.head { border-bottom: 2px solid #0b5563; padding-bottom: 8px; margin-bottom: 10px; }
.brand { font-size: 8pt; letter-spacing: .12em; text-transform: uppercase; color: #0b5563; font-weight: 700; }
h1 { font-size: 17pt; margin: 2px 0 4px; }
.sub { color: #444; font-size: 9pt; }
.fields { display: flex; gap: 16px; margin: 10px 0 8px; font-size: 9pt; }
.fields div { flex: 1; border-bottom: 1px solid #999; padding-bottom: 2px; }
.rules { background: #eef5f6; border-radius: 6px; padding: 8px 12px; font-size: 8.8pt; margin-bottom: 12px; }
.rules ul { margin: 4px 0 0 16px; padding: 0; }
.cols { }
.q { break-inside: avoid; margin: 0 0 13px; }
.q .st { font-weight: 600; }
.q .n { color: #0b5563; font-weight: 800; margin-right: 3px; }
.q ol { list-style: none; margin: 3px 0 0; padding: 0 0 0 4px; }
.q ol { padding-left: 14px !important; } .q li { margin: 2px 0; padding-left: 18px; text-indent: -18px; }
.sec { font-size: 10.5pt; font-weight: 800; color: #0b5563; border-bottom: 1px solid #0b5563; margin: 6px 0 8px; padding-bottom: 2px; }
.pb { break-before: page; }
.sheet { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px 14px; font-size: 9pt; }
.sheet div { display: flex; align-items: center; gap: 5px; padding: 2px 0; border-bottom: 1px dotted #ccc; }
.sheet b { width: 22px; text-align: right; color: #0b5563; }
.box { display: inline-block; width: 15px; height: 15px; border: 1px solid #555; border-radius: 3px; text-align: center; font-size: 7pt; line-height: 13px; color: #777; }
.key { display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px; font-size: 9.5pt; margin-bottom: 12px; }
.key div { border: 1px solid #cfdfe2; border-radius: 4px; padding: 2px 6px; }
.key b { color: #0b5563; display: inline-block; width: 20px; }
.score { border: 1px solid #0b5563; border-radius: 6px; padding: 8px 12px; margin-bottom: 14px; font-size: 9pt; }
.score table { border-collapse: collapse; margin-top: 4px; }
.score td { padding: 2px 10px 2px 0; }
.sol { break-inside: avoid; margin: 0 0 8px; padding-bottom: 6px; border-bottom: 1px solid #eee; font-size: 9pt; }
.sol .ok { color: #0b6b3a; font-weight: 700; }
.sol .meta { color: #777; font-size: 7.8pt; }
.cite { color: #555; font-style: italic; }
.dist { color: #555; }
table.rep { border-collapse: collapse; font-size: 8.5pt; margin-bottom: 12px; }
table.rep td, table.rep th { border-bottom: 1px solid #e3e3e3; padding: 2px 8px; text-align: left; }
"""

LETTERS = "ABCD"


def header(s, sub):
    return f"""<div class=head><div class=brand>Opovers · Bombers de la Generalitat · Bomber/a de primera</div>
<h1>{s['titol']}</h1><div class=sub>{sub}</div></div>"""


def exam_html(s, main, res):
    nres = len(res)
    out = [f"<html><head><meta charset=utf-8><style>{CSS}</style></head><body>"]
    out.append(header(s, f"Prova de coneixements · {s['n']} preguntes puntuables"
                         + (f" + {nres} de reserva" if nres else "") + f" · {s['minuts']} minuts"))
    out.append("""<div class=fields><div>Nom:</div><div>Data:</div><div>Hora d'inici:</div></div>""")
    out.append(f"""<div class=rules><b>Instruccions</b><ul>
<li>Cada pregunta té <b>una sola resposta correcta</b>. Marca-la al full de respostes de l'última pàgina.</li>
<li>Cada <b>error resta ¼</b> d'encert. Les preguntes en blanc no puntuen ni resten.</li>
<li>Temps: <b>{s['minuts']} minuts</b>{' (mateix ritme que l’examen oficial: 70 preguntes en 80 min)' if s['n'] != 70 else ''}. No es pot fer servir calculadora.</li>
{'<li>Les preguntes de <b>reserva</b> (71–77) només compten si se n’anul·la alguna de les puntuables. Respon-les igualment.</li>' if nres else ''}
</ul></div>""")
    out.append("<div class=cols>")
    num = 0
    for sect, qs in (("", main), ("Preguntes de reserva", res)):
        if sect and qs:
            out.append(f"<div class=sec>{sect}</div>")
        for q in qs:
            num += 1
            opts = "".join(f"<li><b>{L})</b> {md(q['opts'][L], strip=True)}</li>" for L in LETTERS)
            out.append(f"<div class=q><div class=st><span class=n>{num}.</span>{md(q['stem'], strip=True)}</div><ol>{opts}</ol></div>")
    out.append("</div>")
    # full de respostes
    out.append("<div class=pb></div>" + header(s, "Full de respostes") +
               "<div class=fields><div>Nom:</div><div>Data:</div></div>")
    out.append(f"<div class=sheet style='grid-auto-flow: column; grid-template-rows: repeat({-(-num // 4)}, auto)'>")
    for i in range(1, num + 1):
        out.append(f"<div><b>{i}{'*' if i > s['n'] else ''}</b>" + "".join(f"<span class=box>{L}</span>" for L in LETTERS) + "</div>")
    out.append("</div>")
    if nres:
        out.append("<p class=sub>* Preguntes de reserva.</p>")
    out.append("</body></html>")
    return "".join(out)


def sol_html(s, main, res):
    allq = main + res
    out = [f"<html><head><meta charset=utf-8><style>{CSS}</style></head><body>"]
    out.append(header(s, "Solucions i explicacions"))
    out.append("<div class=key>")
    for i, q in enumerate(allq, 1):
        out.append(f"<div><b>{i}{'*' if i > s['n'] else ''}</b>{q['ans']}</div>")
    out.append("</div>")
    n = s["n"]
    out.append(f"""<div class=score><b>Com es corregeix</b> (fórmula oficial de les bases 81/26)<br>
Nota = (Encerts − Errors / 4) × 10 / {n} &nbsp;·&nbsp; <b>aprovat a partir de 5</b> (equival al 4 sobre 8 oficial)
<table><tr><td>Encerts:</td><td>______</td><td>Errors:</td><td>______</td><td>En blanc:</td><td>______</td><td><b>Nota:</b></td><td>______</td></tr></table>
<span class=sub>Com que els errors resten, per aprovar sense blancs cal encertar el 60 % ({round(n*0.6)} de {n}).</span></div>""")
    # repartiment per tema
    cnt = collections.Counter(q["tema"] for q in main)
    out.append("<table class=rep><tr><th>Tema</th><th>Preguntes</th><th>Números</th></tr>")
    for t in sorted(cnt):
        nums = [str(i) for i, q in enumerate(main, 1) if q["tema"] == t]
        out.append(f"<tr><td>T{t} · {NOMS[t]}</td><td>{cnt[t]}</td><td>{', '.join(nums)}</td></tr>")
    out.append("</table>")
    out.append("<div class=pb></div><div class=cols>")
    for i, q in enumerate(allq, 1):
        if i == n + 1:
            out.append("<div class=sec>Preguntes de reserva</div>")
        dist = "".join(f"<div class=dist>{L}) {md(q['opts'][L], strip=True)}</div>" for L in LETTERS if L != q["ans"])
        out.append(f"""<div class=sol><div><span class=n style="color:#0b5563;font-weight:800">{i}.</span> <b>{md(q['stem'], strip=True)}</b></div>
<div class=ok>✔ {q['ans']}) {md(q['opts'][q['ans']], strip=True)}</div>{dist}
<div style="margin-top:3px">{md(fix(q['expl']))}</div>
<div class=meta>T{q['tema']} · {NOMS[q['tema']]} · {q['id']}</div></div>""")
    out.append("</div></body></html>")
    return "".join(out)


if __name__ == "__main__":
    outdir = sys.argv[1]
    # ús: gen.py OUTDIR [S3:llavor ...]  (per defecte S1 i S2, com el 20/11)
    jobs = [(a.split(":")[0], int(a.split(":")[1])) for a in sys.argv[2:]] or [("S1", 10), ("S2", 3297)]
    for key, seed in jobs:
        s, main, res = build(key, seed)
        slug = {"S1": "Simulacre_1_Temari_complet", "S2": "Simulacre_2_FQEH", "S3": "Simulacre_3_Temari_complet",
                "S4": "Simulacre_4_Temari_complet", "S5": "Simulacre_5_Temari_complet",
                "S6": "Simulacre_6_Temari_complet", "E1": "Especial_Eudald_punts_fluixos"}[key]
        open(f"{outdir}/{slug}.html", "w").write(exam_html(s, main, res))
        open(f"{outdir}/{slug}_SOLUCIONS.html", "w").write(sol_html(s, main, res))
        c = collections.Counter(q["ans"] for q in main)
        d = collections.Counter(q["dif"] for q in main + res)
        print(key, len(main), len(res), dict(sorted(c.items())), dict(d))
