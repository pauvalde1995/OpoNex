import { useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, ScrollView } from 'react-native';
import { IconUser, IconChevronDown, IconCheck, IconX, IconUsersGroup } from '@tabler/icons-react-native';
import { FitColors, Colors, alpha } from '@/core/theme';
import type { Guardia, Member } from '../services/guardia';

// «Marca de» (27/11/2026, Pau): al cronòmetre, de qui és la marca. Per defecte, TU.
// Si és d'un company, li arriba a la safata i ell l'accepta.
// Si ets a més d'una Guàrdia, primer es tria la Guàrdia (la marca hi queda lligada)
// i després el company; amb una sola Guàrdia no cal.

export function MemberSelect({ guardies, members, value, onChange }: {
  guardies: Guardia[];
  members: Member[];          // els companys de totes les meves Guàrdies (sense tu)
  value: Member | null;       // null = tu
  onChange: (m: Member | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const [gid, setGid]   = useState<string | null>(null);
  const multi = guardies.length > 1;
  const current = gid ?? value?.guardiaId ?? guardies[0]?.id ?? null;
  const shown = multi ? members.filter(m => m.guardiaId === current) : members;
  const pick = (m: Member | null) => { onChange(m); setOpen(false); };
  const gName = (id: string) => guardies.find(g => g.id === id)?.name ?? '';

  return (
    <>
      <Pressable style={s.field} onPress={() => { setGid(null); setOpen(true); }}>
        <IconUser size={16} color={value ? Colors.orange : Colors.textMuted} />
        <Text style={s.label}>Marca de</Text>
        <Text style={[s.value, value && { color: Colors.orange }]} numberOfLines={1}>
          {value ? `${value.alias}${multi ? ` · ${gName(value.guardiaId)}` : ''}` : 'Tu'}
        </Text>
        <IconChevronDown size={16} color={Colors.textMuted} />
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={s.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={s.card} onPress={() => {}}>
            <View style={s.header}>
              <Text style={s.title}>DE QUI ÉS LA MARCA?</Text>
              <TouchableOpacity onPress={() => setOpen(false)} hitSlop={10}>
                <IconX size={18} color={Colors.textMuted} />
              </TouchableOpacity>
            </View>

            {/* Tu, sempre a dalt */}
            <TouchableOpacity style={[s.item, !value && s.itemOn]} onPress={() => pick(null)}>
              <Text style={[s.itemTxt, !value && { color: Colors.orange }]}>Tu</Text>
              {!value && <IconCheck size={16} color={Colors.orange} />}
            </TouchableOpacity>

            {/* Diverses Guàrdies: primer quina */}
            {multi && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.gRow}>
                {guardies.map(g => {
                  const on = g.id === current;
                  return (
                    <TouchableOpacity key={g.id} style={[s.gPill, on && s.gPillOn]} onPress={() => setGid(g.id)}>
                      <IconUsersGroup size={13} color={on ? Colors.orange : Colors.textMuted} />
                      <Text style={[s.gTxt, on && { color: Colors.orange }]} numberOfLines={1}>{g.name}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            )}

            <ScrollView style={{ flexGrow: 0 }}>
              {shown.map(m => {
                const on = value?.userId === m.userId && value?.guardiaId === m.guardiaId;
                return (
                  <TouchableOpacity key={`${m.guardiaId}:${m.userId}`} style={[s.item, on && s.itemOn]} onPress={() => pick(m)}>
                    <Text style={[s.itemTxt, on && { color: Colors.orange }]} numberOfLines={1}>{m.alias}</Text>
                    {on && <IconCheck size={16} color={Colors.orange} />}
                  </TouchableOpacity>
                );
              })}
              {shown.length === 0 && <Text style={s.note}>Encara no hi ha ningú més en aquest Torn.</Text>}
            </ScrollView>
            <Text style={s.note}>La marca d&apos;un company li arriba perquè l&apos;accepti.</Text>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const s = StyleSheet.create({
  field: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, minHeight: 48 },
  label: { fontFamily: 'Barlow-Regular', fontSize: 14, color: Colors.textMuted },
  value: { flex: 1, textAlign: 'right', fontFamily: 'Barlow-SemiBold', fontSize: 14, color: FitColors.text },

  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: {
    width: '100%', maxWidth: 360, maxHeight: '75%',
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 20, padding: 18, gap: 10,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title:  { fontFamily: 'Barlow-SemiBold', fontSize: 11, letterSpacing: 2, color: Colors.textMuted },
  gRow:    { gap: 8, paddingVertical: 2 },
  gPill:   { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, maxWidth: 200 },
  gPillOn: { borderColor: Colors.orange, backgroundColor: alpha(Colors.orange, 0.12) },
  gTxt:    { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textMuted },
  item:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, paddingHorizontal: 12, borderRadius: 10 },
  itemOn: { backgroundColor: alpha(Colors.orange, 0.12) },
  itemTxt: { flex: 1, fontFamily: 'Barlow-SemiBold', fontSize: 15, color: FitColors.text },
  note:   { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
});
