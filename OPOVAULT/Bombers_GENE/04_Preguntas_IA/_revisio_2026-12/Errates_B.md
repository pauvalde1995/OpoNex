# Errates del temari · Grup B (09/12/2026)

## T12 · Instal·lacions
- Temari: §2.2.2, bloc ➕ després de la llista transport/distribució amb les categories del RD 223/2008 (art. 3): especial ≥ 220 kV · 1a > 66 i < 220 kV · 2a > 30 i ≤ 66 kV · 3a > 1 i ≤ 30 kV. També els límits de BT del REBT (RD 842/2002, art. 4): ≤ 1.000 V en altern i ≤ 1.500 V en continu. Diu que «MT» no és una categoria reglamentària.
- Banc: tret **XAR-13** perquè preguntava literalment el «difús» («Què admet la normativa? Distribució fins a 220 kV, transport a partir de 66 kV…»). Ara en queden 111.

## T13 · Hidràulica i bombes
- Temari: §3.1.1, bloc ⚠️ Errada just després de la taula d'unitats: 1 kg/cm² = 98.066,5 Pa ≈ 0,98 bar (100.000 Pa = 1 bar). A la taula de Fórmules, l'error no hi és.
- Banc: cap pregunta no fa servir 1 kg/cm² = 100.000 Pa (PRES-04 ja diu ≈ 0,98 bar). **HST-10**: s'hi ha afegit «preneu g = 9,8 m/s²» a l'enunciat, perquè l'opció A («uns 0,98 bar a 10 m») depèn del valor de g.

## T28 · Assistència sanitària
- Temari: §4.11, bloc ⚠️ Discrepància (≤ 35 °C al §3.1.6 · < 35 °C al §4.11).
- Banc: **CONST-04** reformulada perquè les 4 opcions diuen «per sota de N °C», l'enunciat parla de «llindars» i l'explicació s'ha ajustat. No n'hi havia cap altra que depengués dels 35 °C exactes. Cap pregunta treta.

## T09 · Física
- Temari: §4.4.1, bloc ➕ sobre el producte escalar (a·b = |a|·|b|·cos θ = aₓbₓ + a_yb_y (+ a_zb_z), és un escalar, val 0 si els vectors són perpendiculars, W = F·d·cos θ amb l'exemple del manual).
- Banc: s'han revisat totes les preguntes de càlcul que usen g. Totes diuen el valor a l'enunciat (9,8; MAQ amb el talús: «g ≈ 10, com fa el manual»). CONV-04 i TEO-02 són d'equivalència kgf/N i no en depenen. **P09 no s'ha tocat.**

## T10 · Química
- Temari: §4.1.1, bloc ⚠️ Errada (Ca(OH)₂ = calç apagada; calç viva = CaO). §6.2.2, bloc ⚠️ Discrepància: la regla dels liquats (Tc entre −10 i 70 °C) no encaixa amb el butà (Tc 152 °C). Totes dues coses es llegeixen igual al PDF oficial: no són errors nostres.
- Banc: tret **FAS-07** (INCORRECTA). El distractor «els liquats tenen Tc superior a 70 °C» és fals segons la regla però cert per al butà, i això el fa impugnable. Ara en queden 98. FAS-08, FAS-11 i FAS-12 es mantenen: no classifiquen cap gas amb Tc > 70 °C, i FAS-12 només fa servir el butà per a «liquable a 25 °C», que és correcte. No surt mai «calç viva apagada». Lf 79,7, Lv 539, Tc del CO₂ 30,1 i R 0,0821 ja coincideixen amb el manual.

Verificació: `verifica_banc.py` ✅ a P10, P12, P13 i P28.

## Dubtes
- T12: el RD 223/2008 també posa a la categoria especial les línies de tensió inferior que formen part de la xarxa de transport. Ho he inclòs entre parèntesis al bloc.
- T13 HST-10: la tasca de la g només afectava el T09. L'he aplicada també aquí perquè la pregunta en depenia.
