import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '@/core/theme';
import { mapHtml, type MapCmd, type MapMsg } from './html';
import type { GymMapHandle, GymMapProps } from './types';

// Web: el mateix mapa dins d'un iframe. Es parlen amb postMessage, i només
// s'escolta el que ve d'AQUEST iframe
export const GymMap = forwardRef<GymMapHandle, GymMapProps>(function GymMap(
  { center, zoom, gyms, onMessage }, ref,
) {
  const frame = useRef<HTMLIFrameElement>(null);
  // Les ordres d'abans que el mapa estigui carregat esperen a {t:'ready'}
  const ready = useRef(false);
  const queue = useRef<MapCmd[]>([]);
  const post = (cmd: MapCmd) => frame.current?.contentWindow?.postMessage({ __oponexCmd: cmd }, '*');
  const cb = useRef(onMessage);
  cb.current = onMessage;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const html = useMemo(() => mapHtml(center, zoom, gyms, Colors.orange, Colors.bgDark), []);

  useEffect(() => {
    function onMsg(e: MessageEvent) {
      if (e.source !== frame.current?.contentWindow || typeof e.data?.__oponexMap !== 'string') return;
      try {
        const m = JSON.parse(e.data.__oponexMap) as MapMsg;
        if (m.t === 'ready') { ready.current = true; queue.current.splice(0).forEach(post); }
        cb.current(m);
      } catch { /* ignora */ }
    }
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  useImperativeHandle(ref, () => ({
    send(cmd: MapCmd) {
      if (!ready.current) { queue.current.push(cmd); return; }
      post(cmd);
    },
  }), []);

  return (
    <View style={s.map}>
      <iframe ref={frame} srcDoc={html} title="Mapa"
        style={{ border: 0, width: '100%', height: '100%', display: 'block' }} />
    </View>
  );
});

const s = StyleSheet.create({ map: { flex: 1, backgroundColor: Colors.bgDark } });
