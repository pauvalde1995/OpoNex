---
tema: 17
titol: Comunicacions per ràdio
bloc: "E · Mitjans i suport a la intervenció"
font: "[[Tema-17-MAN.COMU.000.pdf]]"
font_codi: MAN.COMU.000 (V.1, 2026)
estat: revisat
revisat: "2026-07-27 (V1 ✅ Pau — reproducció del manual oficial; cobertura de bases verificada)"
preguntes: "[[P17_Comunicacions_radio]]"
generat: 2026-07-17 (des del manual oficial New)
manual_versio: "01"
manual_data_versio: 2026-02-01
manual_canvis: Redacció inicial del document
fidelitat: molt alta (text complet del manual, inclosos els dos annexos; només netejat d'artefactes d'extracció)
---

| | Significat |
|:--:|---|
| 🔴 | Alt rendiment: això cau |
| ⚠️ | Parany / matís que enganya |
| 🔑 | Clau d'examen (amb ID) |
| ⚖️ | Discrepància entre fonts |
| 🔥 | Definició estrella |

# T17 · Comunicacions per ràdio

> Reproducció **completa** del manual **MAN.COMU.000 · Comunicacions per ràdio en les
> actuacions** (Versió 01, 01/02/2026, DGPEIS-ISPC): tot el text i els dos annexos. Només
> s'han netejat els artefactes d'extracció. Font: [[Tema-17-MAN.COMU.000.pdf]]. Fronteres a [[_Fronteres]].

## Índex
1. [[#1. Introducció]]
    - [[#1.1. Comunicació com a eina de comandament i seguretat]]
    - [[#1.2. Breu evolució de les comunicacions operatives]]
2. [[#2. Fonaments i principis de la comunicació en emergències]]
    - [[#2.1. Elements bàsics de la comunicació]]
    - [[#2.2. Particularitats de la comunicació per ràdio]]
    - [[#2.3. Comunicació orientada a l'operativa]]
    - [[#2.4. Com és una bona comunicació operativa?]]
    - [[#2.5. Aspectes tècnics]]
    - [[#2.6. Els principis bàsics de les comunicacions en les intervencions]]
3. [[#3. Estructurar les comunicacions habituals]]
    - [[#3.1. Marcadors estandarditzats de comunicació]]
    - [[#3.2. Inici de la comunicació]]
    - [[#3.3. Desenvolupament del missatge]]
    - [[#3.4. Finalització de la comunicació]]
    - [[#3.5. Altres comunicacions]]
4. [[#4. Organització de les comunicacions per ràdio en les intervencions]]
    - [[#4.1. El pla de comunicacions]]
    - [[#4.2. Organització de les comunicacions en intervencions habituals]]
    - [[#4.3. Organització de les comunicacions en gran emergència]]
    - [[#4.4. Garantir la migració correcta de canals]]
5. [[#5. La xarxa Rescat i les emissores]]
    - [[#5.1. Característiques de la xarxa Rescat]]
    - [[#5.2. Tipus de comunicacions dels transceptors portàtils]]
    - [[#5.3. Tipus de comunicacions disponibles]]
    - [[#5.4. Funcionalitats avançades: Pont ràdio i Mode repetidor]]
    - [[#5.5. Recomanacions operatives]]
6. [[#Annexos del manual]] *(marcadors estàndard i codis ZULU — contingut oficial)*

*Seccions complementàries (no numerades, derivades o alienes al manual):*
- [[#Fórmules i xifres clau]] · [[#Vocabulari]] · [[#Annex]]

> ⚠️ **No confondre:** `## Annexos del manual` és **contingut oficial** del MAN.COMU.000
> (les taules de marcadors i codis). `## Annex`, al final, és la secció de la **convenció 8**
> amb el delta vell→nou.

## 1. Introducció
En qualsevol intervenció d'emergència, la comunicació és una eina essencial de treball: transmet ordres i informacions crítiques, i uneix tots els components d'una operació (comandaments, unitats, equips, suport i centres de control). Una comunicació efectiva és una qüestió de **seguretat, eficiència i coordinació**. Els principis bàsics són **brevetat, claredat i disciplina**.

### 1.1. Comunicació com a eina de comandament i seguretat
Una bona decisió presa a temps pot dependre d'un missatge ben estructurat; a l'inrevés, una informació mal formulada o ambigua pot comprometre la seguretat dels intervinents. La comunicació no és només una acció tècnica, sinó una **competència professional essencial**, igual que les maniobres o les tècniques d'extinció.

### 1.2. Breu evolució de les comunicacions operatives
Durant dècades els bombers van treballar sense emissores (veu directa, gestos, avisos manuals, telèfon fix), actuant parcialment a cegues. L'arribada dels **transceptors de ràdio portàtils i mòbils** va suposar un canvi radical. Les ràdios han evolucionat de models analògics amb cobertura limitada a sistemes digitals **TETRA**; de ràdios per unitat a comunicació entre múltiples equips; i de xarxes locals a la integració amb sales de control. Avui, les eines de gestió geogràfica (**SIG**, com l'ArcGIS) complementen les comunicacions, visualitzant en temps real la localització dels recursos i alliberant capacitat del canal de ràdio. Tanmateix, **la comunicació per ràdio continua sent l'eina fonamental** per la seva robustesa i independència tecnològica quan altres sistemes fallen (com va quedar evidenciat durant l'**apagada tecnològica de l'abril de 2025**).

## 2. Fonaments i principis de la comunicació en emergències

### 2.1. Elements bàsics de la comunicació
Tota comunicació és un procés, com a mínim, entre dues parts, amb aquests elements:
- **Emissor:** qui emet el missatge.
- **Receptor:** qui el rep.
- **Canal:** mitjà físic pel qual es transmet.
- **Codi:** conjunt de signes i regles.
- **Missatge:** contingut que es vol transmetre.
- **Situació o context:** situació en què es desenvolupa l'acte comunicatiu.

Quan un element falla (missatge massa llarg, canal saturat, receptor desconcentrat), es produeix un error de comunicació amb possibles conseqüències greus.

### 2.2. Particularitats de la comunicació per ràdio
- **No hi ha comunicació visual** → cal ser més explícits i precisos.
- **La informació pot ser escoltada per tercers** → mantenir la professionalitat.
- **Només un emissor pot parlar alhora** → evitar interferències.
- **El canal és un recurs compartit** → ser breu i rellevant.

Per tot això, la comunicació per ràdio requereix **disciplina, brevetat i estructura clara**.

### 2.3. Comunicació orientada a l'operativa
No n'hi ha prou amb saber parlar: cal **comunicar operativament**: pensar abans de parlar (què vull dir, qui ho ha de rebre, és rellevant ara?), usar llenguatge funcional (curt i directe), seleccionar la informació (només l'útil), conèixer el rol i la posició pròpia, i respectar la jerarquia comunicativa (seguir la cadena de comandament).

### 2.4. Com és una bona comunicació operativa?
- **Clara:** evita ambigüitats i dobles interpretacions.
- **Precisa:** transmet exactament el que es vol dir, amb dades concretes.
- **Breu:** mínim de paraules per al màxim d'informació útil.
- **Estructurada:** segueix una pauta coneguda per emissor i receptor.
- **Confirmada:** el receptor entén i respon ("Rebut", "Afirmatiu"...).

No és una qualitat innata: es millora amb la pràctica i l'entrenament.

### 2.5. Aspectes tècnics
L'ús del micròfon (**PTT**) pot originar problemes de recepció. Cal:
- Mantenir el micròfon a **2 o 3 cm** de la boca.
- Esperar el temps necessari per entrar en xarxa.
- Configurar l'aparell amb el canal adient.
- Tenir les connexions del micròfon i el terminal ben connectades.

Cal respectar el **temps de connexió i desconnexió** (entrada i sortida en xarxa) per evitar missatges escapçats (p. ex. "tiu" en lloc d'"afirmatiu"): primer prémer el botó de connexió i, després d'un parell de segons, parlar.

> ⚠️ **Discrepància al temari oficial:** el §2.5 diu esperar «un parell de segons» després de prémer el PTT · el §5.5 diu «1 segon». A l'examen, quedar-se amb la idea (esperar l'entrada en xarxa abans de parlar), no amb la xifra.

### 2.6. Els principis bàsics de les comunicacions en les intervencions

#### 2.6.1. Respecte la jerarquia i cadena de comandament
Les transmissions segueixen la cadena de comandament; només es poden saltar nivells si hi ha un aspecte crític operatiu o de seguretat. Principi de **cadena i línia de comandament (+1/−1)**: comunicar/informar amb el comandament directe (**+1**) i només donar ordres al personal que depèn directament de mi (**−1**).

#### 2.6.2. Prioritzar els missatges segons la urgència
1. **Seguretat de les persones** (víctimes, bombers, civils).
2. **Aspectes operatius** (maniobres, estratègia, recursos).
3. **Informacions o gestions no operatives.**

#### 2.6.3. Ús disciplinat i responsable de la xarxa
Mantenir escolta activa del canal; abans de parlar, esperar que finalitzin les transmissions en curs; no interrompre un missatge (tret que sigui prioritari o crític); parlar només quan sigui necessari.

#### 2.6.4. Parlar amb claredat i concreció
Pensar què es vol dir, a qui va dirigit i què s'espera com a resposta. Missatges clars i sense ambigüitats, concrets i breus. *Exemples a evitar:* "Això està una mica complicat aquí i potser caldria fer alguna cosa"; "En principi tots estem bastant bé... de moment".

#### 2.6.5. Utilitzar marcadors i estructures estàndards
Usar frases i marcadors estàndards com **REBUT, PRIORITARI, CANVI o TALLO**. Per evitar errors, substituir el simple "sí" o "no" per **"afirmatiu"** i **"negatiu"**.

#### 2.6.6. Confirmar i validar sempre els missatges
Cap comunicació està completa sense la confirmació del receptor. La validació pot ser: **confirmació simple** ("Rebut per…") o **confirmació d'ordre o maniobra** ("Rebut, iniciem maniobra d'extinció") en comunicacions crítiques.

#### 2.6.7. Adaptar la comunicació a l'entorn i canal
En entorns difícils (sorollosos, baixa cobertura): parlar més a poc a poc; repetir dades importants (adreces, números, codis); usar codis fonètics i pronunciar dígits separats ("u-cinc-zero" per 150). L'objectiu és que el receptor **entengui** el missatge, no només que l'escolti.

## 3. Estructurar les comunicacions habituals

### 3.1. Marcadors estandarditzats de comunicació
Els marcadors estàndard són paraules o expressions predefinides que estructuren i clarifiquen els missatges: marquen el torn de paraula, confirmen la recepció i ordenen la conversa. El seu ús sistemàtic millora l'eficàcia, la disciplina i la seguretat, i manté un **llenguatge comú** entre unitats, comandaments i sales de control. Els marcadors i codis estan llistats als **annexos 1 i 2**.

### 3.2. Inici de la comunicació
Abans de parlar, comprovar que el canal està lliure. L'encapçalament **anomena primer la unitat receptora i després l'emissor**. Exemple: *"Control, per 10.40..."* o *"Control, 10.40 demanant..."* (el marcador **{DEMANANT}** reforça que és una petició). No cal el marcador {CANVI} en aquest primer missatge. Quan la unitat receptora està preparada, respon amb **{ENDAVANT}** seguit de l'indicatiu de l'emissor: *"Endavant 10.40."*

### 3.3. Desenvolupament del missatge
L'emissor transmet el missatge de manera clara i concisa i el tanca amb **{CANVI}** (indicant que espera resposta). El receptor confirma amb **{REBUT PER}** seguit del seu indicatiu: *"Rebut per 06.40."* En comunicacions crítiques o ordres, és recomanable que el receptor **repeteixi un breu resum** del missatge: *"Rebut per 06.40, incendi d'habitatge al carrer Foment 28 de Granollers."*

### 3.4. Finalització de la comunicació
Un cop finalitzat el darrer missatge, s'usa **{CANVI I TALLO}**. Exemple: *"(SCT) 10.40 podeu tornar al parc, canvi" → "Rebut per 10.40, canvi i tallo."*

### 3.5. Altres comunicacions

#### 3.5.1. Comunicació de números i coordenades
Els valors numèrics (graus, coordenades, telèfons) es diuen **dígit per dígit** o en parelles segons el context, amb pausa entre cada un. Exemple: *"Control per Graf 03. Veiem focus secundari a curs 1-5-0 graus respecte a la nostra posició."*

#### 3.5.2. Utilitzar l'alfabet radiofònic internacional
Per transmetre noms propis, codis alfanumèrics o matrícules, cal **lletrejar** amb l'alfabet radiofònic internacional (estàndard en aviació, marítim, emergències i forces armades), que evita confondre lletres de fonètica similar (B/D, M/N):

| A Alfa | B Bravo | C Charlie | D Delta | E Echo | F Foxtrot | G Golf |
|---|---|---|---|---|---|---|
| **H** Hotel | **I** Índia | **J** Juliet | **K** Kilo | **L** Lima | **M** Mike | **N** November |
| **O** Oscar | **P** Papa | **Q** Quebec | **R** Romeo | **S** Sierra | **T** Tango | **U** Uniform |
| **V** Victor | **W** Whiskey | **X** X-ray | **Y** Yankee | **Z** Zulu | | |

Exemple: *"Nom de carrer desconegut. Lletrejo: Sierra – Alfa – Lima – Victor – Alfa – Delta – Oscar – Romeo."*

#### 3.5.3. Comunicacions en espera
Si un emissor no rep resposta immediata, ha d'esperar **30 segons** abans de repetir el missatge. El receptor, si no pot atendre, ha d'indicar a l'emissor si pot procedir: *"Esperi Papa 10.40..." → "Endavant Papa 10.40..."*

#### 3.5.4. Gestió del silenci de ràdio
En moments crítics, el cap d'intervenció pot ordenar **silenci de ràdio**, amb excepció dels missatges estrictament operatius: *"Atenció: SILENCI DE RÀDIO. Només missatges sobre l'accident."* Evita la saturació del canal.

#### 3.5.5. Comprovació d'emissora
Assegura el bon funcionament del terminal (a l'inici de guàrdia, abans de sortir o en cas de dubte). Format: *"Control, aquí Parc de Vic, comprovació portàtil, canvi." → "Vic, es rep cinc sobre cinc, canvi."* El valor fa referència a la **qualitat del senyal, escala d'1 a 5**:
1. **Inintel·ligible** (incomprensible).
2. **Intel·ligible de manera intermitent** (esporàdic o amb dificultat).
3. **Intel·ligible amb dificultat** (s'entén amb esforç).
4. **Intel·ligible** (es rep amb claredat).
5. **Perfectament intel·ligible** (fort i clar, màxima claredat).

## 4. Organització de les comunicacions per ràdio en les intervencions
En actuacions a gran escala, els sistemes de comunicació poden col·lapsar per la complexitat, l'elevat nombre de recursos i la necessitat de transmetre missatges urgents. Tots els partícips són **igual i directament responsables** de mantenir el procés de comunicacions funcional.

### 4.1. El pla de comunicacions
El desplegament d'un pla de comunicacions proporcional a la gravetat és responsabilitat del **cap d'intervenció**. Forma part del **Pla d'acció de la intervenció (PAI)** i ha de garantir la connexió fluïda entre els equips operatius, amb la **Sala de Control Territorial (SCT)** i, si escau, amb el **Centre de Comandament desplegat (CCB/CCA)**. Ha de respectar l'estructura jeràrquica i preveure canals diferenciats si cal segmentar l'escenari.

#### 4.1.1. Comunicació entre comandaments i equips
Cadascú ha de poder comunicar amb el personal amb qui té relació directa. Els **comandaments** mantenen comunicació amb els equips que tenen sota responsabilitat directa i amb el seu comandament immediatament superior. Els **equips de treball** es comuniquen entre els seus membres, amb el seu cap d'equip i amb altres equips pròxims.

### 4.2. Organització de les comunicacions en intervencions habituals
A la major part d'intervencions ordinàries (incendis urbans, accidents de trànsit, fuites de gas, rescats habituals) el sistema es manté **simplificat però estructurat**, basat en els canals de treball de les agrupacions de parcs.

#### 4.2.1. Canal de treball d'agrupació
Canal **principal** en una intervenció ordinària, assignat a l'agrupació de parcs on té lloc l'incident. S'hi fan les comunicacions de vehicles en desplaçament i arribada, transmissions entre parcs i la SCT, informes entre comandaments i coordinació logística.

#### 4.2.2. Canal en mode directe
Permet que les unitats sobre el terreny es comuniquin **sense passar per repetidors ni sales de control**, només amb la connexió ràdio entre terminals propers. S'usa per a la coordinació dins d'un equip, amb el comandament directe i per a transmissions ràpides i tàctiques (interiors o zones sense cobertura). *Avantatge:* agilitza les comunicacions i evita saturar el canal de xarxa.

#### 4.2.3. Grups especials (mitjans aeris o marítims)
En intervencions concretes (rescats marítims, suport aeri) s'activen grups específics: canal d'enllaç amb aeronaus d'extinció o salvament, i canal de coordinació amb unitats marítimes (**Salvament Marítim**), segons protocols i autorització del comandament.

### 4.3. Organització de les comunicacions en gran emergència
En una gran emergència (incendi industrial o forestal, accident amb múltiples víctimes) el sistema es divideix en **grups de treball diferenciats** amb funcions i canals dedicats.

#### 4.3.1. Canal de trànsit
Inclou els vehicles i dotacions que **es desplacen** cap al lloc. Gestionat per la SCT o el Punt de trànsit. Serveix per a la sortida, coordinació d'arribada, indicacions de ruta i moviments logístics (recanvis, relleus). *Funció:* descongestionar el canal de servei.

#### 4.3.2. Canal del servei (canal general o de comandament)
Canal **principal** de la intervenció, centralitzat pel cap d'intervenció, els comandaments superiors i el **Centre de Comandament Avançat (CCA)**. Hi passen l'evolució de l'emergència, les ordres generals i els informes de progrés dels sectors. *Funció:* "columna vertebral" del comandament operatiu.

#### 4.3.3. Canal del sector
En intervencions amb sectors diferenciats (flanc dret/esquerre en un incendi, zona interior/exterior en un accident químic), cada sector té un canal propi per a la coordinació interna, la comunicació entre el responsable de sector i els seus comandaments, i les ordres i informes de progrés. *Avantatge:* evita saturar el canal general.

#### 4.3.4. Canal directe (comunicació per proximitat)
Canal directe entre equips físicament propers, sense repetidors. S'usa per a la coordinació ràpida entre unitats properes i la comunicació en interiors o zones sense cobertura. Abast molt limitat; ideal per a maniobres.

### 4.4. Garantir la migració correcta de canals
Quan es desplega una estructura amb canals diferenciats, és essencial que totes les unitats facin correctament el **canvi al canal assignat**. El risc no és només tècnic sinó **operatiu i de seguretat**: una unitat que no ha canviat de canal pot quedar **aïllada**, sense rebre ordres ni poder demanar ajuda. Per això cal: emetre un missatge clar i repetit amb el nou canal i el seu ús; que el responsable de cada grup **confirmi** que totes les seves unitats han fet el canvi; i que tothom el faci sense dilació. El canvi de canal és un **moment crític**: cal anticipar-lo i executar-lo tan aviat com sigui possible.

## 5. La xarxa Rescat i les emissores
La **xarxa RESCAT** és la infraestructura de comunicacions **exclusiva per a serveis d'emergència i seguretat a Catalunya**, gestionada per la Generalitat. Connecta cossos operatius com Bombers, Mossos d'Esquadra, SEM, Agents Rurals, policies locals, ACA o serveis tècnics, que comparteixen un sistema comú per intercanviar informació (veu i dades). A diferència de la telefonia mòbil, és una xarxa **resistent, estable i pensada per a escenaris crítics**.

### 5.1. Característiques de la xarxa Rescat
- **No es veu afectada per la saturació** de les xarxes mòbils en grans emergències.
- Disposa de **sistemes d'alimentació alternatius** (continuïtat en cas de tall elèctric).
- Permet **localitzar terminals i vehicles** sobre el territori.
- Té una **cobertura extensa**, superior a la de la telefonia convencional.

#### 5.1.1. Funcionament i cobertura
Es basa en la tecnologia **TETRA**, un estàndard dissenyat per a serveis d'emergència. Permet trucades individuals i de canal, trucades d'emergència amb prioritat màxima, missatges d'estat i localització GPS, i enviament de dades a les sales de control. La cobertura és pràcticament a tot el territori; en punts sense cobertura es pot desplegar un **repetidor mòbil**.

#### 5.1.2. Un recurs compartit entre cossos operatius
Permet la **coordinació entre serveis** mitjançant grups de comunicació compartits, especialment útil en intervencions interterritorials (p. ex. un foc forestal amb Bombers Generalitat, Bombers Barcelona, Mossos, SEM...).

### 5.2. Tipus de comunicacions dels transceptors portàtils

#### 5.2.1. Mode Xarxa
L'emissora està connectada a la xarxa RESCAT mitjançant una **antena repetidora (TBS)**. Permet comunicar-se amb altres terminals de la xarxa, enviar posicions GPS, missatges i fer trucades d'emergència. *Característiques:* requereix cobertura de xarxa; permet trucades individuals i telefòniques; activa l'enviament de missatges i la localització. **Sense connexió a cap repetidor no es pot treballar en mode xarxa.**

#### 5.2.2. Mode Directe
Comunicacions **només per proximitat**: l'emissora no està connectada a la xarxa, sinó que comunica directament amb altres terminals dins del seu abast (normalment entre **500 metres i 1 km**). *Característiques:* no depèn de la xarxa ni de repetidors; ideal per a comunicacions curtes o en interiors; **no permet enviar posició GPS ni missatges SDS**.

### 5.3. Tipus de comunicacions disponibles

#### 5.3.1. Trucada de canal (mode xarxa)
Comunicació habitual entre tots els terminals connectats a un mateix canal. Només un pot parlar alhora; la resta escolten. Si una emissora està fora del canal actiu, no rebrà el missatge. La prioritat es determina per l'ordre de pulsació o els permisos del terminal (diferents nivells de comandament, diferent prioritat).

#### 5.3.2. Trucada d'emergència en mode xarxa
Trucada de canal amb **màxima prioritat**, que pot **interrompre qualsevol altra comunicació** del canal. *Exemple:* un bomber ferit activa un **codi vermell**.

#### 5.3.3. Trucada individual en mode xarxa
Comunicació **privada** entre dos transceptors, no escoltada per cap altre. Només alguns terminals poden iniciar-les, però tots les poden rebre. **Advertiment:** mentre una emissora manté una trucada individual activa, **no rep les comunicacions del canal operatiu**.

#### 5.3.4. Trucada telefònica (mode xarxa)
Conversa privada entre un transceptor i un **telèfon fix o mòbil**. Només terminals amb permisos especials la poden iniciar. Igual que la individual, **durant la trucada no es reben missatges de canal**.

#### 5.3.5. Missatges d'estat (mode xarxa)
Missatges **predefinits** que s'envien amb una sola pulsació (normalment prement el botó 2 segons); confirmen estats operatius, envien una alerta o activen una petició de dades. *Exemple:* prémer la **tecla 0** per enviar l'última posició GPS pròpia ("POSICIO").

#### 5.3.6. Missatges curts (SDS - mode xarxa)
Missatges de text escrits (**fins a 120 caràcters**) entre terminals, similar a un SMS.

#### 5.3.7. Trucada en mode directe
Comunicació **per proximitat** entre emissores d'un mateix canal amb abast directe, sense repetidors; evita la saturació del canal de xarxa. *Exemple:* dins d'un edifici pel canal 2, A parla amb B (cobertura directa); C no arriba a A ni a D (D va pel canal 1).

#### 5.3.8. Trucada d'emergència en mode directe
Trucada de màxima prioritat dins del canal directe; qui la inicia sempre pot reprendre la paraula. **Limitació:** aquesta emergència **no arriba a la sala de control** ni activa serveis centralitzats.

#### 5.3.9. Altres funcionalitats útils de l'emissora
- **Aplicacions:** Risc Químic (nivell de perill), Posició de terminals, Rumb i orientació.
- **GPS Info:** consulta les coordenades actuals i una brúixola dinàmica (s'activa en desplaçar-se).
- **Agenda:** contactes de comandaments, operadors de sala, UCMs, parcs i unitats, amb identificadors **ISSI**.

### 5.4. Funcionalitats avançades: Pont ràdio i Mode repetidor
Per estendre o reforçar la cobertura. S'han d'activar en transceptors concrets i **només un terminal per zona** pot usar-les alhora.

#### 5.4.1. Pont ràdio
Connecta un transceptor en **mode directe** amb un canal que treballa en **mode xarxa**, fent d'enllaç. *Funció:* estendre les comunicacions entre una zona sense cobertura de xarxa i la resta del dispositiu. El terminal replica les comunicacions del canal directe cap al de xarxa i a l'inrevés. *Limitacions:* el terminal que fa de pont **no pot participar** en la conversa (només retransmet); només un pont per canal i zona; no es pot combinar amb el mode Repetidor.

#### 5.4.2. Mode repetidor
Amplia l'abast de les comunicacions **en mode directe**, entre dos transceptors sense cobertura directa. El repetidor escolta i retransmet totes les comunicacions del canal directe. *Exemple:* en un rescat en muntanya, un terminal en mode repetidor en un punt elevat fa d'enllaç. *Característiques:* a diferència del Pont ràdio, **sí pot parlar i escoltar**; només un repetidor per canal directe i zona; no es pot activar amb un Pont Ràdio al mateix canal. Molt útils en intervencions forestals, interiors de grans estructures, túnels o entorns remots.

### 5.5. Recomanacions operatives
- **Conèixer les funcionalitats del transceptor:** no tots tenen les mateixes opcions; revisar el model, el menú i les funcions actives abans d'una sortida.
- **Evitar trucades individuals o telefòniques durant la maniobra:** aïllen el terminal de les comunicacions de grup; usar-les només en calma, coordinades i autoritzades.
- **Comprovar el mode i la cobertura abans d'iniciar** (mode xarxa o directe? cobertura? canal correcte?), sempre abans de baixar del vehicle.
- **Revisar l'estat de bateria** abans i durant la intervenció; portar bateria de recanvi.
- **Mantenir el micròfon a 2–3 cm**, parlar pausadament i esperar 1 segon després de prémer el PTT.

> ⚠️ **Discrepància al temari oficial:** el §2.5 diu esperar «un parell de segons» després de prémer el PTT · el §5.5 diu «1 segon». A l'examen, quedar-se amb la idea (esperar l'entrada en xarxa abans de parlar), no amb la xifra.

## Annexos del manual

> Contingut **oficial** del MAN.COMU.000 (no confondre amb la secció `## Annex` del final,
> que és el delta vell→nou de la convenció 8).

### Annex 1. Marcadors estàndard de comunicació

| Marcador | Descripció | Exemple |
|---|---|---|
| **PER/DE/AQUÍ** | Indica qui és l'emissor | "Delta 0 per Echo 1..." |
| **DEMANANT** | Format alternatiu per indicar l'emissor | "Control central, Papa 10.40 demanant." |
| **ENDAVANT** | Llest per escoltar el missatge | "Endavant Papa 10.40." |
| **REBUT** | Confirma que s'ha rebut correctament | "Rebut per Control." |
| **CANVI** | Finalitza l'enunciat i cedeix el torn | "Control, passeu-nos adreça, canvi." |
| **CANVI I TALLO** | Finalitza la conversa, no s'espera resposta | "Canvi i tallo." |
| **NEGATIU** | Resposta negativa o denegació | "Negatiu, no hi ha accés a la zona." |
| **AFIRMATIU/AFIRMA** | Confirma afirmativament | "Afirmatiu, rebut avituallament." |
| **ESPERI** | Demana mantenir la comunicació en espera | "Esperi Papa 10.40..." |
| **REPETEIXI** | Demana repetir un missatge no entès | "Repeteixi última indicació." |
| **COMPROVACIÓ** | Prova de comunicació | "Control, aquí Parc de Vic, comprovació portàtil, canvi." |
| **CINC SOBRE CINC** | Qualitat de recepció (1 a 5) | "Es rep cinc sobre cinc, canvi." |
| **SILENCI RÀDIO** | Limita les comunicacions a l'operatiu | "Atenció, silenci ràdio. Només missatges sobre l'accident." |
| **PRIORITARI** | Missatge urgent, escoltat immediatament | "Prioritari, Control per Delta 0, tenim fuita de gas activa." |
| **RECEPCIÓ NEGATIVA** | No s'ha rebut/entès el missatge anterior | "Recepció negativa, repeteixi la localització." |
| **NOVA ACTUACIÓ** | S'activa un parc o unitat per una actuació | "Parc de Lloret per Control, nova actuació." |
| **CANVI D'ACTUACIÓ** | Es canvia l'actuació assignada | "10.30 per Control, canvi d'actuació. Dirigiu-vos a Mollet..." |
| **ATENT** | Demana l'atenció d'una unitat | "Atent 10.40 per Delta 0." |
| **INTERROGO** | Inicia una pregunta o demana confirmació | "Interrogo si Delta 0 ha accedit al punt de control." |
| **RECTIFICO** | Corregeix una informació errònia anterior | "Rectifico: la columna de fum és al sud." |
| **LLETREJO** | S'enunciarà una paraula lletra a lletra | "Lletrejo: Lima, Echo, Oscar, November." |
| **EN TRAJECTE** | Una unitat es troba de camí | "Echo 0 per 10.40, en trajecte cap al punt d'aigua 3..." |
| **SENSE NOVETAT** | No hi ha canvis ni incidències | "Revisat tot el perímetre, sense novetat." |
| **INCIDÈNCIA** | Informa d'un fet rellevant no previst | "Incidència amb una cadena que tanca l'accés." |
| **VISUAL** | Confirma que s'ha localitzat visualment | "Delta 0 amb visual directa de columna de fum, direcció nord." |
| **FINALITZAT** | Fi d'una acció, servei o alerta | "Foc extingit. Servei finalitzat." |
| **TRANSMET** | Demana rebre i transmetre a una altra unitat | "Transmet al 10.40 que avanci fins al fons de barranc." |
| **AVALUANT** | Informació pendent de confirmació | "Columna de fum al nord, avaluant si es tracta de pols." |
| **INFORME DE PROGRÉS** | Passa informe del progrés d'una tasca | "Passo informe de progrés; la línia d'aigua ha arribat a la carena." |
| **INFORME DE SITUACIÓ** | Passa informació sobre la situació de l'incident | "Passo informe de situació; incendi estabilitzat." |
| **CONFIRMADA** | Confirma que una acció ja està completa | "Arribada a lloc confirmada." |
| **ARRIBADA A LLOC** | S'ha arribat a la localització | "Control per 10.40, arribada a lloc." |
| **SORTIDA** | Una unitat surt del parc | "Sortida del 10.40 al servei." |
| **A TOTA LA MALLA** | Missatge dirigit a totes les unitats del canal | "A tota la malla, aquí Echo 0..." |
| **CODI VERMELL** | Aspecte crític de seguretat de l'emissor | "Codi vermell, tenim un bomber desaparegut." |

### Annex 2. Codificació de missatges i comandaments
Els codis permeten missatges breus i precisos, estalviar paraules o transmetre **informació sensible**, i identificar posicions, comandaments i actuants.

| Codi | Descripció | Exemple |
|---|---|---|
| **ZULU PAPA** | Serveis policials | "ZULÚ PAPA a lloc." |
| **ZULU MIKE** | Serveis sanitaris | "Demanem presència ZULÚ MIKE." |
| **ZULU 5** | Ferit greu | "La primera víctima és ZULÚ 5." |
| **ZULU 55** | Bomber ferit greu | "Silenci ràdio... tenim un ZULÚ 55." |
| **ZULU 6** | Persona èxitus (morta) | "La persona precipitada és ZULÚ 6." |
| **ZULU DELTA** | Situació delictiva | "Tenim un ZULÚ DELTA. Demano presència ZULÚ PAPA." |
| **ZULU ALFA** | Intent d'autòlisi | "Sembla un ZULÚ ALFA." |

---

## Fórmules i xifres clau

> **Secció derivada del cos de la nota.** Sense fórmules, però amb **xifres de protocol i
> escales** molt preguntables. Els **marcadors** i els **codis ZULU** ja tenen taula pròpia
> als [[#Annexos del manual]] — no es dupliquen aquí.

### Xifres i escales

| Concepte | Valor | Apartat |
|---|---|---|
| **Distància del micròfon** | **2–3 cm** de la boca | §2.5 · §5.5 |
| **Espera després del PTT** | ⚠️ «un parell de segons» (§2.5) · «**1 segon**» (§5.5): el manual es contradiu | §2.5 · §5.5 |
| **Comunicacions en espera** | Esperar **30 segons** abans de repetir el missatge | §3.5.3 |
| **Abast del mode directe** | **500 m – 1 km** | §5.2.2 |
| **Missatges curts (SDS)** | Fins a **120 caràcters** | §5.3.6 |
| **Missatges d'estat** | Es prem el botó **2 segons** | §5.3.5 |
| **Tecla 0** | Envia l'última **posició GPS** ("POSICIO") | §5.3.5 |
| **Pont ràdio / repetidor** | 🔴 **Només un terminal per canal i zona** | §5.4 |
| **Apagada tecnològica** | **Abril de 2025** — va evidenciar la robustesa de la ràdio | §1.2 |

### Escala de qualitat del senyal *(§3.5.5 — "cinc sobre cinc")*

| Valor | Significat |
|---|---|
| **1** | **Inintel·ligible** (incomprensible) |
| **2** | Intel·ligible de manera **intermitent** |
| **3** | Intel·ligible **amb dificultat** (s'entén amb esforç) |
| **4** | **Intel·ligible** (es rep amb claredat) |
| **5** | **Perfectament intel·ligible** (fort i clar) |

### Prioritat dels missatges *(§2.6.2 — ordre exacte)*

1. 🔴 **Seguretat de les persones** (víctimes, bombers, civils)
2. **Aspectes operatius** (maniobres, estratègia, recursos)
3. **Informacions o gestions no operatives**

### Canals segons el tipus d'intervenció

| Intervenció | Canals | Apartat |
|---|---|---|
| **Habitual** | **Canal de treball d'agrupació** (principal) · **canal en mode directe** · grups especials (aeris/marítims) | §4.2 |
| **Gran emergència** | **Canal de trànsit** (els que es desplacen) · **canal del servei** (principal, del cap d'intervenció i el CCA) · **canal del sector** · **canal directe** | §4.3 |

---

## Vocabulari

> **Recull els termes que l'examen pot preguntar directament** i les paraules tècniques
> difícils del tema. Format fix (`Terme · Definició · Apartat`).
>
> Els **36 marcadors estàndard** i els **7 codis ZULU** viuen als [[#Annexos del manual]];
> aquí només s'hi recullen els **més confusibles**.

### Principis i estructura

| Terme | Definició | Apartat |
|---|---|---|
| **Principis bàsics** | 🔴 **Brevetat, claredat i disciplina** | §1 |
| **Elements de la comunicació** | **Emissor · receptor · canal · codi · missatge · situació/context** | §2.1 |
| **Particularitats de la ràdio** | **Sense comunicació visual** · pot ser **escoltada per tercers** · **només un emissor alhora** · el canal és un **recurs compartit** | §2.2 |
| **Bona comunicació operativa** | **Clara · precisa · breu · estructurada · confirmada** | §2.4 |
| **PTT** | *Push To Talk*: el botó del micròfon | §2.5 |
| **Principi +1 / −1** | 🔴 Comunicar/informar amb el comandament **directe (+1)** i donar ordres **només** al personal que depèn directament de mi (**−1**) | §2.6.1 |
| **Afirmatiu / negatiu** | Substitueixen el "sí" i el "no" **per evitar errors** | §2.6.5 |
| **Confirmació simple** | "Rebut per…" | §2.6.6 |
| **Confirmació d'ordre o maniobra** | "Rebut, iniciem maniobra d'extinció" — en comunicacions **crítiques** | §2.6.6 |
| **Encapçalament** | 🔴 **Primer la unitat RECEPTORA, després l'EMISSOR**: "Control, per 10.40" | §3.2 |
| **Dígits separats** | "u-cinc-zero" per 150; en entorns difícils | §2.6.7 · §3.5.1 |
| **Alfabet radiofònic** | Estàndard en aviació, marítim, emergències i forces armades. Evita confondre **B/D, M/N** | §3.5.2 |
| **Silenci de ràdio** | L'ordena el **cap d'intervenció**; només missatges **estrictament operatius** | §3.5.4 |
| **Comprovació d'emissora** | A l'inici de guàrdia, abans de sortir o en cas de dubte | §3.5.5 |

### Organització de les comunicacions

| Terme | Definició | Apartat |
|---|---|---|
| **Pla de comunicacions** | Responsabilitat del **cap d'intervenció**; forma part del **PAI** | §4.1 |
| **PAI** | **Pla d'Acció de la Intervenció** | §4.1 |
| **SCT** | **Sala de Control Territorial** | §4.1 |
| **CCB / CCA** | **Centre de comandament desplegat al lloc**; **CCA** = **Centre de Comandament Avançat**. La sigla **CCB** no es desplega al manual (també parla de la «Sala CCB») | §4.1 · §4.3.2 · §5.3.6 |
| **Canal de treball d'agrupació** | Canal **principal** en intervenció **ordinària**, assignat a l'agrupació de parcs | §4.2.1 |
| **Canal en mode directe** | Comunicació **sense repetidors ni sales de control**; agilitza i **evita saturar** el canal de xarxa | §4.2.2 |
| **Canal de trànsit** | Els vehicles i dotacions **que es desplacen**. Funció: **descongestionar** el canal de servei | §4.3.1 |
| **Canal del servei** | 🔴 Canal **principal** de la gran emergència: la **"columna vertebral"** del comandament | §4.3.2 |
| **Canal del sector** | Per a la coordinació **interna** de cada sector; **evita saturar** el general | §4.3.3 |
| **Migració de canals** | 🔴 **Moment crític**: una unitat que no ha canviat de canal pot quedar **AÏLLADA**, sense rebre ordres ni poder demanar ajuda | §4.4 |

### Xarxa Rescat i emissores

| Terme | Definició | Apartat |
|---|---|---|
| **Xarxa RESCAT** | Infraestructura de comunicacions **exclusiva per a emergències i seguretat a Catalunya**, gestionada per la Generalitat | §5 |
| **TETRA** | L'estàndard **digital** en què es basa la xarxa Rescat, dissenyat per a serveis d'emergència | §5.1.1 |
| **Característiques de Rescat** | **No l'afecta la saturació** de les xarxes mòbils · **alimentació alternativa** · permet **localitzar terminals** · **cobertura extensa** | §5.1 |
| **TBS** | L'**antena repetidora** de la xarxa | §5.2.1 |
| **Mode Xarxa** | Connectat a RESCAT via **TBS**. Permet GPS, missatges i trucades. ⚠️ **Sense repetidor no es pot treballar en mode xarxa** | §5.2.1 |
| **Mode Directe** | **Només per proximitat** (**500 m – 1 km**), sense xarxa. ⚠️ **NO permet posició GPS ni SDS** | §5.2.2 |
| **Trucada de canal** | La habitual: **només un parla**, la resta escolten. **Fora del canal actiu no es rep el missatge** | §5.3.1 |
| **Trucada d'emergència** | **Màxima prioritat**; pot **interrompre qualsevol altra comunicació**. Ex: **codi vermell** | §5.3.2 |
| **Trucada individual** | **Privada** entre dos transceptors. 🔴 **ADVERTIMENT: mentre és activa NO es reben les comunicacions del canal operatiu** | §5.3.3 |
| **Trucada telefònica** | Amb un **telèfon fix o mòbil**. Igual: **no es reben missatges de canal** durant la trucada | §5.3.4 |
| **Missatges d'estat** | **Predefinits**, s'envien amb **una sola pulsació** | §5.3.5 |
| **SDS** | *Short Data Service*: missatges de text de **fins a 120 caràcters** | §5.3.6 |
| **Emergència en mode directe** | ⚠️ **Limitació: NO arriba a la sala de control** ni activa serveis centralitzats | §5.3.8 |
| **ISSI** | L'**identificador** dels contactes a l'agenda del terminal | §5.3.9 |
| **Pont ràdio** | Enllaça un terminal en **mode directe** amb un canal en **mode xarxa**. ⚠️ El terminal que fa de pont **NO pot participar** a la conversa | §5.4.1 |
| **Mode repetidor** | Amplia l'abast **en mode directe** entre terminals sense cobertura directa. ✅ A diferència del pont ràdio, **SÍ pot parlar i escoltar** | §5.4.2 |

### Marcadors i codis més confusibles *(taules completes als [[#Annexos del manual]])*

| Terme | Significat |
|---|---|
| **ENDAVANT** | **Llest per escoltar** (resposta a l'inici) |
| **CANVI** | Finalitza l'enunciat i **cedeix el torn** (s'espera resposta) |
| **CANVI I TALLO** | Finalitza **la conversa**; **no** s'espera resposta |
| **RECEPCIÓ NEGATIVA** | **No s'ha rebut/entès** el missatge (≠ **NEGATIU**, que és una denegació) |
| **INTERROGO** | Inicia una **pregunta** o demana confirmació |
| **RECTIFICO** | **Corregeix** una informació errònia anterior |
| **AVALUANT** | Informació **pendent de confirmació** |
| **TRANSMET** | Demana **rebre i transmetre a una altra unitat** |
| **A TOTA LA MALLA** | Missatge a **totes** les unitats del canal |
| **INFORME DE PROGRÉS** | Progrés d'una **tasca** |
| **INFORME DE SITUACIÓ** | Situació de l'**incident** |
| **CODI VERMELL** | 🔴 Aspecte **crític de seguretat** de l'emissor |
| **ZULU PAPA / ZULU MIKE** | Serveis **policials** / serveis **sanitaris** |
| **ZULU 5 / ZULU 55** | **Ferit greu** / **BOMBER** ferit greu |
| **ZULU 6** | Persona **èxitus** (morta) |
| **ZULU DELTA / ZULU ALFA** | Situació **delictiva** / **intent d'autòlisi** |

---

## Annex

> ⚠️ **Aquest tema és 🆕 al temari 2026: no té equivalent al temari anterior.**
>
> Les comunicacions per ràdio **no eren un tema propi** a l'estructura de 32 temes. Per tant
> **no hi ha delta vell→nou a recuperar** i aquesta secció queda buida a propòsit.
>
> ⚠️ **No confondre amb els [[#Annexos del manual]]**, que sí que són contingut oficial
> (marcadors estàndard i codis ZULU) i formen part del cos de la nota.
>
> **Implicació per a l'estudi:** tot el contingut és **nou i només del manual**, sense
> preguntes històriques d'examen que hi corresponguin. Reflecteix el gir del temari 2026
> cap a l'**operatiu** — vegeu [[_Delta_Temari_2026]].
>
> **Fronteres** (vegeu [[_Fronteres]]):
> - **SIG i cartografia operativa** → [[T14_Cartografia|T14]]
> - **Estructura de comandament (SISCOM/ICS)** → [[T22_Sistema_de_comandament|T22]]
> - **Xarxa Rescat com a element de la COE** → [[T14_Cartografia|T14]]

---

## Preguntes de test

> Les preguntes tipus test d'aquest tema viuen a **`04_Preguntas_IA/P17_Comunicacions_radio.md`** (banc IA, en revisió). Aquí no se'n manté cap còpia per evitar desincronització.

<!-- REGISTRE DE CANVIS
2026-07-17 · Redacció inicial des del manual MAN.COMU.000 (V.1, 01/02/2026). Reproducció completa del text i dels dos annexos (marcadors estàndard i codis ZULU) com a taules; netejats artefactes d'extracció pypdf. Fronteres afegides a _Fronteres.md (SIG/cartografia operativa → T14; estructura de comandament/SISCOM → T22; xarxa Rescat com a element de la COE → T14).
2026-07-18 · Afegides les tres seccions complementàries (convenció 8 del PLAN): `## Fórmules i xifres clau` (xifres de protocol, escala de senyal 1-5, prioritat dels missatges, canals per tipus d'intervenció), `## Vocabulari` (~55 termes en 4 taules, sense duplicar les taules de marcadors del manual) i `## Annex` BREU: tema 🆕 sense predecessor.
2026-07-18 · ⚠️ Desambiguació de noms: la secció d'annexos DEL MANUAL passa de `## Annexos` a `## Annexos del manual`, per no confondre-la amb el `## Annex` de la convenció 8. S'ha afegit un avís a l'Índex i a les dues seccions.
2026-12-09 · Errates (feedback Pau): ressaltada la discrepància de l'espera després del PTT («un parell de segons» §2.5 vs «1 segon» §5.5) als dos apartats i a la taula de xifres; corregit el vocabulari CCA/CCB (el «desplegat» com a significat de CCB era afegit nostre: el manual no desplega la sigla).
-->
