// Utilidades compartidas
export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function formatDate(date: Date): string {
  // Interfície en català (validació 26/11/2026: era 'es-ES' i al gener sortia «5 ene»)
  return date.toLocaleDateString('ca-ES', { day: 'numeric', month: 'short' });
}
