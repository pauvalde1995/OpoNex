# opovers.com (web estàtica)

Generada el 15/12/2026 a partir del prototip (artifact «Opovers — web (prototip)»).
Sense build ni dependències: `index.html`, `privacitat/index.html`, `favicon.png`, `og.png`.

## Publicar a Cloudflare Pages
1. Cloudflare → Workers & Pages → Create → Pages → **Upload assets**.
2. Arrossega aquesta carpeta `web/` (sense `_font/` ni aquest README; no fan mal si hi són).
3. Custom domains → `opovers.com` (i `www`).
4. Comprova https://opovers.com/privacitat/ — és la URL que va a Google Play.

## Pendent abans de publicar
- Enllaços reals de Google Play / App Store (ara apunten a `#descarrega`).
- Dades del titular a la privacitat (ara entre `[claudàtors]`).

## Regenerar des del prototip
`_font/convert.py` converteix els `.dc.html` del prototip en aquesta web
(`python3 convert.py <carpeta-sortida>` des d'una carpeta amb `web/project/`, `vals.js` i `page.js`).
