# Pròxima versió de l'app (AAB versionCode 5)

Llista de correccions per a la pròxima pujada a Play (i la primera d'iOS). Afegir-hi el que diguin els testers.
Última versió pujada: **versionCode 4** (24/12/2026, fonts oficials).

## ✅ Fet al codi, entra al pròxim AAB
- [x] **Pantalla «Contrasenya canviada»** després de recuperar-la amb el codi: ✓, vibració i entra sol al compte (abans entrava directe i no quedava clar). `app/(auth)/login.tsx` · commit ea2c90b (28/12).

## ⏳ Pendent de fer
- [ ] *(afegir aquí el que surti dels testers)*

## 🌐 Ja arreglat sense AAB (no cal compilar)
- [x] **Pantalla negra «localhost»** en tocar l'enllaç del correu de confirmació del compte → Site URL de Supabase = `https://opovers.com/compte/` (Pau, 28/12) + pàgina nova `web/compte/` publicada a Netlify.
- [x] Plantilla «Reset Password» revisada: només porta el codi `{{ .Token }}`, cap enllaç.

## ℹ️ Casos dels testers (no són errors de l'app)
- **Guillermo (26/12):** compte creat i confirmat, però no podia entrar. Probablement va acceptar la contrasenya automàtica del mòbil i Google no la va desar. Solució: «Has oblidat la contrasenya?» → codi → contrasenya nova.

## Abans de compilar
1. Revisar interruptors: `DEV_START='onboarding'` · `TIME_SCALE=1` · `ALLOW_PAST_PLANNING=false` · `SHOW_OFICIAL=false`.
2. `npm run type-check` i `npm run lint` nets.
3. `npx eas-cli build -p android --profile production` (el versionCode puja sol a 5).
4. Play Console → Prova tancada → Alpha → Crea una versió nova → notes de la versió amb els canvis d'aquesta llista.
