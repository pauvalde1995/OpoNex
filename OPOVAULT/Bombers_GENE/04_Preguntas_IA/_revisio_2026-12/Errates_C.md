# Errates del temari · Grup C (09/12/2026)

## T17 · Comunicacions
- Temari: ⚠️ Discrepància PTT («un parell de segons» §2.5 vs «1 segon» §5.5) ressaltada als dos apartats; la fila de la taula de xifres ara també ho diu.
- Temari: vocabulari «CCA / CCB = Avançat / desplegat» corregit (afegit nostre): ara diu «CCB / CCA: centre de comandament desplegat al lloc; CCA = Centre de Comandament Avançat; la sigla CCB no es desplega al manual (també “Sala CCB”)».
- Banc: cap pregunta treta (cap no pregunta la xifra de l'espera ni el significat de CCB). TEC-09: l'explicació ja no diu «un parell de segons» sense més; ara marca la discrepància ⚖️.

## T18 · Vehicles
- Temari: ⚠️ Discrepància UPC («Comandament» a la taula del §2.1 vs suport logístic al §5.3.1), just després de la taula.
- Banc: treta **LOG-05** (preguntava la funció de la UPC). Les altres on la UPC és un distractor es queden: són falses amb qualsevol de les dues lectures.

## T19 · Conducció
- Temari: ⚠️ Dada dubtosa als airbags «obligatoris a la UE des del 2006» (§6.1): cap norma UE obliga a dur airbag com a tal; la Directiva 96/79/CE (xoc frontal, obligatòria per a tots els turismes nous des del 2003) el fa necessari a la pràctica. La fila «Airbags | 2006» queda marcada ⚠️ i hi ha una nota sota la taula de dates.
- Banc: tretes **SEG-11** i **SEG-13** (any dels airbags). SEG-03 es queda: hi surt el «2006», però aplicat a l'ESP i en un distractor que és fals igualment.

## T20 · EPI
- Temari: ⚠️ Discrepància manual vs Reglament (UE) 2016/425, annex I, a tres llocs: §2.1.1 (protecció auditiva a la II; el Reglament posa el soroll perjudicial a la III), §2.3.2 (vestit lleuger) i §2.3.3 (guant de vegetació) (la calor ≥ 100 °C és cat. III). També hi ha una nota sota la taula de categories i un ⚠️ a la fila del vocabulari «Vestit lleuger».
- Temari: ⚠️ Discrepància de la reserva d'aire (60 bars vs «aprox. 25 %»; 60/300 = 20 %) al §3.2, i la fila dels 60 bars de la taula d'alarmes queda marcada.
- Banc: tretes **CAT-07**, **CAT-11**, **PECES-02** i **PECES-08** (la clau, o una afirmació que es dona per certa, és la cat. II del vestit lleuger o del guant de vegetació). Cap pregunta relaciona els 60 bars amb un percentatge: ERA-03 i CONS-03 ja ho avisaven.

## T21 · Gestió d'emergències
- Temari: ⚠️ Discrepància al §3.4 (el manual en dona tres: alcalde, conseller/a, Ministeri; la Llei 4/1997 art. 40 en dona dues; el Ministeri ve de la Llei 17/2015). També hi ha una nota curta sota la taula d'autoritats.
- Banc: cap pregunta treta. Cap no pregunta «quantes autoritats» ni fa del Ministeri la clau com a autoritat. Les d'interès nacional (AUTOR-01/03/05/07) es basen en l'art. 28 de la Llei 17/2015, que no és en conflicte.

Verificació: `verifica_banc.py` ✅ a P17, P18, P19, P20 i P21.

## Dubtes
- **T20 · «60 bars en ampolles de 300 bars»: NO és afegit nostre.** És literal al PDF (MAN.SEGU.000, a l'alarma de baixa pressió). Per això no l'he tret (regla 3 del prompt: no tocar el text del manual). L'he deixat i hi he posat el bloc ⚠️ Discrepància. Cal corregir la nota 🤖 del fitxer d'errates.
- **T20 · càlculs amb la reserva del 25 %**: CONS-07, CONS-08, CONS-09, CONS-11 i CONS-12 calculen la capacitat útil amb el 25 % del §3.4.2, sense relacionar-lo amb els 60 bars. No les he tretes. Si Pau vol evitar del tot el «25 %», s'haurien de revisar.
- **T18 · LOG-03** (opció A: la UPC pot fer evacuació preventiva, i és certa) es queda: no depèn de si la UPC és «Comandament» o «logística».
