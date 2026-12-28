#!/bin/bash
# Publica la web a Netlify (des del 20/12/2026: Cloudflare cau els caps de setmana pels bloquejos de LaLiga).
# Ús: cd web && ./deploy-netlify.sh   (cal `npx netlify-cli login` un cop)
set -e
cd "$(dirname "$0")"
DIST=$(mktemp -d)
cp -R index.html favicon.png og.png img privacitat compte .well-known "$DIST"/
# www i opovers.app → opovers.com (abans ho feia worker.js)
cat > "$DIST/_redirects" <<'R'
https://www.opovers.com/*  https://opovers.com/:splat  301!
https://opovers.app/*      https://opovers.com/:splat  301!
https://www.opovers.app/*  https://opovers.com/:splat  301!
R
# assetlinks / apple-app-site-association: han d'anar com a JSON (28/12/2026)
cat > "$DIST/_headers" <<'H'
/.well-known/*
  Content-Type: application/json
H
npm_config_cache=$HOME/.npm-netlify npx netlify-cli deploy --dir "$DIST" --prod --site 689f7acb-fd27-4179-8070-c9f517f8566c "$@"
rm -rf "$DIST"
