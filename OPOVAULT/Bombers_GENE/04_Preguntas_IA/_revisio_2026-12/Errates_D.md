# Errates · Grup D (09/12/2026)

## T27 · Riscos NRBQ
- **Temari §2.2.2:** ⚠️ Errada després de la taula de combinacions: X423 a l'ADR (5.3.2.3.2) = sòlid que reacciona perillosament amb l'aigua desprenent gasos inflamables; X = no utilitzar aigua (🔴 perill).
- **Temari §2.2.2:** ⚠️ «Compte amb la regla de la repetició» després de la llista de la placa: 22 = gas liquat refrigerat, asfixiant · 44 = sòlid inflamable en estat fos a temperatura elevada · 99 = diversa transportada en calent.
- **Temari, Fórmules i xifres clau:** avís curt amb tots dos punts sota la taula de codis. Afegit al registre de canvis.
- **Banc P27:** no se n'ha tret cap. Cap pregunta té «X423 = sòlid inflamable» com a resposta (IDEN-19 demana «evitar l'aigua», que és correcte també per l'ADR; el distractor D d'IDEN-11 és fals en totes dues versions). Cap pregunta diu que la repetició sigui *sempre* més perill amb 22/44/99 com a resposta (IDEN-12 i IDEN-15 pregunten la regla general).
- **Banc P27, explicacions corregides:** IDEN-03, IDEN-11 i IDEN-19 (X423 segons l'ADR) i IDEN-12 (avís: és la regla general, i 22/44/99 en són excepcions).

## T29 · Múltiples víctimes
- **Temari:** res (no s'ha ressaltat, com es demanava).
- **Banc P29:** res a canviar. Cap cas té FR = 30 exactes; els valors són 12, 16, 18, 20, 22, 24, 26, 28, 32, 33, 34 i 36 rpm. La pregunta del llindar («Més de 30 rpm») coincideix amb el manual.

## T14 · Cartografia
- **Temari:** res.
- **Banc P14:** «trossos» → «zones» a COOR-02 (enunciat, 3 opcions i solució) i COOR-10 (enunciat i solució), amb la concordança de gènere ajustada («identificades», «les zones»). No queda cap «trossos».

## T11 · Electricitat
- **Temari §9.1.1:** ➕ Complement amb els valors del REBT que ja eren a l'Annex: tensió de contacte límit de 24 V en locals humits o conductors i de 50 V a la resta (ITC-BT-24), i MBTS/MBTP ≤ 50 V AC i ≤ 75 V DC (ITC-BT-36). Amb el criteri que, si la pregunta no cita el REBT, val la xifra del manual. Afegit al registre de canvis.
- **Banc P11:** RIS-08 passa a dir «Segons el manual d'electricitat, …» a l'enunciat. POT-08, RIS-03, RIS-09 i RIS-13 ja ho deien. No se n'ha tret cap.

Verificació: `verifica_banc.py` ✅ a P11, P14 i P27. P29 no s'ha tocat.

## Dubtes
- **ITC-BT-24 per als 24 V / 50 V:** l'Annex de T11 dona el valor però no cita la ITC en aquella fila (només en la fila del contacte directe/indirecte). L'he atribuït a la ITC-BT-24 (tensió límit convencional UL), que és on el REBT la fixa.
- **X423:** l'ADR també inclou dins del 423 el «sòlid inflamable que reacciona amb l'aigua», o sigui que la frase del manual no és falsa del tot: és incompleta. Ho he redactat així a l'avís («pot ser inflamable o no per si mateixa»).
