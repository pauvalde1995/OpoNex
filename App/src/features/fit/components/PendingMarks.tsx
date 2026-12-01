import { useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, ScrollView, ActivityIndicator, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { IconInbox, IconX, IconCheck, IconChevronRight } from '@tabler/icons-react-native';
import { FitColors, Colors, alpha } from '@/core/theme';
import { EXERCISE_META, totalSec, fmtTime } from '../types';
import { EXERCISE_COLOR } from '../icons';
import { resolveMark, type PendingMark } from '../services/guardia';

// Marques que t'han cronometrat els companys de la Guàrdia (27/11/2026, Pau).
// Avís a Fit + finestra per acceptar-les (entren a les teves) o rebutjar-les.

const fmtDay = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('ca-ES', { day: 'numeric', month: 'short' });
};

export function PendingMarksBanner({ marks, onResolved }: {
  marks: PendingMark[];
  onResolved: (accepted: number) => void;   // per recarregar les marques i celebrar
}) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [accepted, setAccepted] = useState(0);

  const left = marks.filter(m => !done.has(m.id));
  if (!marks.length) return null;

  async function act(m: PendingMark, accept: boolean) {
    if (busy) return;
    setBusy(m.id);
    setError(null);
    const r = await resolveMark(m, accept);
    setBusy(null);
    if (!r.ok) { setError(r.error); return; }
    if (accept && Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const next = new Set(done).add(m.id);
    setDone(next);
    const acc = accepted + (accept ? 1 : 0);
    setAccepted(acc);
    if (next.size === marks.length) { setOpen(false); onResolved(acc); }
  }

  function close() {
    setOpen(false);
    if (done.size) onResolved(accepted);
  }

  return (
    <>
      {left.length > 0 && (
        <TouchableOpacity style={s.banner} onPress={() => setOpen(true)} activeOpacity={0.85}>
          <View style={s.bannerIcon}><IconInbox size={18} color={Colors.orange} /></View>
          <View style={{ flex: 1 }}>
            <Text style={s.bannerTitle}>
              {left.length === 1 ? '1 marca' : `${left.length} marques`} del teu Torn
            </Text>
            <Text style={s.bannerSub}>
              {left.length === 1 ? "Te l'han cronometrada: accepta-la perquè compti" : 'Te les han cronometrat: accepta-les perquè comptin'}
            </Text>
          </View>
          <IconChevronRight size={18} color={Colors.textMuted} />
        </TouchableOpacity>
      )}

      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        <Pressable style={s.backdrop} onPress={close}>
          <Pressable style={s.card} onPress={() => {}}>
            <View style={s.header}>
              <Text style={s.title}>MARQUES PER ACCEPTAR</Text>
              <TouchableOpacity onPress={close} hitSlop={10}><IconX size={18} color={Colors.textMuted} /></TouchableOpacity>
            </View>
            {error && <Text style={s.err}>{error}</Text>}
            <ScrollView style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 10 }}>
              {left.map(m => {
                const tint = EXERCISE_COLOR[m.k];
                return (
                  <View key={m.id} style={[s.item, { borderColor: alpha(tint, 0.35) }]}>
                    <Text style={s.from}>
                      <Text style={{ color: FitColors.text }}>{m.fromAlias}</Text> t&apos;ha cronometrat
                    </Text>
                    <View style={s.markRow}>
                      <Text style={[s.ex, { color: tint }]}>{EXERCISE_META[m.k].label}</Text>
                      <Text style={s.time}>{fmtTime(totalSec(m.k, m.entry))}</Text>
                    </View>
                    <Text style={s.meta}>
                      {[fmtDay(m.entry.date), m.entry.penalties ? `${m.entry.penalties} penalització${m.entry.penalties > 1 ? 'ns' : ''}` : null,
                        m.entry.place || null, m.entry.type === 'simulacro' ? 'Simulacre' : null].filter(Boolean).join(' · ')}
                    </Text>
                    <View style={s.btns}>
                      <TouchableOpacity style={s.reject} onPress={() => act(m, false)} disabled={!!busy}>
                        <Text style={s.rejectTxt}>No és meva</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={s.accept} onPress={() => act(m, true)} disabled={!!busy}>
                        {busy === m.id ? <ActivityIndicator color="#fff" size="small" /> : (
                          <>
                            <IconCheck size={15} color="#fff" />
                            <Text style={s.acceptTxt}>ACCEPTAR</Text>
                          </>
                        )}
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const s = StyleSheet.create({
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: alpha(Colors.orange, 0.1), borderRadius: 14, borderWidth: 1, borderColor: alpha(Colors.orange, 0.4),
    paddingVertical: 12, paddingHorizontal: 14,
  },
  bannerIcon:  { width: 38, height: 38, borderRadius: 10, backgroundColor: alpha(Colors.orange, 0.15), alignItems: 'center', justifyContent: 'center' },
  bannerTitle: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },
  bannerSub:   { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },

  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: {
    width: '100%', maxWidth: 380, maxHeight: '80%',
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 20, padding: 16, gap: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.textMuted },
  err:    { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.amber },

  item:    { borderRadius: 14, borderWidth: 1, backgroundColor: Colors.surfaceSunken, padding: 12, gap: 4 },
  from:    { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textMuted },
  markRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  ex:      { fontFamily: 'Barlow-SemiBold', fontSize: 15 },
  time:    { fontFamily: 'BarlowCondensed-Bold', fontSize: 26, color: FitColors.text },
  meta:    { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
  btns:    { flexDirection: 'row', gap: 8, marginTop: 8 },
  reject:    { flex: 1, height: 42, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  rejectTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textMuted },
  accept:    { flex: 1.4, height: 42, borderRadius: 10, backgroundColor: Colors.orange, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center' },
  acceptTxt: { fontFamily: 'Barlow-SemiBold', fontSize: 13, letterSpacing: 1.2, color: '#fff' },
});
