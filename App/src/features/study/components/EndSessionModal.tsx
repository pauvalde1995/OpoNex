import { useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconDeviceFloppy, IconTrash, IconX } from '@tabler/icons-react-native';
import { Colors, alpha } from '@/core/theme/colors';
import { useStudySession } from '../SessionProvider';
import { hoursOf } from '../session';
import { fmtDuration, MIN_LOGGABLE_HOURS } from '../hoursLog';
import { TemaField } from './TemaField';
import { TemaPickerModal } from './TemaPickerModal';

const PRIMARY      = Colors.green;
const PRIMARY_TEXT = Colors.onGreen;
const DANGER       = Colors.error;

// Aturar la sessió no decideix res: pregunta. Guardar i descartar surten ALHORA,
// amb el temps fet al davant — així l'usuari no ha d'encertar el botó a la primera
// ni recordar quin icona feia què. Mentre decideix, la sessió està en pausa.
export function EndSessionModal() {
  const { session, endPrompt, now, stop, cancel, dismissEnd, setTema } = useStudySession();
  const [temaOpen, setTemaOpen] = useState(false);

  if (!endPrompt || !session || session.status === 'done') return null;

  const hours     = hoursOf(session, now);
  const worthSaving = hours >= MIN_LOGGABLE_HOURS;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={dismissEnd}>
      <View style={s.backdrop}>
        <View style={s.card}>
          <TouchableOpacity style={s.close} onPress={dismissEnd} hitSlop={8} activeOpacity={0.7}>
            <IconX size={18} color={Colors.textMuted} />
          </TouchableOpacity>

          <Text style={s.time}>{worthSaving ? fmtDuration(hours) : '—'}</Text>
          <Text style={s.title}>
            {worthSaving ? 'de temps estudiat' : 'Encara no hi ha temps per guardar'}
          </Text>

          {/* el tema, també aquí: en acabar és quan saps de debò què has estudiat.
              Segueix sent opcional — si no el toques, es guarda igual. */}
          {worthSaving && (
            <View style={s.temaWrap}>
              <TemaField
                tema={session.tema ?? null}
                onOpen={() => setTemaOpen(true)}
                onClear={() => setTema(null)}
              />
            </View>
          )}

          <TouchableOpacity
            style={[s.save, !worthSaving && s.saveOff]}
            onPress={stop}
            disabled={!worthSaving}
            activeOpacity={0.85}
          >
            <IconDeviceFloppy size={17} color={worthSaving ? PRIMARY_TEXT : Colors.textVeryMuted} />
            <Text style={[s.saveText, !worthSaving && { color: Colors.textVeryMuted }]}>Guardar el temps</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.drop} onPress={cancel} activeOpacity={0.85}>
            <IconTrash size={16} color={DANGER} />
            <Text style={s.dropText}>Descartar la sessió</Text>
          </TouchableOpacity>

          {/* tercera sortida, sense pes visual: no volia acabar */}
          <TouchableOpacity onPress={dismissEnd} activeOpacity={0.7}>
            <Text style={s.keep}>Continuar estudiant</Text>
          </TouchableOpacity>

          <TemaPickerModal
            visible={temaOpen}
            value={session.tema ?? null}
            onClose={() => setTemaOpen(false)}
            onSelect={setTema}
          />
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card:     { width: '100%', maxWidth: 340, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 20, padding: 22, paddingTop: 26, gap: 10, alignItems: 'center' },

  close: { position: 'absolute', top: 10, right: 10, width: 30, height: 30, alignItems: 'center', justifyContent: 'center', borderRadius: 9 },

  time:  { fontFamily: 'BarlowCondensed-Bold', fontSize: 44, lineHeight: 46, color: Colors.teal },
  title: { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, marginBottom: 8, textAlign: 'center' },

  temaWrap: { width: '100%', marginBottom: 2 },

  save:     { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: PRIMARY, borderRadius: 14, paddingVertical: 14 },
  saveOff:  { backgroundColor: Colors.border },
  saveText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: PRIMARY_TEXT },

  drop:     { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1, borderColor: alpha(Colors.error, 0.35), borderRadius: 14, paddingVertical: 14 },
  dropText: { fontFamily: 'Barlow-SemiBold', fontSize: 15, color: DANGER },

  keep: { fontFamily: 'Barlow-Regular', fontSize: 13, color: Colors.textMuted, paddingVertical: 8 },
});
