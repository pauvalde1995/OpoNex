# Informe del S5 per a l'Eudald (16/12/2026), comparat amb el S1 i el S3.
# La clau i l'ordre de preguntes de cada simulacre es treuen del seu PDF de solucions.
# La dificultat és la del banc d'AVUI (escala nova del 08/12) als tres: així es poden comparar.
# Ús: python3 informe_S5.py SORTIDA.html
import re, json, collections, html, sys, os, pypdf
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "../..")
import gen
B = {q["id"]: q for q in json.load(open(os.path.join(HERE, "bank.json")))}
def load(sol):
    t = "\n".join(p.extract_text() for p in pypdf.PdfReader(sol).pages)
    key = {int(n): a for n, a in re.findall(r"(\d+)\*?\s?([ABCD])\b", t.split("Com\nes")[0].split("explicacions")[1])}
    ids = re.findall(r"T\d+ · [^\n]*?· (P\d\d-[A-Z]+-\d+)", t)
    assert len(key) == 77 and len(ids) == 77
    return key, ids
cnt = lambda rows: collections.Counter(x[2] for x in rows)
def ev(sol, raw):
    key, ids = load(os.path.join(ROOT, sol))
    R = {int(n): v for n, v in re.findall(r"(\d+)\s*(BLANC|[ABCD])", raw.upper())}
    return [(i, B[ids[i-1]], "B" if R[i] == "BLANC" else "A" if R[i] == key[i] else "E", R[i], key[i]) for i in range(1, 78) if i in R]
RAW = {
 "S1": ("2026-11-20/Simulacre_1_Temari_complet_SOLUCIONS.pdf", "1blanc, 2c, 3b, 4blanc, 5b, 6blanc, 7b,8d,9c,10c,11blanc,12c,13b,14c,15d,16d,17a,18c,19c20a,21a,22b,23c,24blanc,25a,26b,27a,28d,29c,30d,31d,32c,33d,34a,35d,36c,37a,38c,39b,40a,41d,42blanc,43b,44d,45c,46a,47c,48b,49a,50b,51d,52d,53d,54d,55a,56blanc,57a,58a,59b,60c,61a,62d,63a,64a,65a,66a,67d,68b,69b,70c,71b,72b,73blanc,74c,75c,76a,77b"),
 "S3": ("2026-11-25/Simulacre_3_Temari_complet_SOLUCIONS.pdf", "1D,2D,3D,4D,5C,6B,7B,8C,9D,10B,11A,12B,13B,14A,15A,16D,17BLANC,18A,19C,20B,21C,22D,23BLANC,24D,25B,26B,27D,28D,29C,30D,31C,32A,33A,34A,35C,36B,37D,38D,39C,40D,41D,42D,43D,44B,45A,46C,47BLANC,48A,49B,50D,51C,52A,53A,54C,55A,56D,57BLANC,58C,59C,60A,61C,62A,63C,64BLANC,65B,66BLANC,67C,68C,69BLANC,70BLANC,71C,72C,73D,74C,75D,76D,77D"),
 "S5": ("2026-12-10/Simulacre_5_Temari_complet_SOLUCIONS.pdf", "1c,2b,3a,4b,5blanc,6d,7blanc,8d,9a,10d,11b,12c,13d,14a,15b,16a,17b,18c,19blanc,20a,21a,22a,23c,24b,25a,26d,27a,28d,29a,30a,31c,32c,33b,34a,35d,36d,37blanc,38d,39b,40a,41d,42blanc,43d,44d,45a,46a,47c,48a,49c,50d,51d,52d,53c,54c,55a,56c,57c,58a,59b,60a,61a,62a,63b,64b,65d,66a,67d,68a,69blanc,70blanc,71a,72c,73d,74b,75d,76a,77a"),
}
DATES = {"S1": "21/11", "S3": "04/12", "S5": "16/12"}
ALL = {k: ev(*v) for k, v in RAW.items()}
S = {k: r[:70] for k, r in ALL.items()}
RES = {k: cnt(r[70:]) for k, r in ALL.items()}
assert all(len(r) == 77 for r in ALL.values())
# Preguntes de càlcul (triades a mà: cal operar amb xifres per arribar a la resposta)
CALC = {"S1": {3, 6, 7, 23, 39, 48}, "S3": {14, 23, 33, 39, 56, 57, 60, 62, 65, 70}, "S5": {19, 21, 23, 27, 29, 31, 37, 48, 53, 62, 65, 67, 69}}
nota = lambda c: (c["A"] - c["E"] / 4) * 10 / 70
pct = lambda a, n: round(a * 100 / n) if n else 0
fmt = lambda x: str(round(x, 2)).replace(".", ",")
AREAS = [("Jurídic i administratiu", "T1–T7", range(1, 8)), ("Ciències i tècnica", "T8–T15", range(8, 16)), ("Operatiu bomberil", "T16–T34", range(16, 35))]
SC = range(8, 16)
K = ["S1", "S3", "S5"]
C = {k: cnt(S[k]) for k in K}; N = {k: nota(C[k]) for k in K}
def cell(rows):
    c = cnt(rows); n = sum(c.values()); p = pct(c["A"], n)
    return f"<td><div class=bar><i style='width:{p}%'></i></div></td><td class=p>{p} %</td><td class=mut>{c['A']}/{n}</td>"
# Taules comparatives
head3 = "".join(f"<th colspan=3>{k} <span class=mut>{DATES[k]}</span></th>" for k in K)
area_rows = "".join(f"<tr><td><b>{nom}</b> <span class=mut>{tt}</span></td>" + "".join(cell([x for x in S[k] if x[1]['tema'] in rg]) for k in K) + "</tr>" for nom, tt, rg in AREAS)
DN = {"🟢": "Fàcils", "🟡": "Mitjanes", "🔴": "Difícils", "⚫": "Molt difícils"}
mix = {k: collections.Counter(x[1]["dif"] for x in S[k]) for k in K}
dif_rows = ""
for d in "🟢🟡🔴⚫":
    dif_rows += f"<tr><td>{DN[d]}</td>" + "".join(cell([x for x in S[k] if x[1]['dif'] == d]) if mix[k][d] else "<td colspan=3 class=mut>cap</td>" for k in K) + "</tr>"
mix_txt = " · ".join(f"<b>{k}</b>: " + ", ".join(f"{pct(mix[k][d], 70)} % {DN[d].lower()}" for d in "🟢🟡🔴⚫" if mix[k][d]) for k in K)
focus = [("Teoria del foc (T8)", lambda k, x: x[1]["tema"] == 8),
         ("Càlculs", lambda k, x: x[0] in CALC[k]),
         ("«Indica la CORRECTA / INCORRECTA»", lambda k, x: "CORRECTA" in x[1]["stem"]),
         ("Preguntes 1–35", lambda k, x: x[0] <= 35),
         ("Preguntes 36–70", lambda k, x: x[0] > 35),
         ("Preguntes 36–70 sense ciències", lambda k, x: x[0] > 35 and x[1]["tema"] not in SC)]
focus_rows = "".join(f"<tr><td>{nom}</td>" + "".join(cell([x for x in S[k] if f(k, x)]) for k in K) + "</tr>" for nom, f in focus)
# Encert quan respon (ciències)
def answered(k, f):
    c = cnt([x for x in S[k] if f(x)]); return pct(c["A"], c["A"] + c["E"]), c
sci5, sc5 = answered("S5", lambda x: x[1]["tema"] in SC)
def clean(s): return re.sub(r"\*\*(.+?)\*\*", r"\1", html.escape(s.replace("\n", " "), quote=False))
rep = ""
for i, q, st, a, k in ALL["S5"]:
    if st == "A": continue
    resp = "en blanc" if st == "B" else f"vas marcar {a}"
    rep += f"<tr><td class=n>{i}{'*' if i > 70 else ''}</td><td>{clean(q['stem'])}<div class=mut>T{q['tema']} · {gen.NOMS[q['tema']]}{' · càlcul' if i in CALC['S5'] else ''}</div></td><td class=nw>{resp}</td><td class=nw><b>{k}</b></td></tr>"
spark = "".join(f"<div class=sp><div class=spb style='height:{max(6, N[k]*13)}px;background:{'#0b8a9b' if N[k] >= 5 else '#9fb4b8'}'></div><b>{fmt(N[k])}</b><span class=mut>{k} · {DATES[k]}</span></div>" for k in K)
CSS = open(os.path.join(HERE, "informe_S3.py")).read().split('CSS = """')[1].split('"""')[0] + """
.sp{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;width:90px}.spb{width:40px;border-radius:4px 4px 0 0}
.spark{display:flex;gap:14px;align-items:flex-end;height:170px;border-bottom:1px solid #ccc;padding:0 8px;margin:6px 0 4px}
.cmp td,.cmp th{padding:4px 6px}.cmp .bar{width:60px}"""
h = f"""<html><head><meta charset=utf-8><style>{CSS}</style></head><body>
<div class=head><div class=brand>Opovers · Bombers de la Generalitat · Bomber/a de primera</div>
<h1>El teu resultat · Simulacre 5</h1><div class=mut>Temari complet · 70 preguntes · 80 minuts · corregit amb la fórmula oficial (cada error resta ¼) · comparat amb els teus S1 i S3</div></div>
<div class=kpis><div class='kpi main'><b>{fmt(N['S5'])}</b>Nota sobre 10<small>S1: {fmt(N['S1'])} · S3: {fmt(N['S3'])}</small></div>
<div class=kpi><b>{C['S5']['A']}</b>Encerts<small>S1: {C['S1']['A']} · S3: {C['S3']['A']}</small></div>
<div class=kpi><b>{C['S5']['E']}</b>Errors<small>S1: {C['S1']['E']} · S3: {C['S3']['E']}</small></div>
<div class=kpi><b>{C['S5']['B']}</b>En blanc<small>S1: {C['S1']['B']} · S3: {C['S3']['B']}</small></div></div>
<p class=mut>Nota = (Encerts − Errors/4) × 10 / 70. L'aprovat és a partir del 5, que equival al 4 sobre 8 oficial. Les 7 de reserva no compten a la nota (només substitueixen preguntes anul·lades): en vas encertar {RES['S5']['A']} de 7 (S1: {RES['S1']['A']} · S3: {RES['S3']['A']}).</p>

<h2>Abans de mirar la nota: el S5 és molt més dur</h2>
<div class=spark>{spark}</div>
<p class=mut>Repartiment de dificultat de cada simulacre, amb l'escala d'avui (revisada amb un opositor de nivell alt el 08/12): {mix_txt}. El S5 és el primer amb la meitat de preguntes al nivell més alt del banc.</p>

<h2>Què ha passat al S5</h2><div class=box><ul>
<li><b>Les ciències s'enfonsen: {C and cnt([x for x in S['S5'] if x[1]['tema'] in SC])['A']} encerts de 30.</b> En vas respondre {sc5['A']+sc5['E']} i en vas encertar el {sci5} %, per sota del 25 % que donaria l'atzar: les opcions falses de les preguntes dures estan fetes perquè hi caigui qui dubta. <b>Si les haguessis deixat totes en blanc, hauries tret una mica més de nota.</b> Aquí és on perds gairebé tot.</li>
<li><b>Teoria del foc (T8): 0 de 6.</b> Al S1 en vas fer 4 de 6 i al S3, 3 de 6: va de baixada. És el punt fluix des del primer simulacre i el tema que més pregunta l'examen.</li>
<li><b>Càlculs: 1 de 13.</b> Al S3 en vas fer 6 de 10 amb càlculs més directes; al S5, amb dos passos o una dada de la taula del manual, se'n van tots.</li>
<li><b>La segona meitat.</b> Sense comptar les ciències, de la 1 a la 35 encertes el 83 %, i de la 36 a la 70 el 41 %. Al S3 eres molt més regular. Pot ser cansament o anar just de temps.</li>
<li><b>El que va bé:</b> el jurídic torna a pujar (50 %) i l'operatiu aguanta les molt difícils (67 %). La teoria bomberil la tens.</li>
</ul></div>

<div class=pb></div>
<h2>Comparativa per àrees</h2>
<table class=cmp><tr><th>Àrea</th>{head3}</tr>{area_rows}</table>
<h2>Per nivell de dificultat</h2>
<table class=cmp><tr><th>Nivell</th>{head3}</tr>{dif_rows}</table>
<p class=mut>Amb la mateixa escala als tres. El S5 només té difícils i molt difícils: a les molt difícils (46 %) encertes el mateix que a les difícils (43 %): el que et fa baixar no és el nivell, són les ciències.</p>
<h2>Punts concrets</h2>
<table class=cmp><tr><th></th>{head3}</tr>{focus_rows}</table>

<h2>Què faria fins a l'examen</h2><div class=box><ul>
<li><b>A ciències, respon només si pots descartar almenys dues opcions.</b> Amb un 19 % d'encert la penalització et resta més del que guanyes. Només això t'hauria pujat la nota.</li>
<li><b>Teoria del foc cada setmana.</b> Les dades del manual (límits d'inflamabilitat, propietats dels combustibles, tipus d'escuma, cicle de propagació) són de memòria: entren repassant, no raonant.</li>
<li><b>Càlculs: la xuleta de fórmules i exercicis de dos passos.</b> Cabals i seccions, calor amb canvi d'estat, Stevin, circuits en sèrie/paral·lel, eslingues. Són punts segurs si et surten.</li>
<li><b>El ritme.</b> Al pròxim simulacre, apunta el temps a la pregunta 35. L'examen dona 1 minut i 8 segons per pregunta.</li>
<li><b>No et quedis amb el 3,29.</b> És el simulacre més dur que has fet, de molt: serveix per trobar els forats, i els forats són clars i acotats.</li>
</ul></div>

<div class=pb></div><h2>Preguntes a repassar</h2><p class=mut>Les que vas fallar o deixar en blanc. Al PDF de solucions del S5 hi tens l'explicació de cadascuna amb el mateix número. * = pregunta de reserva.</p>
<table class=rep><tr><th>#</th><th>Pregunta</th><th>La teva</th><th>Correcta</th></tr>{rep}</table>
</body></html>"""
open(sys.argv[1], "w").write(h)
print({k: (fmt(N[k]), dict(C[k]), 'res', dict(RES[k])) for k in K}, "mix", {k: dict(mix[k]) for k in K})
