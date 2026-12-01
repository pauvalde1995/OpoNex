---
tags: [meta, banc]
description: Registre de preguntes oficials reclassificades durant la reautoria del temari — per validar a posteriori
---

# Reclassificacions del banc oficial

Registre de canvis de `tema_sugerido` / `bloc_sugerido` fets en detectar preguntes
**mal classificades** durant el minat dels exàmens per tema. Font canònica:
`02_Examenes/Banco/examenes_oficiales_consolidado.json` (+ CSV sincronitzat).

> **Ús:** cada canvi es fa automàticament al JSON+CSV i s'anota aquí amb `estat:
> pendent`. En una passada de validació posterior, l'usuari confirma i marca ✅.
> Relacionat: [[Convenciones]], [[Estado]], [[temari-reautoria]].

> [!note] Criteri T24 vs T25 (materials vs esforços)
> **Propietats del material** (límit elàstic, mòdul de Young, elasticitat) → **T24**.
> **Esforços** (vinclament, flexió, moment flector, tracció/compressió d'estructures
> i encavallades) → **T25**. Fixat amb l'usuari (04/07/26); recollit a [[Convenciones]] §6.

> [!todo] Segona volta (quan tot estigui reclassificat)
> Repassar les preguntes reclassificades des del seu **tema destí**: comprovar si
> el concepte que pregunten està cobert a la nota del nou tema; si no, **completar
> l'apartat** corresponent. Així cap pregunta oficial queda sense suport al temari.

| Examen | Núm | Enunciat (resum) | Tema | Bloc | Motiu | Estat |
|---|---|---|---|---|---|---|
| 81/23 | 75 | Sistemes d'abastament d'aigua contra incendis als edificis | 9 → **22** | 4 → 6 | Abastament d'aigua PCI és Prevenció (T22), no Naturalesa del foc | ✅ confirmat |
| 81/23 | 94 | Vectors PQ/RS equipol·lents; coordenades del punt R | 9 → **8** | 4 → 3 | Càlcul vectorial pur = Física (T8) | ✅ confirmat |
| 81/19.2 | 3 | El pla inclinat com a màquina simple que estalvia esforç | 8 → **17** | 3 → 3 | Pla inclinat = màquina simple (T17), no Física | ✅ confirmat |
| 81/23 | 97 | Decret 12/2023 de reestructuració del Dept. d'Interior | 8 → **7** | 3 → 2 | Decret 12/2023 és matèria de T7 | ✅ confirmat |
| 81/23 | 98 | Flashover i backdraft, afirmació certa | 8 → **9** | 3 → 4 | Fenòmens del foc = Naturalesa del foc (T9) | ✅ confirmat |
| 81/23 | 102 | Afirmació correcta sobre els alvèols | 8 → **15** | 3 → 11 | Anatomia (alvèols) = Conceptes mèdics (T15) | ✅ confirmat |
| 81/19.1 | 37 | Definició de vinclament | 17 → **25** | 3 → 10 | Vinclament = tipus d'esforç (T25), no màquina simple | ✅ confirmat |
| 81/19.1 | 91 | Com treballen les barres d'una encavallada | 17 → **25** | 3 → 10 | Encavallada = estructura/esforços (T25) | ✅ confirmat |
| 81/19.2 | 2 | Definició de límit elàstic d'un material | 17 → **24** | 3 → 10 | Límit elàstic = propietat del material (T24) | ✅ confirmat |
| 81/19.2 | 97 | Moment flector en biga amb voladís | 17 → **25** | 3 → 10 | Esforç de flexió en biga = estructures (T25) | ✅ confirmat |
| 81/21 | 4 | Element esvelt comprimit amb desplaçament transversal | 17 → **25** | 3 → 10 | Vinclament = tipus d'esforç (T25) | ✅ confirmat |
| 81/23 | 6 | Material més elàstic segons el mòdul de Young | 17 → **24** | 3 → 10 | Mòdul de Young = propietat elàstica del material (T24) | ✅ confirmat |
| 81/24 | 62 | Biga d'acer amb tendència a corbar-se: esforç | 17 → **25** | 3 → 10 | Esforç de flexió = estructures (T25) | ✅ confirmat |
| 81/23 | 90 | Detonació: velocitat de l'ona expansiva | 17 → **9** | 3 → 4 | Detonació/deflagració = Naturalesa del foc (T9) | ✅ confirmat |
| 81/23 | 96 | Reglament CLP (CE 1272/2008): etiquetatge | 17 → **21** | 3 → 6 | CLP = Risc químic (T21) | ✅ confirmat |
| 81/24 | 96 | Escala fent de pont; forces N/P i lleis de Newton | 17 → **8** | 3 → 3 | Forces i lleis de Newton = Física (T8) | ✅ confirmat |
| 81/23 | 44 | Transformador amb relació 1:2 a bateria de 12 V | 13 → **26** | 7 → 7 | Transformador = component elèctric (T26) | ✅ confirmat |
| 81/24 | 68 | Cèl·lules fotovoltaiques: tipus de corrent | 13 → **26** | 7 → 7 | Panells fotovoltaics = components (T26) | ✅ confirmat |
| 81/24 | 81 | Tres tipologies de subestacions elèctriques | 13 → **27** | 7 → 8 | Subestacions = instal·lacions elèctriques (T27) | ✅ confirmat |
| 81/24 | 86 | Protecció contra sobrecàrregues i curtcircuits | 13 → **27** | 7 → 8 | Protecció en instal·lació de BT (T27) | ✅ confirmat |
| 81/23 | 61 | Contusió a l'abdomen: lesió a la melsa | 13 → **15** | 7 → 11 | Anatomia/lesió d'òrgans = Conceptes mèdics (T15) | ✅ confirmat |
| 81/23 | 70 | Teorema de Torricelli (velocitat de sortida) | 13 → **12** | 7 → 5 | Hidrodinàmica = Hidràulica (T12) | ✅ confirmat |
| 81/23 | 78 | Anisotropia (propietat segons la direcció) | 13 → **24** | 7 → 10 | Propietat del material (T24) | ✅ confirmat |
| 81/23 | 89 | CTE: accions/càrregues sobre els edificis | 13 → **25** | 7 → 10 | Accions estructurals CTE (T25) | ✅ confirmat |
| 81/23 | 100 | Objecte de la Llei 17/2015 d'igualtat | 13 → **5** | 7 → 2 | Llei 17/2015 = T5 | ✅ confirmat |
| 81/19.1 | 6 | Tipologies de fonaments (quin NO és superficial) | 24 → **25** | 10 → 10 | Fonaments = estructures (T25) | ✅ confirmat |
| 81/19.2 | 7 | Funció dels fonaments | 24 → **25** | 10 → 10 | Fonaments = estructures (T25) | ✅ confirmat |
| 81/19.2 | 36 | Element constructiu que NO és estructural | 24 → **25** | 10 → 10 | Elements estructurals (T25) | ✅ confirmat |
| 81/19.2 | 57 | Cantell d'una biga de secció rectangular | 24 → **25** | 10 → 10 | Biga = element estructural (T25) | ✅ confirmat |
| 81/19.2 | 63 | Concepte de càrrega permanent | 24 → **25** | 10 → 10 | Accions/càrregues (T25) | ✅ confirmat |
| 81/19.2 | 78 | Gruix mínim de parets de càrrega de maó | 24 → **25** | 10 → 10 | Paret de càrrega = element vertical (T25) | ✅ confirmat |
| 81/19.2 | 82 | Esforç que suporten adequadament els pilars | 24 → **25** | 10 → 10 | Pilars + esforços (T25) | ✅ confirmat |
| 81/21 | 6 | Accions en el càlcul d'una estructura | 24 → **25** | 10 → 10 | Accions (T25) | ✅ confirmat |
| 81/21 | 91 | Tipus d'enllaç/nus (encastament) | 24 → **25** | 10 → 10 | Enllaços/reaccions (T25) | ✅ confirmat |
| 81/23 | 30 | Esforç del pendeló en una encavallada | 24 → **25** | 10 → 10 | Esforç d'encavallada (T25) | ✅ confirmat |
| 81/23 | 83 | Article 24 de la Llei 5/1994 (Bombers) | 24 → **6** | 10 → 2 | Llei 5/1994 = T6 (⚠️ el que pregunta és Decret 12/2023 → revisar T6 vs T7 al batch legal, cf. 23#97) | ✅ confirmat |
| 81/24 | 27 | Tipus de mur de contenció (fust no reforçat) | 24 → **25** | 10 → 10 | Murs de contenció = T25 | ✅ confirmat |
| 81/24 | 63 | Monjo (peça vertical d'una encavallada) | 24 → **25** | 10 → 10 | Element d'encavallada (T25) | ✅ confirmat |
| 81/24 | 89 | Afirmació incorrecta sobre parets de càrrega | 24 → **25** | 10 → 10 | Parets de càrrega = elements verticals (T25) | ✅ confirmat |
| 81/25 | 68 | Línia d'intersecció de dos vessants de coberta | 24 → **25** | 10 → 10 | Cobertes = T25 | ✅ confirmat |
| 81/25 | 81 | Element de fonamentació superficial | 24 → **25** | 10 → 10 | Fonaments = T25 | ✅ confirmat |
| 81/21 | 51 | 5 regles d'or de la seguretat elèctrica (ordre i reposició) | 3 → **13** | 2 → 7 | Treball sense tensió = Electricitat (T13); detectat minant T3 | ✅ confirmat |
| 81/23 | 72 | Comarca amb més població empadronada (2022) | 6 → **31** | 2 → 13 | Població per comarca = Geografia humana (T31), no PC; detectat minant T6 | ✅ confirmat |
| 81/24 | 101 | Objecte (art. 1) del Decret 12/2023 de reestructuració d'Interior | 32 → **7** | 13 → 2 | Decret 12/2023 = T7 (va amb el seu clúster); detectat minant T32 | ✅ confirmat |

> [!note] Frontera T32 ↔ T7 pendent (Decret 243/2007)
> Diverses preguntes de T32 (81/19.2 #26/#69, 81/21 #78/#83) citen el **Decret
> 243/2007** d'estructura del Departament d'Interior, **derogat** i superat pel
> Decret 12/2023. Són estructura d'Interior (més a prop de T7 que de la divisió
> territorial de T32), però obsoletes. **Decisió ajornada** a l'usuari: mantenir a
> T32 amb avís, moure a T7, o marcar-les com a caducades. No reclassificades encara.
