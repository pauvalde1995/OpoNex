# opovers.com (web estàtica)

Generada el 15/12/2026 a partir del prototip (artifact «Opovers — web (prototip)»).
Sense build ni dependències: `index.html`, `privacitat/index.html`, `favicon.png`, `og.png`.

## Publicar (Cloudflare, des del 18/12/2026)
És un Worker amb fitxers estàtics (la Pages antiga ja no s'usa): `wrangler.jsonc` aquí mateix.
```bash
cd web && npx wrangler deploy      # cal `npx wrangler login` un cop
```
- Serveix opovers.com; www.opovers.com, opovers.app i www.opovers.app hi redirigeixen (301, `worker.js`). workers.dev desactivat.
- `.assetsignore` deixa fora `_font/`, aquest README i la configuració.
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
