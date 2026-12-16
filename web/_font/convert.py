import json, re, html, subprocess, sys, os
SRC='web/project/Main.dc.html'; OUT=sys.argv[1]
s=open(SRC).read()
vals=json.loads(subprocess.check_output(['node','vals.js',SRC]))
helmet=re.search(r'<helmet>(.*?)</helmet>',s,re.S).group(1)
body=re.search(r'</helmet>(.*?)</x-dc>',s,re.S).group(1)
# 1) sc-for → repetició estàtica
def expand(m):
    lst=m.group(1); var=m.group(2); inner=m.group(3)
    out=[]
    for it in vals[lst]:
        x=inner
        def rep(mm):
            k=mm.group(1)
            if k=='days' and lst=='opos' and it.get('days')!='—': return '<span class="js-days"></span>'
            return html.escape(str(it[k]),quote=True)
        x=re.sub(r'\{\{\s*'+var+r'\.(\w+)\s*\}\}',rep,x)
        out.append(x)
    return ''.join(out)
body=re.sub(r'<sc-for list="\{\{(\w+)\}\}" as="(\w+)"[^>]*>(.*?)</sc-for>',expand,body,flags=re.S)
# 2) esdeveniments
body=body.replace('onClick="{{enter}}" onWheel="{{enter}}" onTouchStart="{{enter}}"','id="enter-btn"')
# 2b) llista d'espera: el botó és un submit normal i el missatge el posa el JS
body=body.replace(' onClick="{{joinWait}}"','').replace(' onClick="{{shotsPrev}}"','').replace(' onClick="{{shotsNext}}"','').replace('{{waitMsg}}','')
# 3) valors fixos (enllaços)
for k in ('playUrl','appStoreUrl'): body=body.replace('{{'+k+'}}',vals[k])
body=body.replace('{{days}}','<span class="js-days"></span>')
# 4) la resta de forats = variables CSS que canvia el JS
keys=sorted(set(re.findall(r'\{\{\s*(\w+)\s*\}\}',body)))
body=re.sub(r'\{\{\s*(\w+)\s*\}\}',lambda m:'var(--'+m.group(1)+')',body)
# 5) enllaços entre pàgines
body=body.replace('href="Legal.dc.html','href="privacitat/index.html')
init=';'.join(f'--{k}:{vals[k]}' for k in keys)
env=dict(l.split('=',1) for l in open('/Users/pauvalde/Desktop/Apps/OpoNex/App/.env').read().splitlines() if '=' in l and not l.startswith('#'))
js=open('page.js').read().replace('__SB_URL__',env['EXPO_PUBLIC_SUPABASE_URL'].strip()).replace('__SB_KEY__',env['EXPO_PUBLIC_SUPABASE_ANON_KEY'].strip())
page=f'''<!doctype html>
<html lang="ca">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Opovers — l'univers de les oposicions</title>
<meta name="description" content="Opovers t'ajuda a preparar l'oposició de Bombers de la Generalitat: temari, tests, simulacres, proves físiques i el pla de cada dia, en una sola app.">
<meta property="og:title" content="Opovers — l'univers de les oposicions">
<meta property="og:description" content="Temari, tests, simulacres i proves físiques en una sola app.">
<meta property="og:image" content="https://opovers.com/og.png">
<meta name="theme-color" content="#03101C">
<link rel="icon" href="favicon.png">
{helmet}
<style>:root{{{init}}}</style>
</head>
<body>
{body}
<script>
{js}
</script>
</body>
</html>
'''
os.makedirs(OUT,exist_ok=True)
open(os.path.join(OUT,'index.html'),'w').write(page)
print('keys',keys)
# Legal
L=open('web/project/Legal.dc.html').read()
lh=re.search(r'<helmet>(.*?)</helmet>',L,re.S).group(1)
lb=re.search(r'</helmet>(.*?)</x-dc>',L,re.S).group(1).replace('href="Main.dc.html"','href="../index.html"')
os.makedirs(os.path.join(OUT,'privacitat'),exist_ok=True)
open(os.path.join(OUT,'privacitat','index.html'),'w').write(f'''<!doctype html>
<html lang="ca">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Privacitat i condicions — Opovers</title>
<meta name="description" content="Política de privacitat, condicions d'ús i avís legal d'Opovers. Com esborrar el teu compte.">
<meta name="theme-color" content="#03101C">
<link rel="icon" href="../favicon.png">
{lh}
</head>
<body>
{lb}
</body>
</html>
''')
import shutil
shutil.copytree('web/project/img', os.path.join(OUT,'img'), dirs_exist_ok=True)
