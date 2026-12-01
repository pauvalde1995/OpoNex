# Supabase — OpoNex

Backend de la **fase de validación con amigos**. Diseño heredado de
`OPOVAULT/_Meta/Diseno-BD.md`, adaptado el 05/09/2026.

## Qué hace falta que hagas tú

Estos pasos necesitan tu cuenta; no puedo hacerlos yo.

1. Crear el proyecto en [supabase.com](https://supabase.com) → región **EU (Frankfurt o
   Ireland)**, que es donde están tus usuarios.
2. Abrir **SQL Editor** y pegar los ficheros **en orden**:

   | Orden | Fichero | Qué crea |
   |---|---|---|
   | 1 | `01_schema.sql` | Tablas: `questions`, `profiles`, `test_sessions`, `answers` |
   | 2 | `02_feedback_views.sql` | Las vistas que lees tú: `question_health`, `comentaris`, `tema_health`, `activitat` |
   | 3 | `03_rls.sql` | Seguridad. **No es opcional** — sin esto las tablas quedan abiertas |

   Son idempotentes: se pueden reejecutar sin romper nada.

3. Copiar de **Project Settings → API**:
   - `Project URL`
   - clave `anon` / `public`

   …y pegarlas en `App/.env` (créalo copiando `App/.env.example`).

   ⚠️ La clave **`service_role` NO se pone nunca en la app** — salta toda la seguridad.
   Solo va en el ETL, que corre en tu máquina.

## 🔴 Mantenerlo despierto — `ping.sh`

El plan **Free se pausa a los 7 días sin actividad**, y al pausarse Supabase
**retira el DNS**: el host deja de resolver (NXDOMAIN) y la app no sirve ni
preguntas ni temario. Ya ha pasado dos veces — del 06/09 al 19/09, y del 19/09
al 18/11 (dos meses parado). Es lo que más probablemente rompa la validación, y
no avisa: te enteras cuando alguien te dice que la app no va.

Contramedidas, las dos puestas el **18/11/2026**:

1. **Un ping a la REST API cada 2 días**, que cuenta como actividad. Lo lanza el
   LaunchAgent `~/Library/LaunchAgents/com.oponex.supabase-ping.plist` (también
   al arrancar el Mac, y al despertar si tocaba mientras dormía).

   ```bash
   sh instala_ping.sh                            # instalar o reinstalar
   sh ping.sh                                    # probarlo a mano
   launchctl list | grep oponex                  # el estado debe ser 0
   tail ~/Library/Logs/oponex-supabase-ping.log  # ver si va
   ```

   🔴 **La copia que ejecuta launchd NO está en este repo**, sino en
   `~/Library/Application Support/OpoNex/ping.sh`, y la escribe
   `instala_ping.sh`. No es manía: macOS protege `~/Desktop` con TCC y
   **launchd no puede ejecutar nada de ahí dentro**. Un plist apuntando a
   `OpoNex/supabase/ping.sh` falla siempre con

   ```
   /bin/sh: .../ping.sh: Operation not permitted
   ```

   y `launchctl list` lo delata con estado **126** en vez de 0. Engaña mucho
   porque el **mismo script a mano desde la terminal SÍ funciona**: Terminal
   tiene el permiso de TCC, launchd no. Si alguna vez parece instalado pero el
   log no crece, mira ese número y `/tmp/oponex-supabase-ping.err`.

   Por lo mismo la copia instalada lleva la URL y la clave **dentro** (tampoco
   puede leer el `.env`). Es la `anon`, que es pública por diseño — va en el
   bundle web igualmente. Si rotas las claves: `sh instala_ping.sh` otra vez.

   `ping.sh` (el de este repo) se queda para lanzarlo a mano: ese sí lee el
   `.env`.

   El log dice `ok 200` o `FALLA <codigo>`: `000` = ni resolvió (pausado o sin
   red) · `521` = arrancando · `401` = la clave ya no vale.

   ⚠️ **Limitación conocida**: si el Mac está apagado más de 7 días seguidos
   (vacaciones), el proyecto se pausa igual. Cuando haya usuarios de verdad su
   tráfico lo mantiene despierto solo y esto deja de hacer falta.

2. **Caché en el dispositivo** (`App/src/features/study/cache.ts`). Aunque el
   ping falle, quien ya haya abierto un tema o hecho un test lo conserva. Red
   primero, caché como plan B, y si sirve de caché **lo dice con la fecha**.

**Si se vuelve a pausar**: dashboard → el proyecto → **Restore project** (~3
min). Las claves del `.env` NO cambian.

## Cómo lees el feedback de tus amigos

Table Editor → pestaña de vistas:

- **`question_health`** — la principal. Una fila por pregunta, ya **ordenada por
  prioridad**. La columna `veredicte` te dice qué mirar:

  | | Qué significa |
  |---|---|
  | 💬 amb comentari | Alguien se molestó en escribir. Manda sobre todo lo demás |
  | 👎 valorada malament | Al menos un pulgar abajo |
  | 🔴 molt fallada | Se acierta **menos que el azar** (<25 % con 4 opciones) → la marcada como correcta probablemente no lo es |
  | 🟠 difícil | 25–40 % de acierto. Puede ser legítima; mirar si se repite el patrón |
  | 🎁 regalada | 100 % de acierto con 10+ respuestas → no mide nada, el distractor es malo |
  | · poques dades | Menos de 5 respuestas. Todavía no dice nada |
  | 🟢 ok | Se comporta como debe |

  Para ordenar por calidad usa **`valoracio_neta`** = (👍 − 👎) sobre las valoraciones
  recibidas, de −100 a +100. El recuento suelto de 👎 premia a las preguntas más
  **contestadas**, no a las peores; la neta no.

- **`comentaris`** — lo que la gente escribió, con la pregunta, sus opciones y **si
  quien lo escribió acertó**. No pesa igual un *"no s'entén"* de alguien que la acertó
  que de alguien que la falló.
- **`tema_health`** — resumen por tema: qué tema va flojo, no qué pregunta.
- **`activitat`** — quién está probando, cuánto, y cuántas sesiones abandona.

## Actualizar el banco de preguntas

El **vault es la fuente de verdad**; Supabase es una copia. Se edita el `.md` y se relanza:

```bash
cd supabase
python3 etl_preguntes.py --dry-run --retire-missing   # ver qué pasaría
python3 etl_preguntes.py --retire-missing             # aplicarlo
```

| Cambio en el `.md` | Qué hace el ETL |
|---|---|
| Pregunta nueva | La inserta |
| Pregunta corregida | La actualiza (upsert por `codi`), **conservando su historial** |
| Pregunta borrada | La marca `rejected` — solo con `--retire-missing` |

🔴 **Nunca borres filas de `questions` a mano.** Si tiene respuestas, la clave foránea de
`answers` bloqueará el DELETE; y aunque no las tenga, perderías el feedback que justificaba
retirarla. Para quitar una pregunta: `status = 'rejected'` en el Table Editor.

⚫ **Molt difícil**: `10_molt_dificil.sql` ja executat (22/11/2026); el schema admet `molt_dificil` i l'ETL hi mapeja les ⚫.

`--retire-missing` es opcional a propósito: sin él, el ETL nunca retira nada. Así un fallo
del parser que devolviera pocas preguntas no puede vaciarte el banco.

## Vocabulari i Fórmules — diseñado, no implementado

Van **en la misma tabla `questions`**, con `tipus` = `vocabulari` | `formula`. Un solo
ETL, una sola revisión, un solo feedback y la misma pantalla de test. No hay tabla
aparte a propósito: la consistencia vale más que la elegancia.

**Origen**: las secciones `## Vocabulari` y `## Fórmules` de los 34 temarios —
**~1.500 + ~1.173 entradas ya escritas y curadas**, con formato fijo
(`Terme · Definició · Apartat` y `Fórmula · Expressió · Variables · Apartat`).

**El ETL genera 2-3 variantes por entrada**, cada una con distractores distintos. Así no
se memoriza la posición de la respuesta — que en un drill de vocabulario es el fallo que
lo invalida todo. Se revisa la **entrada**, no cada variante.

**`grup` es el pool de distractores**, no una etiqueta: los otros términos del mismo
encabezado `###` son los que de verdad confunden.

| | Subgrupos | Tamaño mediano | Grupos con <4 entradas |
|---|---|---|---|
| Vocabulari | 78 | 14 | **0** — funciona directo |
| Fórmules | 177 | 5 | **46 de 164** → hace falta cascada |

⚠️ **Cascada para fórmules**: si el grupo no llega a 4 entradas, tirar de `grup → tema →
bloc`. El 28 % de los grupos de fórmulas lo va a necesitar.

**En la UI no se expone el grupo**: se elige por tema, como todo lo demás. El dato queda
guardado por si el feedback pide afinar más.

## El ciclo de vida de una pregunta (`status`)

```
pending  →  validating  →  approved
                        ↘  rejected
```

- `pending` — generada, nadie la ha mirado
- `validating` — **en manos de tus amigos**. Se sirve en la app
- `approved` — le has dado el ✅ tras ver cómo se comporta
- `rejected` — descartada, no se sirve nunca más

`status` (¿la hemos revisado?) es **independiente** de `estat_contingut`
(¿el contenido sigue siendo válido?: `valida` / `anulada` / `norma_derogada`).
Una pregunta oficial puede estar `approved` y citar una norma derogada.

## Dónde vive el feedback

**En la misma fila que la respuesta** (`answers.valoracio` + `answers.comentari`), no en
una tabla `reports` aparte como en el diseño de julio. En la app la valoración solo
aparece **después** de contestar, así que todo feedback tiene por fuerza una respuesta
detrás: separarlo obligaría a rehacer por join una relación que ya es 1:1 y permitiría
estados imposibles (una valoración sin respuesta).

Los dos campos son **opcionales e independientes**: se puede puntuar sin comentar y
comentar sin puntuar.

⚠️ **Cómo debe escribir la app**: un **lote al acabar el test** (y otro al abandonarlo),
con la valoración ya incluida — no fila a fila según se responde. Por eso `answers` solo
tiene política de INSERT y ninguna de UPDATE: así nadie puede reescribir una respuesta ya
enviada. Si alguien cierra el navegador a media prueba, esa sesión se pierde; es el precio
de no dejar la puerta del UPDATE abierta.

## Qué NO hace todavía

- **No hay auth de verdad.** El alias no demuestra nada; con la clave `anon` se
  podrían inyectar respuestas falsas. Aceptable entre amigos, **no** para abrir al
  público — para eso, Supabase Auth.
- **No hay auto-retiro por umbral.** Una pregunta muy valorada a la baja sigue
  sirviéndose hasta que la pases a `rejected` a mano. Era una decisión abierta del diseño
  original y sigue abierta: con pocos usuarios, un umbral automático se dispararía por
  ruido.
- **Nada de esto está conectado a la app todavía.** `App/src/core/supabase/` tiene el
  cliente y los tipos listos, pero ninguna pantalla escribe aún: la de test guarda las
  respuestas en estado local y las pierde al salir.


---

## 05 · Temari (19/09/2026)

`05_temari.sql` crea **`temari_seccions`**: el texto de los 34 temas cortado en
secciones, para que la cita de una pregunta (`§2.5`) pueda abrir el temario justo
ahí. `anon` solo LEE; escribe el ETL con service_role.

```bash
python3 etl_temari.py --dry-run      # parsea y valida, no escribe
python3 etl_temari.py                # sube (upsert por tema+ordre)
python3 etl_temari.py --tema 9        # solo un tema
```

**1.842 secciones · 1,3 MB de texto**, subidas el 19/09/2026.

- 🔴 **El `nivell` sale del NÚMERO de la sección, no de cuántos `#` tiene el
  encabezado.** No coinciden en 5 de los 34 temas: T3–T7 están organizados por
  ley y ponen sus secciones de primer nivel como `# 1. Llei 31/1995…` con un
  solo `#`. Con la jerarquía ingenua se perdían 100 secciones enteras.
- El ETL **poda** al final (`prune`): el upsert es por `(tema, ordre)`, así que
  si un tema adelgaza, las filas con `ordre` alto se quedarían de fantasmas al
  final del tema.
- ⚠️ **Al verificar la RLS: un DELETE de `anon` devuelve `204` y parece un
  éxito.** No lo es — PostgREST responde 204 borrando 0 filas. Hay que
  comprobar el recuento después, no el código de estado.

## 06 · Comptes reals (20/11/2026)

`06_auth_perfil.sql` — Supabase Auth amb correu i contrasenya. **Una sola BD**: la RLS fa que
cada usuari (`authenticated`) només llegeixi i escrigui el seu perfil, les seves sessions i les
seves respostes. Les polítiques d'`anon` (build d'àlies de Netlify) no es toquen.

- Convenció: amb compte, `profiles.id = auth.uid()` (i `user_id` = el mateix).
- El perfil afegeix: `oposicio · genere (H/M) · edat · objectiu_estudi · objectiu_fit ·
  oposicions_fetes`. **Sense pes ni alçada** (dades de salut, RGPD).
- Per aplicar-ho: SQL Editor → enganxar el fitxer → Run. És idempotent.
- ⚙️ **Authentication → Sign In / Providers → Email**: amb *Confirm email* activat, l'usuari
  ha de clicar l'enllaç del correu abans d'entrar (l'app ho gestiona i ho explica). Per a
  proves amb amics és més còmode desactivar-ho. ⚠️ El servei de correu de Supabase Free té
  un límit de pocs correus per hora.

## 08 · Nom d'usuari únic (20/11/2026)

`08_alias_unic.sql` — índex únic sobre `lower(trim(alias))` **només entre comptes** (els àlies
antics de Netlify ja tenen repetits) i la funció `alias_disponible(p_alias)`, que l'app crida
mentre l'usuari escriu. Respon només sí/no: no deixa llistar els noms.
Si l'índex falla en crear-se és que ja hi ha dos comptes amb el mateix nom: canvia'n un a
`profiles` i torna-ho a executar.

## 09 · Objectiu de Fit en entrenaments (20/11/2026)

`09_objectiu_fit_sessions.sql` — `objectiu_fit` passa d'hores a **entrenaments per setmana (1–7)**; retalla a 7 els perfils antics.

## Gimnasos (`11_gyms.sql`, 26/11/2026)

Llista **compartida**: tothom la llegeix, qui té compte n'afegeix (com a `pending`, màxim 10 al dia).
Per aplicar-ho: SQL Editor → enganxar `11_gyms.sql` → Run. Fins que no s'executi, l'app funciona
igual però els gimnasos nous es queden **només al mòbil** de qui els crea.

Revisar (de tant en tant):

```sql
select * from gyms_revisio;                       -- pendents + el gimnàs més proper i a quants metres
update gyms set status = 'approved' where id = '<id>';                         -- és bo
update gyms set status = 'merged', merged_into = '<id_bo>' where id = '<id>';  -- és un repetit
-- Omplir la llista base (poble + coordenades de Google Maps: clic dret → copiar)
update gyms set town = 'Terrassa', lat = 41.56, lng = 2.01 where name = 'Crossfit La Guarida';
insert into gyms (name, town, lat, lng, status, created_by) values ('Nom', 'Poble', 41.0, 2.0, 'approved', null);
```

## Dades de l'usuari al compte (`12_user_data.sql`, 26/11/2026)

Les marques del Fit, el Planning, les hores d'estudi i els resultats dels tests es guardaven
**només al dispositiu**. Ara també van al compte (taula `user_data`, una fila per clau; RLS:
cadascú només les seves). Ho fa `App/src/core/sync/userData.ts`.
Per aplicar-ho: SQL Editor → enganxar `12_user_data.sql` → Run. Fins llavors tot segueix
funcionant només en local, i quan s'executi es pujarà sol en obrir l'app.

```sql
select key, length(value), updated_at from user_data where user_id = '<uid>' order by key;
```
