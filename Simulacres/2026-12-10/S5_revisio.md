# Simulacre 5 (10/12) · revisió de «tribunal impugnador» i de rigor tècnic

He revisat les 77 preguntes (`Simulacres/2026-11-20/_font/usades_S5.txt`) contra el temari (`01_Temario/Tnn_*.md`) i he refet tots els càlculs. Els números són els del PDF, que segueixen l'ordre del fitxer d'IDs. Les lletres coincideixen amb les del banc. Les correccions estan fetes als fitxers `04_Preguntas_IA/Pnn_*.md`. No he canviat cap lletra correcta, cap ID ni cap dificultat.

Comprovació final: `verifica_banc.py` dona ✅ als 15 fitxers tocats, i `llarg.py` els deixa entre el 20,0 % i el 22,8 %, igual que abans.

## Greus (impugnables)

**58 · P24-VENT-08** · Tipus 6 (física incorrecta a la correcta). La B deia «porta d'entrada **ben tancada**». El manual diu «ben tancada **pel flux**»: en la VPP la porta queda oberta i la segella el con d'aire del ventilador. Amb la porta tancada de debò no entraria aire. Un opositor que conegui la tècnica no podia marcar la B, i la «correcta» contenia un error físic.
→ B, C i D ara diuen «porta d'entrada **segellada pel con d'aire**». La A no canvia. He reescrit l'explicació amb les tres condicions i el perquè físic de cadascuna.

## Mitjanes

**75 · P24-RES-09** · Explicació contradictòria. Deia «es comença per qui té menys temps», però l'ordre correcte (D) posa la mínima (< 6 min) **després** de la mitja (> 10 min). Amb aquest criteri, l'opositor triaria la A.
→ Explicació nova: la mínima va darrere perquè és «gairebé incompatible amb la vida» i només s'hi entra si no hi ha altres opcions o hi ha indicis clars (§4.3.1). Cada parany queda lligat a la seva opció.

**62 · P13-BOM-13** · Tipus 3 (enunciat no autosuficient). Els valors 22 bar i 270 l/min són els de l'exemple del manual, i sense la corba de la bomba no es poden deduir.
→ L'enunciat ara diu «En l'exemple del manual… té el punt de funcionament a 17 bar i 340 l/min». He reescrit l'explicació: corba resistent més ρgh ≈ 9,8 bar, pèrdues ∝ Q², comprovació 17·(270/340)² + 10 ≈ 21 bar, i el perquè de cada distractor (la A és el comportament d'una bomba volumètrica).

**50 · P03-COM-06** · Tipus 2 en una INCORRECTA. La B («els responsables tècnics hi participen amb veu però sense vot») generalitzava l'art. 38.2, que només ho diu dels **no inclosos en la composició**. Es podia defensar que la B també era falsa.
→ B: «… responsables tècnics de prevenció **no inclosos en la composició** hi participen…». He ajustat l'explicació.

## Lleus

**67 · P13-CAB-05** · Tipus 3: demanava la pressió dinàmica sense donar la densitat.
→ He afegit `(ρ = 1.000 kg/m³)` a l'enunciat. L'explicació ara quantifica el Venturi: la dinàmica passa de 0,02 a 0,32 bar i l'estàtica baixa uns 0,30 bar.

**14 · P20-ERA-09** · Tipus 4, només a l'explicació: deia «aproximadament el 25 %», que és el punt ⚠️ del temari (60/300 = 20 %).
→ Ara diu «en una ampolla de 300 bar, el 20 % de la càrrega».

## Explicacions millorades (rigor tècnic)

- **29 · P08-CAL-14** · Defineix el coeficient d'expansió (escuma / solució escumant). Fa el càlcul en dos passos (1.000 L de solució = 940 + 60) i explica cada distractor: 600 L, 1.000 L i 3,6 m³.
- **11 · P30-ORG-10** · No explicava la C ni la D. Ara ho fa: USAR és el nom dels equips, no un grup de la UE; STRAC és la certificació del GREC per al Mecanisme Europeu, i les categories són tres, no cinc.
- **44 · P25-HIST-09** · Distractors explicats element per element, amb les solucions de cada generació (1a tallafocs i sectorització · 2a recursos · 4a interfície · 5a simultaneïtat).
- **71 · P25-SEG-11** · Explicava la «L = Lookout» sense lligar-la a l'OACEL de l'opció C. Ara ho aclareix i també concreta la S (4× l'alçada de flama) i la E.
- **18 · P25-CPS-11** · Fa el recompte de factors (de 3/3 cap a 0/3: obac, baixada i protegit del vent) i explica la B i la D.
- **77 · P32-VAL-11** · Explicació d'una línia. Ara explica per què no són el Pla A (víctima estable), l'immediat amb desmunt de sostre (massa maniobra) ni esperar el SEM.
- **15 · P34-RESC-09** · Afegeix per què no és la directa: és d'alt risc, queda per quan no hi ha alternativa i el manual l'exigeix amb suport a la vora.
- **72 · P12-AIG-13** · Explica el principi físic del sifó: depressió al punt alt, encebat, i diferència d'alçada que impulsa el flux.
- **41 · P18-AEA-14** · Afegeix el perquè mecànic: amb el primer tram, el braç de palanca i el moment són menors.
- **68 · P26-MAN-14** · Mecanisme del GNC: la válvula tèrmica refredada no s'obre, la pressió puja i el cilindre es trenca.
- **20 · P27-MAN-16** · Per què per la fase gas: el líquid, en vaporitzar-se, multiplica el volum centenars de vegades.
- **49 · P07-SGO-11** · Reconeix que l'art. 56 també diu que les regions «dirigeixen els parcs», i explica per què la A continua sent falsa.
- **8 · P16-MOTO-09** · Afegeix els paranys: 16 m, valors intercanviats i 32 m.
- **21 · P08-CAL-10** · Precisa «temperatura absoluta» i cita la llei de Stefan-Boltzmann.

## Vistes i sense canvi

- **30 · P17-MODE-07** · No diu de quin terminal es tracta, a diferència de la MODE-10 del primer S5. La deixo així perquè el mode directe i la trucada d'emergència són conceptes TETRA genèrics i la resposta no en depèn.
- **7 · P10-FAS-12** · El CO₂ té una Tc de 30,1 °C segons el manual i de ≈ 31 °C segons la referència. No afecta la resposta.
- **47 · P08-AGE-11** · La data de la prohibició dels PFAS (4/07/2025) surt literal del temari. No hi ha cap ⚠️.

## 🔴 Cal substituir

Cap.

## Recompte

77 revisades · **20 tocades**: 1 greu · 3 mitjanes · 2 lleus · 14 explicacions millorades · 0 a substituir.

Pendent: el PDF del 10/12 i el `bank.json` no reflecteixen els canvis d'enunciat o d'opcions de les preguntes 50, 58, 62 i 67. Cal regenerar-los (`gen.py`) i tornar a passar l'ETL abans de pujar-los a la app.
