import { createElement, useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import type { XuletaItem } from '../../xuletaService';
import { XULETA_CSS, xuletaBody } from './xuletaHtml';

// Web: el mateix HTML directament dins la pàgina (Chrome i Safari pinten MathML de sèrie).
// Un sol listener: tocar «§3.1» → obre el tema.
export function XuletaDoc({ items, onCita }: { items: XuletaItem[]; onCita: (tema: number, cita: string | null) => void }) {
  const html = useMemo(() => `<style>${XULETA_CSS}</style>${xuletaBody(items)}`, [items]);
  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      {createElement('div', {
        dangerouslySetInnerHTML: { __html: html },
        onClick: (e: { target: EventTarget | null; preventDefault: () => void }) => {
          const a = (e.target as HTMLElement | null)?.closest?.('[data-tema]') as HTMLElement | null;
          if (!a) return;
          e.preventDefault();
          onCita(Number(a.dataset.tema), a.dataset.cita || null);
        },
      })}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll:  { flex: 1 },
  content: { paddingHorizontal: 14, paddingTop: 4, paddingBottom: 40 },
});
