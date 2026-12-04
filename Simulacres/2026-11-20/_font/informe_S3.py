# Informe del S3 per a l'amic (04/12/2026), amb l'evolució respecte del S1.
# El bank.json ha canviat des del 25/11: la clau i l'ordre de preguntes es treuen del PDF de solucions.
# Ús: python3 informe_S3.py SORTIDA.html
import re, json, collections, html, sys, os, pypdf
HERE = os.path.dirname(os.path.abspath(__file__))
import gen
SOL = os.path.join(HERE, "../../2026-11-25/Simulacre_3_Temari_complet_SOLUCIONS.pdf")
t = "\n".join(p.extract_text() for p in pypdf.PdfReader(SOL).pages)
key = {int(n): a for n, a in re.findall(r"(\d+)\*?\s?([ABCD])\b", t.split("Com\nes")[0].split("explicacions")[1])}
ids = re.findall(r"T\d+ · [^\n]*?· (P\d\d-[A-Z]+-\d+)", t)
B = {q["id"]: q for q in json.load(open(os.path.join(HERE, "bank.json")))}
raw = "1D,2D,3D,4D,5C,6B,7B,8C,9D,10B,11A,12B,13B,14A,15A, 16D,17BLANC,18A,19C,20B,21C,22D,23BLANC,24D,25B,26B,27D,28D,29C,30D,31C,32A,33A,34A,35C,36B,37D,38D,39C,40D,41D,42D,43D,44B,45A,46C,47BLANC,48A,49B,50D,51C,52A,53A,54C,55A,56D,57BLANC,58C,59C,60A,61C,62A,63C,64BLANC,65B,66BLANC,67C,68C, 69BLANC,70BLANC,71C,72C,73D,74C,75D,76D,77D"
R = {int(n): v for n, v in re.findall(r"(\d+)(BLANC|[ABCD])", raw)}
assert len(key) == 77 and len(R) == 77 and len(ids) == 77
rows = [(i, B[ids[i-1]], "B" if R[i] == "BLANC" else "A" if R[i] == key[i] else "E", R[i], key[i]) for i in range(1, 78)]
main = rows[:70]
c = collections.Counter(x[2] for x in main); nota = (c["A"] - c["E"] / 4) * 10 / 70
resv = collections.Counter(x[2] for x in rows[70:])
pct = lambda a, n: round(a * 100 / n)
fmt = lambda x: str(round(x, 2)).replace(".", ",")
# S1 (21/11/2026), de l'informe anterior
S1 = dict(nota=7.21, A=53, E=10, B=7, area=[50, 70, 88], dif={"🟡": 76, "🔴": 69, "⚫": None})
AREAS = [("Jurídic i administratiu", "T1–T7", range(1, 8)), ("Ciències i tècnica", "T8–T15", range(8, 16)), ("Operatiu bomberil", "T16–T34", range(16, 35))]
def delta(new, old):
    if old is None: return "<span class=mut>nou</span>"
    d = new - old; cls = "up" if d > 0 else "dn" if d < 0 else "mut"
    return f"<span class={cls}>{'+' if d > 0 else ''}{d}</span>"
area_rows = ""
for (nom, tt, rg), old in zip(AREAS, S1["area"]):
    cc = collections.Counter(x[2] for x in main if x[1]["tema"] in rg); n = sum(cc.values()); p = pct(cc["A"], n)
    area_rows += f"<tr><td><b>{nom}</b> <span class=mut>{tt}</span></td><td>{n}</td><td>{cc['A']}</td><td>{cc['E']}</td><td>{cc['B']}</td><td><div class=bar><i style='width:{p}%'></i></div></td><td class=p>{p} %</td><td class=mut>{old} %</td><td>{delta(p, old)}</td></tr>"
DN = {"🟡": "Mitjanes", "🔴": "Difícils", "⚫": "Molt difícils"}
dif_rows = ""
for d in "🟡🔴⚫":
    cc = collections.Counter(x[2] for x in main if x[1]["dif"] == d); n = sum(cc.values()); p = pct(cc["A"], n); old = S1["dif"][d]
    dif_rows += f"<tr><td>{DN[d]}</td><td>{n}</td><td><div class=bar><i style='width:{p}%'></i></div></td><td class=p>{p} %</td><td class=mut>{'–' if old is None else str(old)+' %'}</td><td>{delta(p, old)}</td></tr>"
def clean(s): return re.sub(r"\*\*(.+?)\*\*", r"\1", html.escape(s.replace("\n", " "), quote=False))
rep = ""
for i, q, st, a, k in rows:
    if st == "A": continue
    resp = "en blanc" if st == "B" else f"vas marcar {a}"
    rep += f"<tr><td class=n>{i}{'*' if i > 70 else ''}</td><td>{clean(q['stem'])}<div class=mut>T{q['tema']} · {gen.NOMS[q['tema']]}</div></td><td class=nw>{resp}</td><td class=nw><b>{k}</b></td></tr>"
CSS = """@page{size:A4;margin:16mm 15mm}*{box-sizing:border-box}
body{font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;font-size:10pt;line-height:1.4;color:#111;margin:0}
.head{border-bottom:2px solid #0b5563;padding-bottom:8px;margin-bottom:14px}
.brand{font-size:8pt;letter-spacing:.12em;text-transform:uppercase;color:#0b5563;font-weight:700}
h1{font-size:18pt;margin:2px 0 4px}h2{font-size:12pt;color:#0b5563;margin:18px 0 6px}
.mut{color:#666;font-size:8.5pt}.kpis{display:flex;gap:10px;margin:8px 0}
.kpi{flex:1;background:#eef5f6;border-radius:8px;padding:10px 12px}.kpi b{display:block;font-size:20pt;color:#0b5563;line-height:1.1}
.kpi.main{background:#0b5563;color:#fff}.kpi.main b{color:#fff}.kpi small{display:block;font-size:8pt;color:#666}.kpi.main small{color:#cfe3e6}
table{border-collapse:collapse;width:100%}td,th{padding:5px 8px;border-bottom:1px solid #e3e3e3;text-align:left;vertical-align:top}
th{font-size:8.5pt;color:#555;font-weight:600}.p{font-weight:700;color:#0b5563;white-space:nowrap}
.bar{width:110px;height:8px;background:#e3eeef;border-radius:4px;margin-top:5px}.bar i{display:block;height:8px;background:#0b8a9b;border-radius:4px}
.up{color:#0b7a3e;font-weight:700}.dn{color:#555;font-weight:700}
.box{background:#eef5f6;border-radius:8px;padding:10px 14px;margin:6px 0}.box li{margin:4px 0}
.n{color:#0b5563;font-weight:800}.nw{white-space:nowrap}.rep td{font-size:9pt}.pb{break-before:page}"""
h = f"""<html><head><meta charset=utf-8><style>{CSS}</style></head><body>
<div class=head><div class=brand>OpoNex · Bombers de la Generalitat · Bomber/a de primera</div>
<h1>El teu resultat · Simulacre 3</h1><div class=mut>Temari complet · 70 preguntes puntuables + 7 de reserva · 80 minuts · corregit amb la fórmula oficial (cada error resta ¼)</div></div>
<div class=kpis><div class='kpi main'><b>{fmt(nota)}</b>Nota sobre 10 · aprovat<small>S1: {fmt(S1['nota'])}</small></div>
<div class=kpi><b>{c['A']}</b>Encerts<small>S1: {S1['A']}</small></div><div class=kpi><b>{c['E']}</b>Errors<small>S1: {S1['E']}</small></div><div class=kpi><b>{c['B']}</b>En blanc<small>S1: {S1['B']}</small></div></div>
<p class=mut>Nota = (Encerts − Errors/4) × 10 / 70. L'aprovat és a partir del 5, que equival al 4 sobre 8 oficial. A les 7 preguntes de reserva en vas encertar {resv['A']}.</p>
<h2>Com has evolucionat</h2><div class=box><ul>
<li><b>Aprovat amb un examen molt més dur.</b> El S1 tenia un 16 % de preguntes fàcils i cap de molt difícil. El S3 no en tenia cap de fàcil i un 30 % eren molt difícils, el nivell més alt del banc. La nota baixa menys d'un punt (de 7,21 a 6,36) mentre la dificultat puja molt.</li>
<li><b>Les difícils, del 69 % al 74 %.</b> Al nivell que més pesa a l'examen continues millorant.</li>
<li><b>Les molt difícils, un 57 %.</b> És el sostre actual: aquí és on es decideix passar del 6 al 7.</li>
<li><b>Compte amb el final.</b> 5 dels 8 blancs són a les últimes 14 preguntes (57, 64, 66, 69 i 70). Si va ser per temps, cal vigilar el ritme: l'examen dona poc més d'1 minut per pregunta. Si va ser per dubte, recorda que respondre surt a compte sempre que puguis descartar almenys una opció.</li>
</ul></div>
<h2>Per àrees</h2>
<table><tr><th>Àrea</th><th>Preg.</th><th>Encerts</th><th>Errors</th><th>Blancs</th><th colspan=2>% d'encert</th><th>S1</th><th>Canvi</th></tr>{area_rows}</table>
<h2>Per nivell de dificultat</h2>
<table style='width:85%'><tr><th>Nivell</th><th>Preg.</th><th colspan=2>% d'encert</th><th>S1</th><th>Canvi</th></tr>{dif_rows}</table>
<p class=mut>Al S1 no hi havia preguntes molt difíciles; les fàcils (91 % al S1) ja no surten als simulacres.</p>
<h2>On pots guanyar punts</h2><div class=box><ul>
<li><b>El jurídic baixa (del 50 % al 38 %).</b> 3 encerts de 8 i 3 en blanc: la funció pública, la PRL, les sancions de la Llei 5/1994, la DGPEIS (art. 36.4) i la llengua dels assentaments. Són preguntes d'article concret: es guanyen repassant la llei, no raonant.</li>
<li><b>Teoria del foc (T8), un altre cop.</b> En vas encertar 3 de 6, com al S1. Les fallades són dades del manual: concentracions d'oxigen, prohibicions dels agents extintors i la taula de propietats dels combustibles. És el tema que més pregunta l'examen.</li>
<li><b>Els càlculs.</b> El de la calor per convertir aigua en vapor el vas deixar en blanc i el de la frenada a 72 km/h el vas fallar (era de nivell mitjà). Al S1 ja en vas fallar 3 de 4. Repassar la xuleta de fórmules i fer-ne de pràctica són punts segurs.</li>
<li><b>Les ciències, del 70 % al 63 %.</b> Són 30 de les 70 preguntes de l'examen: és on tens més punts en joc.</li>
<li><b>«Indica la CORRECTA / INCORRECTA».</b> En vas encertar el 64 %, per sota de la teva mitjana. Llegeix les quatre opcions senceres abans de marcar: sovint dues s'assemblen i només un detall les separa.</li>
<li><b>L'operatiu continua sent el teu fort</b> (81 %): 26 encerts de 32.</li>
</ul></div>
<div class=pb></div><h2>Preguntes a repassar</h2><p class=mut>Les que vas fallar o deixar en blanc. Al PDF de solucions hi tens l'explicació de cadascuna amb el mateix número. * = pregunta de reserva.</p>
<table class=rep><tr><th>#</th><th>Pregunta</th><th>La teva</th><th>Correcta</th></tr>{rep}</table>
</body></html>"""
open(sys.argv[1], "w").write(h)
print("nota", fmt(nota), dict(c))
