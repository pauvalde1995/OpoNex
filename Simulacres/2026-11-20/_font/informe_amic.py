import gen,collections,re,html,sys
raw="1blanc, 2c, 3b, 4blanc, 5b, 6blanc, 7b,8d,9c,10c,11blanc,12c,13b,14c,15d,16d,17a,18c,19c20a,21a,22b,23c,24blanc,25a,26b,27a,28d,29c,30d,31d,32c,33d,34a,35d,36c,37a,38c,39b,40a,41d,42blanc,43b,44d,45c,46a,47c,48b,49a,50b,51d,52d,53d,54d,55a,56blanc,57a,58a,59b,60c,61a,62d,63a,64a,65a,66a,67d,68b,69b,70c,71b,72b,73blanc,74c,75c,76a,77b"
R={int(n):v.upper() for n,v in re.findall(r'(\d+)\s*(blanc|[abcd])',raw)}
s,m,r=gen.build('S1',10); allq=m+r
rows=[(i,q,('B' if R[i]=='BLANC' else 'A' if R[i]==q['ans'] else 'E'),R[i]) for i,q in enumerate(allq,1)]
main=rows[:70]
c=collections.Counter(x[2] for x in main); nota=(c['A']-c['E']/4)*10/70
AREAS=[("Jurídic i administratiu","T1–T7",range(1,8)),("Ciències i tècnica","T8–T15",range(8,16)),("Operatiu bomberil","T16–T34",range(16,35))]
def pct(a,n): return round(a*100/n)
area_rows=""
for nom,t,rg in AREAS:
  cc=collections.Counter(x[2] for x in main if x[1]['tema'] in rg); n=sum(cc.values()); p=pct(cc['A'],n)
  area_rows+=f"<tr><td><b>{nom}</b> <span class=mut>{t}</span></td><td>{n}</td><td>{cc['A']}</td><td>{cc['E']}</td><td>{cc['B']}</td><td><div class=bar><i style='width:{p}%'></i></div></td><td class=p>{p} %</td></tr>"
DN={'🟢':'Bàsiques','🟡':'Mitjanes','🔴':'Avançades'}
dif_rows=""
for d in '🟢🟡🔴':
  cc=collections.Counter(x[2] for x in main if x[1]['dif']==d); n=sum(cc.values()); p=pct(cc['A'],n)
  dif_rows+=f"<tr><td>{DN[d]}</td><td>{n}</td><td><div class=bar><i style='width:{p}%'></i></div></td><td class=p>{p} %</td></tr>"
def clean(t): return re.sub(r"\*\*(.+?)\*\*",r"\1",html.escape(t.replace("\n"," "),quote=False))
rep=""
for i,q,st,a in rows:
  if st=='A': continue
  resp="en blanc" if st=='B' else f"vas marcar {a}"
  rep+=f"<tr><td class=n>{i}{'*' if i>70 else ''}</td><td>{clean(q['stem'])}<div class=mut>T{q['tema']} · {gen.NOMS[q['tema']]}</div></td><td class=nw>{resp}</td><td class=nw><b>{q['ans']}</b></td></tr>"
CSS="""@page{size:A4;margin:16mm 15mm}*{box-sizing:border-box}
body{font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;font-size:10pt;line-height:1.4;color:#111;margin:0}
.head{border-bottom:2px solid #0b5563;padding-bottom:8px;margin-bottom:14px}
.brand{font-size:8pt;letter-spacing:.12em;text-transform:uppercase;color:#0b5563;font-weight:700}
h1{font-size:18pt;margin:2px 0 4px}h2{font-size:12pt;color:#0b5563;margin:18px 0 6px}
.mut{color:#666;font-size:8.5pt}.kpis{display:flex;gap:10px;margin:8px 0}
.kpi{flex:1;background:#eef5f6;border-radius:8px;padding:10px 12px}.kpi b{display:block;font-size:20pt;color:#0b5563;line-height:1.1}
.kpi.main{background:#0b5563;color:#fff}.kpi.main b{color:#fff}
table{border-collapse:collapse;width:100%}td,th{padding:5px 8px;border-bottom:1px solid #e3e3e3;text-align:left;vertical-align:top}
th{font-size:8.5pt;color:#555;font-weight:600}.p{font-weight:700;color:#0b5563;white-space:nowrap}
.bar{width:120px;height:8px;background:#e3eeef;border-radius:4px;margin-top:5px}.bar i{display:block;height:8px;background:#0b8a9b;border-radius:4px}
.box{background:#eef5f6;border-radius:8px;padding:10px 14px;margin:6px 0}.box li{margin:4px 0}
.n{color:#0b5563;font-weight:800}.nw{white-space:nowrap}.rep td{font-size:9pt}.pb{break-before:page}"""
h=f"""<html><head><meta charset=utf-8><style>{CSS}</style></head><body>
<div class=head><div class=brand>OpoNex · Bombers de la Generalitat · Bomber/a de primera</div>
<h1>El teu resultat · Simulacre 1</h1><div class=mut>Temari complet · 70 preguntes puntuables + 7 de reserva · 80 minuts · corregit amb la fórmula oficial (cada error resta ¼)</div></div>
<div class=kpis><div class='kpi main'><b>{str(round(nota,2)).replace('.',',')}</b>Nota sobre 10 · aprovat</div>
<div class=kpi><b>{c['A']}</b>Encerts</div><div class=kpi><b>{c['E']}</b>Errors</div><div class=kpi><b>{c['B']}</b>En blanc</div></div>
<p class=mut>Nota = (Encerts − Errors/4) × 10 / 70. L'aprovat és a partir del 5, que equival al 4 sobre 8 oficial. A les 7 preguntes de reserva vas encertar-ne 4.</p>
<h2>Per àrees</h2>
<table><tr><th>Àrea</th><th>Preg.</th><th>Encerts</th><th>Errors</th><th>Blancs</th><th colspan=2>% d'encert</th></tr>{area_rows}</table>
<h2>Què en traiem</h2><div class=box><ul>
<li><b>L'operatiu el tens molt per la mà.</b> 28 de 32 i cap en blanc. Les 4 que vas fallar són dades concretes: el vestit pesant i el lleuger, la temperatura del cop de calor, la llei de les autoritats de protecció civil i el rescat de muntanya.</li>
<li><b>El jurídic és on més marge tens.</b> Vas deixar en blanc 3 de les 8 preguntes, totes d'articles concrets: l'accés a la funció pública (art. 103.3), les funcions de la Subdirecció General Operativa i els riscos de categoria I. Al simulacre n'hi havia poques, però a l'examen en surten més.</li>
<li><b>Els càlculs.</b> Dels 4 problemes de càlcul en vas fallar 3: el cabal en una mànega de Ø70 mm, la suma de dues forces i el torn. Repassar les fórmules i fer-ne de pràctica et pot donar punts fàcils.</li>
<li><b>Teoria del foc (T8).</b> Vas fallar 3 de les 7 preguntes, comptant-ne una de reserva: les Euroclasses, l'incendi limitat per la ventilació i on s'acumulen els vapors de gasolina, propà i butà. És un tema que pesa molt a l'examen.</li>
</ul></div>
<h2>Per nivell de dificultat</h2>
<table style='width:70%'><tr><th>Nivell</th><th>Preg.</th><th colspan=2>% d'encert</th></tr>{dif_rows}</table>
<p class=mut>Amb només 70 preguntes, alguns temes en tenen 1 o 2: el resultat s'ha de mirar per àrees, no tema per tema.</p>
<div class=pb></div><h2>Preguntes a repassar</h2><p class=mut>Les que vas fallar o deixar en blanc. Al PDF de solucions hi tens l'explicació de cadascuna amb el mateix número. * = pregunta de reserva.</p>
<table class=rep><tr><th>#</th><th>Pregunta</th><th>La teva</th><th>Correcta</th></tr>{rep}</table>
</body></html>"""
open(sys.argv[1],"w").write(h)
