# Llançament d'Opovers — Google Play i App Store

Preparat el 15/12/2026. Tot el que hi ha aquí és **esborrany per revisar**: textos de la fitxa,
respostes dels formularis i la llista del que falta. Les imatges són en aquesta mateixa carpeta.

---

## 1. Decisions que són teves (abans de pujar res)

| # | Decisió | Per què importa | La meva recomanació |
|---|---|---|---|
| 1 | ✅ **16/12: canviat a `com.opovers.app`** (abans `com.oponex.app`) | A Google Play **no es pot canviar mai** un cop pujada la primera versió. A iOS passa el mateix amb el *bundle id*. | Canviar-lo a **`com.opovers.app`** abans del primer build de producció. Els que tenen l'APK l'hauran de reinstal·lar, però les dades són al compte: no perden res. |
| 2 | ✅ **16/12: `opovers://`** (abans `oponex://`) | El fa servir el crono de la barra d'Android (`oponex://focus`). No es veu, però queda lleig. | Canviar-lo a `opovers` al mateix temps que el paquet (cal tocar el mòdul `timer-notification`). |
| 3 | **Tipus de compte de Google Play**: personal o organització | **Personal**: 25 $ una vegada, i abans de publicar cal una **prova tancada amb 12 persones durant 14 dies seguits**. **Organització**: cal ser autònom o empresa i tenir número D-U-N-S, però no cal la prova dels 12. | Personal, si encara no ets autònom. Els 12 amics de la validació et serveixen per a la prova. |
| 4 | **Apple Developer** | 99 $/any. Sense això no hi ha App Store. Es pot fer més tard: Android primer. | Android primer; iPhone quan Android funcioni. |
| 5 | **Dades del titular** per als textos legals | La política de privacitat demana nom, NIF i adreça (ara hi ha `[claudàtors]` a `App/src/features/legal/texts.ts`). | Posar-hi les teves dades. |
| 6 | **Compte de prova per als revisors** | Google i Apple **rebutgen** l'app si no poden entrar. Cal donar-los un correu i una contrasenya. | Crear un compte `revisio@opovers.com` (o similar) amb dades de mostra. |

---

## 2. Fitxa de Google Play (català)

**Nom de l'app** (màx. 30 caràcters)
> Opovers: oposicions Bombers

*(27 caràcters. Quan hi hagi Mossos, es pot canviar a «Opovers: oposicions».)*

**Descripció breu** (màx. 80 caràcters)
> Prepara l'oposició de Bombers: temari, tests, simulacres i proves físiques.

*(75 caràcters.)*

**Descripció completa** (màx. 4.000 caràcters)

> Opovers t'ajuda a preparar l'oposició de Bombers de la Generalitat amb tot en una sola app: la prova teòrica i les proves físiques.
>
> GRATIS DURANT EL LLANÇAMENT: tota l'app, sense anuncis.
>
> ESTUDI
> • Temari 2026: els 34 temes, per seccions i pensats per llegir al mòbil.
> • Tests per tema que es corregeixen al moment. Si falles, obres el temari a la frase on hi ha la resposta.
> • Simulacres amb el format de l'examen: 70 preguntes en 80 minuts, i cada error resta ¼.
> • Repàs: les preguntes que falles o deixes en blanc tornen fins que les encertes.
> • Tests de vocabulari i una xuleta amb les fórmules i els valors clau.
> • Hores d'estudi amb crono, temporitzador o pomodoro.
>
> FIT
> • Les tres proves físiques: incendi de vegetació, incendi estructural i rescat aquàtic.
> • La nota del barem oficial (Dones o Resta) al moment, i quants segons et falten per pujar mig punt.
> • Cronòmetre per trams per veure on perds temps.
> • Torns: un mòbil cronometra tot el grup i cada company rep la seva marca.
> • Rànquings del teu Torn, del teu gimnàs i de tota la comunitat.
>
> CADA DIA
> • Planifica la setmana i llança cada tasca des de l'Inici.
> • Recordatoris al matí amb la feina del dia i al vespre amb el que et queda.
> • Puja de casc (de Bomber a Inspector) amb la nota i la feina de cada setmana.
>
> Les teves dades es guarden al teu compte: canvies de mòbil i ho tens tot.
>
> Opovers no té cap vinculació amb la Generalitat de Catalunya ni amb el cos de Bombers. El material és de pràctica i no garanteix cap resultat a l'oposició.

**Categoria**: Educació · **Etiquetes**: Educació, Estudi, Fitness
**Correu de contacte**: hola@opovers.com (⚠️ ha de funcionar abans de publicar: Cloudflare Email Routing)
**Web**: https://opovers.com
**Política de privacitat**: https://opovers.com/privacitat

### Imatges

| Què | Mida | Estat |
|---|---|---|
| Icona | 512 × 512 PNG | ✅ `icona_512.png` |
| Gràfic destacat | 1024 × 500 PNG | ✅ `grafic_destacat_1024x500.png` (revisa'l) |
| Captures de mòbil | 2 a 8, proporció màx. 2:1 | ✅ **19/12: 8 captures noves a `captures_play/`, 1080 × 2100** (compte de revisió amb dades de mostra només al navegador; pestanya «Estudi»). Les 7 triades per Pau: Inici · Fit · Cronòmetre · Rànquing · Estudi · Pràctica (test, simulacre, xuleta…) · Planning |

---

## 3. Formulari «Seguretat de les dades» (Google Play)

Respostes segons el que fa l'app avui (comprovat al codi el 15/12/2026):

- **Recull dades?** Sí. **Les comparteix amb tercers?** No (Supabase i Resend són encarregats del tractament, no «tercers» a efectes del formulari).
- **Xifrades en trànsit?** Sí (HTTPS).
- **L'usuari pot demanar esborrar-les?** Sí: dins l'app (Perfil → Esborrar el compte) i per correu. URL: https://opovers.com/privacitat
- **Dades recollides**:

| Tipus (categoria de Google) | Què és | Obligatori | Per a què |
|---|---|---|---|
| Informació personal → Nom | Nom i cognoms, nom d'usuari | Sí | Funcionalitat de l'app, gestió del compte |
| Informació personal → Adreça electrònica | Correu del compte | Sí | Gestió del compte, comunicacions (codi de recuperació) |
| Informació personal → Identificadors d'usuari | Id del compte | Sí | Gestió del compte |
| Informació personal → Altra informació | Gènere (per al barem), edat (opcional), oposició | Gènere sí, edat no | Funcionalitat de l'app |
| Salut i fitness → Informació de fitness | Marques de les proves físiques | No (només si en registres) | Funcionalitat de l'app (nota, rànquings) |
| Activitat a l'app → Altres accions | Resultats dels tests, hores d'estudi, planificació | No | Funcionalitat de l'app, millora del banc de preguntes |
| Activitat a l'app → Altre contingut generat | Comentaris a les preguntes (ara amagat) | No | Millora del banc |

- **Ubicació** (🔄 revisat el 19/12): **declarar-la**. Marcar **Ubicació aproximada i Ubicació precisa · recollida · opcional · funcionalitat de l'app** (🔄 21/12: l'AAB demana `ACCESS_FINE_LOCATION`, i les coordenades del gimnàs són precises), i **no** «compartida». Motiu: per afegir un gimnàs (Parc), l'app envia la posició a OpenStreetMap per saber el poble, i desa al servidor les coordenades del gimnàs nou. Per ordenar els gimnasos per proximitat no l'envia enlloc. Declarar-la de més no penalitza; no declarar-la sí.

## 4. Altres formularis de Play Console

- **Accés a l'app**: «Totes o algunes funcions estan restringides» → donar el compte de prova (decisió 6).
- **Anuncis**: No en té.
- **Classificació de contingut** (qüestionari IARC): categoria «Referència, notícies o educació»; cap violència, sexe, drogues, apostes ni compres. Ha de sortir **PEGI 3 / Tots els públics**. Hi ha interacció entre usuaris? Sí, limitada: noms d'usuari i marques als rànquings, sense xat.
- **Públic objectiu**: **16 anys o més** (l'app ho demana per crear el compte). No és per a nens.
- **App de notícies**: No. **App de salut**: No (és d'entrenament, no mèdica).
- **Permís d'alarmes exactes** (`SCHEDULE_EXACT_ALARM`): el demanem perquè els recordatoris arribin a l'hora que tria l'usuari; l'usuari l'ha d'activar ell mateix. Si Google pregunta, la justificació és «recordatoris programats per l'usuari».

---

## 5. App Store (quan toqui)

- Nom: **Opovers** · Subtítol (30): **Oposicions de Bombers** · Categoria: Educació.
- Etiquetes de privacitat: les mateixes dades que la taula de dalt, «vinculades a l'usuari», **cap per a seguiment**.
- Compte de prova a «App Review Information».
- Captures per a iPhone de 6,7" i 6,5".
- Esborrar el compte dins l'app: ✅ ja hi és (Apple ho exigeix).

---

## 6. Llista de comprovació abans del primer build de producció

- [ ] Decisions 1–6 de dalt (✅ 18/12: compte de Play **personal** creat; compte de prova `revisio@opovers.com` creat amb `supabase/compte_revisio.py`, contrasenya a `supabase/.env.revisio`; falten les dades del titular)
- [ ] `DEV_START = 'onboarding'` · `TIME_SCALE = 1` · `ALLOW_PAST_PLANNING = false` · `SHOW_OFICIAL = false` (✅ tots correctes el 15/12)
- [x] `npm run type-check` i `npm run lint` nets (✅ 18/12)
- [x] hola@opovers.com rep correus (✅ 18/12: Email Routing → Gmail de desenvolupament; hola · pau · bombers. Falta `revisio`)
- [x] opovers.com publicat amb la pàgina de privacitat (✅ 20/12, a Netlify)
- [ ] Provar al mòbil la recuperació de contrasenya amb el correu nou (Resend)
- [ ] Provar els recordatoris amb «Alarmes i recordatoris» activat
- [x] `npx eas-cli build -p android --profile production` (✅ 20/12: versionCode 2)
- [ ] Pujar l'AAB a la **prova tancada** de Play Console, convidar els 12 testers i esperar 14 dies
- [ ] Sol·licitar l'accés a producció

---

## 7. Pas a pagament (més endavant)

Decidit el 16/12/2026: es llança **gratis durant el llançament** i es passarà a freemium quan Pau tingui resolt autònom i compatibilitat.
- **Abans de cobrar (Pau):** alta d'autònom o societat · perfil de pagaments de Play Console (banc i fiscal; passes a ser «comerciant» i les dades surten a la fitxa) · autorització de compatibilitat si ja ets funcionari en pràctiques.
- **Feina tècnica (~1–2 setmanes):** RevenueCat + Google Play Billing · pantalla de pagament · indicador premium al compte · bloqueig del contingut premium a Supabase (RLS) · productes a Play Console i proves amb comptes de test.
- **Fundadors:** els comptes creats abans del canvi (`profiles.created_at`) conserven el que tenien o tenen descompte.
