#!/bin/sh
# Instala (o reinstala) el keepalive de Supabase.
#
# 🔴 POR QUÉ HAY UN INSTALADOR Y NO SOLO UN plist: macOS protege `~/Desktop`
# con TCC, y **launchd no puede ejecutar nada de ahí dentro**. Un plist que
# apunte a `OpoNex/supabase/ping.sh` falla siempre con
#   /bin/sh: .../ping.sh: Operation not permitted
# y `launchctl list` lo delata con un estado **126**. Engaña porque el mismo
# script a mano desde la terminal SÍ va: Terminal tiene el permiso, launchd no.
#
# Solución: la copia que ejecuta launchd vive FUERA del Desktop, en
# `~/Library/Application Support/OpoNex/`, y lleva la URL y la clave dentro
# (tampoco puede leer el `.env`, que está en el Desktop). La clave es la `anon`,
# que es pública por diseño — va en el bundle web de todas formas.
#
#   sh instala_ping.sh     ← tras cambiar las claves, o si deja de funcionar
#
# Comprobar que va:
#   launchctl list | grep oponex                  → el estado debe ser 0, no 126
#   tail ~/Library/Logs/oponex-supabase-ping.log

set -e

DIR=$(cd "$(dirname "$0")" && pwd)
ENV="$DIR/../App/.env"
DEST="$HOME/Library/Application Support/OpoNex"
PLIST="$HOME/Library/LaunchAgents/com.oponex.supabase-ping.plist"
LABEL="com.oponex.supabase-ping"

URL=$(grep '^EXPO_PUBLIC_SUPABASE_URL=' "$ENV" | cut -d= -f2-)
KEY=$(grep '^EXPO_PUBLIC_SUPABASE_ANON_KEY=' "$ENV" | cut -d= -f2-)

if [ -z "$URL" ] || [ -z "$KEY" ]; then
  echo "❌ No hay URL/KEY en $ENV"; exit 1
fi

mkdir -p "$DEST" "$HOME/Library/LaunchAgents"

cat > "$DEST/ping.sh" <<PING
#!/bin/sh
# GENERADO por supabase/instala_ping.sh — no editar aquí, se sobrescribe.
# Mantiene despierto el proyecto de Supabase: el plan Free se pausa a los 7 dias
# sin actividad y al pausarse retira el DNS.
LOG="\$HOME/Library/Logs/oponex-supabase-ping.log"
CODE=\$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 \\
  "$URL/rest/v1/questions_servibles?select=id&limit=1" \\
  -H "apikey: $KEY" -H "Authorization: Bearer $KEY")
if [ "\$CODE" = "200" ]; then
  echo "\$(date '+%Y-%m-%d %H:%M')  ok     \$CODE" >> "\$LOG"
else
  echo "\$(date '+%Y-%m-%d %H:%M')  FALLA  \$CODE  <-- revisar el dashboard" >> "\$LOG"
fi
tail -200 "\$LOG" > "\$LOG.tmp" 2>/dev/null && mv "\$LOG.tmp" "\$LOG"
PING

chmod 700 "$DEST/ping.sh"   # lleva la clave dentro: solo el usuario

cat > "$PLIST" <<PLI
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>$LABEL</string>
  <key>ProgramArguments</key>
  <array>
    <string>/bin/sh</string>
    <string>$DEST/ping.sh</string>
  </array>
  <!-- Cada 2 dias. launchd lo ejecuta tambien al cargar y, si el Mac dormia
       cuando tocaba, en cuanto despierta. -->
  <key>StartInterval</key>
  <integer>172800</integer>
  <key>RunAtLoad</key>
  <true/>
  <key>StandardErrorPath</key>
  <string>/tmp/oponex-supabase-ping.err</string>
</dict>
</plist>
PLI

launchctl unload "$PLIST" 2>/dev/null || true
launchctl load "$PLIST"

echo "✅ Instalado. Script en: $DEST/ping.sh"
