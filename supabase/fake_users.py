"""
100 usuaris INVENTATS per provar el Rànquing (Pau, 27/11/2026).

  python3 supabase/fake_users.py crear      # crea (o actualitza) els 100 + 2 Parcs i 4 Torns de prova
  python3 supabase/fake_users.py esborrar   # ho esborra TOT: Torns de prova i usuaris

Tots tenen el correu fakeNNN@oponex.test: així s'esborren sense tocar ningú real.
Fa servir la service_role de supabase/.env (mai a l'app). Valors fixos (seed): tornar a
executar `crear` dona les mateixes notes. Calibrat perquè Pau (Valde, 9,17, Resta) quedi
a la MEITAT del rànquing de Resta dels últims 2 mesos.
"""
import json, random, string, sys, urllib.request, urllib.error
from pathlib import Path

ROOT = Path(__file__).resolve().parent
cfg = dict(l.split('=', 1) for l in (ROOT / '.env').read_text().splitlines() if '=' in l and not l.startswith('#'))
URL = cfg['SUPABASE_URL'].strip().rstrip('/'); SK = cfg['SUPABASE_SERVICE_ROLE_KEY'].strip()

def req(method, path, body=None, extra=None):
    h = {'apikey': SK, 'Authorization': f'Bearer {SK}', 'Content-Type': 'application/json'}
    if extra: h.update(extra)
    r = urllib.request.Request(URL + path, data=json.dumps(body).encode() if body is not None else None, method=method, headers=h)
    try:
        with urllib.request.urlopen(r) as resp:
            t = resp.read().decode(); return resp.status, (json.loads(t) if t else None)
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()[:300]

DOMAIN = '@oponex.test'
def fake_users():
    out, page = {}, 1
    while True:
        st, r = req('GET', f'/auth/v1/admin/users?per_page=1000&page={page}')
        us = r['users'] if st == 200 else []
        for u in us:
            if (u.get('email') or '').startswith('fake') and u['email'].endswith(DOMAIN): out[u['email']] = u['id']
        if len(us) < 1000: return out
        page += 1

# Barems (segons màxims per a 10, 9,5, 9… de cada prova), copiats de src/features/fit/types.ts
B = json.loads((ROOT / 'fake_barems.json').read_text())
KEYS = ['vegetacio', 'estructural', 'aquatic']

def sec_for(rnd, k, barem, m):
    t = B[k][barem]; i = round((10 - m) / 0.5)
    lo = t[i - 1] + 1 if i > 0 else t[0] - 18
    return rnd.randint(lo, t[i])

def mark_for(k, barem, total):
    for i, mx in enumerate(B[k][barem]):
        if total <= mx: return 10 - i * 0.5
    return 0

def marks(rnd, mu, sd=0.9):
    return [min(10, max(3, round(rnd.gauss(mu, sd) * 2) / 2)) for _ in KEYS]

NOMS_H = ['Marc', 'Pol', 'Jordi', 'Arnau', 'Oriol', 'Pau', 'Gerard', 'Albert', 'Xavi', 'Sergi', 'Roger', 'Biel', 'Eric', 'Adrià', 'Nil', 'Jan', 'Martí', 'Àlex', 'David', 'Joan']
NOMS_D = ['Laia', 'Marta', 'Júlia', 'Anna', 'Clara', 'Berta', 'Núria', 'Aina', 'Mireia', 'Paula', 'Carla', 'Ona']
COGN = ['Puig', 'Soler', 'Vila', 'Serra', 'Ferrer', 'Roca', 'Font', 'Pujol', 'Casals', 'Riera', 'Mas', 'Camps']
SUF = ['_fit', '_bcn', '_gi', '_run', '92', '97', '01', '_bomber', '_ok', '_tt', '_mtb', '_swim']

def build():
    rnd = random.Random(2611)
    PAU = 9.17
    people = []
    # Resta: 35 per sobre de Pau, 35 per sota (actius) + 8 que fa més de 2 mesos que no entrenen
    for grp in ['up'] * 35 + ['down'] * 35 + ['old'] * 8 + ['dona'] * 22:
        barem = 'dones' if grp == 'dona' else 'resta'
        while True:
            mu = {'up': 9.5, 'down': 8.0, 'old': 8.3, 'dona': 8.2}[grp]
            m = marks(rnd, mu, 0.7 if grp == 'up' else 1.1)
            n = round(sum(m) / 3, 2)
            if grp == 'up' and n <= PAU + 0.05: continue
            if grp == 'down' and n >= PAU - 0.05: continue
            break
        rec = [min(10, x + rnd.choice([0, 0, 0.5, 0.5, 1])) for x in m]
        people.append((grp, barem, m, rec))
    rnd.shuffle(people)
    mrnd = random.Random(99)   # a part: així els àlies no canvien entre execucions
    out = []
    for i, (grp, barem, m, rec) in enumerate(people, 1):
        dona = barem == 'dones'
        nom = rnd.choice(NOMS_D if dona else NOMS_H)
        alias = f'{nom.lower().replace("à", "a").replace("ú", "u")}{rnd.choice(SUF)}{i:02d}'
        secs = [sec_for(rnd, k, barem, x) for k, x in zip(KEYS, m)]
        rsecs = [min(s, sec_for(rnd, k, barem, x)) for k, x, s in zip(KEYS, rec, secs)]
        # Millor temps de cada mes (slider 1–6): la marca dels 2 mesos cau al mes 0 o 1; abans, una
        # mica pitjor (o res). Els «old» no tenen res als 2 últims mesos
        monthly = {}
        for k, sec in zip(KEYS, secs):
            hit = mrnd.choice([0, 1])
            row = []
            for m_ in range(6):   # (no `i`: és l'índex de la persona)
                if grp == 'old' and m_ < 2: row.append(None); continue
                if grp != 'old' and m_ == hit: row.append(sec); continue
                if mrnd.random() < 0.3: row.append(None); continue
                row.append(sec + mrnd.randint(1 if m_ < 2 else -4, 6 + 5 * m_))
            if grp == 'old' and all(v is None for v in row): row[2] = sec
            monthly[k] = row
        rsecs = [min([r] + [v for v in monthly[k] if v is not None]) for k, r in zip(KEYS, rsecs)]
        rec = [mark_for(k, barem, r) for k, r in zip(KEYS, rsecs)]
        summ = {'barem': barem, 'monthly': monthly}
        if grp != 'old':
            summ.update({'nota': round(sum(m) / 3, 2), **dict(zip(KEYS, m)), **{f'{k}_sec': s for k, s in zip(KEYS, secs)}})
        else:
            summ.update({'nota': None, **{k: None for k in KEYS}, **{f'{k}_sec': None for k in KEYS}})
        summ.update({'rec_nota': round(sum(rec) / 3, 2), **{f'rec_{k}': x for k, x in zip(KEYS, rec)}, **{f'rec_{k}_sec': s for k, s in zip(KEYS, rsecs)}})
        out.append({'email': f'fake{i:03d}{DOMAIN}', 'alias': alias, 'nom': nom, 'cognoms': f'{rnd.choice(COGN)} (prova)',
                    'genere': 'M' if dona else 'H', 'edat': rnd.randint(20, 36), 'summary': summ})
    return out

# Torns de prova en 2 Parcs INVENTATS (no a La Guarida: allà només hi ha els Torns de Pau)
GYMS  = {'montjuic': ('CrossFit Montjuïc', 'Barcelona'), 'garrotxa': ('Box Garrotxa', 'Olot')}
TORNS = [('Nit', 'montjuic', 20), ('Caps de setmana', 'montjuic', 12), ('Matinada', 'garrotxa', 15), ('Pista', 'garrotxa', 15)]

def crear():
    people = build()
    have = fake_users()
    st, probe = req('GET', '/rest/v1/fit_summary?select=rec_nota&limit=1')
    has_rec = st == 200
    if not has_rec: print('⚠️  Falta el SQL 23: es creen sense rècord (torna a executar `crear` després)')
    # Àlies temporals primer: si els àlies han canviat, evita xocs amb el d'un altre fake
    for e, uid in have.items():
        req('PATCH', f'/rest/v1/profiles?id=eq.{uid}', {'alias': 'tmp_' + e.split('@')[0]})
    ids = []
    for p in people:
        uid = have.get(p['email'])
        if not uid:
            pw = ''.join(random.choices(string.ascii_letters + string.digits, k=24))
            st, u = req('POST', '/auth/v1/admin/users', {'email': p['email'], 'password': pw, 'email_confirm': True, 'user_metadata': {'alias': p['alias']}})
            if st >= 300: sys.exit(f'crear {p["email"]}: {st} {u}')
            uid = u['id']
        st, r = req('POST', '/rest/v1/profiles?on_conflict=id', {'id': uid, 'user_id': uid, 'alias': p['alias'], 'nom': p['nom'], 'cognoms': p['cognoms'],
            'oposicio': 'bombers_gene', 'genere': p['genere'], 'edat': p['edat'], 'objectiu_estudi': 10, 'objectiu_fit': 4, 'oposicions_fetes': 0},
            extra={'Prefer': 'resolution=merge-duplicates'})
        if st >= 300: sys.exit(f'perfil {p["email"]}: {st} {r}')
        summ = {k: v for k, v in p['summary'].items() if has_rec or not (k.startswith('rec_') or k == 'monthly')}
        st, r = req('POST', '/rest/v1/fit_summary?on_conflict=user_id', {'user_id': uid, **summ}, extra={'Prefer': 'resolution=merge-duplicates'})
        if st >= 300: sys.exit(f'resum {p["email"]}: {st} {r}')
        ids.append(uid)
    print(f'{len(ids)} usuaris de prova a punt')
    req('DELETE', '/rest/v1/guardies?created_by=in.(' + ','.join(ids) + ')')
    st, mine = req('GET', '/rest/v1/gyms?select=id,name&created_by=in.(' + ','.join(ids) + ')')
    gym_ids = {}
    for key, (gname, town) in GYMS.items():
        g = next((x for x in mine if x['name'] == gname), None)
        if not g:
            st, r = req('POST', '/rest/v1/gyms', {'name': gname, 'town': town, 'created_by': ids[0]}, extra={'Prefer': 'return=representation'})
            if st >= 300: sys.exit(f'gimnàs {gname}: {st} {r}')
            g = r[0]
        gym_ids[key] = g
    i, rnd = 0, random.Random(7)
    for k, (name, where, n) in enumerate(TORNS):
        gym = gym_ids[where]
        members = ids[i:i + n]; i += n
        code = ''.join(rnd.choices('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', k=6))
        st, g = req('POST', '/rest/v1/guardies', {'name': name, 'code': code, 'gym_id': gym['id'], 'created_by': members[0]}, extra={'Prefer': 'return=representation'})
        if st >= 300: sys.exit(f'torn {name}: {st} {g}')
        gid = g[0]['id']
        # (un trigger ja hi posa qui el crea com a admin: upsert)
        st, r = req('POST', '/rest/v1/guardia_members?on_conflict=guardia_id,user_id', [{'guardia_id': gid, 'user_id': u, 'role': 'admin' if j == 0 else 'member'} for j, u in enumerate(members)],
                    extra={'Prefer': 'resolution=merge-duplicates'})
        if st >= 300: sys.exit(f'membres {name}: {st} {r}')
        print(f'Torn «{name}» a {gym["name"]}: {n} membres')

def esborrar():
    have = fake_users()
    if not have: print('No hi ha cap usuari de prova'); return
    ids = list(have.values())
    for c in range(0, len(ids), 50):
        req('DELETE', '/rest/v1/guardies?created_by=in.(' + ','.join(ids[c:c + 50]) + ')')
        req('DELETE', '/rest/v1/gyms?created_by=in.(' + ','.join(ids[c:c + 50]) + ')')
    for e, uid in have.items():
        st, r = req('DELETE', f'/auth/v1/admin/users/{uid}')
        if st >= 300: print('no s\'ha pogut esborrar', e, st, r)
    print(f'Esborrats {len(have)} usuaris de prova, els seus Torns i els seus Parcs')

if __name__ == '__main__':
    {'crear': crear, 'esborrar': esborrar}.get(sys.argv[1] if len(sys.argv) > 1 else '', lambda: print(__doc__))()
