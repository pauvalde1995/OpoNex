"""
Compte de prova per als REVISORS de Google Play / App Store (18/12/2026).

  python3 supabase/compte_revisio.py crear     # crea (o refà) el compte i les dades de mostra
  python3 supabase/compte_revisio.py esborrar  # l'esborra

Google i Apple rebutgen l'app si no poden entrar: cal donar-los un correu i una
contrasenya (Play Console → Contingut de l'app → Accés a l'app).

- Correu: revisio@opovers.com (ja confirmat: no cal rebre cap correu per entrar).
  Per recuperar la contrasenya des de l'app, cal la regla `revisio` a l'Email Routing.
- Contrasenya: es genera la primera vegada i es desa a supabase/.env.revisio (fora del git).
- Dades de mostra: NOMÉS hores d'estudi de les 3 últimes setmanes. Cap marca física,
  perquè el compte no surti als rànquings dels usuaris reals.

Fa servir la service_role de supabase/.env (mai a l'app).
"""
import json, random, string, sys, urllib.request, urllib.error
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent
cfg = dict(l.split('=', 1) for l in (ROOT / '.env').read_text().splitlines() if '=' in l and not l.startswith('#'))
URL = cfg['SUPABASE_URL'].strip().rstrip('/'); SK = cfg['SUPABASE_SERVICE_ROLE_KEY'].strip()

EMAIL = 'revisio@opovers.com'
ALIAS = 'revisio'
SECRET = ROOT / '.env.revisio'

def req(method, path, body=None, extra=None):
    h = {'apikey': SK, 'Authorization': f'Bearer {SK}', 'Content-Type': 'application/json'}
    if extra: h.update(extra)
    r = urllib.request.Request(URL + path, data=json.dumps(body).encode() if body is not None else None, method=method, headers=h)
    try:
        with urllib.request.urlopen(r) as resp:
            t = resp.read().decode(); return resp.status, (json.loads(t) if t else None)
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()[:300]

def find_user():
    page = 1
    while True:
        st, r = req('GET', f'/auth/v1/admin/users?per_page=1000&page={page}')
        us = r['users'] if st == 200 else []
        for u in us:
            if (u.get('email') or '').lower() == EMAIL: return u['id']
        if len(us) < 1000: return None
        page += 1

def password():
    if SECRET.exists():
        for l in SECRET.read_text().splitlines():
            if l.startswith('REVISIO_PASSWORD='): return l.split('=', 1)[1].strip()
    # Llegible per dictar-la: sense caràcters ambigus
    pw = 'Opovers-' + ''.join(random.SystemRandom().choices('abcdefghjkmnpqrstuvwxyz23456789', k=10))
    SECRET.write_text(f'REVISIO_EMAIL={EMAIL}\nREVISIO_PASSWORD={pw}\n')
    return pw

def hours_log():
    rnd = random.Random(18)
    today = date.today()
    out = []
    for d in range(21, 0, -1):
        day = today - timedelta(days=d)
        if rnd.random() < 0.25: continue                     # algun dia sense estudiar
        for _ in range(rnd.choice([1, 1, 2])):
            out.append({'id': f'rev-{day.isoformat()}-{len(out)}', 'date': day.isoformat(),
                        'hours': rnd.choice([0.5, 1, 1, 1.5, 2]),
                        'source': rnd.choice(['crono', 'pomodoro', 'timer', 'manual']),
                        'tema': rnd.randint(1, 34)})
    return out

def crear():
    pw = password()
    uid = find_user()
    if not uid:
        st, u = req('POST', '/auth/v1/admin/users', {'email': EMAIL, 'password': pw, 'email_confirm': True, 'user_metadata': {'alias': ALIAS}})
        if st >= 300: sys.exit(f'crear: {st} {u}')
        uid = u['id']
    else:
        st, u = req('PUT', f'/auth/v1/admin/users/{uid}', {'password': pw, 'email_confirm': True})
        if st >= 300: sys.exit(f'contrasenya: {st} {u}')
    st, r = req('POST', '/rest/v1/profiles?on_conflict=id', {'id': uid, 'user_id': uid, 'alias': ALIAS, 'nom': 'Revisió', 'cognoms': 'Opovers',
        'oposicio': 'bombers_gene', 'genere': 'H', 'edat': 30, 'objectiu_estudi': 15, 'objectiu_fit': 3, 'oposicions_fetes': 0},
        extra={'Prefer': 'resolution=merge-duplicates'})
    if st >= 300: sys.exit(f'perfil: {st} {r}')
    now = datetime.now(timezone.utc).isoformat()
    rows = [
        {'user_id': uid, 'key': 'study:hoursLog', 'value': json.dumps(hours_log()), 'updated_at': now},
        {'user_id': uid, 'key': 'study:goalHours', 'value': json.dumps(15), 'updated_at': now},
        {'user_id': uid, 'key': 'fit:barem', 'value': json.dumps('resta'), 'updated_at': now},
    ]
    st, r = req('POST', '/rest/v1/user_data?on_conflict=user_id,key', rows, extra={'Prefer': 'resolution=merge-duplicates'})
    if st >= 300: sys.exit(f'dades: {st} {r}')
    print(f'Compte a punt: {EMAIL} (contrasenya a {SECRET.name})')

def esborrar():
    uid = find_user()
    if not uid: print('No hi ha compte de revisió'); return
    st, r = req('DELETE', f'/auth/v1/admin/users/{uid}')
    print('Esborrat' if st < 300 else f'No s\'ha pogut esborrar: {st} {r}')

if __name__ == '__main__':
    {'crear': crear, 'esborrar': esborrar}.get(sys.argv[1] if len(sys.argv) > 1 else '', lambda: sys.exit(__doc__))()
