import { Colors, alpha } from '@/core/theme/colors';
import type { XuletaItem } from '../../xuletaService';

// L'HTML de la xuleta: el MATEIX per a web (div) i per a mòbil (WebView). Les fórmules
// ja vénen en MathML (les pinta el navegador); aquí només hi ha l'estil i les targetes.

const escAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export const XULETA_CSS = `
.xu { color: ${Colors.textPrimary}; font-family: Barlow, system-ui, -apple-system, sans-serif; font-size: 14px; line-height: 1.4; }
.xu * { box-sizing: border-box; }
.xu .mat { font-weight: 600; font-size: 10px; letter-spacing: 1.5px; color: ${Colors.textMuted}; text-transform: uppercase; margin: 18px 2px 8px; }
.xu .mat:first-child { margin-top: 2px; }
.xu .card { background: ${Colors.surface}; border: 1px solid ${Colors.border}; border-radius: 14px; padding: 12px; margin-bottom: 10px; }
.xu .head { display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px; }
.xu .tt { flex: 1; font-weight: 600; font-size: 15px; line-height: 1.3; }
.xu .cita { color: ${Colors.teal}; font-size: 12px; font-weight: 500; text-decoration: none; white-space: nowrap; padding-top: 2px; cursor: pointer; }
.xu .tw { overflow-x: auto; -webkit-overflow-scrolling: touch; border-radius: 10px; background: ${Colors.surfaceSunken}; }
.xu table { border-collapse: collapse; width: 100%; }
.xu thead th { font-weight: 600; font-size: 10.5px; letter-spacing: .8px; text-transform: uppercase; color: ${Colors.textMuted}; text-align: left; padding: 8px 10px; border-bottom: 1px solid ${Colors.divider}; white-space: nowrap; }
.xu tbody th { font-weight: 600; text-align: left; color: ${Colors.textPrimary}; }
.xu tbody th, .xu tbody td { padding: 9px 10px; vertical-align: middle; border-top: 1px solid ${alpha(Colors.divider, 0.6)}; font-size: 13.5px; }
.xu tbody tr:first-child th, .xu tbody tr:first-child td { border-top: 0; }
.xu td { color: ${Colors.textSecondary}; font-variant-numeric: tabular-nums; }
.xu td math, .xu th math { color: ${Colors.textPrimary}; }
.xu math { font-size: 1.12em; }
.xu tr.annex th, .xu tr.annex td { opacity: .78; }
.xu .fm { display: inline-block; font-size: 10px; color: ${Colors.textVeryMuted}; border: 1px solid ${Colors.border}; border-radius: 6px; padding: 0 4px; margin: 0 4px; vertical-align: 1px; white-space: nowrap; }
.xu .dubte { display: inline-flex; align-items: center; justify-content: center; width: 15px; height: 15px; border-radius: 50%; background: ${alpha(Colors.amber, 0.18)}; color: ${Colors.amber}; font-size: 10.5px; font-weight: 700; margin-left: 5px; vertical-align: 1px; }
.xu .tag { font-size: 10px; color: ${Colors.textVeryMuted}; border: 1px solid ${Colors.border}; border-radius: 6px; padding: 1px 6px; margin-left: 6px; font-weight: 500; vertical-align: 2px; }
.xu p { margin: 8px 2px 0; color: ${Colors.textDim}; font-size: 13px; }
.xu p.note { color: ${Colors.textMuted}; font-size: 12.5px; }
.xu .legend { color: ${Colors.textVeryMuted}; font-size: 12px; margin: 14px 2px 0; }
`;

export function xuletaBody(items: XuletaItem[]): string {
  let last = '';
  const parts: string[] = [];
  for (const it of items) {
    if (it.materia !== last) {
      parts.push(`<div class="mat">${escAttr(it.materia)} · T${it.tema}</div>`);
      last = it.materia;
    }
    const cita = `<a class="cita" data-tema="${it.tema}" data-cita="${it.cita ?? ''}">${it.cita ? `§${it.cita}` : 'Temari'}</a>`;
    const tag = it.annex ? '<span class="tag">fora del manual</span>' : '';
    parts.push(`<div class="card"><div class="head"><div class="tt">${escAttr(it.titol)}${tag}</div>${it.annex ? '' : cita}</div>${it.html}</div>`);
  }
  if (items.some(i => i.annex || i.html.includes('class="fm"'))) {
    parts.push('<div class="legend"><span class="fm">⚑</span>No surt al manual 2026.</div>');
  }
  if (items.some(i => i.html.includes('class="dubte"'))) {
    parts.push('<div class="legend"><span class="dubte" style="margin:0 6px 0 0">!</span>Pot no ser correcta: el manual diu una cosa i altres fonts, una altra.</div>');
  }
  return `<div class="xu">${parts.join('')}</div>`;
}
