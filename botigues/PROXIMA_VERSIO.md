# Pròxima versió de l'app (AAB versionCode 5)

Llista de correccions per a la pròxima pujada a Play (i la primera d'iOS). Afegir-hi el que diguin els testers.
Última versió pujada: **versionCode 4** (24/12/2026, fonts oficials).

## ✅ Fet al codi, entra al pròxim AAB
- [x] **Pantalla «Contrasenya canviada»** després de recuperar-la amb el codi: ✓, vibració i entra sol al compte (abans entrava directe i no quedava clar). `app/(auth)/login.tsx` · commit ea2c90b (28/12).

- [x] **Desar la contrasenya amb el gestor (Android):** en registrar-se, entrar o canviar la contrasenya, l'app avisa Android que el formulari s'ha enviat (`commitAutofill`, al mòdul natiu `timer-notification`) → surt «Vols desar la contrasenya?». Abans la contrasenya suggerida es perdia (cas Guillermo). (28/12)
- [x] **Avís al registre** sota la contrasenya: «Desa-la o apunta-la: la necessitaràs per entrar des d'un altre mòbil.» (28/12)
- [x] **iOS:** `associatedDomains: webcredentials:opovers.com` a `app.json` (el clauer d'Apple guarda la contrasenya com a opovers.com). (28/12)
- [x] **Correu que no s'acceptava** (cas Guillermo, 29/12: el botó «Envia el codi» quedava gris amb el correu escrit): es netegen espais i caràcters invisibles (`cleanEmail`), el camp recupera el text de l'emplenament automàtic en sortir-ne (`onEndEditing` a `TextField`), i el botó gris ara es pot tocar i diu què falta.
- [x] **iOS · correu com a `username`** (29/12): als camps de correu de l'entrada i del registre, `textContentType="username"` (abans `emailAddress`). És el que Apple demana perquè el clauer desi el correu amb la contrasenya; si no, pot desar-la sense usuari. A Android no canvia res (`autoComplete="email"`).
- ⚠️ El mòdul natiu ha canviat (Kotlin): **provar el registre a l'APK/AAB** abans de pujar-lo.

## ⏳ Pendent de fer
- [x] **`web/.well-known/apple-app-site-association`** amb el Team ID `76JHYQ4439`, publicat i verificat (també al CDN d'Apple) el 30/12/2026.
  ⚠️ **Imprescindible abans del 1r TestFlight**: sense aquest fitxer, l'iPhone NO ofereix contrasenya segura ni «Desar la contrasenya» (el mateix problema que vam tenir a Android). Els capçals JSON ja els posa `deploy-netlify.sh`.
- [ ] **Prova d'autocompletat a l'iPhone (TestFlight)**, abans d'enviar a revisió:
  1. Registre: en tocar la contrasenya surt «Contrasenya segura» → acceptar-la → crear el compte → surt «Desar la contrasenya?» amb el correu.
  2. Sortir i entrar: a sobre del teclat surt la clau d'opovers.com i omple correu + contrasenya.
  3. Recuperar contrasenya: el codi del correu surt a sobre del teclat (app Mail) i la contrasenya nova s'actualitza al clauer.
  4. Correu amb espai al final (autocompletat): s'accepta igual.
- [x] **iOS · permisos d'ubicació** (30/12): fora `NSLocationAlways…` (l'expo-location els posava sols, en anglès: «Allow Opovers to access your location»). L'app només demana la ubicació mentre s'usa; un text genèric en anglès és motiu típic de rebuig (5.1.1). Va a la build 3 d'iOS.
- [x] **Entrada amb el teclat obert** (30/12, simulador iOS): el camp de la contrasenya quedava mig tapat pel botó i «Has oblidat la contrasenya?» no es veia. Ara, amb el teclat obert, s'amaguen el logo i «Encara no tens compte?» (`login.tsx`). Verificat a l'iPhone 18 Pro i al 17e.
- [ ] **iOS · abans d'ABRIL 2027 (avís ITMS-90725 del 30/12/2026):** compilar amb l'iOS 27 SDK (Xcode 27): `"ios": {"image": "latest"}` al perfil `production` d'eas.json i, si cal, pujar d'Expo SDK. No bloqueja res fins llavors.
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
