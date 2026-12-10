import { Colors, mix, alpha, SharedColors } from './colors';

// Tint de les caixes ESTUDI / ENTRENAMENT de l'Inici (Pau, 10/12/2026). Mostres A–F a
// `App/.design/caixes_mostres.html`; Pau prova la D i la F a l'app.
//   · D — fons del color del mòdul barrejat (Estudi sobre el petroli; Fit sobre el NEGRE
//     i més amunt, perquè el taronja fosc es llegia marró), textos en blanc
//   · F — fons ple del color del mòdul, text fosc
//   · G — caixa normal i NOMÉS la franja del títol del color del mòdul (Pau: la F, massa plena)
export type CardTint = 'D' | 'F' | 'G';
export const HOME_CARD_TINT: CardTint = 'G';

export type CardTheme = {
  bg: string; border: string;
  accent: string;      // títol, icona del mòdul, xifres destacades
  text: string;        // text principal
  dim: string;         // text secundari
  muted: string;       // etiquetes, pistes
  cell: string;        // botons i cel·les de dins
  divider: string;
  onCell: boolean;     // les icones de color de les proves es veuen bé (fons fosc)
  head: string | null; // franja del títol (G): color de fons; null = sense franja
};

const MIX: Record<'study' | 'fit', Record<CardTint, number>> = {
  study: { D: 0.38, F: 1, G: 0 },
  fit:   { D: 0.58, F: 1, G: 0 },
};

export function cardTheme(module: 'study' | 'fit', v: CardTint = HOME_CARD_TINT): CardTheme {
  const acc = module === 'study' ? Colors.teal : Colors.orange;
  const base = module === 'study' ? Colors.surface : Colors.bgDark;
  const t = MIX[module][v];
  if (v === 'F') {
    return {
      bg: acc, border: acc, accent: Colors.bgDark, text: Colors.bgDark,
      dim: alpha(Colors.bgDark, 0.78), muted: alpha(Colors.bgDark, 0.62),
      cell: alpha(Colors.bgDark, 0.14), divider: alpha(Colors.bgDark, 0.2), onCell: false, head: null,
    };
  }
  if (v === 'G') {
    // Com la caixa d'abans; el títol va en fosc sobre la franja
    return {
      bg: Colors.surface, border: mix(Colors.border, acc, 0.35), accent: acc,
      text: Colors.textPrimary, dim: Colors.textSecondary, muted: Colors.textMuted,
      cell: Colors.surfaceSunken, divider: Colors.divider, onCell: true, head: acc,
    };
  }
  return {
    bg: mix(base, acc, t), border: mix(Colors.border, acc, 0.6), accent: SharedColors.white,
    text: SharedColors.white, dim: alpha(SharedColors.white, 0.85), muted: alpha(SharedColors.white, 0.7),
    cell: alpha(Colors.bgDark, 0.3), divider: alpha(SharedColors.white, 0.18), onCell: true, head: null,
  };
}
