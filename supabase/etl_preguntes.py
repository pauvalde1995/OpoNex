#!/usr/bin/env python3
"""
ETL · banc de preguntes del vault → Supabase.

    python3 etl_preguntes.py --dry-run                  # parsea y valida, no escribe
    python3 etl_preguntes.py                            # sube (upsert por codi)
    python3 etl_preguntes.py --retire-missing           # sube + retira lo que ya
                                                        # no está en el vault
    python3 etl_preguntes.py --dry-run --retire-missing # enseña qué retiraría

Lee los 34 ficheros `04_Preguntas_IA/P*.md` y los sube a `questions` con
`status = 'validating'` — el estado que hace que se sirvan en la app sin
mentir diciendo que Pau ya las ha aprobado.

Idempotente: hace UPSERT por `codi`, así que reejecutarlo NO duplica ni pierde
el historial de respuestas de una pregunta ya servida.

🔴 Necesita `supabase/.env` con SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY. Esa
clave salta la RLS y por eso este script corre en local, nunca en la app.
"""
from __future__ import annotations  # el python del sistema es 3.8: sin esto,
                                    # las anotaciones `list[dict]` petan
import json
import re
import sys
import glob
import urllib.request
from pathlib import Path

VAULT = Path(__file__).resolve().parent.parent / 'OPOVAULT' / 'Bombers_GENE' / '04_Preguntas_IA'
BATCH = 200          # filas por petición; más grande da timeouts en PostgREST

# ── Parseo ──────────────────────────────────────────────────────────────────

Q_RE = re.compile(
    r"^\*\*(?P<codi>P\d{2}-[A-ZÀ-Ú]+-\d+)\s*·\s*(?P<dif>[^\*]+)\*\*\s*\n"
    r"(?P<enunciat>.+?)\n(?P<opcions>(?:- [A-D]\).*\n)+)"
    r"\s*\n?\*Solució:\*\s*\*\*(?P<sol>[A-D])\)\*\*\s*(?:—\s*)?(?P<expl>.*?)\s*$",
    re.M | re.S)

DIF = {'bàsic': 'basic', 'mitjà': 'mitja', 'avançat': 'avancat',
       # ⚫ (21/11/2026) — cal la migració 10_molt_dificil.sql abans de pujar-ho
       'molt difícil': 'molt_dificil'}

# ⚠️ La cita NO siempre es un §: 6 preguntas citan el anexo del manual
# ("Annex 1", "Annex 2 · §2.2"). El schema exige cita para origen='ia', así que
# se captura cualquier `*(…)*` final, no solo las numeradas.
CITA_RE = re.compile(r"\s*\*\(([^)]*)\)\*\s*$")


def bloc_of(tema: int) -> str:
    """Bloc oficial A–I. Los rangos del temari 2026 son contiguos, así que se
    deriva del número en vez de mantener una tabla que se desincronice."""
    for limit, letter in ((5, 'A'), (7, 'B'), (11, 'C'), (15, 'D'),
                          (20, 'E'), (23, 'F'), (27, 'G'), (29, 'H'), (34, 'I')):
        if tema <= limit:
            return letter
    raise ValueError(f'tema fuera de rango: {tema}')


def clean(s: str) -> str:
    """Markdown → texto plano. El vault resalta con **negrita**, `codi` y
    *cursiva* para leerse en Obsidian; en la app eso son símbolos sueltos."""
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", s)
    s = re.sub(r"(?<!\w)\*(.+?)\*(?!\w)", r"\1", s)
    return " ".join(s.replace('`', '').split())


def parse_file(path: str) -> list[dict]:
    txt = Path(path).read_text()
    tema = int(re.search(r"^tema:\s*(\d+)", txt, re.M).group(1))
    out = []
    # Cada pregunta acaba en su línea `> **PAU**`, que es el separador natural.
    for blk in re.split(r"\n> \*\*PAU\*\*[^\n]*\n", txt):
        m = Q_RE.search(blk)
        if not m:
            continue
        ops = re.findall(r"^- ([A-D])\)\s*(.+?)\s*$", m.group('opcions'), re.M)
        if len(ops) != 4:
            continue
        correcta = "ABCD".index(m.group('sol'))
        raw_expl = m.group('expl')
        cita_m = CITA_RE.search(raw_expl)
        expl = clean(CITA_RE.sub('', raw_expl))
        # Las explicaciones van tras "**C)** — " y por eso empiezan en minúscula.
        expl = expl[:1].upper() + expl[1:] if expl else expl

        out.append({
            'codi': m.group('codi'),
            'origen': 'ia',
            'tipus': 'test',
            'tema_numero': tema,
            'bloc': bloc_of(tema),
            'grup': None,
            'enunciat': clean(m.group('enunciat')),
            # El ORDEN es la letra: opcions[0]=A … [3]=D.
            'opcions': [{'text': clean(t), 'correcta': i == correcta}
                        for i, (_, t) in enumerate(ops)],
            'explicacio': expl,
            'cita_font': clean(cita_m.group(1)) if cita_m else None,
            'dificultat': next((v for k, v in DIF.items()
                                if k in m.group('dif').lower()), None),
            # 🔴 'validating', no 'approved': se sirven para que las validen,
            # no porque estén aprobadas.
            'status': 'validating',
            'estat_contingut': 'valida',
        })
    return out


# ── Vocabulari (PV/*.md, generats per gen_vocabulari.py) ────────────────────
# Pregunta = el terme; opcions = definicions. `grup` = el `###` del temari.
PV_RE = re.compile(
    r"^\*\*(?P<codi>PV\d{2}-[A-Z0-9-]+)\s*·\s*(?P<grup>[^\n]+?)\*\*\s*\n"
    r"\*\*(?P<terme>.+?)\*\*\s*\n(?P<opcions>(?:- [A-D]\).*\n)+)"
    r"\s*\n?\*Solució:\*\s*\*\*(?P<sol>[A-D])\)\*\*\s*(?:—\s*)?(?P<expl>.*?)\s*$",
    re.M | re.S)


def parse_pv(path: str) -> list[dict]:
    txt = Path(path).read_text()
    tema = int(re.search(r"^tema:\s*(\d+)", txt, re.M).group(1))
    out = []
    for blk in re.split(r"\n> \*\*PAU\*\*[^\n]*\n", txt):
        m = PV_RE.search(blk)
        if not m:
            continue
        ops = re.findall(r"^- ([A-D])\)\s*(.+?)\s*$", m.group('opcions'), re.M)
        if len(ops) != 4:
            continue
        correcta = "ABCD".index(m.group('sol'))
        cita_m = CITA_RE.search(m.group('expl'))
        out.append({
            'codi': m.group('codi'),
            'origen': 'glossari',
            'tipus': 'vocabulari',
            'tema_numero': tema,
            'bloc': bloc_of(tema),
            'grup': m.group('grup').strip(),
            'enunciat': clean(m.group('terme')),
            'opcions': [{'text': clean(t), 'correcta': i == correcta}
                        for i, (_, t) in enumerate(ops)],
            'explicacio': clean(CITA_RE.sub('', m.group('expl'))),
            'cita_font': clean(cita_m.group(1)) if cita_m else 'Vocabulari',
            'dificultat': None,
            'status': 'validating',
            'estat_contingut': 'valida',
        })
    return out


# ── Examen oficial (Pau, 30/11/2026) ────────────────────────────────────────
# Les preguntes REALS de les 6 convocatòries, del Banc 2026 (ja remapejades als 34 temes).
# Entren les `valida` i les `temari_obert` (confirmades dins pel veredicte de Pau). Fora:
#   · les 74 que el banc ja exclou (contingut fora del temari 2026, `EXCLOSES.md`)
#   · les 16 anul·lades pel tribunal (no tenen resposta) i les 4 de norma derogada
# `tipus = 'test'` però `origen = 'oficial'`: el test normal les filtra (`neq origen`),
# i només les serveix «Examen oficial», per `examen_origen`.
BANC = VAULT.parent / '02_Examenes' / 'Banc_2026' / 'banc_2026.json'

def parse_oficials() -> list[dict]:
    out = []
    for r in json.loads(BANC.read_text()):
        if r['estat_contingut'] not in ('valida', 'temari_obert') or not r['correcta']:
            continue
        correcta = 'ABCD'.index(r['correcta'])
        out.append({
            'codi': r['id'],
            'origen': 'oficial',
            'tipus': 'test',
            'tema_numero': r['tema'],
            'bloc': bloc_of(r['tema']),
            'grup': None,
            'enunciat': clean(r['enunciat']),
            'opcions': [{'text': clean(r['opcio_' + l]), 'correcta': i == correcta}
                        for i, l in enumerate('abcd')],
            'explicacio': None,
            'cita_font': None,
            'dificultat': None,
            'status': 'validating',
            'estat_contingut': 'valida',
            'anio': r['anio'],
            'examen_origen': r['examen'],
        })
    return out


# ── Validación previa (lo que el schema rechazaría) ─────────────────────────

def validate(rows: list[dict]) -> list[str]:
    errs, seen = [], set()
    for r in rows:
        c = r['codi']
        if c in seen:
            errs.append(f'{c}: codi duplicado')
        seen.add(c)
        if len(r['opcions']) != 4:
            errs.append(f'{c}: {len(r["opcions"])} opciones')
        if sum(o['correcta'] for o in r['opcions']) != 1:
            errs.append(f'{c}: no tiene exactamente una correcta')
        # constraint ia_requereix_cita_i_explicacio (les oficials no en tenen)
        if r['origen'] != 'oficial' and not r['cita_font']:
            errs.append(f'{c}: sin cita_font')
        if r['origen'] != 'oficial' and not r['explicacio']:
            errs.append(f'{c}: sin explicacio')
        if not 1 <= r['tema_numero'] <= 34:
            errs.append(f'{c}: tema {r["tema_numero"]} fuera de 1–34')
        if any(not o['text'] for o in r['opcions']):
            errs.append(f'{c}: alguna opción vacía')
    return errs


# ── Subida ──────────────────────────────────────────────────────────────────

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
    endpoint = f'{url}/rest/v1/questions?on_conflict=codi'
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


def retire_missing(url: str, key: str, codis_vault: set, dry: bool) -> None:
    """Marca como `rejected` lo que ya no está en el vault.

    🔴 Se RETIRA, no se borra. Dos razones:
      · Si la pregunta ya tiene respuestas, la clave foránea de `answers`
        bloquearía el DELETE — y está puesta a propósito.
      · Aunque no las tuviera, borrarla tiraría el feedback que justificaba
        retirarla, que es justo lo que queremos conservar.
    Solo toca las de origen 'ia' y 'glossari' (vocabulari): las oficiales no salen de estos .md y no le
    corresponde a este script opinar sobre ellas.
    """
    h = {'apikey': key, 'Authorization': f'Bearer {key}'}
    vivas, page = [], 1000
    for start in range(0, 100000, page):
        req = urllib.request.Request(
            f"{url}/rest/v1/questions?select=codi&origen=in.(ia,glossari)&status=neq.rejected",
            headers={**h, 'Range-Unit': 'items', 'Range': f'{start}-{start + page - 1}'})
        got = json.loads(urllib.request.urlopen(req).read().decode())
        vivas += [r['codi'] for r in got]
        if len(got) < page:
            break

    sobran = sorted(set(vivas) - codis_vault)
    if not sobran:
        print('✅ Nada que retirar: la BD y el vault coinciden.')
        return

    print(f'\n⚠️  {len(sobran)} preguntas están en la BD pero YA NO en el vault:')
    for c in sobran[:15]:
        print(f'    {c}')
    if len(sobran) > 15:
        print(f'    … y {len(sobran) - 15} más')

    if dry:
        print('(--dry-run: no se retira nada)')
        return

    # `in.(…)` en trozos: una URL con miles de códigos revienta el límite.
    for i in range(0, len(sobran), 100):
        lote = sobran[i:i + 100]
        req = urllib.request.Request(
            f"{url}/rest/v1/questions?codi=in.({','.join(lote)})",
            data=json.dumps({'status': 'rejected'}).encode(),
            headers={**h, 'Content-Type': 'application/json', 'Prefer': 'return=minimal'},
            method='PATCH')
        urllib.request.urlopen(req).read()
    print(f'✅ {len(sobran)} retiradas (status=rejected). Su historial se conserva.')


def main() -> None:
    dry = '--dry-run' in sys.argv
    retire = '--retire-missing' in sys.argv
    files = sorted(glob.glob(str(VAULT / 'P[0-9][0-9]_*.md')))  # no PLA_*.md
    if not files:
        sys.exit(f'🔴 No encuentro los .md en {VAULT}')

    rows: list[dict] = []
    for f in files:
        got = parse_file(f)
        rows += got
        print(f'  {Path(f).stem:<44} {len(got):4d}')

    # 🔴 Vocabulari: NOMÉS amb l'app que filtra `tipus = 'test'` ja publicada. Una app
    # vella (Netlify) no filtra i barrejaria els termes amb els tests normals.
    for f in sorted(glob.glob(str(VAULT / 'PV' / 'PV*.md'))):
        got = parse_pv(f)
        rows += got
        print(f'  {Path(f).stem:<44} {len(got):4d}')

    oficials = parse_oficials()
    print(f'  {"Banc 2026 (oficials)":<44} {len(oficials):4d}')
    print(f'\nTotal parseadas: {len(rows)} + {len(oficials)} oficials')
    errs = validate(rows) + validate(oficials)
    if errs:
        print(f'\n🔴 {len(errs)} problemas (el schema los rechazaría):')
        for e in errs[:25]:
            print('  ', e)
        sys.exit(1)
    print('✅ Validación en verde: todas pasan las restricciones del schema.')

    by_tema = {}
    for r in rows:
        by_tema[r['tema_numero']] = by_tema.get(r['tema_numero'], 0) + 1
    print(f'   {len(by_tema)}/34 temas · min {min(by_tema.values())} · max {max(by_tema.values())}')

    if dry and not retire:
        print('\n(--dry-run: no se ha escrito nada)')
        print(json.dumps(rows[0], ensure_ascii=False, indent=1)[:700])
        return

    url, key = load_env()

    if not dry:
        print(f'\nSubiendo a {url} …')
        upsert(url, key, rows)
        print(f'\n✅ {len(rows)} preguntas en `questions` con status=validating.')
        # A part: totes les files d'un lot han de tenir les mateixes claus (anio, examen_origen)
        upsert(url, key, oficials)
        print(f'✅ {len(oficials)} oficials (Examen oficial).')

    # Va DESPUÉS de subir: si fuera antes, una pregunta renombrada se retiraría
    # y se volvería a insertar en el mismo pase, perdiendo su historial.
    if retire:
        retire_missing(url, key, {r['codi'] for r in rows}, dry)


if __name__ == '__main__':
    main()
