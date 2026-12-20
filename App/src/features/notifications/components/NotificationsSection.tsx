import { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Pressable, Switch, Platform, Linking, AppState } from 'react-native';
import { IconChevronRight, IconSun, IconMoon, IconFlag, IconStopwatch, IconX } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { WheelPicker } from '@/features/study/components/WheelPicker';
import { useNotifSettings, type NotifSettings } from '../settings';
import { ensurePermission, notifDiagnostics, rescheduleAll, sendTestNotification, type NotifDiag } from '../schedule';
import { canExactAlarms, openExactAlarmSettings } from '../../../../modules/timer-notification';

// NOTIFICACIONS a Perfil (Pau, 10/12/2026): cada una s'encén o s'apaga i, les programades,
// porten la seva hora. Encendre'n una és quan es demana el permís del sistema.
type Kind = 'morning' | 'evening' | 'exam';

const ROWS: { key: keyof NotifSettings; label: string; hint: string; Icon: typeof IconSun }[] = [
  { key: 'morning', label: 'Feina del dia',   hint: 'El que tens planificat per avui',              Icon: IconSun },
  { key: 'evening', label: 'Et queda',        hint: 'El pendent, amb «Passar a demà»',       Icon: IconMoon },
  { key: 'exam',    label: 'Data de l\'examen', hint: 'Quan falten 30, 7 i 1 dies', Icon: IconFlag },
  { key: 'timer',   label: 'Crono a la barra', hint: 'La sessió d\'estudi, si surts de l\'app',      Icon: IconStopwatch },
];

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = ['00', '15', '30', '45'];

export function NotificationsSection({ cardStyle, dividerStyle }: { cardStyle: object; dividerStyle: object }) {
  const { settings, save } = useNotifSettings();
  const [denied, setDenied] = useState(false);
  const [editing, setEditing] = useState<Kind | null>(null);
  // Android 12+: sense «Alarmes i recordatoris», els recordatoris poden arribar hores tard.
  // Es torna a mirar en tornar de la configuració (i llavors es reprograma, ja exactes).
  const [exact, setExact] = useState(true);
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    setExact(canExactAlarms());
    const sub = AppState.addEventListener('change', st => {
      if (st !== 'active') return;
      const now = canExactAlarms();
      setExact(prev => { if (now && !prev) void rescheduleAll(); return now; });
    });
    return () => sub.remove();
  }, []);
  const anyTimed = settings.morning.on || settings.evening.on || settings.exam.on;

  // Diagnòstic AMAGAT (19/12/2026, Pau: massa tècnic per a l'usuari): surt mantenint premut
  // «Provar». Es torna a mirar en canviar preferències i en tornar a l'app, si està obert.
  const [diag, setDiag] = useState<NotifDiag | null>(null);
  const [showDiag, setShowDiag] = useState(false);
  const [testSent, setTestSent] = useState(false);
  const refreshDiag = () => { if (showDiag) void notifDiagnostics().then(setDiag); };
  useEffect(() => {
    if (Platform.OS === 'web' || !showDiag) return;
    void notifDiagnostics().then(setDiag);
    const sub = AppState.addEventListener('change', st => { if (st === 'active') void notifDiagnostics().then(setDiag); });
    return () => sub.remove();
  }, [showDiag]);
  const test = async () => {
    const ok = await sendTestNotification();
    setDenied(!ok);
    setTestSent(ok);
    if (ok) setTimeout(() => setTestSent(false), 15_000);
  };

  const native = Platform.OS !== 'web';
  // timer només existeix a Android (iOS: Live Activity, més endavant)
  const rows = ROWS.filter(r => r.key !== 'timer' || Platform.OS === 'android');

  const apply = (next: NotifSettings) => { void save(next).then(() => rescheduleAll()).then(refreshDiag); };

  const toggle = async (key: keyof NotifSettings, on: boolean) => {
    if (on && native) {
      const ok = await ensurePermission(true);
      setDenied(!ok);
      if (!ok) return;
    }
    apply({ ...settings, [key]: { ...settings[key], on } });
  };

  return (
    <>
      <View style={cardStyle}>
        {rows.map((r, i) => {
          const val = settings[r.key];
          const time = 'time' in val ? val.time : null;
          return (
            <View key={r.key}>
              {i > 0 && <View style={dividerStyle} />}
              <View style={s.row}>
                <r.Icon size={15} color={val.on ? Colors.blueLight : Colors.textMuted} />
                <View style={s.texts}>
                  <Text style={s.label}>{r.label}</Text>
                  <Text style={s.hint}>{r.hint}</Text>
                </View>
                {time && val.on && (
                  <TouchableOpacity style={s.time} onPress={() => setEditing(r.key as Kind)} activeOpacity={0.7} hitSlop={6}>
                    <Text style={s.timeText}>{time}</Text>
                    <IconChevronRight size={12} color={Colors.textMuted} />
                  </TouchableOpacity>
                )}
                <Switch
                  value={val.on}
                  onValueChange={v => void toggle(r.key, v)}
                  disabled={!native}
                  trackColor={{ false: Colors.surfaceSunken, true: alpha(Colors.blue, 0.6) }}
                  thumbColor={val.on ? Colors.blueLight : Colors.textMuted}
                />
              </View>
            </View>
          );
        })}
        {native && !exact && anyTimed && (
          <TouchableOpacity onPress={openExactAlarmSettings} activeOpacity={0.7}>
            <Text style={s.note}>Perquè els avisos arribin a l&apos;hora, permet «Alarmes i recordatoris». <Text style={s.link}>Obrir</Text></Text>
          </TouchableOpacity>
        )}
        {!native && <Text style={s.note}>Les notificacions funcionen a l&apos;app del mòbil.</Text>}
        {native && (
          <View style={s.diag}>
            <Text style={s.diagTxt}>
              {!showDiag ? 'Prova que els avisos arribin' : !diag ? 'Comprovant…' : <>
                {diag.granted ? 'Permís: sí' : 'Permís: NO'} · Programades: {diag.count}
                {diag.next ? ` · pròxima: ${fmtNext(diag.next)}` : ''}
                {diag.error ? `\nError: ${diag.error}` : ''}
              </>}
            </Text>
            <TouchableOpacity onPress={() => void test()} onLongPress={() => setShowDiag(v => !v)} activeOpacity={0.7} hitSlop={6}>
              <Text style={s.testLink}>{testSent ? 'Enviada (10 s)' : 'Provar'}</Text>
            </TouchableOpacity>
          </View>
        )}
        {denied && (
          <TouchableOpacity onPress={() => void Linking.openSettings()} activeOpacity={0.7}>
            <Text style={s.note}>Les notificacions estan desactivades al mòbil. <Text style={s.link}>Obrir la configuració</Text></Text>
          </TouchableOpacity>
        )}
      </View>

      <TimeModal
        kind={editing}
        value={editing ? settings[editing].time : '08:00'}
        onClose={() => setEditing(null)}
        onSave={t => { if (editing) apply({ ...settings, [editing]: { ...settings[editing], time: t } }); setEditing(null); }}
      />
    </>
  );
}

const DAYS = ['dg.', 'dl.', 'dt.', 'dc.', 'dj.', 'dv.', 'ds.'];
const fmtNext = (d: Date) =>
  `${DAYS[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

const TITLE: Record<Kind, string> = { morning: 'Hora de la feina del dia', evening: 'Hora de «Et queda»', exam: 'Hora dels avisos de l\'examen' };

function TimeModal({ kind, value, onClose, onSave }: {
  kind: Kind | null; value: string; onClose: () => void; onSave: (t: string) => void;
}) {
  const [h, setH] = useState('08');
  const [m, setM] = useState('00');
  useEffect(() => {
    if (!kind) return;
    const [hh, mm] = value.split(':');
    setH(hh.padStart(2, '0'));
    // un minut que no és a la rodeta (ve d'una versió vella) cau al quart d'hora
    setM(MINUTES.includes(mm) ? mm : MINUTES[Math.floor(Number(mm) / 15) % 4]);
  }, [kind, value]);

  return (
    <Modal visible={!!kind} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose}>
        <Pressable style={s.card} onPress={() => {}}>
          <View style={s.header}>
            <Text style={s.title}>{kind ? TITLE[kind] : ''}</Text>
            <TouchableOpacity onPress={onClose} hitSlop={8} accessibilityLabel="Tancar">
              <IconX size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>
          <View style={s.wheels}>
            <View style={s.wheel}><WheelPicker value={h} options={HOURS} onChange={setH} /></View>
            <Text style={s.colon}>:</Text>
            <View style={s.wheel}><WheelPicker value={m} options={MINUTES} onChange={setM} /></View>
          </View>
          <TouchableOpacity style={s.confirm} onPress={() => onSave(`${h}:${m}`)} activeOpacity={0.85}>
            <Text style={s.confirmText}>Desar</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  row:      { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  texts:    { flex: 1, gap: 1 },
  label:    { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textSecondary },
  hint:     { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },
  time:     { flexDirection: 'row', alignItems: 'center', gap: 2, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, backgroundColor: Colors.surfaceSunken },
  timeText: { fontFamily: 'Barlow-SemiBold', fontSize: 13, color: Colors.textPrimary },
  note:     { fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted, paddingBottom: 10 },
  link:     { fontFamily: 'Barlow-SemiBold', color: Colors.blueLight },
  testLink: { fontFamily: 'Barlow-SemiBold', fontSize: 12, color: Colors.blueLight },
  diag:     { flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 10 },
  diagTxt:  { flex: 1, fontFamily: 'Barlow-Regular', fontSize: 11, color: Colors.textMuted },

  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card:     { width: '100%', maxWidth: 360, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 20, padding: 20, gap: 16 },
  header:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title:    { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.textPrimary },
  wheels:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  wheel:    { width: 80 },
  colon:    { fontFamily: 'Barlow-SemiBold', fontSize: 18, color: Colors.textMuted },
  confirm:     { backgroundColor: Colors.blue, borderRadius: 14, paddingVertical: 15, alignItems: 'center' },
  confirmText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: Colors.bgDark },
});
