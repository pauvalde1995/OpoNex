import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { Colors } from '@/core/theme/colors';
import type { XuletaItem } from '../../xuletaService';
import { XULETA_CSS, xuletaBody } from './xuletaHtml';

// Android / iOS: la xuleta dins d'UN WebView (no un per targeta). Les fórmules són MathML,
// que el WebView pinta de sèrie. Tocar «§3.1» → postMessage → obre el tema.
export function XuletaDoc({ items, onCita }: { items: XuletaItem[]; onCita: (tema: number, cita: string | null) => void }) {
  const html = useMemo(() => `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>html,body{margin:0;background:${Colors.bgDark}} body{padding:4px 14px 40px} ${XULETA_CSS}</style></head>
<body>${xuletaBody(items)}
<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-tema]');if(!a)return;e.preventDefault();
window.ReactNativeWebView.postMessage(JSON.stringify({tema:Number(a.dataset.tema),cita:a.dataset.cita||null}));});</script>
</body></html>`, [items]);

  return (
    <WebView
      source={{ html }}
      originWhitelist={['*']}
      style={s.web}
      onMessage={e => {
        try {
          const m = JSON.parse(e.nativeEvent.data) as { tema: number; cita: string | null };
          onCita(m.tema, m.cita);
        } catch { /* ignora */ }
      }}
      setSupportMultipleWindows={false}
      javaScriptEnabled
    />
  );
}

const s = StyleSheet.create({ web: { flex: 1, backgroundColor: Colors.bgDark } });
