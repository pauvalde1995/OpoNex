#!/bin/sh
# Mantener DESPIERTO el proyecto de Supabase.
#
# 🔴 POR QUÉ: el plan Free se pausa a los 7 días sin actividad, y al pausarse
# Supabase retira el DNS (NXDOMAIN) — la app deja de servir preguntas y
# temario. Ya pasó dos veces: 06/09 → 19/09 y luego hasta el 18/11, dos meses
# parado. Una peticion a la REST API cuenta como actividad.
#
# Lo lanza el LaunchAgent `com.oponex.supabase-ping` cada 2 días. Limitación
# conocida: si el Mac está apagado más de 7 días seguidos (vacaciones), el
# proyecto se pausa igual. Cuando haya usuarios de verdad su tráfico ya lo
# mantiene despierto y esto deja de hacer falta.
#
# Manual:  sh ping.sh
# Log:     ~/Library/Logs/oponex-supabase-ping.log

DIR=$(cd "$(dirname "$0")" && pwd)
ENV="$DIR/../App/.env"
LOG="$HOME/Library/Logs/oponex-supabase-ping.log"

# La clave se lee del `.env` en cada ejecución, no se copia aquí: si rota, esto
# sigue funcionando sin tocarlo. Es la `anon`, que es pública por diseño.
URL=$(grep '^EXPO_PUBLIC_SUPABASE_URL=' "$ENV" 2>/dev/null | cut -d= -f2-)
KEY=$(grep '^EXPO_PUBLIC_SUPABASE_ANON_KEY=' "$ENV" 2>/dev/null | cut -d= -f2-)

if [ -z "$URL" ] || [ -z "$KEY" ]; then
  echo "$(date '+%Y-%m-%d %H:%M')  ERROR  sense URL/KEY a $ENV" >> "$LOG"
  exit 1
fi

CODE=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 \
  "$URL/rest/v1/questions_servibles?select=id&limit=1" \
  -H "apikey: $KEY" -H "Authorization: Bearer $KEY")

if [ "$CODE" = "200" ]; then
  echo "$(date '+%Y-%m-%d %H:%M')  ok     $CODE" >> "$LOG"
else
  # 000 = ni resolvió (pausado o sin red) · 521 = arrancando · 401 = clave mala
  echo "$(date '+%Y-%m-%d %H:%M')  FALLA  $CODE  <-- revisar el dashboard" >> "$LOG"
fi

# El log no debe crecer para siempre: se queda con las 200 últimas líneas.
tail -200 "$LOG" > "$LOG.tmp" 2>/dev/null && mv "$LOG.tmp" "$LOG"
