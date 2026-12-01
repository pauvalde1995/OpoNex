---
tags: [banc, resum]
description: Resum del remapeig del banc oficial al temari 2026 — què s'ha fet, què surt i què necessita la teva decisió
data: 2026-07-27
---

# Banc 2026 · resum del remapeig

> **Llegeix això primer.** Feina feta el **27/07/2026** mentre no hi eres.
> Fitxers d'aquesta carpeta: `banc_2026.json` + `.csv` (el banc viu) · [[EXCLOSES]] (què queda
> fora i per què). **El que necessita el teu ✅ és la §3 d'aquest mateix fitxer.**

---

## 1. Què s'ha fet

S'ha construït un **banc nou** des dels 6 exàmens oficials `.md`, com vas demanar, en comptes de
pedaçar el consolidat vell. Els **`Examen-*.md` no s'han tocat**: són l'arxiu històric i el banc
nou és un producte derivat.

| | |
|---|---:|
| Preguntes als 6 exàmens | **630** |
| ✅ **Entren al Banc 2026** | **565** *(89,7%)* |
| ❌ Excloses (registrades a [[EXCLOSES]]) | **65** *(10,3%)* |

**Cap pregunta s'ha esborrat.** Les 65 excloses queden amb id, enunciat i motiu, i es poden
recuperar quan vulguis.

*Actualitzat el 28/07 amb els veredictes de Pau: `V-14`, `V-11` i les 31 fronteres.*

### D'on surt cada decisió

| Via | Preg. | Com |
|---|---:|---|
| Mapa directe del delta vell→nou | 438 | automàtic, verificat per mostreig |
| **Revisades a mà una a una** | **114** | els 112 splits + les correccions de la passada de captura |
| Anul·lades classificades a mà | 17 | no porten tag de tema als `.md` |
| Temes eliminats, revisats un a un | 57 | contra les bases literals del DOGC |

✅ **El consolidat vell està arxivat** a `OPOVAULT/_Meta/_Arxiu/Banc_vell/` (tenia 525 files, numeració
antiga i li faltava el 2025), juntament amb el hold-out cec de 2025, que ja no fa falta.

---

## 2. El pes real per tema *(sobre el que segueix en temari)*

**565 preguntes** al banc · **285** a les 3 últimes convocatòries (23, 24, 25).
*Recalculat el 28/07 amb els veredictes de les fronteres aplicats.*

| # | Tema | Preg. | % | 3 últimes | % |
|:--:|---|--:|--:|--:|--:|
| **T1** | Constitució, Estatut i Administració | 15 | 2,7% | 4 | 1,4% |
| **T2** | Funció pública | 12 | 2,1% | 5 | 1,8% |
| **T3** | PRL i EPI | 12 | 2,1% | 4 | 1,4% |
| **T4** | Igualtat | 7 | 1,2% | 6 | 2,1% |
| **T5** | Política lingüística 🆕 | 0 | — | 0 | — |
| **T6** | SPEIS i protecció civil | 12 | 2,1% | 6 | 2,1% |
| **T7** | Guàrdia i Interior | 8 | 1,4% | 4 | 1,4% |
| **T8** | Teoria del foc i agents extintors | **68** | **12,0%** | 34 | 11,9% |
| **T9** | Física | **67** | **11,9%** | 33 | 11,6% |
| **T10** | Química | 33 | 5,8% | 18 | 6,3% |
| **T11** | Electricitat | 36 | 6,4% | 22 | 7,7% |
| **T12** | Instal·lacions | **50** | **8,8%** | 31 | 10,9% |
| **T13** | Hidràulica i bombes | **41** | **7,3%** | 21 | 7,4% |
| **T14** | Cartografia i orientació | 19 | 3,4% | 3 | 1,1% |
| **T15** | Construcció | **57** | **10,1%** | 24 | 8,4% |
| **T16** | Assistències tècniques 🆕 | 0 | — | 0 | — |
| **T17** | Comunicacions per ràdio 🆕 | 0 | — | 0 | — |
| **T18** | Vehicles d'intervenció 🆕 | 0 | — | 0 | — |
| **T19** | Conducció i mecànica | 14 | 2,5% | 12 | 4,2% |
| **T20** | EPI | 0 | — | 0 | — |
| **T21** | Gestió d'emergències 🆕 | 2 | 0,4% | 0 | — |
| **T22** | Sistema de Comandament 🆕 | 0 | — | 0 | — |
| **T23** | Prevenció d'incendis | 33 | 5,8% | 17 | 6,0% |
| **T24** | Incendis estructurals 🆕 | 0 | — | 0 | — |
| **T25** | Incendis forestals 🆕 | 0 | — | 0 | — |
| **T26** | Incendis diversos 🆕 | 0 | — | 0 | — |
| **T27** | Riscos NRBQ | 32 | 5,7% | 15 | 5,3% |
| **T28** | Assistència sanitària | **42** | **7,4%** | 24 | 8,4% |
| **T29** | Múltiples víctimes 🆕 | 0 | — | 0 | — |
| **T30** | Estructures col·lapsades 🆕 | 0 | — | 0 | — |
| **T31** | Medi natural terrestre 🆕 | 0 | — | 0 | — |
| **T32** | Mobilitat viària 🆕 | 4 | 0,7% | 2 | 0,7% |
| **T33** | Rescat urbà 🆕 | 0 | — | 0 | — |
| **T34** | Inundacions 🆕 | 1 | 0,2% | 0 | — |

### 🔴 El titular: **13 temes tenen ZERO preguntes oficials**

T5 · T16 · T17 · T18 · T20 · T22 · T24 · T25 · T26 · T29 · T30 · T31 · T33 — i altres dos (T21, T34) en tenen **1 o 2**.
Tots són temes **nous del 2026**: mai s'han preguntat perquè no existien.

> 🔺 **T25 i T26 han caigut a zero el 28/07.** Tenien 2 i 1 pregunta, però eren *fronteres*
> heretades de temes eliminats (usos del sòl, superfície forestal, pressió del GNC) i Pau les
> ha tret. Vol dir que **els incendis forestals i els diversos no tenen ni una sola pregunta
> oficial** que els correspongui — tot i ser dos temes operatius de primer ordre al 2026.

**Els 10 temes de sempre concentren el 81% de l'històric** (T8, T9, T15, T12, T28, T13, T11,
T10, T23, T27). Però el temari 2026 **ha girat cap a l'operatiu**: 15 dels 34 temes són d'
«Intervenció bàsica en…».

> ⚠️ **Conseqüència directa per a l'estratègia del banc de preguntes:** el pes històric
> **no pot dir quantes preguntes generar** dels 15 temes nous — el seu pes històric és zero i
> el seu pes real al 2026 no serà zero. Per a aquests temes caldrà un altre criteri (volum de
> bases, nombre de seccions del manual, o el teu criteri d'opositor). Aquesta és la primera
> decisió de la propera sessió.

---

## 3. ✅ DECISIONS — **totes tancades el 28/07**

> Ja no queda res pendent en aquesta secció. Els veredictes estan **aplicats** al
> `banc_2026.json` i al `.csv`. El detall de les 17 fronteres, una a una amb l'enunciat sencer,
> a [[REVISIO_FRONTERES]].

| | Assumpte | Preg. | Proposta | Veredicte |
|---|---|---:|---|---|
| **`V-14`** 🆕 | **Mecànica interna del motor** (cicle de 2 i 4 temps, culata, cigonyal, turbo, injecció, lubricació). Les bases de T19 només inclouen «mecànica bàsica per a **conductors**» i el manual EQIP.002 l'ha eliminada. **Cap dels 34 temes la cobreix.** | **15** | `fora-2026` | ✅ *(28/07)* |
| **Fronteres** | Casos on la pregunta encaixa a dos temes o just a la vora *(§B)* | **31** | aplicada la meva proposta | ✅ *(28/07)* — 14 tancades per `V-14` + **17 revisades una a una** a [[REVISIO_FRONTERES]]: 12 confirmades, 5 canviades |
| **`V-11`** | **BLEVE**: les bases la posen a T27, el banc la té a T8 | 4 | es queden a **T8** | ✅ *(28/07)* |
| **Recuperades** | Preguntes de temes eliminats que **sí** tenen lloc al temari 2026 *(§A)* | 11 → **9** | entren | ⬜ **pendent** — ara a [[REVISIO_FRONTERES]] §7 |

> ℹ️ Eren **11**; el 28/07 en vas treure dues (`81/21#48` i `81/24#11`, dades de Catalunya), així
> que **en queden 9** al banc esperant el teu ✅.

**Les 57 de temes eliminats**: **11 recuperades · 46 fora** (aquestes, a [[EXCLOSES]] §1 i §3).
Cinc estaven **mal tagejades d'origen** i eren vigents — una de l'ADR classe 7 catalogada com a
«Meteorologia», una d'instal·lació de comptadors com a «Geografia física».

---

## A · Preguntes de temes eliminats que proposo RECUPERAR

Aquestes tornen al banc perquè les bases 2026 sí que les cobreixen:

| Id | Proposta | Enunciat | Argument | ✅/❌ |
|---|:--:|---|---|:--:|
| `81/19.1#103` | **T15** | La resistència mecànica d’un element de fusta: | La fusta com a MATERIAL de construcció: la nota T15 recull que és higroscòpica i que la resistència depèn de la humitat. |  |
| `81/19.1#78` | **T15** | Quina d’aquestes fustes és d’una conífera: | Coníferes vs frondoses: la nota T15 ho té a la fitxa de la fusta (pi/avet coníferes, roure/faig frondoses). |  |
| `81/19.2#37` | **T14** | Les línies que uneixen punts d’igual pressió en un moment donat, se le | Isòbares = isolínies. La nota T14 té la taula d'isolínies (isohipsa, isòbara, isòbata, isohieta, isoterma). |  |
| `81/23#103` | **T15** | Indiqueu l’afirmació CORRECTA respecte als materials constructius segü | Materials constructius (guix, fusta, acer, formigó): combustibilitat i conductivitat tèrmica. Taula de materials de T15. |  |
| `81/23#76` | **T19** | Indica l’afirmació CORRECTA en relació amb els vehicles elèctrics: | MAL TAGEJADA (Vegetació): cables d'alta tensió TARONJA del vehicle elèctric. La nota T19 ho recull explícitament (annex) |  |
| `81/23#82` | **T27** | Segons l'ADR, un producte amb una classe de perill 7 correspon a: | MAL TAGEJADA d'origen (Meteorologia): és ADR classe 7 = matèries radioactives. Bases T27: «Identificació de matèries per |  |
| `81/23#86` | **T12** | En una instal·lació d’enllaç per a un edifici amb centralització de co | MAL TAGEJADA (Geografia física): instal·lació d'enllaç i situació del comptador. La nota T12 la respon. |  |
| `81/23#91` | **T15** | Quin tipus d'estructures poden ser analitzades i resoltes simplement m | MAL TAGEJADA (Meteorologia): estructures isostàtiques i 1a llei de Newton. La nota T15 tracta isostàtic/hiperestàtic. |  |
| `81/23#92` | **T9** | Respecte de la temperatura, quina de les següents afirmacions és CERTA | MAL TAGEJADA (Geografia física): la temperatura com a magnitud escalar i unitat del SI. Bases T9: «magnituds escalars i  |  |

---

## B · Fronteres

| Id | Proposta | Enunciat | Argument | ✅/❌ |
|---|:--:|---|---|:--:|
| `81/25#30` | **T9** | Com s'anomena el moment d’una força tangencial aplicada a una det | moment d'una força tangencial (parell). Bases T9: «forces i parells de forces». Alternativa: T19, que tracta el parell motor. |  |
| `81/19.2#105` | **T11** | En els motors de corrent altern, segons la forma en què gira el r | motors de corrent altern segons el gir del rotor (síncron/asíncron). Mateix cas que 81/21#35. |  |
| `81/21#35` | **T11** | En un cotxe elèctric, indiqueu l’afirmació correcta en relació am | motor síncron d'un cotxe elèctric. La regla antiga enviava els motors elèctrics AC al tema de motors (avui T19), però T11 és  |  |
| `81/21#30` | **T12** | La quantitat de quilòmetres que es poden recórrer amb una vehicle | unitats de capacitat d'una bateria. La regla antiga ratificada deia «bateries i la seva capacitat → components elèctrics», qu |  |
| `81/23#13` | **T12** | Les característiques bàsiques d’una bateria d’un vehicle de motor | característiques bàsiques d'una bateria. Mateix cas que 81/21#30. |  |
| `81/19.1#88` | **T13** | El carburador en un motor, per fer la barreja aire/gasolina, apro | el carburador aprofita l'efecte Venturi. La regla ratificada envia Venturi/Bernoulli a hidràulica (avui T13); el subjecte, pe |  |
| `81/21#48` | **T25** | Respecte als usos del sòl, quina és la tipologia de superfície am | usos del sòl, la superfície forestal com a majoritària. Mateix cas que 81/24#11. |  |
| `81/24#11` | **T25** | Pel que fa a la superfície forestal de Catalunya, quina afirmació | superfície forestal de Catalunya (>60%). La nota T25 parla de «l'augment de la superfície forestal» com a causa del canvi de  |  |
| `81/23#21` | **T26** | El dipòsit de combustible dels vehicles amb motor de gas natural  | pressió d'emmagatzematge del GNC (200 bar). Bases T26: «nous riscos associats als sistemes de propulsió» en incendis de vehic |  |
| `81/19.2#22` | **T32** | En relació amb els combustibles dels motors bivalents, podem afir | GLP vs GNC en motors bivalents. Bases T32: «sistemes de propulsió». Alternativa: T12 (gasos inflamables) o fora amb el bloc d |  |
| `81/19.2#42` | **T32** | Els components dels motors en sistema híbrid són: | components d'un sistema híbrid. Bases T32: «sistemes de propulsió». |  |
| `81/24#18` | **T32** | Els cotxes elèctrics i híbrids tenen diferents nomenclatures sego | nomenclatura FCEV/PHEV/HEV. Bases T32: «sistemes de propulsió». |  |
| `81/19.1#26` | **fora** | Què és un avenc? | definició d'avenc. T31 cobreix l'espeleorescat i les coves com a entorn, però la pregunta és una definició de forma del relle |  |
| `81/19.1#3` | **fora** | En un motor de dos temps i un cilindre, quantes voltes dona el ci | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/19.1#53` | **fora** | Amb un turbocompressor, què aconseguim? | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/19.1#60` | **fora** | Quin circuit és l'encarregat d'extreure el carburant del dipòsit, | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/19.1#65` | **fora** | Entre quines peces se situa, generalment, el col·lector d’admissi | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/19.1#98` | **fora** | En els motors dièsel de què s'omplen els cilindres durant el temp | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/19.2#4` | **fora** | La culata és la coberta metàl·lica que forma la tapa superior del | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/19.2#58` | **fora** | El vent que procedeix d’un rumb de 135º rep el nom de: | rumb de 135° = Xaloc. T14 cobreix orientació i brúixola, però la rosa dels vents amb noms de vents locals no hi és → proposo  |  |
| `81/19.2#79` | **fora** | L’any 1999 va implantar-se a Catalunya un nou sistema de codifica | codificació de la xarxa de carreteres de 1999 (primer dígit segons direcció). T14 representa la xarxa de carreteres a la cart |  |
| `81/19.2#81` | **fora** | Quins són els quatre temps per ordre del cicle d'un motor d'explo | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/19.2#88` | **fora** | Els components del sistema de lubricació d'un motor de gasolina i | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/21#56` | **fora** | Quina de les definicions següents és CORRECTA respecte del turboc | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/21#66` | **fora** | L’any 1999 va implantar-se a Catalunya un sistema de codificació  | igual que 81/19.2#79 (mateixa pregunta amb una altra direcció). |  |
| `81/23#27` | **fora** | En els motors alternatius, la cambra de combustió ocupa el volum  | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/23#51` | **fora** | En termes generals, quina és l’afirmació CORRECTA: | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/24#85` | **fora** | El compressor volumètric de tipus Roots consisteix en dos engrana | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/25#2` | **fora** | Estàs situat al municipi de Vandellòs i es declara un incendi for | corredor viari d'evacuació en un incendi forestal. T21 cobreix les mesures de protecció a la població i T25 l'incendi, però l |  |
| `81/25#29` | **fora** | Actualment, alguns motors de combustió, com els dels camions de b | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |
| `81/25#91` | **fora** | Un motor de combustió dièsel d'un camió de bombers amb una estruc | 🔴 BLOC SENCER A DECIDIR (V-14). Mecànica INTERNA del motor de combustió: cicle de 2 i 4 temps, cigonyal, culata, col·lectors, |  |

---

## C · Decisions de bloc

| Id | Assumpte | Proposta | ✅/❌ |
|---|---|---|:--:|
| **`V-14`** | Les **14 preguntes de mecànica interna del motor** (+1 anul·lada): cap base dels 34 temes les cobreix | `fora-2026` | ✅ |
| **`V-11`** | Les **4 preguntes de BLEVE**: les bases la posen a **T27**, el banc les té a **T8** | es queden a **T8** | ✅ |
| **Anul·lades** | Les **17 anul·lades pel tribunal** no porten tag de tema; les he classificat | entren al banc amb `estat_contingut = anulada` (compten a estadístiques, no es serveixen) | |
| **Reserva** | Les preguntes **96–105** de cada convocatòria són de reserva | entren, marcades amb `reserva = true` (decisió teva del 09/07) | |

---

## 4. Decisions teves ja aplicades

- **Les preguntes que citen el Decret 12/2023 i el DL 1/1997 es queden bones** (les bases encara
  citen el 12/2023). No s'ha creat cap estat `resposta_caduca`.
- Les **4 que citen el Decret 243/2007** (derogat, i que les bases ja no citen) queden
  `estat_contingut = norma_derogada`: no es generen, sí compten a estadístiques.
- Les **16 anul·lades** que entren queden `estat_contingut = anulada`, amb tema assignat.
- Les de **reserva** (núm. 96–105) entren marcades amb `reserva = true`.
- **V2 (escriure les `Clau d'examen` a cada nota) queda per després**, com vas dir.

---

## 5. Format del banc

Cada fila de `banc_2026.json` / `.csv`:

`id` · `examen` · `anio` · `num` · `reserva` · **`tema`** (1–34) · `bloc_vell` · `correcta` ·
`enunciat` · `opcio_a…d` · `estat_contingut` · `confirmat` · `frontera` · `metode` · **`motiu`** ·
`tema_vell` · `tema_vell_nom` · `ancora` · `nota`

`metode` diu com es va decidir cada fila (`auto` pel mapa del delta · `revisada` a mà ·
`anulada-classificada`) i **`motiu`** guarda l'argument de les 114 revisades una a una: per què
va a aquest tema i no a un altre. Així la decisió es pot auditar sense tornar a llegir-ho tot.

`ancora` (el § de la nota que respon la pregunta) està **buit**: s'omplirà quan fem V2.
La resta ja és el que necessita la taula `questions` de Supabase.

⚠️ **Deute detectat:** `_Meta/Diseno-BD.md` encara diu `tema_numero between 1 and 32` i
`bloc between 1 and 13`. Cal pujar-ho a **34 temes** abans de l'ETL.

---

## 6. Què toca ara

1. **Revisar [[RESUM]] §3** — sobretot `V-14` (15 preguntes) i les 31 fronteres.
2. **Regenerar [[ESTADISTICAS]]** amb aquests pesos (ara són provisionals els vells).
3. **Decidir el criteri de volum per als 15 temes nous** sense històric → i amb això, tancar
   l'**estratègia del banc de preguntes** que havíem començat a dissenyar.
