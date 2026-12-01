import { useCallback, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { IconBell, IconInbox, IconUserPlus, IconChevronRight } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme';
import { loadNotices, type Notices } from '../services/guardia';

// AVISOS a l'Inici (Pau, 27/11/2026): marques que t'han cronometrat i sol·licituds per
// entrar als teus Torns. Sense res pendent, no surt. Tons neutres: res d'alarmes
// (memòria «no alarmar l'opositor»). Cada fila porta on es resol.

export function NoticesCard() {
  const router = useRouter();
  const [n, setN] = useState<Notices>({ marks: 0, requests: [] });

  useFocusEffect(useCallback(() => {
    let alive = true;
    void loadNotices().then(x => alive && setN(x));
    return () => { alive = false; };
  }, []));

  // Les sol·licituds, agrupades per Torn
  const byTorn = n.requests.reduce<Record<string, { name: string; aliases: string[] }>>((acc, r) => {
    (acc[r.guardiaId] ??= { name: r.guardiaName, aliases: [] }).aliases.push(r.alias);
    return acc;
  }, {});
  const torns = Object.entries(byTorn);
  if (!n.marks && !torns.length) return null;

  return (
    <View style={s.card}>
      <View style={s.head}>
        <IconBell size={14} color={Colors.blue} />
        <Text style={s.label}>AVISOS</Text>
      </View>
      {n.marks > 0 && (
        <Row icon={<IconInbox size={17} color={Colors.blue} />}
          title={n.marks === 1 ? '1 marca per acceptar' : `${n.marks} marques per acceptar`}
          sub="Te les han cronometrat al teu Torn"
          onPress={() => router.push('/fit')} />
      )}
      {torns.map(([id, t]) => (
        <Row key={id} icon={<IconUserPlus size={17} color={Colors.blue} />}
          title={t.aliases.length === 1 ? `${t.aliases[0]} vol entrar a ${t.name}` : `${t.aliases.length} persones volen entrar a ${t.name}`}
          sub={t.aliases.length === 1 ? 'Accepta-la o rebutja-la' : t.aliases.join(', ')}
          onPress={() => router.push({ pathname: '/fit/guardia', params: { id } })} />
      ))}
    </View>
  );
}

function Row({ icon, title, sub, onPress }: { icon: React.ReactNode; title: string; sub: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={s.row} onPress={onPress} activeOpacity={0.75}>
      <View style={s.icon}>{icon}</View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={s.title} numberOfLines={1}>{title}</Text>
        <Text style={s.sub} numberOfLines={1}>{sub}</Text>
      </View>
      <IconChevronRight size={16} color={Colors.textMuted} />
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card:  { backgroundColor: Colors.surface, borderRadius: 16, borderWidth: 1, borderColor: alpha(Colors.blue, 0.35), padding: 12, gap: 8 },
  head:  { flexDirection: 'row', alignItems: 'center', gap: 6 },
  label: { fontFamily: 'Barlow-SemiBold', fontSize: 10, letterSpacing: 1.5, color: Colors.blue },
  row:   { flexDirection: 'row', alignItems: 'center', gap: 10 },
  icon:  { width: 34, height: 34, borderRadius: 10, backgroundColor: alpha(Colors.blue, 0.12), alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: 'Barlow-SemiBold', fontSize: 14, color: Colors.textPrimary },
  sub:   { fontFamily: 'Barlow-Regular', fontSize: 12, color: Colors.textMuted },
});
