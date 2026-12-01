---
origen: ia
tema_numero: 0
bloc: 0
status: pending          # pending | approved | rejected
cita_fuente: ""          # tema/apartat que justifica la resposta (OBLIGATORI)
validez_legal:           # data de la norma citada (si aplica), per caducar
tags: [pregunta, ia]
---

### <id provisional, p.ex. Q-T01-001>

**Enunciat:** <text de la pregunta>

- A) <opció>
- B) <opció>
- C) <opció>
- D) <opció>

**Correcta:** <A|B|C|D>

**Explicació (global):** <per què la correcta és correcta>

**Explicació per opció:**
- A) <per què és correcta / per què és un distractor incorrecte>
- B) ...
- C) ...
- D) ...

**Cita de la font:** <T00 · Apartat X — referència literal del temari>

---

<!--
Mapatge al schema `questions` de Supabase (veure [[Diseno-BD]]):
- origen='ia', tema_numero, bloc, status='pending'
- opcions -> JSONB array [{texto, correcta, explicacion}]
- explicacion (global), cita_fuente OBLIGATORIS per a IA (CHECK a la BD).
Regla: generar menys preguntes abans que inventar contingut fora del temari.
-->
