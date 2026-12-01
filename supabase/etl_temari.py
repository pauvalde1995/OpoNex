#!/usr/bin/env python3
"""
ETL · temario del vault → Supabase (`temari_seccions`).

    python3 etl_temari.py --dry-run          # parsea y valida, no escribe
    python3 etl_temari.py                    # sube (upsert por tema+ordre)
    python3 etl_temari.py --tema 9            # solo un tema
    python3 etl_temari.py --dry-run --tema 9

Lee los 34 ficheros `01_Temario/T*.md` y los corta en SECCIONES por sus
encabezados numerados, para que la cita de una pregunta (`§2.5`) pueda abrir
el temario justo ahí.

Idempotente: upsert por `(tema, ordre)`. Reejecutarlo actualiza el texto y no
duplica nada.

🔴 Necesita `supabase/.env` con SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY. Esa
clave salta la RLS, y por eso este script corre en local y nunca en la app.
"""
from __future__ import annotations   # el python del sistema es 3.8
import json
import re
import sys
import glob
import urllib.request
import urllib.error
from pathlib import Path

VAULT = Path(__file__).resolve().parent.parent / 'OPOVAULT' / 'Bombers_GENE' / '01_Temario'
BATCH = 100          # las secciones son gordas: lotes más pequeños que en preguntas

# Secciones que NO se suben:
#   · Índex → la app ya navega por su cuenta; sería una lista de enlaces muertos.
#   · Preguntes de test → es un puntero al fichero P del vault, no contenido.
SKIP_TITLES = {'índex', 'index', 'preguntes de test'}

# 🔴 Se miran también los `#` de UN solo nivel: los cinco temas legales
# (T3–T7) están organizados por ley y ponen sus secciones de primer nivel como
# `# 1. Llei 31/1995…` en vez de `## 1.`. Con un `#{2,4}` se perdían enteras —
# 100 secciones entre los cinco — y su texto se caía por el desagüe.
HEADING_RE = re.compile(r'^(#{1,4})\s+(.+?)\s*$')
# "2.5. Conversió d'unitats" → numero 2.5 · titol "Conversió d'unitats"
NUMBERED_RE = re.compile(r'^(?P<num>\d+(?:\.\d+){0,2})\.?\s+(?P<titol>.+)$')


def parse_file(path: str) -> tuple[int, list[dict]]:
    """Devuelve (tema, secciones). Cada sección es una fila lista para subir."""
    raw = Path(path).read_text(encoding='utf-8')

    m = re.search(r'^tema:\s*(\d+)\s*$', raw, re.M)
    if not m:
        sys.exit(f'🔴 {Path(path).name}: el frontmatter no declara `tema:`')
    tema = int(m.group(1))

    lines = raw.splitlines()
    seccions: list[dict] = []
    current: dict | None = None
    body: list[str] = []

    def close() -> None:
        if current is not None:
            # El cuerpo se guarda tal cual (markdown), pero sin líneas en blanco
            # sobrantes al principio y al final: si no, la app pinta huecos.
            current['cos'] = '\n'.join(body).strip('\n')
            seccions.append(current)

    for line in lines:
        h = HEADING_RE.match(line)
        if not h:
            if current is not None:
                body.append(line)
            continue

        close()
        nivell = len(h.group(1))
        text = h.group(2).strip()

        if text.lower() in SKIP_TITLES:
            current, body = None, []
            continue

        num = NUMBERED_RE.match(text)

        # Un `#` sin número es el TÍTULO del documento ("# T3 · Prevenció…").
        # No es contenido: lo que lleva debajo es la leyenda de emojis del
        # vault, que en la app no significa nada.
        if not num and nivell == 1:
            current, body = None, []
            continue

        # ⚠️ El `nivell` sale del NÚMERO, no de cuántos `#` tiene el encabezado.
        # Los dos no coinciden en 5 de los 34 temas (T3–T7 van desplazados un
        # nivel), y lo que la app necesita es una jerarquía igual en todos:
        # `2` es una sección, `2.5` una subsección y `2.5.1` una sub-sub.
        # Además es la jerarquía que usan las citas, que es lo que se ancla.
        current = {
            'tema':   tema,
            'nivell': 1 + len(num.group('num').split('.')) if num else min(4, max(2, nivell)),
            'numero': num.group('num') if num else None,
            'titol':  num.group('titol').strip() if num else text,
        }
        body = []

    close()

    # El `ordre` se asigna AL FINAL y sobre la lista ya filtrada: así es
    # contiguo y no deja huecos donde se saltó una sección.
    for i, s in enumerate(seccions):
        s['ordre'] = i

    return tema, seccions


def validate(rows: list[dict]) -> list[str]:
    """Comprobaciones que tienen que pasar ANTES de escribir nada."""
    errs: list[str] = []
    by_tema: dict[int, list[dict]] = {}
    for r in rows:
        by_tema.setdefault(r['tema'], []).append(r)

    for tema, rs in sorted(by_tema.items()):
        nums = [r['numero'] for r in rs if r['numero']]
        # Un número repetido rompería el anclaje: la cita `§2.5` daría dos
        # destinos y la app elegiría uno en silencio.
        dup = {n for n in nums if nums.count(n) > 1}
        if dup:
            errs.append(f'T{tema}: números de sección repetidos → {sorted(dup)}')
        if not nums:
            errs.append(f'T{tema}: ninguna sección numerada (¿cambió el formato?)')
        # Una sección numerada sin texto NI hijas es sospechosa: significa que
        # el encabezado existe pero el cuerpo se perdió al parsear.
        nums_set = set(nums)
        for r in rs:
            if r['numero'] and not r['cos'].strip():
                fills = [n for n in nums_set
                         if n != r['numero'] and n.startswith(r['numero'] + '.')]
                if not fills:
                    errs.append(f"T{tema} §{r['numero']} ({r['titol']}): buida i sense subseccions")
        if len(rs) > 32767:
            errs.append(f'T{tema}: demasiadas secciones para un smallint')
    return errs


def load_env() -> tuple[str, str]:
    env = Path(__file__).resolve().parent / '.env'
    if not env.exists():
        sys.exit('🔴 Falta supabase/.env — cópialo de .env.example y rellénalo.')
    cfg = dict(
        line.split('=', 1) for line in env.read_text().splitlines()
        if '=' in line and not line.strip().startswith('#')
    )
    url = cfg.get('SUPABASE_URL', '').strip().rstrip('/')
    key = cfg.get('SUPABASE_SERVICE_ROLE_KEY', '').strip()
    if not url or not key or 'xxx' in key:
        sys.exit('🔴 supabase/.env sin rellenar.')
    return url, key


def upsert(url: str, key: str, rows: list[dict]) -> None:
    endpoint = f'{url}/rest/v1/temari_seccions?on_conflict=tema,ordre'
    for i in range(0, len(rows), BATCH):
        chunk = rows[i:i + BATCH]
        req = urllib.request.Request(
            endpoint,
            data=json.dumps(chunk, ensure_ascii=False).encode(),
            headers={
                'apikey': key,
                'Authorization': f'Bearer {key}',
                'Content-Type': 'application/json',
                # merge-duplicates = UPSERT. Sin esto, reejecutar da 409.
                'Prefer': 'resolution=merge-duplicates,return=minimal',
            },
            method='POST')
        try:
            urllib.request.urlopen(req).read()
        except urllib.error.HTTPError as e:
            sys.exit(f'🔴 HTTP {e.code} en el lote {i}-{i + len(chunk)}:\n{e.read().decode()[:800]}')
        print(f'  subidas {min(i + BATCH, len(rows))}/{len(rows)}')


def prune(url: str, key: str, tema: int, keep: int, dry: bool) -> None:
    """Borra las secciones sobrantes de un tema.

    Hace falta porque el upsert es por `(tema, ordre)`: si un tema ADELGAZA (se
    fusionan dos secciones), las filas con `ordre` alto se quedarían ahí como
    fantasmas y la app las pintaría al final del tema.
    """
    endpoint = f'{url}/rest/v1/temari_seccions?tema=eq.{tema}&ordre=gte.{keep}'
    if dry:
        print(f'  [dry] borraría las secciones de T{tema} con ordre >= {keep}')
        return
    req = urllib.request.Request(
        endpoint,
        headers={'apikey': key, 'Authorization': f'Bearer {key}',
                 'Prefer': 'return=minimal'},
        method='DELETE')
    try:
        urllib.request.urlopen(req).read()
    except urllib.error.HTTPError as e:
        sys.exit(f'🔴 HTTP {e.code} al podar T{tema}:\n{e.read().decode()[:400]}')


def main() -> None:
    dry = '--dry-run' in sys.argv
    only = None
    if '--tema' in sys.argv:
        only = int(sys.argv[sys.argv.index('--tema') + 1])

    files = sorted(glob.glob(str(VAULT / 'T*.md')))
    if not files:
        sys.exit(f'🔴 No hay ficheros de tema en {VAULT}')

    all_rows: list[dict] = []
    per_tema: dict[int, int] = {}
    for f in files:
        tema, rows = parse_file(f)
        if only is not None and tema != only:
            continue
        per_tema[tema] = len(rows)
        all_rows.extend(rows)
        numerades = sum(1 for r in rows if r['numero'])
        print(f'T{tema:<2} {Path(f).name:<46} {len(rows):>3} seccions '
              f'({numerades} numerades)')

    errs = validate(all_rows)
    if errs:
        print('\n🔴 No se sube nada — hay que arreglar esto primero:')
        for e in errs[:40]:
            print('  ·', e)
        sys.exit(1)

    chars = sum(len(r['cos']) for r in all_rows)
    print(f'\n✅ {len(all_rows)} seccions de {len(per_tema)} temes · '
          f'{chars / 1024:.0f} KB de text')

    if dry:
        print('(--dry-run: no se ha escrito nada)')
        return

    url, key = load_env()
    upsert(url, key, all_rows)
    for tema, n in sorted(per_tema.items()):
        prune(url, key, tema, n, dry=False)
    print('✅ temario subido')


if __name__ == '__main__':
    main()
