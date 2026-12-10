# PDF de mostra per a en Ferran: ⚫ noves + corregides (abans → ara)
import re, glob, html, subprocess, sys, os
V='/Users/pauvalde/Desktop/Apps/OpoNex/OPOVAULT/Bombers_GENE/04_Preguntas_IA'
B=sys.argv[2]; e=html.escape
NOM={'P08':'T08 · Teoria del foc','P12':'T12 · Instal·lacions','P13':'T13 · Hidràulica i bombes','P23':'T23 · Prevenció d\'incendis','P28':'T28 · Assistència sanitària','P24':'T24 · Incendis estructurals','P25':'T25 · Incendis forestals','P26':'T26 · Incendis diversos','P15':'T15 · Construcció','P16':'T16 · Assistències tècniques','P09':'T09 · Física','P10':'T10 · Química','P11':'T11 · Electricitat','P14':'T14 · Cartografia','P17':'T17 · Comunicacions i ràdio','P18':'T18 · Vehicles d\'intervenció','P19':'T19 · Conducció i mecànica','P20':'T20 · EPI','P21':'T21 · Gestió d\'emergències','P22':'T22 · Sistema de comandament','P27':'T27 · Riscos NRBQ','P29':'T29 · Múltiples víctimes','P30':'T30 · Estructures col·lapsades','P31':'T31 · Medi natural terrestre','P32':'T32 · Mobilitat viària','P33':'T33 · Rescat urbà','P34':'T34 · Inundacions','P01':'T01 · Constitució, Estatut i Administració','P02':'T02 · Funció pública','P03':'T03 · PRL i EPI','P04':'T04 · Igualtat','P05':'T05 · Política lingüística','P06':'T06 · SPEIS i protecció civil','P07':'T07 · Guàrdia i Interior'}
MOSTRA={'P24':(['VAL-10','FUM-09','PROP-08','VENT-10','SEG-20'],['EXT-16','EXT-07','EXT-03','BAS-09','SEG-03']),
'P25':(['PARTS-13','TIPUS-14','CPS-12','EXT-14','SEG-13'],['EXT-08','SEG-02','SEG-06','CPS-10','HIST-09']),
'P26':(['VEH-18','VEH-20','PROP-11','MAN-14','CONT-18'],['ABA-05','VEH-03','MAN-03','CONT-16','URB-04']),
'P15':(['EST-20','EST-21','FON-11','HOR-13','SIS-18'],['EST-13','MAT-11','MAT-16','VER-01','VER-08']),
'P16':(['FAUNA-21','HIM-09','MOTO-11','TALL-11','PORT-10'],['PORT-06','MOTO-03','FAUNA-19','ALT-01','TALL-01'])}
def blocs(path):
    d={}
    for b in re.split(r'\n(?=\*\*P\d+-)',open(path).read())[1:]:
        m=re.match(r'\*\*(P\d+-[A-ZÀ-Ú0-9]+-\d+) · ([^*]+)\*\*\n(.*?)\n((?:- [A-D]\).*\n)+)\s*\*Solució:\* \*\*([A-D])\)\*\*\s*—?\s*(.*?)\n',b,re.S)
        if m: d[m.group(1)]=m.groups()
    return d
md=lambda s:re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)',r'<i>\1</i>',e(s)))
def card(q,tag):
    c,dif,en,ops,sol,ex=q
    li=''.join(f"<li class='{'ok' if o[2]==sol else ''}'>{md(o[2:])}</li>" for o in ops.strip().split('\n'))
    return f"<div class=card><div class=h>{c} · {dif} <span class=tag>{tag}</span></div><p class=q>{md(en)}</p><ul>{li}</ul><p class=sol><b>Solució {sol})</b> — {md(ex)}</p></div>"
if len(sys.argv)>3:
    MOSTRA={}
    for p in sys.argv[3].split(','):
        sec=open(f'{os.path.dirname(os.path.abspath(__file__))}/{p}_informe.md').read().split('Mostra per a en Ferran')[1]
        cs=[re.sub(r'^P\d+-','',c) for c in re.findall(r'(?:P\d+-)?\b[A-ZÀ-Ú]+-\d+\b',sec)] if len(re.findall(r'\*\*((?:P\d+-)?[A-ZÀ-Ú]+-\d+)\*\*',sec))<10 else None
        cs=cs or [re.sub(r'^P\d+-','',c) for c in re.findall(r'\*\*((?:P\d+-)?[A-ZÀ-Ú]+-\d+)\*\*',sec)]
        MOSTRA[p]=(cs[:5],cs[5:10])
out=[]
for p,(nous,corr) in MOSTRA.items():
    f=glob.glob(f'{V}/{p}_*.md')[0]; ara=blocs(f); abans=blocs(f'{B}/{os.path.basename(f)}')
    out.append(f"<h2>{NOM[p]}</h2>")
    for c in nous: out.append(card(ara[f'{p}-{c}'],'⚫ nova'))
    for c in corr:
        k=f'{p}-{c}'
        out.append("<table class=cmp><tr><th>Abans</th><th>Ara</th></tr><tr><td>"+(card(abans[k],'') if k in abans else '<p class=mut>nova</p>')+"</td><td>"+card(ara[k],'corregida')+"</td></tr></table>")
CSS="""@page{size:A4;margin:12mm}body{font-family:-apple-system,Helvetica;font-size:9.3pt;color:#111}
h1{font-size:15pt;margin:0}h2{font-size:12pt;background:#0b2a3a;color:#fff;padding:4px 8px;margin:14px 0 6px;page-break-after:avoid}
.card{border:1px solid #ddd;border-radius:4px;padding:6px 8px;margin:6px 0;page-break-inside:avoid}.h{font-size:8.5pt;color:#555;font-weight:600}
.tag{background:#eee;padding:0 5px;border-radius:3px}.q{font-weight:600;margin:3px 0}ul{list-style:none;padding:0;margin:0 0 4px}
li{padding:1px 4px}li.ok{background:#d9f5ea;border-left:3px solid #00a884}.sol{background:#f4f4f4;padding:4px 6px;margin:0;font-size:8.6pt}
table.cmp{width:100%;table-layout:fixed;border-collapse:collapse;page-break-inside:avoid}table.cmp th{font-size:8.5pt;color:#666;text-align:left}table.cmp td{vertical-align:top;width:50%;padding:0 3px}.mut{color:#777}"""
LOT=os.environ.get("LOT","Lot 1")
h=f"<html><head><meta charset=utf-8><style>{CSS}</style></head><body><h1>Revisió del banc · {LOT} · Mostra per a en Ferran</h1><p class=mut>Per tema: 5 preguntes ⚫ noves i 5 corregides (abans → ara). Resposta correcta en verd. 08/12/2026</p>{''.join(out)}</body></html>"
open(sys.argv[1]+'.html','w').write(h)
subprocess.run(["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","--headless","--disable-gpu","--no-pdf-header-footer",f"--print-to-pdf={sys.argv[1]}",f"file://{sys.argv[1]}.html"],check=True,capture_output=True)
os.remove(sys.argv[1]+'.html'); print('ok')
