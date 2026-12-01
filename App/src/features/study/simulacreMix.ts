import type { Dificultat, QuizQuestion } from './types';

// Repartiment de dificultat del Simulacre (Pau, 01/12/2026): 0 % bàsiques ·
// 10 % mitjanes · 50 % difícils · 40 % molt difícils. Abans el simulacre de
// l'app agafava preguntes a l'atzar i sortia més fàcil que els de paper.
// El mateix criteri que `DIF_DUR` al generador de PDF (Simulacres/_font/gen.py).
export const SIMULACRE_MIX: [Dificultat, number][] = [
  ['molt_dificil', 0.4],
  ['avancat', 0.5],
  ['mitja', 0.1],
];

// Del pool JA BARREJAT tria `n` preguntes respectant el repartiment. Si d'un
// nivell no n'hi ha prou, el forat l'omple el nivell de sota (⚫ → 🔴 → 🟡 →
// bàsiques): millor una mica més fàcil que un simulacre amb menys preguntes.
// L'ordre final es manté barrejat (no surten agrupades per dificultat).
export function pickSimulacre(shuffled: QuizQuestion[], n: number): QuizQuestion[] {
  const byDif = new Map<string, QuizQuestion[]>();
  for (const q of shuffled) {
    const k = q.dificultat ?? 'mitja';
    byDif.set(k, [...(byDif.get(k) ?? []), q]);
  }
  const picked = new Set<QuizQuestion>();
  let carry = 0;
  SIMULACRE_MIX.forEach(([dif, share], i) => {
    // l'últim nivell s'emporta el que falti, perquè la suma sigui exactament n
    const want = (i === SIMULACRE_MIX.length - 1 ? n - picked.size : Math.round(n * share) + carry);
    const got = (byDif.get(dif) ?? []).slice(0, Math.max(0, want));
    got.forEach(q => picked.add(q));
    carry = want - got.length;
  });
  // encara curt (banc petit o filtre de temes): bàsiques i després el que quedi
  for (const q of [...(byDif.get('basic') ?? []), ...shuffled]) {
    if (picked.size >= n) break;
    picked.add(q);
  }
  return shuffled.filter(q => picked.has(q));
}
