import { forwardRef, useImperativeHandle, useMemo, useRef } from 'react';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { Colors } from '@/core/theme';
import { mapHtml, type MapCmd, type MapMsg } from './html';
import type { GymMapHandle, GymMapProps } from './types';

// Android / iOS: el mapa dins d'un WebView. Ordres amb injectJavaScript
export const GymMap = forwardRef<GymMapHandle, GymMapProps>(function GymMap(
  { center, zoom, gyms, onMessage }, ref,
) {
  const web = useRef<WebView>(null);
  // Les ordres d'abans que el mapa estigui carregat esperen a {t:'ready'}
  const ready = useRef(false);
  const queue = useRef<MapCmd[]>([]);
  const inject = (cmd: MapCmd) =>
    web.current?.injectJavaScript(`window.__cmd && window.__cmd(${JSON.stringify(cmd)}); true;`);
  // L'HTML es fa UN cop: després el mapa es mou amb ordres, sense recarregar
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const html = useMemo(() => mapHtml(center, zoom, gyms, Colors.orange, Colors.bgDark), []);

  useImperativeHandle(ref, () => ({
    send(cmd: MapCmd) {
      if (!ready.current) { queue.current.push(cmd); return; }
      inject(cmd);
    },
  }), []);

  return (
    <WebView
      ref={web}
      source={{ html, baseUrl: 'https://opovers.com/' }}
      originWhitelist={['*']}
      style={s.map}
      onMessage={e => {
        try {
          const m = JSON.parse(e.nativeEvent.data) as MapMsg;
          if (m.t === 'ready') { ready.current = true; queue.current.splice(0).forEach(inject); }
          onMessage(m);
        } catch { /* ignora */ }
      }}
      setSupportMultipleWindows={false}
      javaScriptEnabled
    />
  );
});

const s = StyleSheet.create({ map: { flex: 1, backgroundColor: Colors.bgDark } });
