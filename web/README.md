# opovers.com (web estàtica)

Generada el 15/12/2026 a partir del prototip (artifact «Opovers — web (prototip)»).
Sense build ni dependències: `index.html`, `privacitat/index.html`, `favicon.png`, `og.png`.

## Publicar (NETLIFY, des del 20/12/2026)
🔴 Cloudflare queia els caps de setmana de partit (LaLiga bloqueja les seves IPs compartides). Ara:
```bash
cd web && ./deploy-netlify.sh      # cal `npm_config_cache=$HOME/.npm-netlify npx netlify-cli login` un cop
```
- Projecte Netlify **opovers** (compte de Pau, pla gratuït de crèdits compartit amb una altra web): publicar només quan canviï alguna cosa.
- L'script copia `index.html`, `favicon.png`, `og.png`, `img/`, `privacitat/` a una carpeta temporal i hi afegeix `_redirects` (www i opovers.app → opovers.com, 301).
- DNS a Cloudflare en **gris (DNS only)**: `@` A 75.2.60.5 · `www` CNAME opovers.netlify.app, als dos dominis. MX/TXT del correu, intactes.
- Pla B si mai cal tornar a Cloudflare: el Worker (`wrangler.jsonc`, `worker.js`) segueix aquí; `npx wrangler deploy` i tornar a afegir els dominis al Worker.
- URL de privacitat per a Google Play: https://opovers.com/privacitat/

## Llista d'espera
Els botons «Aviat a Google Play / App Store» porten al formulari del final, que desa el correu a Supabase
(`supabase/27_llista_espera.sql`, cal executar-lo al SQL Editor). Per veure qui s'hi ha apuntat:
`select * from llista_espera order by created_at desc;`

## Pendent abans de publicar
- El dia del llançament: botons «Descarrega-la a» amb els enllaços reals de les botigues.

## Regenerar des del prototip
`_font/convert.py` converteix els `.dc.html` del prototip en aquesta web
(`python3 convert.py <carpeta-sortida>` des d'una carpeta amb `web/project/`, `vals.js` i `page.js`).
