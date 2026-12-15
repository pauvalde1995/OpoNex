---
tags: [meta, preguntes]
description: Les regles per crear preguntes de test — font de veritat
---

# REGLES per crear preguntes

> **Font de veritat.** Tota pregunta nova d'aquesta carpeta segueix això. Si una regla
> s'incompleix, la pregunta no entra.
> Piloto de referència: [[P09_Fisica]] · banc oficial: [[../02_Examenes/Banc_2026/RESUM|Banc 2026]]

---

## 1. D'on surt el contingut

> 🔴 **El banc oficial NO és font de contingut.** Les 556 preguntes de
> [[../02_Examenes/Banc_2026/RESUM|Banc 2026]] serveixen **només com a model**: quin *tipus* de
> pregunta fa el tribunal, com redacta l'enunciat, com construeix els distractors i quina
> *dificultat* posa. **No se'n copia el contingut ni se'n reciclen preguntes.** El contingut surt
> sempre del temari.

1. **Només del temari propi** (`01_Temario/T<nn>_*.md`) i dels manuals oficials. Mai de memòria.
2. **Res que no sigui a les bases literals** de la Resolució ISP/2428/2026. Si el temari no ho
   cobreix, no es pregunta — encara que caigués en convocatòries antigues.
3. Cada pregunta **cita l'apartat** del temari d'on surt: `*(§2.5)*`.
4. 🔴 **Abans de tancar un tema, auditar la cobertura**: creuar els `§` citats al fitxer P amb els
   apartats que existeixen a la nota del temari. Cap apartat amb contingut propi pot quedar a zero.
   **Per què:** a P13 el fitxer estava sencer i quadrat (39 preguntes, reparto correcte) però tenia
   **buits sencers** — règim laminar/turbulent, les corbes característiques, els tipus de llances i
   les llances d'escuma. Un fitxer que quadra no vol dir un tema cobert. *(01/08/2026, +9 preguntes.)*

---

## 2. Com ha de ser la pregunta

### 2.0. 🔴 Format d'examen *(calibrat contra els exàmens reals 2019–2024, 511 preguntes)*

> **Regla de Pau (01/08/2026): les preguntes han de semblar preguntes d'examen, no exercicis de
> classe.** El que segueix surt de comptar com escriu el tribunal de debò.
> ⚠️ **L'`Examen-2025.md` està RESERVAT per validar el generador a cegues: no s'obre mai per generar.**

- **Etiquetes d'opció en MAJÚSCULA i amb punt final:** `A)` `B)` `C)` `D)`. Mai minúscules.
- **Els enunciats del tribunal segueixen quatre motlles.** Cal fer-los servir en aquesta proporció:

| Motlle | Pes real | Com és |
|---|---|---|
| **Pregunta directa** | ~60 % | `Quin dels següents…?` · `Quina és…?` · `Què indica…?` |
| **CORRECTA / INCORRECTA** | 🔴 **~15 %** | `Indica la resposta INCORRECTA pel que fa a…:` · `Assenyala la resposta CORRECTA respecte a…:` — les **4 opcions són afirmacions completes** i cal triar la certa o la falsa |
| **Citant la norma** | ~13 % | `Segons el REBT…` · `D'acord amb l'article 7 del Decret 276/2016…` · `Segons l'ADR…` |
| **Definició / concepte** | resta | `Què és…?` · `Com s'anomena…?` |

- 🔴 **El motlle CORRECTA/INCORRECTA és el que més faltava.** Quan l'enunciat acaba en `:` i les
  opcions són frases senceres, la pregunta ja no valida una dada solta sinó **quatre alhora**. És
  el format on el tribunal canvia **una sola paraula** per fabricar el distractor.
- **Opcions "totes/cap", amb la redacció literal del tribunal:** `Totes les respostes proposades
  són correctes.` · `Cap de les respostes proposades és correcta.` Existeixen, però **amb
  moderació**: al banc real són poc més del 2 %.
- **Els enunciats acaben en `?`** si són pregunta directa i en **`:`** si introdueixen afirmacions.
- ❌ **Res de casos pràctics narrats en 2a persona** (*"Estàs situat a…"*, *"Arribeu al lloc i…"*).
  Als exàmens 2019–2024 n'hi ha **zero**. Només apareixen al 2025 (reservat), i encara marginalment.

### 2.0.1. 🔴 Dues regles que s'han saltat soles a la 1a i a la 2a volta

- 🔴 **El repartiment de la lletra correcta es planifica ABANS i es verifica DESPRÉS.** A P08 la
  `b` i la `c` es van endur 28 de 37; a la **2a volta del T1 (19/09/2026)** va tornar a passar i
  pitjor: **B 21 · C 23 · A 1 · D 0** de 45. Amb el 98 % de les correctes a B o C, el banc és
  **explotable sense saber el tema**. Verificació d'un cop:
  `grep -ohE '^\*Solució:\* \*\*[A-D]' P*.md | sort | uniq -c`
  ⚠️ I **no val la rotació fixa** `A,B,C,D,A,B,C,D…`: és igual d'endevinable. Cal una seqüència
  desigual.
- 🔴 **L'explicació no cita mai la LLETRA d'una opció** («la A descriu una executiva», «per això
  la D és falsa»). Cita el **contingut**. Si l'explicació depèn de la lletra, reordenar les
  opcions —que és justament el que cal fer per equilibrar el repartiment— la deixa dient
  mentides. A la 2a volta del T1 n'hi havia 3 i es van reescriure abans de pujar.

### 2.0.2. 🔴 Cada explicació ha de justificar la resposta CORRECTA *(regla de Pau, 10/10/2026)*

> *«En todas las respuestas debería haber una explicación de la respuesta correcta.»*

La línia `*Solució:*` **no és un espai per a dades complementàries**: ha d'explicar **per què la
correcta ho és**. L'ordre és sempre el mateix:

1. **Primer, la justificació del correcte.** Si la resposta és una **xifra, una norma o un nom**,
   l'explicació l'ha de **tornar a enunciar**: qui llegeix només la solució ha de poder verificar
   la dada sense rellegir les opcions.
2. **Després**, el context, el matís o el parany.
3. **Al final**, els **distractors**, dient **què són** —mai la seva lletra (§2.0.1).

❌ **Malament** (explica els distractors i mai el correcte):
`*Solució:* **A)** — l'opció B) és el PAM i la C) el PBEM.`

✅ **Bé:**
`*Solució:* **A)** — el **PAG** és el Pla d'Actuació de Grup, i cada grup actuant ha de tenir el
seu. El **PAM** és el municipal per a un risc concret i el **PBEM**, el bàsic d'emergència.`

- ⚠️ **El cas més greu és la resposta numèrica sense la xifra a l'explicació**: una pregunta com
  «quina capacitat té una BUL?» amb una explicació que descriu la BUL però **no diu els
  1.000–1.650 litres** deixa l'opositor sense manera de comprovar res.
- Ho detecta `verifica_banc.py`, que marca `explicació que no justifica la correcta`. Compara els
  **termes en negreta** i les **xifres** de l'opció correcta amb l'explicació, a nivell de paraula.
  ⚠️ **Pot donar falsos positius** quan l'explicació **parafraseja** en comptes de repetir (un
  mecanisme explicat amb altres paraules): cal mirar-s'ho abans de reescriure. Ja no en dona en
  tres casos que abans sí: negretes amb **puntuació final**, fragments que comencen per **article**
  («el GNC») i opcions **meta** («Tots els anteriors», «La primera… la segona…»), que no descriuen
  contingut propi i per tant no es poden verificar per termes.
- 🔴 **Compte amb el reprocessament**: si s'afegeix la justificació en dues passades, l'explicació
  queda **duplicada**. Comprovació: buscar un prefix repetit al cos de cada `*Solució:*`.

### 2.0.3. 🔴 Registre tècnic i preguntes no impugnables *(feedback de Ferran al S4, 08/12/2026)*

> En Ferran, que domina el temari, va trobar el S4 **fàcil** i les explicacions **poc tècniques**.
> Les 7 regles següents surten de les preguntes que va marcar.

1. **Vocabulari tècnic del manual, mai col·loquial.** ❌ «arriba més lluny», «fa més volum», «tira
   més aigua». ✅ **abast de projecció**, **coeficient d'expansió**, **cabal**, **pressió en punta**,
   **reacció de la llança**, **càrrega de foc**. L'explicació ha de sonar com un **instructor de
   l'Escola**, no com un resum per a profans. *(P13-INS-09)*
2. **L'enunciat s'ha d'entendre sol.** Les preguntes surten **barrejades** (simulacres i app):
   ❌ «en aquest àmbit», «en aquest tema», «el mateix vehicle». ✅ Cal dir l'àmbit
   («en el **rescat en medi natural terrestre**») i repetir les dades. Revisió de 08/12: n'hi havia
   8. *(P31-SEG-06)*
3. **La resposta correcta ha de ser completa.** Si el manual descriu una tècnica amb **dos
   components** (remoure el material **i** aplicar aigua), l'opció no en pot donar només un: es
   pot impugnar per incompleta. *(P26-URB-05)*
4. **Seqüències i cadenes, completes segons la norma.** Si el REBT, l'ADR o un protocol hi posa
   un element que el manual omet (l'**IGM** a la centralització de comptadors), s'inclou i
   l'explicació diu **d'on surt** (R-DISCREPÀNCIA). *(P12-ENL-02)*
5. **Xifra amb dues versions = no es pregunta la xifra.** Si el manual dona dos valors per a la
   mateixa dada (murs de càrrega **30–60 cm** al §5.4.1 i **20–60 cm** al §4.2.1), es pregunta una
   altra cosa, i l'explicació avisa de la discrepància. *(P15-SIS-13)*
6. **Categoria abans que exemple.** Si el manual cita **un** cas d'una família, l'opció parla de
   la família amb l'exemple entre parèntesis: «**sals potàssiques** (p. ex. acetat potàssic)». Així
   no es pot impugnar per qui ha estudiat amb un altre manual. *(P23-AUTO-07)*
7. **Prova de l'impugnador.** Abans de donar una pregunta per bona: *si jo fos l'opositor que l'ha
   fallat, amb quin manual o norma la podria impugnar?* Si hi ha resposta, es reescriu.
8. **Es pregunta el CONTINGUT, mai la numeració** *(Pau, 14/12/2026)*. ❌ «les de les lletres a, c,
   e, j i k», «l'apartat 3 diu…», «la lletra d) és delegable», «quantes de les onze…». L'opositor
   no ha d'empollar en quina lletra o apartat va cada cosa: les opcions **diuen les competències**
   («elaborar el pla, mantenir el catàleg…»). L'article es pot citar a l'enunciat o a la solució
   com a font, però **no pot ser el que es pregunta**. *(P06-ALC-01, -02, -06 · P01-GEN-10)*

---

### 2.1. Contingut de la pregunta

- **4 opcions** (A–D), una sola correcta.
- **La correcta es reparteix** entre A/B/C/D. Mai sempre la A).
- **Els distractors són errors típics reals**, no números a l'atzar: multiplicar en comptes de
  dividir, confondre el factor lineal amb el d'àrea, agafar la constant equivocada.
- Els distractors **surten del mateix article o apartat** que la correcta. No n'hi ha prou de
  saber una definició: cal distingir-la de les seves veïnes.
- En temes amb norma darrere, **la definició va LITERAL de l'articulat**. El tribunal copia línies
  paraula per paraula, i canvia una sola paraula per fer el distractor.

### Càlcul
- **Resoluble mentalment**, sense calculadora — però amb parany. Números rodons, divisions netes.
- **g = 9,8 m/s²** (manual 2026).
- Si una tanda ja s'ha fet a classe, **canviar els números**.

---

## 3. Format del fitxer

Un fitxer per tema: `P<nn>_<Nom>.md`.

```markdown
---
tema: 9
nom: Física
temari: "[[T09_Fisica]]"
estat: esborrany        # esborrany | en_revisio | validat
---

# P09 · Tests de Física
> capçalera amb llegenda, IDs i flux de revisió

## Càlcul
### 1. <Bloc del temari> *(§n)*
**P09-CONV-01 · 🟢 Bàsic**
<enunciat — acabat en ? si és pregunta directa, en : si introdueix afirmacions>
- A) …
- B) …
- C) …
- D) …

*Solució:* **C)** — desenvolupament. *(§2.5)*

> **PAU** — ⬜ pendent · Feedback:

## Teòrics
<preguntes conceptuals sense càlcul, al final>
```

- **ID:** `P<nn>-<BLOC>-<núm>`. Codis de bloc propis de cada tema (física: CONV · GEO · VEC · CIN ·
  DIN · EST · ENE · MAQ · TEO).
- **Dificultat:** 🟢 Bàsic (1 pas) · 🟡 Mitjà (2 passos) · 🔴 Avançat (multi-pas o aplicat) · ⚫ Molt difícil (des del 21/11/2026).
- ⚫ **Molt difícil** *(regla de Pau, 21/11/2026)*. **Per què:** un opositor va treure un 7,21 en un
  simulacre amb un 37 % de 🔴 i n'encertava el 69 %: les nostres 🔴 són una dada d'un sol pas i no
  arriben a les preguntes més dures del tribunal. Una ⚫ ha de complir **almenys una** d'aquestes:
  - **CORRECTA/INCORRECTA on cada opció barreja dues dades** i la falsa ho és per **una sola
    paraula o una sola xifra** (p. ex. «més baix» per «més alt»).
  - **Càlcul de dos o tres passos** que combina dues lleis o un canvi d'unitats (`T⁴` i `1/d²` alhora).
  - **Condicions simultànies**: l'enunciat demana que es compleixin tres o quatre requisits i
    **cada distractor en falla exactament un**.
  - **Excepció a una regla general** que el tribunal fa servir de parany (classe F i no B).
  - **Creua dos apartats** del temari (§8.1 + §13.2.4), mai dos temes diferents.
  ❌ Una ⚫ **no** és una 🔴 amb una dada més rebuscada: si es respon recordant **un sol fet**, no és ⚫.
  ⚠️ L'opció correcta **no porta negreta** (a les antigues sí que en porta, i delata la resposta).
  ⚠️ L'ETL (`supabase/etl_preguntes.py`) i la columna `dificultat` (`basic|mitja|avancat`) encara no
  coneixen ⚫: abans de pujar-les cal una migració que afegeixi `molt_dificil`.
- Dins de cada bloc, **ordenades de menys a més difícil**.
- 🔴 **El número de l'ID segueix l'ordre de lectura**: dins d'un bloc va `01, 02, 03…` **sense
  salts**.
  **Per què:** Pau (01/08/2026) va veure un salt de `VEC-07` a `VEC-09` i va pensar que faltava
  una pregunta — la `VEC-08` hi era, però unes quantes línies més amunt. Un forat en la
  numeració es llegeix com un error, no com una decisió.
- 🔴 **MAI es renumera un bloc** (canviat el 19/09/2026 — aquesta regla deia el contrari).
  Les preguntes noves **s'afegeixen al final del seu bloc** amb el número següent lliure.
  **Per què ha canviat:** el banc ja se serveix des de Supabase i el **`codi` és la IDENTITAT de
  la pregunta** — l'ETL fa upsert per ell i les respostes i valoracions dels usuaris hi van
  penjades. Renumerar faria que `P01-CE-03` passés a contenir una pregunta **diferent**, i el
  feedback recollit quedaria enganxat a un enunciat que ja no és el seu. Es perd només l'ordre
  per dificultat dins del bloc; no es perd cap dada.
- **Enllaç creuat:** la nota del temari porta `preguntes: "[[P09_Fisica]]"`; el fitxer de preguntes
  porta `temari: "[[T09_Fisica]]"`. El temari **no conté preguntes**, només el punter.

---

## 4. Flux de revisió

1. Es generen i es deixen amb `> **PAU** — ⬜ pendent · Feedback:`.
2. Pau canvia `⬜ pendent` per **✅ aprovada** o **❌ descartada** i escriu el que vulgui.
3. **No es toca cap pregunta fins que Pau avisa.**
4. Les ✅ passen al banc oficial.

---

## 5. Regla YAML

Si un valor del frontmatter conté `: ` (dos punts + espai), va **entre cometes**. Si no, Obsidian
deixa de mostrar les propietats.

---

## 5.1. Cobertura i variació (regla de Pau, 19/09/2026)

> *«Me gustaría que en cada tema las preguntas cubrieran todas las secciones y que no sean
> iguales: que seas inteligente y dependiendo de las que hay le des otro giro a las preguntas.»*

- **Totes les seccions numerades del tema han de quedar cobertes.** Verificació: comparar els `§`
  citats amb les seccions reals del temari — ara es pot fer contra `temari_seccions` de Supabase.
- **La pregunta nova no pot ser la vella girada.** Preguntar «quin títol regula X?» quan ja hi ha
  «quin és el contingut del títol X?» és el **mateix fet invertit** i no afegeix res. Els girs
  que SÍ valen: un **altre apartat** del mateix article, el **rang d'articles** en comptes del
  contingut, la **xifra** en comptes de la definició, el **motlle CORRECTA/INCORRECTA** sobre
  quatre afirmacions alhora, o el **parany documentat** de la clau d'examen.

## 6. Quantes preguntes per tema

**Es fa per voltes, no de cop.**

| Volta | Objectiu | Total |
|---|---|---|
| **1a** *(en curs)* | **30 per tema**, els 34 | 1.020 |
| següents | fins a **50 mínim per tema** | 1.700 |

- **50 és el terra**, no el sostre: els temes amb més contingut poden passar-hi de llarg.
- El **pes històric NO decideix** el volum: 13 temes tenen zero preguntes oficials perquè són nous
  del 2026, no perquè no caiguin.
- Cada volta es tanca amb la revisió de Pau abans de començar la següent.

### 6.1. Traçabilitat de les voltes *(regla de Pau, 10/10/2026)*

Cada fitxer `P` ha de deixar **rastre de les voltes que ha rebut**: quan es va fer cada una i
**quantes preguntes noves** hi va entrar. Si no, al cap de dos mesos ningú sap si un tema de 32
preguntes és que s'ha quedat curt o que encara no li ha tocat.

**Dos llocs, i els dos s'actualitzen a cada volta:**

1. **Frontmatter**, perquè es pugui llegir per script sense parsejar el cos:
   ```yaml
   voltes: 2
   preguntes: 50
   ultima_volta: "10/10/2026"
   ```
2. **Taula `### 🔁 Historial de voltes`** a la capçalera, just abans del bloc
   **Revisió (Pau)**, amb una fila per volta i l'acumulat en negreta a l'última:

   | Volta | Data | Noves | Acumulat |
   |---|---|---|---|
   | **1a** | 01–02/08/2026 | 32 | 32 |
   | **2a** | 10/10/2026 | +18 | **50** |

   Es tanca amb l'estat respecte al terra de 50: `✅ **Assolit.**` o `🔴 **Hi falten N.**`

- **La data de la 1a volta** dels 27 fitxers que no han tingut 2a volta surt de la **data de
  modificació del fitxer** (01 o 02/08/2026); dels 7 que sí que n'han tingut, la mtime ja estava
  sobreescrita i s'hi posa la **finestra de tancament `01–02/08/2026`**. Els deltes de la 2a volta
  del 19/09/2026 surten dels totals del checkpoint. ⚠️ **No són dates registrades en el moment**:
  d'aquí endavant sí, perquè la volta s'apunta en tancar-la.
- Verificació que el frontmatter no ha quedat desincronitzat del cos:
  `for f in P*.md; do [ "$(grep -m1 '^preguntes:' $f | awk '{print $2}')" = "$(grep -cE '^\*\*P[0-9]{2}-' $f)" ] || echo "✗ $f"; done`

---

### 6.2. Verificació automàtica del fitxer *(10/10/2026)*

`04_Preguntas_IA/verifica_banc.py` comprova d'un cop tot el que exigeix aquest document:

```bash
cd OPOVAULT/Bombers_GENE/04_Preguntas_IA
python3 verifica_banc.py P*.md
```

Per cada fitxer dona el recompte, el **repartiment de la lletra correcta**, la dificultat, el
**% de motlle CORRECTA/INCORRECTA**, si arriba al terra de 50, i els errors: IDs duplicats,
opcions ≠ 4 × preguntes, solucions o línies `PAU` que no quadren, etiquetes d'opció en
minúscula, opcions sense punt final, `preguntes:` del frontmatter desincronitzat i
🔴 **explicacions que citen la lletra d'una opció** (§2.0.1).

⚠️ **Tres coses que NO són errors** i que el verificador ja no marca:
- Una **opció que comença en minúscula** quan la pregunta és de **completar frase**
  (*«…són inversament proporcionals a…» → «la longitud de la instal·lació.»*). §2.0 exigeix
  l'**etiqueta** en majúscula (`A)`, no `a)`), no la primera lletra del text.
- Un **parèntesi de dades** darrere del signe d'interrogació (*«…? (M = 18 g/mol)»*).
- Els **punts suspensius** tanquen frase igual que el punt.

---

### 6.3. Eines d'edició del banc *(10/10/2026)*

`04_Preguntas_IA/eines_banc.py` edita el banc **per ID de pregunta**, sense haver de reproduir el
text original. Des d'aquesta carpeta:

```python
import eines_banc as E
E.prepend({"P18-AUTO-03": u"la **BUL** porta entre 1.000 i 1.650 litres. "})  # davant de l'explicació
E.patch({"P18-LOG-01": u"<cos sencer nou>"})                                  # reescriu l'explicació
E.sub([(u"text vell", u"text nou")])                                          # literal, amb unicitat
E.dump("P18")        # pregunta + opció correcta + explicació
E.dump_flag("P18")   # només les que el verificador marca
E.dups()             # 🔴 explicacions amb el prefix REPETIT
```

Totes comproven que els IDs existeixen i que les substitucions literals són **úniques**: si no,
aborten sense escriure res.

🔴 **`E.dups()` després de cada tanda.** Si s'aplica la justificació de §2.0.2 en **dues passades**
sobre les mateixes preguntes, l'explicació queda **duplicada** i no ho detecta cap altra
comprovació. Va passar amb P14-SIG-05 i P26-ABA-05.

---

## 7. Regles internes de cada tema

> Aquí va el que és **específic** de cada tema: codis de bloc, convencions de notació, constants,
> què s'accentua i què s'evita. Les regles generals (§1–§5) valen per a tots i no es repeteixen.
>
> **Format de cada fitxa:** codis de bloc · reparto per bloc · notes pròpies.

### T1 · Constitució, Estatut i Administració
- **Blocs:** CE · TP · TI · ADM · EST · GEN · INST · COMP · ORG
- 🔴 **Memòria pura: xifres, llistes literals i la correspondència títol ↔ contingut.** El tribunal
  hi canvia **una paraula** i prou.
- **Esquelet de la CE (`81/19.1#48`):** preàmbul + títol preliminar (arts. 1–9) + **10 títols** +
  **169 articles** + **4 DA** + **9 DT** + **1 DD** + **1 DF**. ⚠️ La xifra que més s'intercanvia
  als distractors és **9 transitòries ↔ 4 addicionals**.
- 🔴 **Les dues llistes literals que cauen paraula per paraula:**
  · **Art. 9.3 — 7 garanties:** legalitat · jerarquia normativa · publicitat · **irretroactivitat
    de les disposicions sancionadores NO favorables o restrictives de drets INDIVIDUALS** ·
    seguretat jurídica · responsabilitat · interdicció de l'arbitrarietat. Paranys de `81/25#72`:
    «col·lectius» ❌ i «retroactivitat» ❌.
  · **Art. 103.1 — 5 principis:** eficàcia · jerarquia · descentralització · desconcentració ·
    coordinació. Paranys de `81/21#16`: afegir-hi **«eficiència»**, **«transparència»** o
    **«legalitat»** (la legalitat hi és com a *«submissió plena a la llei i al Dret»*, **no
    enumerada**). I **descentralització** = a **un altre ens** ≠ **desconcentració** = **dins del
    mateix ens**.
- ⚠️ **Tres llistes de principis que es confonen entre elles:** art. 103.1 CE (5, a dalt) · **art.
  71 de l'Estatut** (coordinació i transversalitat · transparència · desconcentració i
  descentralització) · art. 9.3 (garanties). No barrejar-les mai.
- **Títols de la CE que cal tenir clavats:** **I = drets i deures** (10–55) · **IV = Govern i
  Administració** (97–107) · **VIII = organització territorial** (137–158). La confusió
  **títol I ↔ títol VIII** és la que més cau.
- **Títol I per dins:** art. 10 (dignitat) és **pòrtic, fora dels capítols** · cap. I 11–13 · cap.
  II 14–38, que obre amb l'**art. 14** i es divideix en **secció 1a 15–29** (protecció **màxima**:
  empara i reforma agreujada) i **secció 2a 30–38** · cap. III 39–52 principis rectors · cap. IV
  53–54 garanties · **cap. V art. 55 suspensió**.
- **Estatut:** **LO 6/2006**, **7 títols + preliminar**, **223 articles**, retallat per la **STC
  31/2010**. `81/23#52`: l'Estatut és la **norma institucional bàsica de CATALUNYA**.
- 🔴 **Art. 2 EA (`81/19.1#49`) — la Generalitat la integren Parlament, Presidència, Govern i «les
  altres institucions del capítol V del títol II»**; l'apartat **3** hi afegeix els **ens locals**
  (municipis, vegueries, comarques). Una opció que digui «només Parlament, President i Govern» és
  incompleta.
- 🔑 **Les quatre «altres institucions», distingides pel verb** (`81/19.1#57`): **CGE → adequació
  de les NORMES** · **Síndic → drets de les PERSONES** · **Sindicatura → COMPTES** (depèn del
  **Parlament**, no del Govern) · **CAC → AUDIOVISUAL**. Parany fàcil: respondre «Tribunal
  Constitucional», que és **estatal**.
- 🔴 **Competències (`81/24#49`): protecció civil = EXCLUSIVA** (art. 132: regulació, planificació,
  execució i **direcció i coordinació dels serveis de PC, inclosos els de prevenció i extinció
  d'incendis**), **respectant la seguretat pública de l'Estat**. Paranys: «salvament marítim» i
  «seguretat nuclear». En canvi, **seguretat pública** (art. 164) té **sempre** el límit de la
  legislació estatal.
- **Tipus de competència:** **exclusiva** = les tres potestats i **preferència** del dret català ·
  **compartida** = legisla **dins de les bases estatals** · **executiva** = només executa (+
  reglament d'organització pròpia).
- 🔴 **Frontera polític/funcionari a l'Administració de la Generalitat: entre DIRECTOR GENERAL i
  SUBDIRECTOR GENERAL.** El **secretari general és POLÍTIC** tot i el nom. El **delegat
  territorial** té rang de **director general**.
- Oficials al banc: **10**

### T2 · Funció pública
- **Blocs:** PERS · REG · DRET · JORN · CARR · RETR · SIT · PROV · INC · DISC
- ⚖️ 🔴 **El tema de les DISCREPÀNCIES.** DL 1/1997 ↔ TREBEP no diuen el mateix en **quatre punts**,
  i les preguntes han de fer explícit **segons quina norma** (regla R-DISCREPÀNCIA):

  | | DL 1/1997 | TREBEP |
  |---|---|---|
  | **Edat d'accés** | **18 anys** (art. 45.b) | **16 anys** (art. 56.1.c) |
  | **Vacances** | **un mes** (art. 94) | **22 dies hàbils** (art. 50.1) |
  | **Situacions administratives** | **8** (art. 84) | **5** (art. 85.1) |
  | **Prescripció faltes molt greus** | **6 anys** | **3 anys** |

- ⚠️ **`#verificar` obert:** quins terminis de prescripció prevalen. Fins que no es tanqui, **cap
  pregunta pot demanar el termini «correcte» a seques**: ha de dir de quina norma parla.
- 🔑 **Dissabtes NO són dies hàbils** a efectes de vacances (TREBEP art. 50.1): trampa típica.
- 🔴 **Prescripció — l'única coincidència són les GREUS (2 anys).** Les lleus: **falta** 2 mesos DL
  / 6 mesos TREBEP · **sanció** 2 mesos DL / **1 any** TREBEP.
- **Adquisició de la condició (`81/19.1#32`), 4 passos EN ORDRE:** procés selectiu → nomenament →
  **acatament** → presa de possessió. El parany **elimina l'acatament o canvia l'ordre**.
- **Pèrdua (`81/19.2#28`):** la **incapacitat permanent PARCIAL no ho és** — només la que porta a
  la **jubilació**.
- ⚠️ **El personal directiu professional no és cap de les 4 classes:** el regula el **TREBEP art.
  13** i el **DL 1/97 NO el preveu** (és anterior).
- 🔴 **Els voluntaris de bombers i el personal directiu són els dos «no encaixen enlloc» del
  temari** — el primer a T6, el segon aquí.
- **Carrera vertical ≠ promoció interna vertical:** *vertical* = ascens de lloc **dins el cos**,
  per **provisió** · *promoció interna vertical* = canvi a **subgrup superior**, per **procés
  selectiu** (mín. **2 anys**). Exemple bombers: bomber→sotsinspector→inspector és **promoció
  interna vertical**; bomber de 1a→caporal→sergent→oficial, **horitzontal**.
- **Retribucions:** bàsiques = **sou · triennis · 2 pagues extra** · complementàries = destinació
  (nivell) · **específic (dificultat, dedicació, responsabilitat, incompatibilitat, PERILLOSITAT i
  PENOSITAT)** · productivitat · gratificacions. 🔴 **Novetats Llei 11/2026:** **complement
  variable** (nocturn/festiu, **assistència operativa immediata**, **guàrdies**) i **complement de
  carrera professional** — tots dos molt rellevants per a bombers.
- 🔴 **Xifres d'incompatibilitats:** **75 h/any** de cursos exempts · límit retributiu del segon
  lloc **A +30 % · B +35 % · C +40 % · D +45 % · E +50 %** (5 punts per grup) · **>10 %** de
  capital prohibeix · **2 anys** d'assumptes en què hagi intervingut · jornada pública + privada
  ≤ **jornada ordinària +50 %** · **silenci DESESTIMATORI** · informe **vinculant només si és
  desfavorable** · 🚫 **prohibició absoluta** a qui cobra complement específic per incompatibilitat.
- 🔴 **Disciplinari, els dos paranys de graduació:** la **tolerància dels superiors** envers faltes
  greus o molt greus dels subordinats és **GREU** (`81/24#45`) · **exercir activitat sense
  autorització de compatibilitat = GREU**, però **incomplir les normes d'incompatibilitats = MOLT
  GREU**.
- **Òrgans sancionadors:** lleus → secretaris/directors generals · greus → **secretari general del
  departament** · molt greus → **titular del departament**. **Separació del servei = informe previ
  de la Comissió Tècnica de la Funció Pública.** Expedient: **màxim 8 mesos**.
- **Prohibit com a sanció:** reduir vacances o descans i imposar **multa d'havers**.
- **8 sistemes extraordinaris de provisió** (RD 123/1997 art. 6). **Redistribució** = lloc encara
  existeix · **reassignació** = lloc **suprimit**, dins d'un **pla d'ocupació**.
- ⚠️ Al banc hi ha **2 preguntes mal tagejades** com a tema 2 que són de química: `81/23#85`
  (BLEVE) i `81/23#95` (NFPA-704) → T10/T27.
- Oficials al banc: **10**

### T3 · PRL i EPI
- **Blocs:** Llei 31/1995 → OBJ · DEF · PRIN · DRET · FORM · RGI · SALUT · COL · SERV · PART ·
  DELEG · COM · ORG · EPI → EPI · CAT · MARC · INFO
- 🔴 **Les definicions de l'art. 4 es pregunten PARAULA PER PARAULA.** `81/25#57` construeix **tres
  distractors canviant una sola paraula** de la de **risc greu i imminent**: «**segur** racionalment»
  ❌ · «futur **mediat**» ❌ · «futur immediat **O** pugui suposar dany greu» ❌ *(les dues
  condicions són **acumulatives**)*. Memoritza el trio: **probable racionalment · futur immediat ·
  dany greu**. I `81/24#22` descarta «que **ja s'hagi produït** el dany»: si el dany hi és, no és risc.
- 🔑 **Regla d'or, i es repeteix TRES vegades a la norma:** **evitar → avaluar el que no s'ha pogut
  evitar → protecció COL·LECTIVA → protecció INDIVIDUAL**. Surt a l'**art. 15.1.h**, a l'**art.
  17.2** i a l'**art. 4 del RD 773/1997**. **L'EPI és sempre l'últim recurs.**
- **Els tres paranys de `81/24#97`** són la **negació exacta** d'un principi: «combatre els riscos
  **només quan es manifestin**» · «**adaptar la persona al treball**» · «prioritzar la
  **individual**».
- 🔴 **L'exclusió de l'art. 3.2 és per ACTIVITAT, no per col·lectiu.** La feina ordinària del cos
  (parc, formació, manteniment) **sí que està coberta**; se n'exclou la **intervenció operativa** en
  **greu risc, catàstrofe i calamitat pública**. `81/19.1#46`: qui hi entra **sense excepció** és el
  **personal d'administració i tècnic** de l'AP.
- **Les dues exclusions coherents:** art. 3.2 de la Llei (serveis operatius de PC) i art. 2.2.b del
  RD 773/1997 (**equips dels serveis de socors i salvament**). En tots dos casos **la llei general
  es retira i hi entra la norma pròpia** → T20. És fàcil que una pregunta les creui.
- 🔴 **Les xifres que es creuen entre si:** **6** = participació per representants (art. 34) · **10**
  = assumpció personal per l'empresari (art. 30.5) · **50** = comitè de seguretat i salut **i**
  primer tram de 2 delegats · **24 h** = ratificació de l'autoritat laboral (art. 21.3) · **200
  dies** = còmput de temporals · **1 dia** = llindar de la relació d'accidents (art. 23).
- **Escala de delegats de prevenció** — `81/19.2#68` dona **2.501 → tram 2.001–3.000 → 6**. 🔑
  **Situa la xifra al tram, no comptis.** ⚠️ `81/21#31` (1.500 → 5) **va ser ANUL·LADA**: l'enunciat
  citava una «Llei **31/1985**» inexistent.
- **Delegat ≠ comitè:** delegat = **persona** (d'1 a 8) · comitè = **òrgan paritari**, obligatori
  des de **50**, es reuneix **cada trimestre** (`81/19.2#75`; distractors: anual, mensual, semestral).
- 🔴 **Les DUES paralitzacions, que el tribunal pot creuar:** **art. 21.3** = la decideixen els
  **representants/delegats de prevenció** per majoria i l'**autoritat laboral la ratifica o anul·la
  en 24 h** · **art. 44** = l'**ordena l'inspector de Treball**. No hi ha 24 h a l'art. 44.
- **Formació (art. 19), les dues preguntes:** `81/19.2#86` → **«en el moment de la contractació»**,
  **no abans** · `81/21#59` → **dins la jornada sempre que sigui possible** i, si no, **descomptant
  de la jornada**; **mai a càrrec del treballador**. Distractors inventats: «40 hores anuals» i
  «hores extraordinàries».
- **Vigilància de la salut = VOLUNTÀRIA** (consentiment), amb excepcions taxades i **informe previ
  dels representants**. A l'empresariat **només se li comuniquen les conclusions d'APTITUD**.
- 🔴 **Les DUES normes d'EPI, el parany recurrent:** **RD 773/1997 = UTILITZACIÓ** (empresariat i
  treballador) · **Reglament (UE) 2016/425 = PRODUCTE** (fabricant: categories, conformitat,
  marcatge CE). El Reglament va derogar la **Directiva 89/686/CEE** (producte); segueix vigent la
  **89/656/CEE** (utilització) — no confondre els dos números.
- 🔴 **Les categories NO són al RD 773/1997**, són a l'**annex I del Reglament**, i es defineixen
  **per RISC**: **I** = llista tancada de riscos mínims (superfícies **≤50 °C**…) · **II** = **per
  exclusió** («riscos diferents dels de I i III») · **III** = llista tancada de riscos amb **mort o
  danys irreversibles** (**≥100 °C** / **−50 °C**, manca d'oxigen, caigudes d'altura, treballs en
  tensió…).
- **`81/19.1#95`, els seus distractors:** «categoria I = **disseny complex**» ❌ *(vocabulari del
  derogat **RD 1407/1992**, que classificava per disseny)* · «tots els EPI de la mateixa categoria»
  ❌ · 🔴 «**el casc és categoria I**» ❌ → **el casc és II** (l'impacte cranial no és a la llista
  tancada de la I ni de la III). ⚠️ Un casc que a més protegís de **descàrregues elèctriques** seria
  **III**: **la categoria la marca el RISC, no la peça**.
- 🔑 **Marcatge:** el **número de l'organisme notificat** al costat del CE **només a la categoria
  III**. Si veus `CE 0123` → **III**; un CE «sol» → **I o II**. Conformitat: **I** = mòdul A
  (autocertificació) · **II** = B+C · **III** = B + (C2 o D); excepció: **III fet a mida → pot anar
  per II**.
- ⚠️ **L'annex IV del RD 773/1997 està SUPRIMIT: no citar-lo.** I les **cremes barrera** són l'únic
  cas del temari que és EPI per a una norma (Directiva 89/656) i **no** per a l'altra (Reglament).
- ⚠️ **Repartiment amb T20:** aquí l'EPI com a **producte regulat**; a T20, **peça per peça** del
  Cos (nivells N.0–N.3, EN 469, EN 443, ERA…).
- Oficials al banc: **12**

### T4 · Igualtat
- **Blocs:** Llei 19/2020 → OBJ · DEF · ABAST · AMB · GAR · Protocol 2023 → PROT · CIRC ·
  Llei 17/2015 → LIG · DEFB · PRIN · MEC · POL
- 🔴 **LA manera de preguntar d'aquest tema: els distractors surten del MATEIX article de
  definicions.** Comprovat a `81/23#14`, `81/25#26` i `81/24#38`: **totes les opcions són
  definicions reals de la llei**. No n'hi ha prou de saber un concepte — cal **distingir-lo de les
  seves veïnes**.
- 🔑 **Ancoratge de les accions positives (19/2020, art. 4.a):** **prevenir, eliminar i compensar**
  · **dimensió col·lectiva o social** · **temporals** («mentre subsisteixin»). Si l'opció parla
  d'**educació** → *coeducació* (h) · de **discapacitat i adaptacions sense càrrega
  desproporcionada** → *ajustos raonables* (b) · d'**atribuir per error** → *discriminació per
  error* (p) · de **persones sense llar** → *aporofòbia* (d).
- ⚠️ **Les dues lleis, ancoratge d'una línia:** **19/2020 = «garantir i erradicar»**, general,
  **qualsevol motiu** · **17/2015 = «mecanismes i recursos»**, especial, **per raó de sexe**.
  `81/21#94`: la llei d'igualtat de gènere és la **17/2015**.
- 🔴 **Equilibrada vs paritària (17/2015), la confusió que més s'explota:** **equilibrada** =
  qualitativa, «proporció adequada en cada circumstància» · **paritària** = **numèrica: cap sexe
  no supera el 60 per cent ni és inferior al 40, tendint al 50**.
- 🔴 **Parany finíssim de `81/25#31`:** el **Vuitè principi** és «ús no sexista **ni estereotipat**
  del llenguatge»; el distractor deia «ni **androcèntric**» — **el principi existeix, amb una
  paraula canviada**. La paraula «androcèntric» surt al text, però no al **nom**. **En aquesta
  llei els noms dels 8 principis s'han de saber literals.**
- **Els 8 principis, en ordre:** 1r **transversalitat** · 2n equilibri treball de mercat/domèstic i
  **coresponsabilitat** · 3r erradicació de la **violència masclista** · 4t **apoderament** ·
  5è **democràcia paritària** · 6è **perspectiva de les dones** · 7è justícia social i
  redistribució · 8è **ús no sexista ni estereotipat** del llenguatge.
- **Creuaments entre les dues lleis que el tribunal pot explotar:** la **coeducació** té
  **definicions diferents** (19/2020 → orientació sexual i identitat/expressió de gènere ·
  17/2015 → valoració indistinta de dones i homes) i la **discriminació múltiple** també (19/2020
  → concurrència de motius, sense subjecte · 17/2015 → **una dona** que pertany a altres grups).
- 🔥 **L'article que explica per què el tema hi és: 16.3 de la 17/2015** — els **temaris d'accés a
  l'ocupació pública han d'incloure igualtat efectiva i violència masclista**.
- ⚠️ **Els «2 anys» de l'art. 15 són el termini per APROVAR el pla d'igualtat, no una periodicitat
  de renovació.** Probablement el motiu que `81/23#15` fos **anul·lada**.
- 🔴 **Art. 21 de la 19/2020 (seguretat):** prohibeix l'ús de **criteris racials** en detencions,
  interrogatoris, escorcolls i controls d'identitat. ⚠️ **El Cos de Bombers NO hi consta**: parla de
  **Mossos, policia local i seguretat privada**.
- 🔴 **Els tres terminis del Protocol 2023, el més preguntable:** **5 dies hàbils** contactar amb la
  persona afectada · **15 dies hàbils** emetre l'informe · **10 dies hàbils** comunicar la
  resolució. I **l'assetjament amb danys a la salut és ACCIDENT LABORAL**.
- **Dos matisos del Protocol que decideixen preguntes:** **qui decideix que una conducta és no
  desitjada és la persona afectada** · **un sol fet aïllat pot ser assetjament, no cal reiteració**
  *(excepció: les invitacions extralaborals, que sí han de ser reiterades)*.
- ⚠️ El **Protocol no cita ni la 19/2020 ni la 17/2015**: es recolza en **TREBEP + Llei 17/2020 +
  Llei 31/1995**. La connexió la fa el temari, no el document.
- ⚠️ **Errades del banc en aquest tema:** `81/23#100` surt **mal tagejada com a tema 13
  (Electricitat)** i és de T4 · `81/24#38` **cita malament la llei** («15/2017» per 17/2015) però
  el tribunal **no la va anul·lar** (`valida`) · `81/23#15` **anul·lada**.
- ⚠️ L'**art. 33 de la 17/2015 està [No vigent]**: no citar-lo.
- Oficials al banc: **8**

### T5 · Política lingüística
- **Blocs:** OBJ · LLEN · DRET · PRIN · UNI · PUB · ADM · PROC · CAP · EST · DOC · REG
- 🔴 **La distinció central i el parany més net del tema: PRÒPIA ≠ OFICIAL ≠ PREFERENT.**
  · **pròpia** → **només el català** (art. 2), i «singularitza Catalunya com a poble»
  · **oficials** → **català I castellà** (art. 3), emprables **indistintament**
  · **preferentment emprada** → el català per l'**Administració de l'ESTAT a Catalunya** i per les
    **empreses i entitats que ofereixen serveis al públic** (art. 2.2.b).
  Un enunciat que digui «el castellà és pròpia» o «el català és l'única oficial» és **fals**.
- **L'objecte NO és «protegir el català»:** és el **desenvolupament de l'art. 3 de l'Estatut**, i
  la llei **garanteix l'ús normal i oficial de LES DUES llengües** (art. 1.1). L'**aranès** hi surt.
- ⚠️ **L'art. 7 (aranès) consta «No vigent»** — la matèria és de la **Llei 35/2010**. **Però
  l'aranès segueix a l'objecte (art. 1.1), que sí és vigent:** no dir que «la llei ja no en parla».
- 🔴 **Art. 11, els TRES detalls que es presten a pregunta** (és l'article que afecta l'accés al Cos):
  1. El nivell exigit al personal ho és de **LES DUES llengües oficials**, oral i escrit (11.1).
  2. L'acreditació **en el procés de selecció** és **només del CATALÀ** i **inclou el personal
     laboral** (11.3).
  3. El grau **no és fix**: és el **«adequat a les funcions pròpies»** de la plaça i el concreta la
     **legislació de funció pública**. 🔑 **Un enunciat que doni un nivell concret (B2, C1…) NO surt
     d'aquesta llei.**
- **Les regles «si no hi ha acord», que es creuen entre elles:**
  · **Document públic** (art. 14) sense acord → **totes dues llengües**; **sense elecció expressa →
    CATALÀ**; s'ha de **preguntar explícitament abans** i la tria **no pot comportar retard**.
  · **Conveni col·lectiu** (art. 16) sense acord → **les dues llengües i en EXEMPLARS SEPARATS**.
  · **Contractes d'adhesió** (art. 15) → llengua que **escullin els CONSUMIDORS**, amb exemplars
    separats **a disposició immediata**.
- **Els dos «si més no en català»:** **xecs, pagarés i talonaris** de les entitats financeres
  (art. 15) i **formularis i impresos** dels registres (art. 17). Fixen un **mínim**, no exclusivitat.
- **Documents privats:** la **llengua NO és requisit de forma** — vàlids en **qualsevol idioma**
  (art. 15). No confondre amb els **públics**, que sí tenen règim d'elecció.
- **Traduccions en procediment (art. 10.2): quatre prohibicions acumulades** — la sol·licitud no pot
  comportar **perjudici, despesa, retards** ni **suspendre la tramitació ni els terminis**.
- **Arts. 12 i 13 tenen la MATEIXA estructura:** validesa **sense necessitat de traducció** + dret a
  **ésser atès** sense que se li pugui exigir traducció. El 13 hi afegeix les **testimoniances de
  sentències** i l'aplicació als **tribunals eclesiàstics i arbitrals**.
- **Autoritat lingüística = IEC** (art. 6). **Versió oficial castellana de les lleis = el PARLAMENT**
  (art. 8) — no el Govern.
- **Registres (art. 17):** assentament en la **llengua del document**; si és bilingüe, la que
  **indiqui qui el presenta**; certificacions **en la llengua de la PETICIÓ**; queden fora els
  registres **de caràcter només administratiu**.
- ⚠️ **Abast de les bases:** només el **capítol preliminar (arts. 1–7)** i el **capítol I (arts.
  8–17)**. La llei en té **set** capítols.
- Oficials al banc: **0**

### T6 · SPEIS i protecció civil
- **Blocs:** Llei 5/1994 → PERS · FUNC · ESC · ACC · TERR · DEU · DISC · MUNI · FIN ·
  Llei 4/1997 → PC · PLANS · ORG · ALC · SANC
- 🔴 **Tema d'articulat: es pregunten articles i xifres, no conceptes.** Citar sempre l'article al
  desenvolupament. El motlle **citant la norma** hi pesa més que a la resta del temari.
- **Els cinc col·lectius de l'art. 5 i el seu règim** — l'error clàssic és el dels voluntaris:
  **Cos de la Generalitat** (funcionari, art. 7.1) · **SPEIS locals** (funcionari, **escala
  d'administració especial, subescala de serveis especials**, art. 7.2 → cas propi: **Ajuntament
  de Barcelona**) · **bombers voluntaris** (🔴 **ni funcionaris ni laborals**, art. 51.1) ·
  **bombers d'empresa** (habilitació de l'**ISPC**, art. 9) · **personal tècnic de la DA tercera**
  (**laboral**).
- **Xifres de la DA desena (les canvien als distractors):** reserva de places per a dones **no
  inferior al 25 % ni superior al 40 %** (❌ el distractor de `81/25#102` diu «30–50 %») ·
  convocatòries **a partir de l'1/01/2022** · **dos torns** diferenciats · diferencial negatiu
  màxim del **20 %** a la fase de formació · la reserva **decau al 40 %** de presència femenina.
- **Antiguitats:** **2 anys** per a caporal, sergent i oficial · 🔴 **3 anys** per a la reserva de
  promoció interna de sotsinspector i inspector, amb **fins al 65 %** de places reservades.
- 🆕 **Escala de suport (Decret llei 14/2025, de 15 de juliol): TECOR · TEOV · EPAF · TELOG.**
  Cap convocatòria del banc l'ha preguntada perquè és posterior a totes → **candidata clara al
  2026**. El mateix decret llei va tocar els arts. **16, 17, 17 bis, 28 i 38** (la lletra h del
  38.1, incompatibilitats).
- **Llei vs decret d'estructura:** la **Llei 5/1994 art. 24** diu **parcs, zones i brigades**; el
  **Decret 12/2023** en diu **parcs, àrees regionals i regions d'emergències**. `81/23#83` creua
  les dues normes.
- 🔴 **Disciplinari — el criteri que separa greu de molt greu és «estar de servei»:** *no acudir a
  les crides estant **de servei*** = **molt greu** (42.c) · *no comparèixer estant **lliure de
  servei**, havent rebut l'ordre* = **greu** (43.f). Igual amb l'alcohol: **embriagar-se** amb
  repercussió al servei = molt greu (42.a) · **consum estant de servei** = greu (43.e).
  **Uniforme en situacions alienes** = **greu** (43.d, `81/21#81`).
- 🔴 **Competència disciplinària:** el **director general incoa SEMPRE** i sanciona **lleus i
  greus**; el **conseller només sanciona les molt greus** (`81/21#2`). La **incoació mai és del
  conseller**. I la llei **no conté les sancions**: hi remet supletòriament (art. 41).
- **20.000 habitants, els dos costats:** **<20.000** sense servei → l'**estableix la Generalitat**
  (art. 46) · **>20.000** → **servei mínim municipal** amb **dispensa** possible (art. 47).
- **Protecció civil — qui aprova i qui homologa:** plans de la **Generalitat** → **els aprova el
  Govern** amb **informe previ** de la Comissió de PC · **PBEM** → l'**aprova el ple** i
  l'**homologa la Comissió de PC de Catalunya**.
- 🔴 **Art. 40: DUES autoritats de PC** (alcalde i conseller). ⚠️ El manual de **T21 en diu tres**:
  en preguntes que **citin articles, mana el text legal**.
- **Cecat** = **centre superior de coordinació i informació**, òrgan administratiu **sense
  personalitat jurídica** (art. 45, `81/19.1#70`). No confondre amb la **Comissió de PC**
  (consultiva i homologadora, art. 46) ni amb el **Cecopal** (municipal, art. 49). ⚠️ La llei
  **no diu** que el Cecat sigui «actiu 24 h».
- 🔴 **Delegació de l'alcalde (art. 48.3): les INDELEGABLES són a, c, e, j, k** — elaborar el pla ·
  el catàleg · el comandament superior · sancionar · les altres legals. ⚠️ **Declarar l'activació
  (d) SÍ és delegable**, però **exercir-ne el comandament (e) no** (`81/19.2#41`).
- **Infraccions PC — la paraula que fa lleu una conducta és «simulacre»** (74.c i 74.d). Sancions
  per àmbit del pla: alcalde <20.000 → **2M** · alcalde >20.000 → **10M** · conseller → **25M** ·
  🔴 **Govern → 100M** (el sostre, les molt greus).
- ⚠️ `81/19.2#40` **va ser anul·lada** pel tribunal: l'enunciat deia «Llei **4/1994**» en lloc de
  **4/1997**.
- Oficials al banc: **14**

### T7 · Guàrdia i reestructuració d'Interior
- **Blocs:** Decret 276/2016 → GUAR · OPER · SORT · COOR · NIV ·
  Decret 12/2023 → DEPT · DGPEIS · ESTR · SGO
- 🔴 **El nucli és UNA taula creuada de tres columnes: posició de guàrdia ↔ nivell de comandament ↔
  categories habilitades.** El tribunal la pregunta barrejant-les (`81/19.2#76`, `81/19.2#45`).

  | Posició | Nivell | Categories |
  |---|:--:|---|
  | Cap operatiu | **4** | **Inspector** (habilitat) |
  | Cap territorial | **3** | Inspector **o sotsinspector** (habilitats) |
  | Sotscap territorial | **2** | Sotsinspector **o oficial o sergent** (habilitats) |
  | Cap de sortida | **1** | **Sergent, caporal o bomber de primera** |
  | *(no és posició)* | **5** | **Subdirector general** de l'àmbit operatiu |

- 🔴 **Els dos paranys documentats de `81/19.2#76`:** «cap operatiu … **sotsinspectors**» ❌ i «cap
  de sortida … **o bomber de l'escala bàsica**» ❌ — **el bomber NO hi és**.
- ⚠️ El **cap de sortida** és **l'única posició sense procés d'habilitació**, l'única amb
  **disponibilitat immediata al parc** (11.3) i **l'única amb funcions detallades a la norma**
  (11.4, set lletres). Les altres tres es defineixen per **abast del comandament**.
- 🔴 **Funcions del cap de sortida = execució i report.** Recull les dades del **comunicat
  d'actuació** (`81/21#54`). **El PAGI NO és seu** (`81/19.2#33`): la planificació d'emergències
  queda fora.
- 🔴 **Operatiu ≠ coordinació:** l'**operatiu** és **al territori** i **mana**; el **de
  coordinació** és **a sala** i **assigna recursos**. Qui **determina el nivell de comandament**
  és el **cap de coordinació territorial** (art. 22) — coordinació, no operatiu. I el
  **subdirector** només el pot variar **a través del cap de coordinació de la SCB**.
- ⚠️ **El cap de torn és de l'àmbit de COORDINACIÓ** (art. 18), tot i estar al parc: **sergent** i,
  si no n'hi ha, **caporal**; **excepcionalment**, un **bomber**. Depèn **funcionalment** del cap
  de coordinació territorial.
- **Definició literal de guàrdia (art. 2.1), quatre paraules:** *disponibilitat permanent ·
  comandament únic · torns successius i ininterromputs · resposta urgent i coordinada*. **No és un
  torn de treball.**
- **Qui dicta què:** **instrucció/resolució del director general** → criteris de relleu, freqüència
  de les modalitats, abast de l'àmbit de suport · **circular del director general** → funcions del
  sistema de comandament (art. 23) · **ordre del conseller/a** → creació i supressió de grups i
  parcs, i comarques de cada regió.
- **Organigrama d'Interior:** **7 direccions** (Secretaria General · **DGPEIS** · Policia ·
  Protecció Civil · Administració de Seguretat · Coordinació de Policies Locals · Agents Rurals) i
  **3 adscrits** (Servei Català de Trànsit · **ISPC** · **112**). `81/24#101`: la **DG de Seguretat
  Ciutadana NO existeix**, i el 112 i l'ISPC estan **adscrits**, no són direccions generals.
- **DGPEIS:** **6 òrgans** (5 subdireccions + **Àrea de Comunicació i Premsa**). ⚖️ El **nom de la
  SG Tècnica** discrepa entre l'art. 36.4 i l'art. 37.1 (**«SG de Suport Tècnic, Avaluació i
  Prevenció»**): es recullen tots dos → [[regla_discrepancia_fonts]]. ⚠️ La **SG d'Administració i
  Recursos** és de la **DG de Protecció Civil** (art. 96), no de la DGPEIS.
- **Nivells estructurals (art. 37.1), ordre descendent:** centrals **Divisió · Àrea Central ·
  Unitat Central · Grup** · territorials **Regió · Àrea Regional · Unitat Regional · Parc**.
  Rols: Divisió/Regió = **estratègica** · Àrees = **tàctica** · Unitats = **operativa** · Grup =
  **execució directa**.
- 🔴 **Les 7 regions d'emergències:** Centre · Girona · Lleida · Tarragona · **les Terres de
  l'Ebre** · Metropolitana Nord · Metropolitana Sud.
- 🔴 **Rebateig del Decret 12/2023:** **regió d'emergències = brigada** (37.9) · **àrea regional =
  zona** (37.3). `81/23#83`: si l'enunciat cita l'**art. 24 de la Llei 5/1994**, la resposta va en
  vocabulari de **brigada/zona**.
- **SG Operativa:** la titular és l'**inspector/a en cap del Cos**. **4 divisions** (Planificació i
  Gestió · Emergències Climàtiques i Grups Operatius Especials —**GRAF, GRAE, GEM**— · Operacions
  —Riscos Tecnològics, Col·lapses, Incendis Estructurals— · Coordinació d'Emergències —Mitjans
  Aeris, Sala Central—). Cadena **territorial**: **Regió → Àrea d'Operacions → Unitat territorial →
  Parc**. ⚠️ Estructura del **Decret 16/2026**: no barrejar-la amb la del **Decret 243/2007**,
  derogat.
- Oficials al banc: **14**

### T8 · Teoria del foc i agents extintors
- **Blocs:** CAL · OXI · TRI · COMB · COND · **IGN** · PROP · EXTR · PROD · EXT · AGE
- 🆕 **Bloc IGN obert a la 2a volta (10/10/2026)** per al **§7 fonts d'ignició**, que la 1a volta
  havia deixat sencer sense preguntes: les **4 famílies** (tèrmiques · mecàniques · elèctriques ·
  químiques) i la **combustió espontània**, que arriba al punt d'ignició **sense font externa**.
- ⚠️ **Deute detectat a la 2a volta:** **P08-CAL-03 i P08-CAL-04** estan construïdes sobre les
  fórmules d'**escuma** (`mescla = volum/coeficient` i `escumogen = % · mescla`), que la secció
  *Fórmules* marca amb ⚠️ com a **Annex, fora del manual 2026**. Les xifres (dosificació 1/3/6 %,
  coeficients 20:1 · 20–200:1 · >200:1) **sí** són al manual; les fórmules, no. ⬜ **Decisió de Pau**:
  mantenir-les com a coneixement útil o retirar-les per sortir-se del temari.
- **Font privilegiada:** la secció *Fórmules i xifres clau* del temari concentra els valors més
  preguntables (16 % O₂, 14 %, 5–8 %, 1 L → 1.700 L, 300/550–600 °C, coeficients d'expansió).
- 🔴 **No generar del que va marcat amb ⚠️** a la nota: és de l'Annex i **no surt al manual 2026**.
- El tribunal pregunta molt: **classes de foc** (UNE-EN 2), **agents extintors** i les seves
  limitacions, **LII/LSI** i ordenacions, **backdraft vs flashover**.
- Recordar que **no existeix la classe E**: és un distractor recurrent.
- Oficials al banc: **67** *(el tema que més cau)*

### T9 · Física
- **Blocs:** CONV · GEO · VEC · CIN · DIN · EST · ENE · MAQ · TEO
- Càlcul mental obligatori, `g = 9,8 m/s²`, distractors = errors típics de conversió.
- **Fora:** rosques, engranatges i eines — les bases només llisten palanques, pla inclinat, torn i politges.
- **Pitàgores (Pau, 31/07/2026):** per cada problema de trobar la **hipotenusa** n'hi ha d'haver un
  de trobar un **catet** — és on l'opositor s'equivoca (suma en comptes de restar). Deixar la
  resposta com a **√75** quan no és exacta: valida que sap plantejar, no que sap fer arrels.
- **Trigonometria (Pau, 31/07/2026):** dels angles **0°, 30°, 45°, 60° i 90°** *no* es dona el
  sinus ni el cosinus a l'enunciat — l'opositor se'ls ha de saber. Per a la resta (37°, 53°…) sí.
- **Conversions encadenades (Pau, 01/08/2026):** els 🔴 del bloc CONV han d'exigir **2–3 canvis
  d'unitat** per arribar al resultat, no un de sol. El parany que millor funciona és una dada en
  **cm** enmig d'un càlcul de volum, o una densitat en kg/**m³** amb el volum donat en **litres**.
- Oficials al banc: **62**

### T10 · Química
- **Blocs:** EST · GAS · CAL *(càlcul)* · MAT · ENL · REA · FAS · HC · PROP *(teòrics)*
- **Xifres que resolen mig tema:** `6,022·10²³` · `22,4 L/mol` (0 °C i 1 atm) · `n = m/M` ·
  `R = 0,0821 L·atm/(mol·K)` · `1 cal = 4,18 J` · Ce aigua `4.180 J/(kg·°C) = 1 cal/(g·°C)` ·
  **Lf 79,7 cal/g** i 🔴 **Lv 539 cal/g**.
- 🔴 **A les lleis dels gasos, la temperatura sempre en Kelvin.** El distractor estrella és el
  resultat de fer el càlcul en °C.
- **Distractors que ja estan escrits al temari:** les calors específiques de la taula (2.100 gel ·
  840 sorra · 460 ferro · 400 coure), els valors vells de la nota antiga (540 en comptes de 539) i
  el **punt triple** com a fals *punt crític*.
- 🔴 **1a volta: no es genera res de l'`## Annex`**, mateix criteri que a T8 i T13. ⚠️ Aquí és on
  més pesa la decisió: l'Annex de T10 té **3 blocs sencers absents del manual i molt preguntables**
  (àcids i bases + pH, dissolucions, i la **classificació ADR dels gasos**). ⬜ **Pendent de Pau:**
  si entren, són ~20 preguntes més.
- Punts que el manual remarca i cauen: **aigua destil·lada = bon aïllant** elèctric · l'**aire
  atrapat** com a aïllant de l'EPI (i el perill del vapor) · densitat relativa dels gasos (<1 puja,
  >1 baixa) · **l'aigua no deixa barrejar-se l'oli**, no a l'inrevés · la classificació física dels
  gasos **divergeix de l'ADR** (→ T27).
- Oficials al banc: **32**

### T11 · Electricitat
- **Blocs:** OHM · POT · CIR *(càlcul)* · FON · MAG · AC · EM · RIS *(teòrics)*
- **Tot el càlcul de cap** amb quatre fórmules: `I = V/R` · `P = V·I` (i `P = I²·R`) · `E = P·t` ·
  `Q = I²·R·t`. Distractors: multiplicar en comptes de dividir, i invertir la divisió.
- **Els dos paranys de magnituds** que el manual marca expressament:
  **potència (W, instantània) ≠ energia (Wh, acumulada)** i **Ah ≠ Wh** (`Wh = Ah × V`).
- **Circuits:** en **sèrie** la I és comuna i les R se sumen; en **paral·lel** la V és comuna i
  `R_total` **sempre és menor que la R més petita** — bona regla de comprovació i bon distractor.
- **Xifres que cauen:** `6,242·10¹⁸` electrons per coulomb · **50 Hz / 20 ms / 100 inversions
  per segon** · **230 V** eficaços i **≈325 V** de pic · **400 V** de línia i **120°** trifàsic ·
  🔴 **30 mA** de llindar de fibril·lació · **50 V AC / 120 V DC** segurs en sec i **25/60** en humit.
- **Matisos que el tribunal converteix en distractor:** sentit **real** (− → +) vs **convencional**
  (+ → −) · amb **DC no hi ha fibril·lació** · els transformadors **només funcionen amb AC** · la
  **subtensió** també és perillosa · a més temperatura, **més** resistència (al revés que la
  viscositat de T10/T13).
- 🔴 **1a volta: no es genera res de l'`## Annex`.** ⬜ **Pendent de Pau:** hi ha dos blocs molt
  preguntables (**aparells de mesura** — amperímetre en sèrie, voltímetre en paral·lel — i
  **electricitat estàtica**) i les fórmules de potència en AC (`P = V·I·cos φ`, `S² = P² + Q²`).
- ⚠️ **El bloc «→ T12» de l'Annex NO és d'aquest tema**: diferencial de 30 mA, contacte
  directe/indirecte, MBTS/MBTP i les **5 regles d'or** es preguntaran des de **T12**.
- Oficials al banc: **27**

### T12 · Instal·lacions
- **Blocs:** XAR · AUT · FER · ENL · PRO · MES · SEG · AIG · GAS
- ⚠️ **Tema sense càlcul.** El manual no en planteja cap: és **memòria de xifres normatives**. L'única
  relació numèrica (`I = P/V`, graus d'electrificació) és de l'Annex. El fitxer **no té `## Càlcul`**.
- **Els distractors surten de barrejar dues escales del mateix tipus**, que és com pregunta el
  tribunal: les 4 tensions de ferrocarril (750/1.500/3.000 DC · 25.000 AC — **l'AVE és l'únic en
  altern**), les 4 pressions del gas (>16 / 16–4 / ≤4 / **≤0,4** a l'usuari i **0,05** domèstic),
  les 3 sensibilitats de diferencial (10 / **30** / 100–300 mA) i les 3 franges de tensió de xarxa.
- **Preguntes d'ordre**, molt agraïdes en aquest tema: les **5 regles d'or** i l'ordre de l'armari
  del comptador d'aigua (clau de tall → filtre → comptador → aixeta de prova → vàlvula de retenció
  → clau de sortida). L'ordre **no és arbitrari** i la solució ha d'explicar-ne la lògica.
- **Punts on el manual insisteix i el distractor és la meitat de la veritat:** la part **DC de la
  fotovoltaica segueix en tensió** encara que salti l'anti-illa · els **grups electrògens fixos
  poden rearrancar sols** · el detector sense contacte **si no pita no garanteix res** · els
  **guants de cuir no són aïllants** · el gas natural **no és tòxic però asfixia** · el diferencial
  **només protegeix aigües avall** i la xarxa de distribució **no en porta**.
- **Frontera de propietat = la CGP.** No confondre-la amb el punt de mesura (el comptador).
- 🔴 **1a volta: no es genera res de l'`## Annex`.** ⬜ **Pendent de Pau — aquí és on més pesa:**
  és **normativa REBT amb preguntes oficials documentades** (`81/19.1#89` esquemes TT/TN/IT ·
  `81/21#98` graus d'electrificació · `81/23#43` endoll trifàsic de 4 pols sense neutre). És el
  cas amb més evidència de tot el vault que l'Annex **cau a l'examen**.
- ✅ **Resolta la remissió de T11:** diferencial de 30 mA, contacte directe/indirecte i 5 regles
  d'or es pregunten aquí (blocs PRO i SEG). Segueix òrfena **MBTS/MBTP** i la **tensió de contacte
  límit** (24 V / 50 V), que només són a l'Annex de T11.
- Oficials al banc: **56**

### T13 · Hidràulica i bombes
- **Blocs:** PRES · HST · CAB · BER · PDC *(càlcul)* · PROP · FEN · BOM · INS *(teòrics)*
- **Regla d'or a tot arreu:** `1 bar = 10 m.c.a. = 1 kg/cm² ≈ 1 atm`. És el que resol mig tema i
  el que fa que el càlcul es pugui fer de cap. `g = 9,8 m/s²`, `ρ_aigua = 1.000 kg/m³`.
- **Distractors propis del tema:** errors de factor 10 en la conversió, multiplicar en comptes de
  dividir, i **usar aigua dolça on toca aigua de mar** (1.025 kg/m³).
- 🔴 **1a volta: no es genera res de l'`## Annex`** (Reynolds, fórmula de Torricelli, 10,33 m
  teòrics, Jukovski/Michaud, premsa hidràulica, NPSH, pes aparent…), mateix criteri que a T8.
  Els valors de l'Annex sí que es fan servir com a **distractors** (p. ex. 10,33 m contra els 7–8 m
  pràctics). ⬜ **Decisió pendent de Pau:** si l'Annex entra a la 2a volta hi ha ~15 preguntes més.
- El temari té les figures i gràfiques (corbes característiques, pèrdues de càrrega per mànega)
  marcades amb 📄 i **no** recollides al text: no es pot preguntar res que depengui de llegir-les.
- Xifres que el tribunal pregunta directament: **litres per tram de 20 m** (10 / 30 / 77 L),
  cabals a 2,5 m/s (73,6 / 238,6 / 577,3 l/min), **7–8 m** d'aspiració, **0,129 m.c.a./100 m**,
  **~8 s** per tancar una vàlvula de bola de Ø70, cabal nominal de llança a **6 bar**,
  con d'atac fins a **50°** i cortina fins a **120°–130°**, monitors portàtils **30°–35°**.
- Oficials al banc: **41**

### T14 · Cartografia i orientació
- **Blocs:** ESC *(càlcul)* · PROJ · COOR · MAPA · ORI · GNSS · COE · SIG
- **L'únic càlcul del tema són dues coses,** i totes dues cauen: l'**escala** (1:25.000 → 1 cm =
  **250 m**) i la **distància entre dos punts UTM** amb **Pitàgores** (per això l'UTM va en metres).
- 🔴 **Parany de l'escala:** una **escala gran** és la de **número petit** (1:10.000 té més detall
  que 1:50.000). El distractor es construeix sol amb qui es fixa en la mida del número.
- **Xifres memoritzables que cauen:** **60 fusos de 6°** i **20 zones** (C–X, **sense I ni O**) ·
  meridià central **X = 500.000** · equador **Y = 0** nord i **10.000.000** sud · Catalunya **31T**
  (península 29/30/31) · **6 xifres X i 7 Y** · corba mestra cada **5** · declinació **< 2°** ·
  GNSS **mínim 4 satèl·lits** · equinoccis **21/3 i 23/9** · hora solar **−2 h estiu, −1 h hivern**.
- **El bloc COE és el més rendible del tema** (§5): escala **1:25.000**, equidistància **10 m**,
  datum **ETRS89**, base **ICGC**, codi **SOC**. La classificació de camins (primari **6 m** groc
  continu · secundari **3–5 m** amb sobreamples cada **100–150 m** · terciari **3 m** · no
  accessible a BRP en vermell discontinu · no classificat en negre) i els **PAIF > 200 m³**
  són taules senceres, i cada fila n'és una pregunta.
- **Parells que el tribunal creua:** **triangulació** (angles, brúixola) vs **trilateració**
  (distàncies, GNSS) · **ICGC** (base cartogràfica) vs **IGN** (fulls MTN) · l'**aspa** d'un
  hidrant vol dir *no revisat*, **no** *no funciona* · el senyal GNSS és **independent** de la
  cobertura mòbil (el que es perd sense cobertura és el **mapa**, no la posició).
- 🔴 **1a volta: no es genera res de l'`## Annex`.** ⬜ **Pendent de Pau:** ~15 preguntes més, i la
  taula d'**equidistàncies segons l'escala** (1:250.000 → 100 m · 1:50.000 → 20 m · 1:25.000 → 10 m
  · 1:10.000 → 5 m) hi està marcada com a molt preguntable, igual que el **pendent 100 % = 45°**.
- Oficials al banc: **19**

### T15 · Construcció
- **Blocs:** EST · MAT · FON · VER · HOR · SIS
- ⚠️ **Tema sense càlcul** (com T12): el manual 2026 és **descriptiu**. Totes les fórmules
  (`σ = F/A`, `I = b·h³/12`, Euler, esveltesa) són de l'Annex.
- **La font de distractors del tema són les sis taules creuades material ↔ esforç ↔ element.**
  Tracció → acer i fusta (tirants, cables) · compressió → pedra, ceràmica, formigó, terra (pilars,
  arcs, voltes, fonaments) · flexió → bigues, jàsseres, mènsules · tallant → prop dels
  **recolzaments** · vinclament → esvelts **a compressió**. Intercanviar dues caselles d'aquestes
  taules dona un distractor perfecte i és exactament com pregunta el tribunal.
- 🔴 **El parany estrella: "vinclament + tracció".** El vinclament només existeix a **compressió**;
  un element estirat es redreça. Va bé com a opció falsa en preguntes INCORRECTA.
- **Xifres del manual (poques, però cauen):** murs de càrrega **20–60 cm** (tradicional **30–60**) ·
  llums petites **4–8 m** · grans llums **> 8 m** · porticat **des dels anys 70** · lectura de
  parets: envà · **15 cm** · **30 cm o més**.
- **Cada sistema té el seu punt feble propi** — és el que canvia la maniobra i el que s'ha de
  preguntar: tradicional → qualsevol tall o buit al mur · porticat → la **unió pilar-forjat** ·
  pòrtics prefabricats → les **unions i recolzaments** · pòrtics metàl·lics → **col·lapse sobtat**.
- 🔴 **1a volta: no es genera res de l'`## Annex`.** ⬜ **Pendent de Pau — el cas més gros de tots
  després de T12:** aquí l'Annex **és la meitat del tema preguntable** i porta ~25 referències a
  preguntes reals (`81/xx#nn`). Conté els coeficients CTE (**1,35 / 1,50 / 1,00**), el **peu
  català**, els **% de cavitats** dels maons, les temperatures crítiques (acer **300–350 °C**,
  fusta **300 °C** i **0,7 mm/min**, spalling del formigó), el càlcul estructural sencer i el bloc
  d'**arcs, voltes, encavallades i cobertes**. Són ~40 preguntes més.
- Oficials al banc: **58** *(el 2n tema que més cau)*

### T16 · Assistències tècniques
- **Blocs:** ANI · FAUNA · HIM · MOTO · TALL · PORT · ALT
- **Sense càlcul.** Xifres úniques: **2,5 vegades l'alçada de l'arbre** (zona A) · **radi de 2 m**
  (zona B) · **2 metres** d'alçada per exigir equips anticaigudes · **24 hores** del gat a l'arbre.
- 🔴 **Les tècniques d'obertura de portes NO són al temari**: el manual diu que s'imparteixen
  **exclusivament en activitats presencials**. Del bloc PORT només es pot preguntar **marc legal,
  tipologia i criteri**, mai el procediment.
- **El tema és una successió de taules per espècie i per material** — cada fila és una pregunta:
  lladruc del gos (feble/agut/greu) · subjecció d'aus per mida · escala d'eines per mida de mamífer
  · tipus de porta ↔ eina · urgència ↔ tipus d'obertura.
- **Els "mai" del tema, molt aprofitables:** **mai llaç al gat** (asfíxia) · **mai arrossegar un
  èquid per les extremitats posteriors** · **mai treballar sobre escala colissa** (només accés) ·
  **mai ajupir-se davant d'un animal agressiu**.
- **Parells que es creuen:** abelles (cera, hexagonal, poc agressives) vs vespes (cel·lulosa, bola,
  més agressives) vs **Vespa velutina** (invasora, gran, fosca, molt defensiva) · blindada
  (reforços **puntuals**) vs cuirassada (**totalment metàl·lica**) · panys encastats vs sobreposats.
- 🔴 **L'alarma antirobatori només es desconnecta a requeriment i amb presència de la policia**; la
  d'incendi sense risc real **no es manipula**. És el matís legal que cau.
- Oficials al banc: **0** *(tema nou del 2026)*
### T17 · Comunicacions per ràdio
- **Blocs:** FON · TEC · ESTR · CANAL · RESC · MODE · AVAN · MARC
- ⚠️ **Els annexos 1 i 2 del manual (marcadors i codis ZULU) SÍ que són contingut oficial** del
  MAN.COMU.000 i **s'han preguntat**. No confondre'ls amb la secció `## Annex` de la nota, que és
  el delta vell→nou i queda fora de la 1a volta.
- **Les taules de marcadors i codis són una mina**: cada fila dona una pregunta i els distractors
  surten de les files veïnes. Parells que es confonen: **{REPETEIXI}** vs **{RECEPCIÓ NEGATIVA}** ·
  **{CANVI}** vs **{CANVI I TALLO}** · **{INFORME DE PROGRÉS}** (una tasca) vs **{INFORME DE
  SITUACIÓ}** (l'incident) · **{SENSE NOVETAT}** vs **{FINALITZAT}** · **ZULU 5** vs **ZULU 55**.
- **Xifres:** micròfon a **2–3 cm** · esperar **30 s** abans de repetir · escala de qualitat
  **1 a 5** ("cinc sobre cinc") · SDS de **120 caràcters** · mode directe **500 m – 1 km**.
- 🔴 **Els dos advertiments operatius que fan bons enunciats:** una trucada **individual o
  telefònica aïlla el terminal** del canal operatiu · una unitat que **no ha canviat de canal
  queda aïllada**, sense rebre ordres ni poder demanar ajuda.
- **Pont ràdio vs Mode repetidor** és la distinció més fina del tema: el **pont** enllaça directe↔
  xarxa i **no pot participar** en la conversa; el **repetidor** amplia el directe i **sí pot
  parlar i escoltar**. Cap dels dos es pot combinar al mateix canal.
- **Encapçalament: primer el RECEPTOR, després l'emissor** ("Control, per 10.40"). És contraintuïtiu.
- Oficials al banc: **0** *(tema nou del 2026)*
### T18 · Vehicles d'intervenció en emergències
- **Blocs:** GEN · AUTO · AEA · ESP · CMD · LOG · AERI · MANT
- 🔴 **Les capacitats en litres són el nucli del tema** i el tribunal les creua: **BUL 1.000–1.650**
  · **BUP i BRP 3.000–4.000** · **BNP 7.000–10.000** (bomba fins a **5.000 l/min a 10 bars** i
  **500–1.000 l d'escumogen**). Helicòpters **500–1.500 l** · avions **3.000–6.000 l**.
- **Cada autobomba té la seva limitació declarada**, i és bon material de pregunta: BUL → capacitat
  d'extinció limitada · BUP → menys maniobrable en entorns estrets · BRP → menys maniobrable en
  ciutat · BNP → poc accés, baixa maniobrabilitat i **poc material**.
- **La BRP és l'autobomba estàndard** de la majoria de parcs, amb **ruixadors d'autoprotecció** i
  **barres antibolcada** (connecta amb la maniobra d'atrapament de T25).
- **AEA:** alçada útil **20–42 m** · **grua pesada = només el primer tram** i només en emergències
  (l'AEA **no és un vehicle per moure càrregues**) · **centre de gravetat molt alt** i **voladís
  davanter** (la cistella plegada) · el contacte de l'escala amb cables en tensió **pot ser mortal**.
- ⚠️ **No confondre UCP** (Unitat de Comandament Pesada, desplega un CCA complet) **amb UPC**
  (Unitat de Personal i Càrrega, logística).
- **Ambulàncies:** A1 · A2 · B (2 TES) · C (TES + infermer/a + metge/ssa) · **VIR** (atenció in
  situ **sense transport**), regulades pel **RD 836/2012** i l'**Ordre PRE/1435/2013**.
- Oficials al banc: **0** *(tema nou del 2026)*
### T19 · Conducció i mecànica de vehicles d'emergència
- **Blocs:** COND · SEN · FOR · METEO · MEC · FRE · TRAC · SEG
- 🔴 **Els llindars de velocitat són el que més cau i el que més es creua entre si:**
  bloquejadors → **central 40 km/h · posterior 5 · anterior 5** (i l'anterior **impedeix el gir**) ·
  reductora → **2H→4H en marxa < 40 km/h**, **4H↔4L aturat i per punt mort**, **4H→2H sense
  aturar** · cadenes → **40–50 km/h** · pneumàtics convencionals perden adherència **sota 7 °C**.
- **Les regles absolutes fan bons enunciats INCORRECTA:** reductora **mai en moviment** ·
  bloquejadors **abans** de l'obstacle, **mai encallat** i **mai en asfalt** · cadenes **al darrere**
  en pesants i **retirar-les** en tornar a l'asfalt · **prioritat de pas només amb llums I sirena
  simultanis** · el conductor **no pot usar taps ni protectors d'oïda**.
- **Dates de la seguretat activa i passiva:** **ABS 2004** · **airbags 2006** · **ESP 2014** ·
  **eCall 2018**. Són quatre xifres que es poden intercanviar entre elles.
- **Cadena cinemàtica en ordre:** motor → embragatge → caixa de canvis → palier i arbre → pont
  diferencial → rodes. Els **tres angles**: atac (frontal) · sortida (posterior) · **ventral**.
- **Detall humà que el manual remarca:** molts accidents a Bombers passen en **trajectes no
  urgents**; i en serveis amb indicis d'**autòlisi** es desactiven sirenes i llums en l'aproximació.
- Oficials al banc: **10**
### T20 · Equips de protecció individual d'intervenció
- **Blocs:** CAT · NORM · PECES · NIV · ERA · CONS · MANT · CONT
- ✅ **El bloc ERA sí que té càlcul plantejable com a problema:** consum personal (mesurat amb
  pressió inicial/final en un temps fix), **capacitat = pressió × volum** (6,8 l a 300 bars),
  **reserva ≈ 25 %** i **autonomia = capacitat útil / consum personal**.
- 🔴 **Les alarmes de l'ERA es pregunten per la xifra exacta:** **170 bars** meitat del temps ·
  **110 bars** iniciar sortida · **60 bars** reserva (so continu, ≈25 % de 300). I l'alarma
  d'immobilitat: **30 s** sense moviment + **10 s** més → **queda fixada**, només es desactiva
  manualment.
- **Les normes EN són una taula sencera:** **469** extinció (multicapa) · **15614** forestal (una
  sola capa) · **443** casc estructural · **16471** casc forestal · **16473** casc rescat tècnic ·
  **15090** calçat · **659** guants.
- **Categoria vs pictograma:** la **categoria** dona la **gravetat** (I mínims · II mitjans ·
  III greus o mortals, amb el llindar de **>100 °C o <−50 °C**); el **pictograma**, la **funció**.
  La **permeabilitat** dels vestits químics depèn de l'**estat d'agregació** i de la **forma
  d'aplicació**, i és la que fixa el pictograma.
- **Pesant vs lleuger, en tot:** vestit pesant **cat. III** / lleuger **cat. II** · guants pesants
  **cat. III** (aramida i Kevlar, **mai a màquina**) / vegetació **cat. II** · casc lleuger **no
  suporta flames intenses**.
- 🔴 **El bloc de contaminants és el més "modern" del temari i molt preguntable:** els contaminants
  són **invisibles i actius dies o setmanes**, s'**alliberen hores després**, arriben a l'**ambient
  familiar**, i cada bomber ha de **trencar la cadena de transmissió**.
- Oficials al banc: **0** *(tema nou del 2026)*
### T21 · Gestió d'emergències i sistema de protecció civil
- **Blocs:** CICL · RISC · PC · AUTOR · EUR · PLA · ESTR · GRUP · POBL · COOR · DIV
- **Sense càlcul**, tret de `Risc = Perill × Vulnerabilitat × Exposició`, que sí que es pot
  preguntar com a raonament: com és un **producte**, el risc **desapareix si un factor és zero**,
  i quan el perill no es pot eliminar s'actua sobre **exposició** o **vulnerabilitat**.
- 🔴 **El tema és un camp de mines de llistes de quatre elements que es confonen entre si.**
  Cal preguntar-les creuades: les **4R** del cicle (reducció/preparació/resposta/recuperació) · els
  **4 blocs** de contingut d'un pla · les **5 etapes** del cicle de vida del document · l'estructura
  operativa (direcció/comitè/grups/centres).
- **Sigles per parells:** **PROCICAT** (territorial) vs plans **especials** · **PAM** vs **PBEM**,
  tots dos dins del **DUPROCIM** · **PAU** (autoprotecció) vs **PAG** (actuació de grup) ·
  **CECAT** vs **CECOPAL** · **PLEGEM** (estatal).
- **Xifres:** municipis **> 20.000 hab.** amb servei propi · revisió dels plans **mínim cada 4
  anys** · **UCPM 2001** · certificació de mòduls en **3 passos** · Bombers té **6 sales
  territorials + Sala Central** · CECAT a **Barcelona** amb sala secundària a **Tarragona**.
- 🔴 **Les excepcions són el millor material:** el **CECOPAL** només l'han de tenir els municipis
  **amb pla**, i **es constitueix en activar-lo** · el **voluntariat** actua **al propi municipi**
  (excepcionalment fora, per acord) · en **emergència d'interès nacional** la **UME** assumeix la
  direcció operativa · sovint **és més segur el confinament** que l'evacuació si hi ha poc temps.
- **Autoritats per àmbit:** alcalde (CECOPAL, Comissió Municipal) · conseller/a d'Interior (CECAT,
  Comissió de Protecció Civil de Catalunya, **homologadora** de plans) · Ministeri de l'Interior
  (art. 28 Llei 17/2015).
- Oficials al banc: **0** *(tema nou del 2026)*
### T22 · Sistema de Comandament del Cos de Bombers
- **Blocs:** ICS · EST · COM · PRIN · FUNC · ORG
- **Tema curt** (239 línies) i **sense càlcul**: costa arribar al mínim de 30 de §6. Tot el pes és
  **conceptual i de jerarquia**.
- 🔴 **La jerarquia de recursos és el bloc més rendible i el més fàcil d'equivocar:**
  **equip → maniobra → grup → sector → zona → àrees funcionals → Comandament**. El distractor
  natural és invertir **sector** i **zona** (la zona **inclou** diversos sectors, tot i que
  intuïtivament sona al revés).
- **Les tres variants de comandament** es distingeixen per **qui té l'autoritat**: **únic** (una
  sola persona) · **integrat** (cada agència **conserva** la seva, es reuneixen al **CCA**) ·
  **unificat** (les agències la **comparteixen**, al **Centre de Comandament Unificat**, amb
  petició unificada de mitjans estatals).
- **Les 4 àrees funcionals i qui fa què:** Comandament **decideix** (estratègia, objectius,
  prioritats) · Operacions **executa el PAI** · Planificació el **prepara i documenta** ·
  Logística **preveu també les necessitats futures**. Planificació + Logística = àrea de **Suport**.
  ⚠️ La cinquena de l'ICS, **finances i administració**, **no s'ha implementat a Bombers**.
- **Xifres i normes:** ICS als **EUA als anys 70** · SISCOM des del **2010** (Barcelona **2015**) ·
  tram de control **entre 3 i 5** línies · **Decret 276/2016** (comandament únic) · **MAN.COMD.002**
  (posicions) · **MAN.COMD.003** (PAI) · **MAN.SUPT.001** (instal·lacions) · **INT.COMD.000** i
  **GUI.ORGO.001** (relleu).
- 🔴 **Matís que fa un bon INCORRECTA:** la cadena de comandament **NO impedeix** que el personal
  es comuniqui directament entre si. Ordena les **ordres**, no la **informació**.
- Oficials al banc: **0** *(tema nou del 2026)*
### T23 · Prevenció bàsica d'incendis
- **Blocs:** NORM · ACC · REAC · SECT · VENT · HIDR · COLS · AUTO · PREV · GLOS
- 🔴 **És el tema amb més xifres normatives concretes de tot el vault.** Cada dada n'és una pregunta:
  façanes accessibles fins a **1.500 ocupants** · espais de maniobra **> 9 m** o industrials
  **> 1.000 m²** · vies protegides a **< 15 m** i ventilació **1 m²/planta** · paret mitgera
  **EI-120** (industrial 120/180/240) · mur tallafocs **1 m sobre coberta** · hidrant a **< 100 m**
  amb **1.000 l/min a 2 hidrants durant 2 h**, **1 bar** i reserva de **240 m³** · hidrants
  industrials **1.500–3.000 l/min**, **60–90 min**, **5 bar** · columna seca **80 mm d'acer
  galvanitzat**, sortides a **parells fins a la 8a**, vàlvula **cada 4 plantes**, recorregut
  **< 60 m**, boques a **90 cm**.
- **El motlle "citant la norma" hi és més natural que enlloc:** Llei 3/2010 · CTE (RD 314/2006,
  DB SI) · RSCIEI (**RD 164/2025**, transitori fins al **10/11/2025**) · RIPCI (RD 513/2017) ·
  ITC **SP-120**, **SP113**, **SP133** · **UNE 23.500** (abastament) i **UNE 23.585** (fums).
- **Parells que es creuen fàcilment:** **reacció** (contribució del material) vs **resistència**
  (R-E-I de l'element) · **EI-t / REI-t / EI2-t-C5 / E-t** segons l'element · **ocupació**
  (càlcul normatiu) vs **aforament** (autorització) · **UNE 23.500** vs **23.585** · protecció
  **activa** (precisa interacció) vs **passiva**.
- 🔴 **Dos matisos que fan bons enunciats INCORRECTA:** aquestes normatives **no són retroactives**
  · als **aparcaments** la ventilació només fa **escombrat**, no capa lliure de fums.
- **La "classe E" ja no existeix**: cal tallar el corrent i llavors el foc passa a ser A, B, C o D.
- Oficials al banc: **33**
### T24 · Incendis estructurals
- **Blocs:** BAS · VAL · FUM · PROP · EXT · VENT · RES · SEG
- ⚠️ **Sense càlcul.** Les xifres (cabal, zonatge, temps de supervivència) es pregunten com a
  **dada**, no com a operació.
- **Xifres que cauen:** línia **25 mm ≈ 250 l/min** i **45 mm ≈ 400 l/min** · zona calenta **15 m**
  en edificis convencionals i **el doble de l'alçada de façana** en naus · salvament per façana
  limitat **a partir de la planta 8** · pulsacions **< 1 s** en espais petits i **1–5 s** en amplis.
- 🔴 **La taula de supervivència és el bloc més rendible** i el seu **ordre de recerca és
  contraintuïtiu**, que és exactament per què cau: alta (2 portes o porta EI) **quasi il·limitada** ·
  mitja (1 porta) **> 10 min** · baixa (porta **oberta**) **6–10** · mínima (dins el recinte) **< 6**
  *(correcció oficial 21/11/2026)*; i
  es busca **baixa → mitja → mínima → alta**, perquè els d'alta aguanten més.
- **Els "no" del tema donen distractors immediats:** l'atac transicional **no substitueix**
  l'interior, el **prepara** · **mai VPP sense punt de sortida** identificat · **no** obrir a
  diverses façanes alhora · **no** ascensors en fase activa · **no** equips de tres ni canviar de
  binomi · **no** atacar el focus amb víctimes a prop (el **vapor** les crema).
- **Escales de 3 o 4 graons per memoritzar:** color del fum (negre → gris fosc → gris clar/blanc),
  mecanismes de propagació (flames / fums calents / degoteig) i tipus de ventilació (natural /
  antiventilació / VPP / VPN).
- **El decàleg §5.8 és font directa d'enunciats CORRECTA/INCORRECTA**: *l'absència de fum no
  indica absència d'incendi* · *deixar l'incendi a sota pot ser mortal* · *qualsevol obertura que
  practiquis és ventilar* · *el rescat potser no ha de ser la primera acció*.
- Oficials al banc: **1** *(tema nou del 2026: el pes històric no diu res)*

### T25 · Incendis forestals
- **Blocs:** HIST · PARTS · TIPUS · PATR · CPS · EXT · ETAP · SEG
- **L'únic càlcul real és el CPS** (`0/3` a `3/3`, sumant orientació calenta + pendent ascendent +
  vent a favor) i el **radi de zona segura = 4 × alçada de flama**. Tots dos es poden plantejar
  com a problema, no només com a definició.
- **Cronologia que cau sencera:** **1982** Cos de Bombers · **1986** ADF (65.000 ha) · **1994**
  Foc Verd (76.000 ha) · **1999** GRAF (arran de l'incendi de 1998) · **2006** ús del foc.
  Les **6 generacions** d'incendis són una altra escala completa i molt preguntable.
- **Escales de 3–4 graons per memoritzar**, on el tribunal intercanvia un esglaó: intensitat del
  foc de superfície (**<1 m / fins a 3 m / >5 m**) · foc de capçades (**antorxeig → passiu →
  actiu**) · afectació (**conat <1 ha / incendi / GIF >500 ha**) · color de columna
  (**blanca / grisa / negra**) · inclinació (**vertical / inclinada / partida**).
- 🔴 **El GIF té tres criteris, no només la superfície:** supera la capacitat d'extinció **o**
  afecta la població de forma important **o** passa de **500 ha**. Preguntar-ho només per
  hectàrees és el distractor.
- **Parells que es confonen:** **etapes** d'extinció (atac/remat/rereguarda = què fan els equips)
  vs **fases** de l'INFOCAT (com està el foc) · **retardants** (fosfats amònics, duren després
  d'evaporar-se) vs **escumògens** (curta durada) · les tres maniobres de foc tècnic
  (**definició de perímetre / crema d'eixamplament / contrafoc**).
- **LACES:** la **A** va passar d'"Ancoratge" a **"Ancoratge i Awareness"** després de diversos
  accidents — és el detall històric que el tribunal pot preguntar.
- Oficials al banc: **0** *(tema nou del 2026)*

### T26 · Incendis diversos
- **Blocs:** ABA · VEH · PROP · MAN · CONT · URB
- **Tema curt** (325 línies) i **sense càlcul**: amb prou feines arriba al mínim de 30 de §6.
  L'única dada quantitativa és el **monitoratge d'almenys 1 hora** de les bateries d'ions de liti.
- 🔴 **Tot el pes recau en dues taules i en els "NO".** La taula de **riscos per propulsió**
  (gasolina · dièsel · GLP · GNC · GNL · hidrogen · elèctrics) i la de **contingut dels
  contenidors** (rebuig · orgànica · envasos · paper · vidre) donen una pregunta per fila, i el
  distractor es fabrica **intercanviant dues files**.
- 🔴 **Els "no" són el millor material del tema, perquè són contraintuïtius:**
  **no** apagar la **torxa** de GLP (refredar el dipòsit) · **no** aigua directa als cilindres de
  **GNC** (desactiva els dispositius d'alleujament de pressió) · **no** aigua directa al **GNL** ·
  **no** atacar la flama d'**hidrogen** · **no** obrir el capó de cop (entrada d'oxigen) · en
  **elèctrics**, es pot valorar **deixar cremar**.
- **Parells de flama invisible:** **GNC i hidrogen**. **Gas pesant que s'acumula a baix:** GLP.
  **Criogènic:** GNL. Val la pena preguntar-ho creuat.
- **L'error de percepció és el tema:** aparença de foc menor i freqüència alta, però **ERA sempre**
  (CO, **cianur d'hidrogen** de les escumes dels seients, **clorur d'hidrogen** dels plàstics), i
  **la intervenció no acaba amb les flames** (reignició per thermal runaway, foc en somort al fons
  del contenidor, penetració en profunditat en pneumàtics i abocadors).
- **Posicionament:** aproximació **en diagonal i a sobrevent** · en pendent, els vehicles **a la
  part superior, mai per sota** · no situar-se davant ni darrere dels **eixos**.
- Oficials al banc: **0** *(tema nou del 2026)*

### T27 · Riscos NRBQ
- **Blocs:** INTR · IDEN · VAL · MAN · ZON · DESC · EPI
- **Sense càlcul, però amb molta xifra memoritzable** i una cosa que sí que es pot plantejar com a
  problema: **desxifrar una placa taronja ADR**.
- 🔴 **La placa ADR és el bloc més rendible.** Codi de perill a dalt (**1r número = perill
  principal** · **número repetit = perill incrementat** · **X davant = reacciona violentament amb
  l'aigua**) i **número ONU** de 4 xifres a sota. La taula de combinacions (22 · 323 · 333 · X423 ·
  44 · 539 · **606 infecciosa** · 90 · 99) dona una pregunta per fila.
- **Els tres sistemes d'identificació no s'han de barrejar** — és el distractor natural:
  **SGA/CLP** → envasos i embalums · **ADR** → transport · **NFPA 704** → instal·lacions fixes.
  ⚠️ El NFPA avisa de la **incompatibilitat amb l'aigua** però **no diu l'estat d'agregació**;
  l'ADR sí.
- **Xifres que cauen:** **3 reactors** (Vandellós II, Ascó I i II) · **234 instal·lacions
  radioactives** (la comunitat amb més de l'Estat) · **164 indústries Seveso** · **9 Mt/any** de
  mercaderia perillosa · **GRIT 2020** · hipoclorit al **0,5 %** · coixins de taponament **< 1,5 bar**.
- 🔴 **Font–Flux–Diana s'analitza en un sentit i s'actua en l'invers** (**diana → flux → font**).
  És contraintuïtiu i per això cau.
- **Regles absolutes que fan bons enunciats CORRECTA/INCORRECTA:** l'**ABD va dins la zona
  calenta** i **no es passa de calenta a freda sense passar-hi** · **mai sortir sense
  descontaminació** · la descontaminació ha d'estar operativa **abans** d'entrar · **verificació
  final** amb detectors abans d'autoritzar zona freda · mitigació **sempre amb supervisió experta**.
- **Maniobres amb el "no" contraintuïtiu:** ventiladors **no ATEX** poden provocar la ignició
  (millor **ventilació natural**) · l'**encapsulament no elimina** el contaminant · la **dilució
  és poc recomanable**.
- **Vestits:** equips d'emergència → **Tipus 1 ET, EN 943-2**, amb **pressió positiva**;
  antiesquitxos → **tipus 3/4, EN 465**, **ni estancs a gas ni tèrmics**; **1a/1b/1c** (EN 943-1)
  són d'**indústria, no de bombers**.
- Oficials al banc: **33**

### T28 · Assistència sanitària
- **Blocs:** MARC · TERM · XABCDE · CONST · SEC · HEM · VIA · RCP · CURES · MOB · SEG
- 🔴 **És el tema de rangs numèrics per excel·lència**, i el tribunal els creua entre si. Cal
  dominar-los tots: **FR 12-20** (alerta **>30**) · **SpO₂ 95-100 %**, lleu 90-94, greu **<90** ·
  **FC 60-100** · **PA 120/80** · **ompliment capil·lar <2 s** · **T 36-37,5 °C**, hipotèrmia
  **≤35**, hipertèrmia **≥38**, cop de calor **>40** · pols **radial ~80-90 mmHg** i **carotidi
  ~60** · compressions **5-6 cm a 100-120/min**, **30:2** · DEA cada **2 min** · torniquet a **5–7 cm per sobre de la lesió** (correcció 21/11/2026).
- **Glasgow: de 3 a 15**, no de 0. Ocular **4** · verbal **5** · motora **6**. TCE **lleu ≥13 ·
  moderat 9-12 · greu ≤8**. El mínim de 3 és el distractor immediat.
- 🔴 **La X del XABCDE va PRIMERA i és el canvi respecte de l'ABCDE clàssic**: l'hemorràgia massiva
  pot matar **abans** que un problema de via aèria. És el punt que més cau del tema.
- **Els parells que es creuen:** front-mentó (**no traumàtiques**) vs tracció mandibular
  (**traumàtiques**) · **anisocòria / midriasi / miosi** (opioides) · **Trendelemburg**
  (circulació) vs **Fowler** (respiració) · **urgència** (24-48 h) vs **emergència**.
- **Les excepcions pediàtriques i especials són font directa de preguntes:** **5 ventilacions
  inicials** en pediatria, ofegats i allaus (causa **hipòxica**) · OVACE amb compressions
  **toràciques** en lactants, embarassades i obesitat · **PLS sobre el costat esquerre** en
  embarassades · **pulsicooxímetre** en sospita de CO (el pulsioxímetre **no és fiable**, tampoc
  en hipotèrmia).
- **El que "ja no" es fa:** elevar l'extremitat i comprimir l'artèria proximal **ja no** són
  prioritaris en hemorràgies. El manual ho diu expressament i és bon material d'INCORRECTA.
- Oficials al banc: **44**
### T29 · Incidents de múltiples víctimes
- **Blocs:** IMV · TRIA · START · MET · ORG · ZONA · SEG
- 🔴 **És l'ÚNIC tema on el tribunal pot plantejar un cas amb constants i demanar el color.** El
  manual porta **7 casos pràctics resolts**: cal fer-ne de nous **canviant els números**, perquè
  els del manual ja s'hauran treballat a classe.
- **L'algoritme START, en ordre i amb els seus llindars:** camina? → **VERD** · respira? (si no,
  obrir via aèria: continua sense respirar → **NEGRE**; comença a respirar → **VERMELL**);
  **FR >30 → VERMELL** · **sense pols radial → VERMELL** · **no segueix ordres o confusa →
  VERMELL**; altrament **GROC**. N'hi ha prou amb **un sol criteri** per anar a vermell.
- **Xifres:** IMV a partir de **6 greus o mortals** o **10 trasllats** (APCAT) · **1 minut** per
  víctima · **2 úniques maniobres salvadores** (obrir via aèria i controlar hemorràgia externa).
- 🔴 **Regla d'or:** en cas de **dubte**, sempre el **color de prioritat superior**.
- **Els criteris que no són numèrics són els que més cauen:** un IMV es defineix per la **relació
  víctimes/recursos**, no pel nombre · l'activació de l'**APCAT** és un **criteri operatiu, no
  matemàtic** · el **comandament operatiu no equival a lideratge total** (model integrat).
- **Repartiment de papers, molt preguntable:** **Mossos** lideren si hi ha **il·lícit penal** (i
  autoritzen l'entrada de bombers) · **Bombers** en la resta i controlen la **causa** del perill ·
  el **SEM** lidera l'atenció sanitària, l'**Àrea Sanitària**, el **triatge META** i l'evacuació.
- **Equivalència de zonatge:** **1r cercle de Mossos = calenta + tèbia** · **2n cercle = freda**
  (on van l'Àrea Sanitària, el CCA i la logística). La **cèl·lula d'avaluació** són **3 figures**
  i **només actua en la fase inicial**; el **CCA** n'és la continuació natural.
- Oficials al banc: **0** *(tema nou del 2026)*
### T30 · Estructures col·lapsades
- **Blocs:** ORG · COL · REC · APUN · SENY · SEG
- 🔴 **El LACES d'aquest tema NO és el mateix que el de T25 Incendis forestals.** Aquí la **A** és
  **Ancoratge** (punt d'entrada controlat) i la **S**, **refugi**; a T25 la **A** és "Ancoratge i
  Awareness" i la **S**, zones de seguretat dimensionades per l'alçada de flama. És una trampa
  natural per al tribunal i per a l'opositor: no barrejar-los mai en un distractor.
- **Xifres tècniques de l'apuntalament:** **1 m** de separació màxima entre puntals · **1.000 kg**
  de càrrega màxima per puntal · inclinació de **45°–60°** en els puntals inclinats.
- **Senyalització, molt preguntable perquè és un codi tancat:** la **"V"** marca l'estructura
  avaluada · **L-n** = nombre de víctimes vives · **D-n** = nombre de difunts · **"Clear"** =
  estructura buidada i revisada.
- **Senyals acústics (memoritzar en bloc):** **3 curts = evacuació** · **1 llarg = aturar-ho tot
  (silenci per escoltar)** · **1 llarg + 1 curt = reprendre** · **curts repetits = SOS**.
- **Estructura de comandament:** INSARAG i les unitats **USAR**; no confondre els nivells de
  classificació INSARAG amb els tipus de col·lapse.
- Oficials al banc: **0** *(tema nou del 2026)*

### T31 · Salvaments al medi natural terrestre
- **Blocs:** ORG · MEDI · TIPUS · VAL · CORD · REC · UPA · SEG
- ⚠️ **Tema sense càlcul ni xifres.** El nucli són **taules de mètodes** i les seves
  característiques creuades: **personal necessari · velocitat · efectivitat nocturna**. El motlle
  natural és la pregunta que **inverteix una característica** d'un mètode.
- **Els mètodes de recerca, amb el que els distingeix:** **extensiva** (ràpida i àmplia per vies
  transitables, persona **en moviment**, **poc personal**, gran velocitat) · **intensiva per
  línies naturals** (vorals i zones fosques, persona **estàtica**, més personal, alta efectivitat
  nocturna) · **intensiva per sectors** (batuda exhaustiva, equip **en paral·lel, alineat i
  separat regularment**, **cal solapar sectors**, molt personal, baixa velocitat, minuciositat
  molt alta) · **punts probables** (poc personal, velocitat mitjana, alta efectivitat nocturna) ·
  **contenció** (perímetre exterior cap a l'interior, persona **en moviment**, molt personal en
  poc temps).
- 🔴 **UPA = Últim Punt d'Albirament**, i el **Centre de Comandament es col·loca allunyat de
  l'UPA** per no contaminar el rastre. L'àrea de recerca es defineix **a partir de l'UPA** per
  cercles concèntrics.
- **Rastreig vs venteig:** rastreig = partícules **al terra**, cal **mostra d'olor** i preservar
  l'UPA; venteig = olor **dispersa a l'aire**, cal la zona **lliure de persones**.
- **Dates i seus:** **GRAE 1997** (fusió GRM + GRS; muntanya a Cerdanyola, Olot, la Seu d'Urgell i
  Valls · subaquàtic a Cerdanyola) · **GRCR 2007**, consolidat el **2022** amb seus a **Lleida i
  Vic**. Marc: **Llei 5/1994** + plans **NEUCAT** i **ALLAUCAT**.
- **Maniobres amb corda, cada una amb el seu material identificador:** ràpel = **dispositiu de
  frenada** · corda fixa = **bloquejadors (puny), pedal i arnès** · tirolina = **politja sobre
  corda tensionada** · passamans = **mosquetons i bagues** · polispast = **multiplica la força**.
- **Assegurar ≠ immobilitzar:** assegurar evita la **caiguda**; immobilitzar (collaret, fèrules,
  matalàs de buit) evita l'**agreujament de lesions**.
- Oficials al banc: **0** *(tema nou del 2026)*

### T32 · Accidents de mobilitat viària
- **Blocs:** INTRO · VEH · BUS · CAM · TREN · VAL · BIO · EST · ABOR · EXC · SEG
- ⚠️ **El tema més gran del temari (70 preguntes).** El gruix són **classificacions tancades**: el
  motlle natural és barrejar-ne dues i que l'opositor hagi de distingir-les.
- 🔴 **Les tres classificacions que més es presten a distractor creuat:**
  1. **Seguretat activa (abans, evita l'accident: ABS, ESP, sensors de fatiga) · passiva (durant,
     redueix lesions: cinturons, airbags, reposacaps, zones d'absorció, SRI) · terciària (després,
     facilita el rescat: **eCall**, identificació del vehicle)**.
  2. **Atrapament mecànic** (il·lès, no pot sortir per les deformacions) · **físic 1** (sense
     atrapament estructural, atrapat per **les seves pròpies lesions**) · **físic 2** (atrapament
     **estructural**, cal desplaçar elements). Les maniobres d'**excarceració** són **només** per
     al físic 2.
  3. **Alliberament controlat** (sense perill vital, prioritat **no agreujar**) · **immediat**
     (perill vital, prioritat **temps**) · **d'emergència** (cas extrem: **només aturada cardíaca
     presenciada o incendi no controlable**; maniobra de **Rautek**).
- **Xifres d'alta energia (memoritzar en bloc):** **>30 km/h sense** cinturó/SRI o **>45 km/h
  amb** · desplaçament **>7 m** · precipitació **>3 m** · més deformació de l'habitacle, activació
  de coixins, bolcada, expulsió de víctimes, TCE sever i fractures d'extremitats.
- **Estabilització primària en ordre de marxa:** **mínima 3 punts** (vehicles B) · **intermèdia 4**
  (B, o A **sense** extracció posterior) · **completa 5** amb la **cinquena falca** als baixos
  posteriors (A **amb** extracció posterior), **sense recolzar-la en elements tous**.
- **Distingir desmunt de desplaçament:** el **desmunt** retira (sostre, lateral) per crear espai
  d'accés; el **desplaçament** retorna l'element (sostre, muntant B, davantal, volant) a la seva
  posició per alliberar l'atrapament. Cada desplaçament té la seva zona corporal: **volant →
  tors** (❌ no extremitats inferiors) · **davantal → extremitats inferiors** · **muntant B →
  extremitats superiors** · **sostre → zona cranial**.
- **Vidres:** **laminat** = parabrisa, fragments adherits, **pot ser estructural** · **temperat** =
  finestretes i llunes, es fragmenta en trossos petits · **policarbonat** = molt difícil de trencar.
- **Xifres de vehicles pesants:** autobús **4 m** alçada · **2,55 m** (2,60 excepcional) amplada ·
  **13,5–18,75 m** longitud · autocar de 55 places fins a **18 t de PMA** · **ECE R66 des del
  1994** (espai de supervivència en bolcada; s'assaja **sense passatgers ni equipatge**) · camió a
  **24 V** amb bateries dobles.
- **Ferrocarril:** el **centre de control ferroviari** és **l'únic** que pot garantir que no hi
  circulin altres trens; cal confirmació **oficial** del tall de circulació **i** de la
  desconnexió de la tracció. Mai per inspecció visual.
- **Zonificació:** a la transició **calenta/tèbia** hi van tres àrees: **eines · ferralla · relleu
  i SOS**.
- Oficials al banc: **4**

### T33 · Rescat urbà
- **Blocs:** INTRO · NORM · TEC · MAN · SEGA · ASC · RESC · SEGB
- ⚠️ **Tema de dues meitats independents:** l'**alçada** (normativa, cordes, nusos, SAS, maniobres)
  i els **ascensors** (tres tipologies amb parts i maniobra pròpies). El motlle que més rendeix és
  el que **creua les tres tipologies d'ascensor**.
- 🔴 **Els tres ascensors i la seva maniobra, que no es poden barrejar:**
  · **Electromecànic d'adherència** → cambra de màquines (a dalt), motor + politja + cables +
    contrapès; el tall elèctric el **bloqueja pel fre del motor** → maniobra: tallar corrent,
    **desbloquejar el fre motor** i **girar el volant** fins a una planta transitable.
  · **Hidràulic** → **pistó amb oli a pressió**, **sense contrapès**, motor i bomba a un **armari
    tècnic a la planta baixa**; **no es pot elevar sense la bomba** → maniobra: **vàlvula de
    descàrrega manual**, la cabina **baixa** a la planta inferior.
  · **Sense cambra de màquines** → motor **gearless dins del forat**, quadre a un **armari de
    control** → maniobra: **desbloqueig automàtic**.
- **Geared = amb reductor (tradicional) · gearless = sense reductor (modern).** El gearless és el
  que permet suprimir la cambra de màquines.
- 🔴 **Xifra clau de seguretat en ascensors: cal activar com a mínim 2 de les 3 sèries de tall
  elèctric** — (1) obrir porta de qualsevol planta · (2) polsador d'emergència del **fossat** ·
  (3) polsador d'aturada d'emergència **sobre la cabina**. I l'aparell queda **fora de servei**
  després del rescat.
- **Normativa d'alçada:** **Llei 31/1995** (no s'aplica íntegrament en **catàstrofe o risc vital
  imminent**) · **RD 486/1997** (protegir caigudes de **>2 m**) · **RD 1215/1997 modificat pel RD
  2177/2004** (equips de treball; defineix **treball temporal en alçada** com el de **>2 m**). El
  procediment de Bombers surt del **RD 2177/2004**.
- **Els tres sistemes contra caigudes:** **retenció** (*impedeix* entrar a la zona de risc; no para
  caigudes ni sosté en suspensió) · **suspensió** (posiciona; **sempre amb anticaigudes**) ·
  **anticaigudes** (a l'**anella 'A'**; **no impedeix la caiguda, la para** → cal preveure
  l'**"alçada lliure"**). Sempre **dos punts**: progressió/suspensió + anticaigudes.
- **SAS = mínim 2 punts d'ancoratge.** Sis modalitats: simple · en línia · triangulat · de corda ·
  amb vehicle · amb bomber.
- **Nusos:** **vuit simple** = topall · **vuit resseguit/per sinus** = ancoratge a arnès o punt fix
  · **ballestrinca/pardal** = connexió ràpida ajustable · **Prusik i Machard** = **autoblocants**.
- **Escales:** **de ganxos** = dissenyada per **penjar-se** · **colissa** = dissenyada per ser
  **recolzada**. Bon parell per a distractor creuat.
- **Ràpel del bomber:** només si es donen **les dues condicions alhora** — cap punt fiable
  d'ancoratge fix **i** risc vital imminent.
- Oficials al banc: **0** *(tema nou del 2026)*

### T34 · Inundacions
- **Blocs:** INTRO · RIU · TIPUS · ZONA · VAL · MAN · RESC · REC · SUP · SEG
- 🔴 **TERCER LACES del temari.** Aquí la **A** són **punts d'ancoratge amb línia desembragable**
  (o punt de referència segur per a la retirada) i la **S**, **espai lliure d'aigua o punts
  elevats**. No confondre amb el de **T25** (forestals) ni amb el de **T30** (col·lapses): tots
  tres usen les mateixes lletres amb continguts diferents. És la trampa més neta del temari.
- **Períodes de retorn — taula tancada, la xifra més preguntable:** **T10 → 10 %** · **T50 → 2 %**
  · **T100 → 1 %** (el de la **planificació urbanística**) · **T500 → 0,2 %**. I les zones:
  **freqüent T10/T25** (risc mitjà-baix, camins i conreus) · **ocasional T50/T100** (risc
  significatiu, nuclis urbans baixos i polígons) · **excepcional T500** (risc alt en situacions
  extremes). ⚠️ El període de retorn **no és una predicció**: un T100 pot repetir-se dos anys
  seguits.
- 🔴 **Llindars de no-entrada per a rescatadors no especialitzats:** onatge **>2,5 m** al mar ·
  grau **>3** en rius i aigües braves · durant maniobres de **desembossament**. *(Referència: taula
  **Douglas** de l'estat de la mar.)*
- **Les tres famílies de maniobres de rescat, per grau d'exposició:** **indirectes** (sense entrar
  a l'aigua; **preferents en primera instància**; fallen si la víctima **no col·labora**) ·
  **directes** (alt risc; exigeixen **les tres condicions alhora**: formació + EPI aquàtic +
  personal de suport a la vora) · **combinades** (contacte + recuperació des de terra; per a
  **aigües vives, corrents o llargs recorreguts**). Dins de les combinades: **armilla amb bossa i
  corda** (rieres, torrents, canals) vs **línia de rescat amb cap flotant** (platges i litoral).
- **Zonatge aquàtic:** la **zona calenta** engloba **com a mínim la làmina d'aigua o qualsevol
  superfície inestable**, i es divideix en **zona d'aigua (o crítica)** = contacte **voluntari** i
  **zona humida** = marges i riberes amb contacte **involuntari**.
- **Regla "un dins / un fora":** per cada bomber al medi aquàtic, un altre **a fora, operatiu**,
  amb equip complet i línia de recuperació preparada. Més **guaita aigües amunt** i **recursos
  aigües avall**.
- **Xifres i noms:** inundacions = **>40 %** dels desastres naturals del món · **Vallès Occidental
  1962** (~1.000 morts) · **Bages i Baix Llobregat 1971** (21 morts) · **Tarragona 1994** · **Ebre
  2018/2021/2023** · **Espluga de Francolí 2019** (apuntalament post-inundació).
- **Grups:** **GRAE Subaquàtic** (aigües vives i obertes, espais confinats inundats, pous;
  activació **des dels primers moments**) i **GREC** (valoració estructural post-inundació). No
  confondre'ls.
- **Mesures estructurals** (obres: dics, murs, basses de laminació; cost elevat) vs **no
  estructurals** (planificació i normativa; l'**acció més important** és la **cartografia de zones
  inundables + regulació urbanística**).
- **Eines digitals:** **Mapa interactiu de Protecció Civil** = capes de risc i punts d'actuació
  prioritària · **aforadors de l'ACA** = cabals en temps real de les **conques internes** · **SAIH
  Ebro** = **només conca de l'Ebre**.
- Oficials al banc: **1**

