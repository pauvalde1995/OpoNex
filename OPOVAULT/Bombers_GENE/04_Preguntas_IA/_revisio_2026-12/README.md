# Revisió del banc (feedback d'en Ferran) — com continuar

**Lots 1–7 FETS (08–09/12/2026): els 34 temes revisats.** Queda només «Quan tot estigui fet» (a baix).

## Pas a pas
1. **Reetiquetar** els fitxers del lot (abans de llançar agents; no ho facis dues vegades — si el fitxer ja té «REESCRIURE», salta'l):
   ```python
   import re,glob
   m={'⚫ Molt difícil':'🔴 Avançat','🔴 Avançat':'🟡 Mitjà','🟡 Mitjà':'🟢 Bàsic','🟢 Bàsic':'⚪ REESCRIURE'}
   for p in ['P33','P34']:
       f=glob.glob(p+'_*.md')[0]; s=open(f).read()
       if 'REESCRIURE' in s: continue
       s=re.sub(r'^(\*\*P\d+-[A-Z0-9]+-\d+ · )(⚫ Molt difícil|🔴 Avançat|🟡 Mitjà|🟢 Bàsic)\*\*',lambda x:x.group(1)+m[x.group(2)]+'**',s,flags=re.M)
       open(f,'w').write(s)
   ```
2. **Agents** (un per tema, en segon pla). Prompt curt: «Llegeix i segueix al peu de la lletra les instruccions de `<aquesta carpeta>/PROMPT….md`, substituint {TFILE}=Tnn_….md · {PFILE}=Pnn_….md · {PNUM}=Pnn».
   - T33, T34: `PROMPT.md` amb **model opus**; després `PROMPT_REVISOR.md` amb **model sonnet**.
   - T01–T07: només `PROMPT_LEGAL.md` amb **model sonnet** (una passada). Text literal de la llei.
   - Si el límit d'ús talla un agent: quan es restableixi, `SendMessage` a l'agent perquè continuï (no en llancis un de nou).
3. **Verificar**: `python3 verifica_banc.py Pnn_….md` → ✅ i cap «REESCRIURE».
4. **PDF per a en Ferran**: el backup és git HEAD:
   ```bash
   B=$(mktemp -d); for f in P33 P34; do p=$(ls OPOVAULT/Bombers_GENE/04_Preguntas_IA/${f}_*.md); git show HEAD:$p > $B/$(basename $p); done
   LOT="Lot 6" python3 OPOVAULT/Bombers_GENE/04_Preguntas_IA/_revisio_2026-12/mostra.py "$PWD/Simulacres/2026-12-08/Revisio_Lot6_Mostra_Ferran.pdf" $B P33,P34
   ```
   (afegeix els noms dels temes nous al dict `NOM` de `mostra.py`).
5. **bank.json**: `cd Simulacres/2026-11-20/_font && python3 parse.py bank.json`.
6. **Errades**: afegeix les «Errors al temari» dels informes a `01_Temario/_Errates_Revisio_2026-12.md`.

## Quan tot estigui fet
- ✅ Passada global de llargades (09/12): els 34 fitxers entre 20 i 25 % (`llarg.py`, `PROMPT_LLARGADES.md`).
- ✅ `gen.py`: `DIF_2026_12` (20 % 🟡 · 50 % 🔴 · 30 % ⚫) i entrada `S5` (exclou S1–S4); falta triar la llavor que equilibri les lletres.
- Pau executa `! cd supabase && python3 etl_preguntes.py` (l'auto mode bloqueja la pujada).
- Pau decideix: errades del temari, motlle C/I alt a P16/P26 (lot 1), commit.

## Passada «tribunal impugnador» (09–10/12/2026) — ✅ FETA als 34 temes
- Prompt: `PROMPT_IMPUGNADOR.md`; un informe per tema (`Impugnador_Pnn.md`). Model Opus, **3 agents alhora com a màxim** (més esgota el límit de 5 h).
- P30 i P32: l'agent es va aturar abans d'escriure l'informe. Els canvis són al fitxer i la línia ⚖️ els compta.
- Lleis comprovades el 10/12: LPRL art. 30.5 (25 treballadors amb un sol centre → T03 posat al dia), DL 1/1997 arts. 45 i 121 (bé), Llei 1/1998 (sense canvis des del 2017), Llei 19/2020 i Llei 17/2015 (modificades per les lleis 11/2026 i 15/2026 → T04/P04 posats al dia, `T04_Lleis_2026.md`).
- Decisions pendents de Pau: `DECISIONS_PAU_10-12.md`.
- bank.json regenerat el 10/12 (3.378). Del S5 hi ha 3 preguntes amb un retoc de format (P09-VEC-11, P08-AGE-14, P16-HIM-06); cap clau ha canviat.
- Falta: Pau executa els ETL (`etl_preguntes.py` i `etl_temari.py`) i fa el commit.
