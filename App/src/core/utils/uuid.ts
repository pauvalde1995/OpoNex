// uuid v4 sin dependencias: `crypto.randomUUID` no está en todos los motores de
// React Native, y añadir una librería entera para cuatro líneas no compensa.
//
// ⚠️ Se genera en el CLIENTE a propósito. Las políticas RLS solo dan INSERT a
// `anon`, no SELECT, así que Postgres no puede devolvernos la fila recién
// creada: un `.insert().select()` responde 401. Generando el id aquí, no hace
// falta leer nada de vuelta.
export function uuid(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}
