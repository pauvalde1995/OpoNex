import json, collections, pathlib, re

BASE = pathlib.Path(__file__).resolve().parent.parent / 'Bombers_GENE'

# --- noms dels temes, des del frontmatter de les notes ---
noms = {}
for f in sorted((BASE / '01_Temario').glob('T*.md')):
    txt = f.read_text()
    n = re.search(r'^tema_numero:\s*(\d+)', txt, re.M)
    t = re.search(r'^titol:\s*(.+)$', txt, re.M)
    if n and t:
        noms[int(n.group(1))] = t.group(1).strip()

# --- dades ---
cons = json.load(open(BASE / '02_Examenes/Banco/examenes_oficiales_consolidado.json'))['preguntas']
hold = json.load(open(BASE / '_Validacio_2025/validacion_2025_preguntas.json'))['preguntas']
totes = cons + hold

CONVOS = ['81/19.1', '81/19.2', '81/21', '81/23', '81/24', '81/25']
ETIQ   = {'81/19.1': '2019·1', '81/19.2': '2019·2', '81/21': '2021',
          '81/23': '2023', '81/24': '2024', '81/25': '2025*'}

per_conv = {c: collections.Counter() for c in CONVOS}
global_ = collections.Counter()
for q in totes:
    t = int(q['tema_sugerido'])
    per_conv[q['examen_origen']][t] += 1
    global_[t] += 1

N = len(totes)

L = []
L.append('---')
L.append('tags: [meta, estadistiques]')
L.append('description: Temes més preguntats als exàmens oficials — global i per convocatòria')
L.append('---')
L.append('')
L.append('# ESTADÍSTIQUES — temes més preguntats')
L.append('')
L.append('> Generat automàticament des de `examenes_oficiales_consolidado.json` (525) i')
L.append('> `_Validacio_2025/` (105). **Total: %d preguntes** de **6 convocatòries**.' % N)
L.append('> Tota la classificació està **segellada** (`tema_confirmat=True` a les 630), així que')
L.append('> aquests pesos són **definitius**. Entrada al projecte: [[ESTADO]].')
L.append('')
L.append('> \\* El **2025** és el *hold-out cec*: es fa servir per validar el model, no com a contingut.')
L.append('')
L.append('> \u2705 **Qu\u00e8 s\'hi compta \u2014 decisi\u00f3 de l\'usuari (`V-10a`, 09/07).** Les taules inclouen les')
L.append('> **630** preguntes: les **17 anul\u00b7lades**, les **4 de norma derogada** i les **60 de reserva**')
L.append('> (n\u00fams. 96\u2013105 de cada convocat\u00f2ria; cada examen t\u00e9 95 regulars + 10 de reserva).')
L.append('>')
L.append('> **Per qu\u00e8:** totes les va escriure el tribunal sobre el mateix temari, aix\u00ed que mesuren')
L.append('> igual de b\u00e9 **qu\u00e8 es pregunta**. La distinci\u00f3 que s\u00ed importa \u00e9s una altra i ja existeix:')
L.append('> `estat` decideix qu\u00e8 es **genera** en un test, no qu\u00e8 es **compta** en una estad\u00edstica.')
L.append('> *(Si algun dia es volen filtrar les de reserva: `num >= 96`.)*')
L.append('')
L.append('---')
L.append('')
L.append('## Global — les 6 convocatòries')
L.append('')
L.append('| # | Tema | Nom | ' + ' | '.join(ETIQ[c] for c in CONVOS) + ' | **Total** | % |')
L.append('|---:|:---:|---|' + '---:|' * 6 + '---:|---:|')

for i, (t, n) in enumerate(sorted(global_.items(), key=lambda x: (-x[1], x[0])), 1):
    cel = ' | '.join(str(per_conv[c][t]) if per_conv[c][t] else '·' for c in CONVOS)
    L.append('| %d | **T%d** | %s | %s | **%d** | %.1f%% |' % (i, t, noms.get(t, '?'), cel, n, 100 * n / N))

L.append('')
L.append('**Cua de temes** (0 preguntes): ' +
         (', '.join('T%d' % t for t in range(1, 33) if not global_[t]) or 'cap — els 32 temes han sortit'))
L.append('')

# top/bottom
top = sorted(global_.items(), key=lambda x: (-x[1], x[0]))[:5]
L.append('### Lectura ràpida')
L.append('')
L.append('- **Els 5 temes més pesats** concentren el **%.0f%%** de l\'examen: %s.' % (
    100 * sum(n for _, n in top) / N,
    ' · '.join('**T%d** %s (%d)' % (t, noms.get(t, ''), n) for t, n in top)))
q = sorted(global_.items(), key=lambda x: (-x[1], x[0]))
acum, meitat = 0, 0
for t, n in q:
    acum += n
    meitat += 1
    if acum >= N / 2:
        break
L.append('- **%d temes dels 32** (%.0f%%) ja cobreixen la **meitat** de les preguntes.' % (meitat, 100 * meitat / 32))
L.append('- Els 32 temes **no** pesen igual: del més preguntat (**%d**) al menys (**%d**).' % (
    q[0][1], q[-1][1]))
empats = [t for t, n in global_.items() if n == q[4][1]]
if len(empats) > 1:
    llista = ', '.join('T%d' % t for t in sorted(empats)[:-1]) + ' i T%d' % sorted(empats)[-1]
    L.append('- \u26a0\ufe0f **Hi ha empats**: %s tenen **%d** preguntes cadascun. El \u00abtop 5\u00bb \u00e9s arbitrari a partir d\'aqu\u00ed.' % (llista, q[4][1]))

# primera convocatòria en què apareix cada tema
primera = {}
for t in range(1, 33):
    for c in CONVOS:
        if per_conv[c][t]:
            primera[t] = c
            break
tard = sorted([(t, primera[t]) for t in primera if primera[t] not in ('81/19.1', '81/19.2')],
              key=lambda x: (CONVOS.index(x[1]), x[0]))
L.append('')
L.append('### \u26a0\ufe0f El temari de l\'examen **no \u00e9s estable**')
L.append('')
L.append('Hi ha temes que **no existien** a les primeres convocat\u00f2ries i despr\u00e9s pesen molt.')
L.append('Aix\u00f2 vol dir que **la mitjana de les 6 convocat\u00f2ries infravalora** els temes recents.')
L.append('')
L.append('| Tema | Nom | 1a aparici\u00f3 | Total | Des de la 1a aparici\u00f3 |')
L.append('|:---:|---|:---:|---:|---|')
for t, c in tard:
    idx = CONVOS.index(c)
    desde = sum(per_conv[cc][t] for cc in CONVOS[idx:])
    n_conv = len(CONVOS) - idx
    L.append('| **T%d** | %s | %s | %d | %d preg. en %d convocat\u00f2ries (**%.1f/examen**) |' % (
        t, noms.get(t, '?'), ETIQ[c].replace('*', ''), global_[t], desde, n_conv, desde / n_conv))
L.append('')
mitjanes = {}
for t, c in tard:
    idx = CONVOS.index(c)
    mitjanes[t] = sum(per_conv[cc][t] for cc in CONVOS[idx:]) / (len(CONVOS) - idx)
rec = sorted(tard, key=lambda x: -mitjanes[x[0]])[:2]
L.append('')
L.append('> Els m\u00e9s afectats: %s. Si es prioritza per la **mitjana global**, aquests temes surten' % (
    ' i '.join('**T%d** (%s, %.1f preg./examen des del %s)' % (t, noms.get(t, ''), mitjanes[t], ETIQ[c].replace('*', '')) for t, c in rec)))
L.append('> artificialment baixos. Per estudiar, pesa m\u00e9s **les convocat\u00f2ries recents**.')
L.append('')
L.append('> \u26a0\ufe0f **T19** \u00e9s un cas a part: apareix el 2023 perqu\u00e8 fins llavors les seves preguntes')
L.append('> (bombes, turbines, v\u00e0lvules) es classificaven a T12. Es va corregir a la validaci\u00f3 (`V-04`),')
L.append('> per\u00f2 no es pot descartar que en quedi alguna d\'abans del 2023 a un altre tema.')
L.append('')
ULT3 = CONVOS[-3:]           # 2023, 2024, 2025
recent = collections.Counter()
for q in totes:
    if q['examen_origen'] in ULT3:
        recent[int(q['tema_sugerido'])] += 1
NR = sum(recent.values())

L.append('---')
L.append('')
L.append('## \u00daltimes 3 convocat\u00f2ries \u2014 %s' % ' \u00b7 '.join(ETIQ[c].replace('*', '') for c in ULT3))
L.append('')
L.append('**' + str(NR) + ' preguntes.** \u00c9s la foto **m\u00e9s rellevant per estudiar**: el temari de l\'examen ha')
L.append('canviat (veure \u00abel temari no \u00e9s estable\u00bb m\u00e9s amunt), i les convocat\u00f2ries antigues')
L.append('arrosseguen temes que ja no pesen igual.')
L.append('')
L.append('La columna **\u0394** compara amb el pes global de les 6 convocat\u00f2ries: \u2b06\ufe0f el tema puja,')
L.append('\u2b07\ufe0f baixa. Ordenada de m\u00e9s a menys preguntat.')
L.append('')
L.append('| # | Tema | Nom | ' + ' | '.join(ETIQ[c].replace('*', '') for c in ULT3) + ' | **Total** | % | Global % | \u0394 |')
L.append('|---:|:---:|---|' + '---:|' * len(ULT3) + '---:|---:|---:|:--:|')
for i, (t, n) in enumerate(sorted(recent.items(), key=lambda x: (-x[1], x[0])), 1):
    pct, gpct = 100 * n / NR, 100 * global_[t] / N
    d = pct - gpct
    fl = '\u2b06\ufe0f' if d > 0.6 else ('\u2b07\ufe0f' if d < -0.6 else '\u00b7')
    cel = ' | '.join(str(per_conv[c][t]) if per_conv[c][t] else '\u00b7' for c in ULT3)
    L.append('| %d | **T%d** | %s | %s | **%d** | %.1f%% | %.1f%% | %s |' % (i, t, noms.get(t, '?'), cel, n, pct, gpct, fl))
absents = [t for t in range(1, 33) if not recent[t]]
L.append('')
L.append('**Temes sense cap pregunta a les 3 \u00faltimes** (%d): %s' % (
    len(absents), ', '.join('T%d' % t for t in absents) or '\u2014'))
L.append('')
pujen = sorted(((100 * recent[t] / NR - 100 * global_[t] / N), t) for t in range(1, 33))[::-1][:3]
baixen = sorted(((100 * recent[t] / NR - 100 * global_[t] / N), t) for t in range(1, 33))[:3]
L.append('- **Guanyen pes**: %s' % ' \u00b7 '.join('**T%d** %s (+%.1f pt)' % (t, noms.get(t, ''), d) for d, t in pujen))
L.append('- **Perden pes**: %s' % ' \u00b7 '.join('**T%d** %s (%.1f pt)' % (t, noms.get(t, ''), d) for d, t in baixen))
L.append('')
L.append('> \u26a0\ufe0f Inclou el **2025**, que \u00e9s el *hold-out cec*. Si el vols excloure, les 3 \u00faltimes')
L.append('> convocat\u00f2ries **de contingut** s\u00f3n 2021 \u00b7 2023 \u00b7 2024.')
L.append('')

# ─────────── Anàlisi per a la propera convocatòria ───────────
GRUPS = [
    ('Ci\u00e8ncies base', [8, 11, 12, 17]),
    ('Foc i extinci\u00f3', [9, 10, 22]),
    ('Electricitat i gas', [13, 26, 27, 28]),
    ('Legals + organitzaci\u00f3', [1, 2, 3, 4, 5, 6, 7, 32]),
    ('Motors i vehicles', [18, 19, 20]),
    ('Sanitari', [15, 23]),
    ('Construcci\u00f3', [24, 25]),
    ('Risc qu\u00edmic', [21]),
    ('Geografia i cartografia', [29, 30, 31]),
    ('Vegetaci\u00f3 i meteo', [14, 16]),
]
tot3 = {t: sum(per_conv[c][t] for c in ULT3) for t in range(1, 33)}
estables = [t for t in range(1, 33) if all(per_conv[c][t] >= 3 for c in ULT3)]
cob_est = sum(tot3[t] for t in estables)
cua = sorted([(tot3[t], t) for t in range(1, 33) if tot3[t] / 3 <= 2])
cob_cua = sum(n for n, _ in cua)
ordenat = sorted(tot3.items(), key=lambda x: (-x[1], x[0]))
acum, top10 = 0, 0
for t, n in ordenat:
    acum += n
    top10 += 1
    if acum >= NR / 2:
        break

L.append('---')
L.append('')
L.append('## \U0001f3af Per a qui es presenta a la convocat\u00f2ria de 2026')
L.append('')
L.append('> **La conclusi\u00f3 en una frase:** hi ha **%d temes estables** que surten sempre i cobreixen' % len(estables))
L.append('> el **%.0f%%** de l\'examen; els altres %d nom\u00e9s en valen el %.0f%%.' % (
    100 * cob_est / NR, 32 - len(estables), 100 * (NR - cob_est) / NR))
L.append('')
L.append('Tot el que segueix es calcula sobre les **3 \u00faltimes convocat\u00f2ries** (%s, %d preguntes),' % (
    ' \u00b7 '.join(ETIQ[c].replace('*', '') for c in ULT3), NR))
L.append('no sobre les 6: el temari de l\'examen ha canviat i les convocat\u00f2ries velles enganyen.')
L.append('')

L.append('### 1. Els %d temes que **mai fallen**' % len(estables))
L.append('')
L.append('Tenen **\u2265 3 preguntes a cadascuna** de les 3 \u00faltimes convocat\u00f2ries. No s\u00f3n una aposta:')
L.append('s\u00f3n el terra de l\'examen.')
L.append('')
L.append('| Tema | Nom | %s | Mitjana | Rang |' % ' | '.join(ETIQ[c].replace('*', '') for c in ULT3))
L.append('|:---:|---|' + '---:|' * len(ULT3) + '---:|:---:|')
for t in sorted(estables, key=lambda t: -tot3[t]):
    v = [per_conv[c][t] for c in ULT3]
    L.append('| **T%d** | %s | %s | **%.1f** | %d\u2013%d |' % (
        t, noms.get(t, '?'), ' | '.join(str(x) for x in v), sum(v) / 3, min(v), max(v)))
L.append('')
L.append('**Cobreixen %d de %d preguntes = %.0f%%.** Amb els **%d temes m\u00e9s preguntats** ja tens la **meitat**.' % (
    cob_est, NR, 100 * cob_est / NR, top10))
L.append('')

L.append('### 2. On \u00e9s realment el pes: per fam\u00edlies')
L.append('')
L.append('| Fam\u00edlia | Temes | Preg. | % | Per examen |')
L.append('|---|---|---:|---:|---:|')
for nom, ts in sorted(GRUPS, key=lambda g: -sum(tot3[t] for t in g[1])):
    n = sum(tot3[t] for t in ts)
    L.append('| **%s** | %s | %d | %.1f%% | %.1f |' % (
        nom, ', '.join('T%d' % t for t in ts), n, 100 * n / NR, n / 3))
L.append('')
c3 = sorted(GRUPS, key=lambda g: -sum(tot3[t] for t in g[1]))[:3]
n3 = sum(sum(tot3[t] for t in g[1]) for g in c3)
L.append('- **%s** sumen el **%.0f%%** de l\'examen amb nom\u00e9s %d temes.' % (
    ', '.join(g[0] for g in c3), 100 * n3 / NR, sum(len(g[1]) for g in c3)))
leg = [g for g in GRUPS if g[0].startswith('Legals')][0]
nleg = sum(tot3[t] for t in leg[1])
L.append('- \u26a0\ufe0f **Els 8 temes legals** (T1\u2013T7, T32) s\u00f3n molt volum d\'estudi i valen nom\u00e9s el **%.0f%%** (%.1f preg./examen).' % (
    100 * nleg / NR, nleg / 3))
L.append('  No s\u00f3n prescindibles, per\u00f2 **no compensen** com a prioritat: s\u00f3n memor\u00edstics i cauen pocs punts.')
L.append('')

L.append('### 3. La cua llarga: %d temes, %.0f%% de l\'examen' % (len(cua), 100 * cob_cua / NR))
L.append('')
L.append('Amb **\u2264 2 preguntes de mitjana**: ' + ' \u00b7 '.join('**T%d** (%.1f)' % (t, n / 3) for n, t in cua))
L.append('')
L.append('S\u00f3n l\'\u00faltim lloc on invertir temps. Per\u00f2 **cap tema val zero**: els 32 han sortit alguna vegada.')
L.append('')

L.append('### 4. Qu\u00e8 vigilar')
L.append('')
baixa = [t for t in range(1, 33) if (v := [per_conv[c][t] for c in ULT3]) and v[0] > v[1] > v[2]]
puja  = [t for t in range(1, 33) if (v := [per_conv[c][t] for c in ULT3]) and v[0] < v[1] < v[2]]
osc   = [t for t in range(1, 33)
         if (v := [per_conv[c][t] for c in ULT3]) and max(v) - min(v) >= 3 and t not in baixa and t not in puja]
if baixa:
    L.append('**Tend\u00e8ncia a la baixa** (cauen les 3 convocat\u00f2ries seguides):')
    for t in sorted(baixa, key=lambda t: -tot3[t]):
        v = [per_conv[c][t] for c in ULT3]
        L.append('- **T%d** %s: %s. No \u00e9s soroll, \u00e9s una caiguda sostinguda.' % (
            t, noms.get(t, ''), ' \u2192 '.join(str(x) for x in v)))
    L.append('')
if puja:
    L.append('**Tend\u00e8ncia a l\'al\u00e7a** (pugen les 3 seguides):')
    for t in sorted(puja, key=lambda t: -tot3[t]):
        v = [per_conv[c][t] for c in ULT3]
        L.append('- **T%d** %s: %s.' % (t, noms.get(t, ''), ' \u2192 '.join(str(x) for x in v)))
    L.append('')
if osc:
    L.append('**Volatilitat sense direcci\u00f3** (rang \u2265 3, per\u00f2 sense tend\u00e8ncia \u2014 aix\u00f2 s\u00ed \u00e9s soroll):')
    for t in sorted(osc, key=lambda t: -tot3[t]):
        v = [per_conv[c][t] for c in ULT3]
        L.append('- **T%d** %s: %s. Mitjana %.1f, per\u00f2 pot ser %d o %d.' % (
            t, noms.get(t, ''), ' \u2192 '.join(str(x) for x in v), sum(v) / 3, min(v), max(v)))
    L.append('')
L.append('> Amb **3 punts de dades** no es pot distingir una tend\u00e8ncia real d\'una coincid\u00e8ncia.')
L.append('> Tracta-ho com un **avis de vigil\u00e0ncia**, no com una prediccio.')
L.append('')
L.append('> \u26a0\ufe0f **Tres advert\u00e8ncies honestes.**')
L.append('> 1. Aix\u00f2 descriu **el que va caure**, no el que caur\u00e0. Les **bases oficials de 2026** manen;')
L.append('>    si canvia el temari, aquestes taules queden obsoletes.')
L.append('> 2. Els comptatges inclouen les **anul\u00b7lades** i les **de reserva** (decisi\u00f3 `V-10a`), o sigui')
L.append('>    sobre conjunts de **105**, no de les 95 regulars. Serveixen per **ordenar**, no com a')
L.append('>    n\u00famero exacte de preguntes que et cauran.')
L.append('> 3. **T19** apareix baix i tard per un artefacte nostre: fins al 2023 les seves preguntes es')
L.append('>    classificaven a T12. El seu pes real dels primers anys \u00e9s desconegut.')
L.append('')

L.append('---')
L.append('')
L.append('## Per convocat\u00f2ria')
L.append('')
L.append('Cada taula, ordenada de m\u00e9s a menys preguntat. 105 preguntes per convocat\u00f2ria.')
L.append('')

for c in CONVOS:
    cnt = per_conv[c]
    extra = '  *(hold-out cec)*' if c == '81/25' else ''
    L.append('### %s \u2014 `%s`%s' % (ETIQ[c].replace('*', ''), c, extra))
    L.append('')
    L.append('| # | Tema | Nom | Preg. | % |')
    L.append('|---:|:---:|---|---:|---:|')
    for i, (t, n) in enumerate(sorted(cnt.items(), key=lambda x: (-x[1], x[0])), 1):
        L.append('| %d | **T%d** | %s | %d | %.1f%% |' % (i, t, noms.get(t, '?'), n, 100 * n / 105))
    absents = [t for t in range(1, 33) if not cnt[t]]
    L.append('')
    L.append('**Temes sense cap pregunta** (%d): %s' % (len(absents), ', '.join('T%d' % t for t in absents) or '\u2014'))
    L.append('')

L.append('---')
L.append('')
L.append('## Com es regenera')
L.append('')
L.append('Aquest document \u00e9s **derivat**: no s\'edita a m\u00e0. Si canvia la classificaci\u00f3 d\'alguna')
L.append('pregunta, es torna a generar comptant `tema_sugerido` sobre els dos fitxers de dades.')
L.append('La classificaci\u00f3 \u00e9s a [[VALIDACIO_CLASSIFICACIO]]; les fronteres, a [[01_Temario/_Fronteres|_Fronteres]].')

(BASE / 'ESTADISTICAS.md').write_text('\n'.join(L) + '\n')
print('ESTADISTICAS.md: %d linies - %d preguntes' % (len(L), N))
