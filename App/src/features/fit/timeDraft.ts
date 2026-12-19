// Temps escrit en dues caselles MIN : SEG (Nova marca). 🧹 19/12/2026: el component
// `TimeField` que les pintava ja no es feia servir (ara hi ha rodetes, `TimeWheel`).

export type TimeDraft = { min: string; sec: string };

export function timeDraftToSec(d: TimeDraft): number | null {
  if (!d.min && !d.sec) return null;
  const m = Number(d.min || 0);
  const s = Number(d.sec || 0);
  if (!Number.isInteger(m) || !Number.isInteger(s) || s >= 60) return null;
  const total = m * 60 + s;
  return total > 0 ? total : null;
}

export function timeDraftInvalid(d: TimeDraft): boolean {
  return (d.min !== '' || d.sec !== '') && timeDraftToSec(d) === null;
}
