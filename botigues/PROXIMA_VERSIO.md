# Pròxima versió de l'app (AAB versionCode 5)

Llista de correccions per a la pròxima pujada a Play (i la primera d'iOS). Afegir-hi el que diguin els testers.
Última versió pujada: **versionCode 4** (24/12/2026, fonts oficials).

## ✅ Fet al codi, entra al pròxim AAB
- [x] **Pantalla «Contrasenya canviada»** després de recuperar-la amb el codi: ✓, vibració i entra sol al compte (abans entrava directe i no quedava clar). `app/(auth)/login.tsx` · commit ea2c90b (28/12).

- [x] **Desar la contrasenya amb el gestor (Android):** en registrar-se, entrar o canviar la contrasenya, l'app avisa Android que el formulari s'ha enviat (`commitAutofill`, al mòdul natiu `timer-notification`) → surt «Vols desar la contrasenya?». Abans la contrasenya suggerida es perdia (cas Guillermo). (28/12)
- [x] **Avís al registre** sota la contrasenya: «Desa-la o apunta-la: la necessitaràs per entrar des d'un altre mòbil.» (28/12)
- [x] **iOS:** `associatedDomains: webcredentials:opovers.com` a `app.json` (el clauer d'Apple guarda la contrasenya com a opovers.com). (28/12)
- [x] **Correu que no s'acceptava** (cas Guillermo, 29/12: el botó «Envia el codi» quedava gris amb el correu escrit): es netegen espais i caràcters invisibles (`cleanEmail`), el camp recupera el text de l'emplenament automàtic en sortir-ne (`onEndEditing` a `TextField`), i el botó gris ara es pot tocar i diu què falta.
- ⚠️ El mòdul natiu ha canviat (Kotlin): **provar el registre a l'APK/AAB** abans de pujar-lo.

## ⏳ Pendent de fer
- [ ] **`web/.well-known/apple-app-site-association`:** quan hi hagi compte d'Apple, amb el Team ID: `{"webcredentials":{"apps":["TEAMID.com.opovers.app"]}}`, i publicar la web.
- [ ] *(afegir aquí el que surti dels testers)*

## 🌐 Ja arreglat sense AAB (no cal compilar)
- [x] **`opovers.com/.well-known/assetlinks.json`** publicat amb la clau de Play (F4:77…) i la de pujada (9D:14…); verificat amb l'API de Google (28/12).
- [x] **Pantalla negra «localhost»** en tocar l'enllaç del correu de confirmació del compte → Site URL de Supabase = `https://opovers.com/compte/` (Pau, 28/12) + pàgina nova `web/compte/` publicada a Netlify.
- [x] Plantilla «Reset Password» revisada: només porta el codi `{{ .Token }}`, cap enllaç.

## ℹ️ Casos dels testers (no són errors de l'app)
- **Guillermo (26/12):** (29/12: tampoc podia demanar el codi → arreglat a dalt per a la v5.) compte creat i confirmat, però no podia entrar. Probablement va acceptar la contrasenya automàtica del mòbil i Google no la va desar. Solució: «Has oblidat la contrasenya?» → codi → contrasenya nova.

## Abans de compilar
1. Revisar interruptors: `DEV_START='onboarding'` · `TIME_SCALE=1` · `ALLOW_PAST_PLANNING=false` · `SHOW_OFICIAL=false`.
2. `npm run type-check` i `npm run lint` nets.
3. `npx eas-cli build -p android --profile production` (el versionCode puja sol a 5).
4. Play Console → Prova tancada → Alpha → Crea una versió nova → notes de la versió amb els canvis d'aquesta llista.
