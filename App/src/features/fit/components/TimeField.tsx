import { useRef, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { FitColors, Colors } from '@/core/theme';

// Temps en dues caselles: MIN : SEG.
// - Teclat numèric, sense haver d'escriure ":" (el que més costava al mòbil).
// - Escrit el minut (les proves duren < 10 min), salta sol als segons.
// - Esborrar amb els segons buits torna als minuts.

export type TimeDraft = { min: string; sec: string };

export function timeDraftToSec(d: TimeDraft): number | null {
  if (!d.min && !d.sec) return null;
  const m = Number(d.min || 0);
  const s = Number(d.sec || 0);
  if (!Number.isInteger(m) || !Number.isInteger(s) || s >= 60) return null;
  const total = m * 60 + s;
  return total > 0 ? total : null;
}

export function timeDraftInvalid(d: TimeDraft): boolean {
  return (d.min !== '' || d.sec !== '') && timeDraftToSec(d) === null;
}

export function TimeField({ value, onChange, tint, onFocusChange, compact = false }: {
  value: TimeDraft;
  // Rep NOMÉS el que canvia: qui guarda l'estat fa el merge sobre el valor més recent.
  // Fer el merge aquí (amb el valor rebut) perdia dígits teclejant molt de pressa.
  onChange: (patch: Partial<TimeDraft>) => void;
  tint: string;
  onFocusChange?: (focused: boolean) => void;
  compact?: boolean;   // versió petita, per als parcials
}) {
  const minRef = useRef<TextInput>(null);
  const secRef = useRef<TextInput>(null);
  const secBad = value.sec !== '' && Number(value.sec) >= 60;
  const [focus, setFocus] = useState<'min' | 'sec' | null>(null);
  // Vora NEUTRA i igual a les tres proves (prova de Pau, 19/11). Abans: el tint de la prova.
  // Per desfer-ho: alpha(tint, focus === which ? 0.9 : 0.35) (i tornar a importar alpha)
  const border = (which: 'min' | 'sec') => (focus === which ? Colors.textMuted : Colors.border);

  const digits = (t: string) => t.replace(/\D/g, '');

  return (
    <View style={s.row}>
      <Pressable style={[s.box, compact && s.boxSm, { borderColor: border('min') }]} onPress={() => minRef.current?.focus()}>
        <TextInput
          ref={minRef}
          style={[s.input, compact && s.inputSm]}
          value={value.min}
          onChangeText={t => {
            const d = digits(t);
            // Si una xifra arriba aquí abans que el focus hagi saltat (teclejar molt ràpid),
            // no es perd: la sobrant passa als segons.
            if (d.length > 1) onChange({ min: d[0], sec: d.slice(1, 3) });
            else onChange({ min: d });
            if (d.length >= 1) secRef.current?.focus();
          }}
          placeholder="0"
          placeholderTextColor={Colors.textVeryMuted}
          keyboardType="number-pad"
          maxLength={3}
          selectTextOnFocus
          onFocus={() => { setFocus('min'); onFocusChange?.(true); }}
          onBlur={() => { setFocus(null); onFocusChange?.(false); }}
        />
        {!compact && <Text style={s.unit}>min</Text>}
      </Pressable>

      <Text style={[s.colon, compact && s.colonSm, { color: tint }]}>:</Text>

      <Pressable
        style={[s.box, compact && s.boxSm, { borderColor: secBad ? Colors.error : border('sec') }]}
        onPress={() => secRef.current?.focus()}
      >
        <TextInput
          ref={secRef}
          style={[s.input, compact && s.inputSm]}
          value={value.sec}
          onChangeText={t => onChange({ sec: digits(t).slice(0, 2) })}
          onKeyPress={e => {
            if (e.nativeEvent.key === 'Backspace' && value.sec === '') minRef.current?.focus();
          }}
          // "5" en blur es llegeix com 05: és el que vol dir qui l'escriu
          onBlur={() => {
            if (value.sec.length === 1) onChange({ sec: `0${value.sec}` });
            setFocus(null);
            onFocusChange?.(false);
          }}
          onFocus={() => { setFocus('sec'); onFocusChange?.(true); }}
          placeholder="00"
          placeholderTextColor={Colors.textVeryMuted}
          keyboardType="number-pad"
          maxLength={2}
          // Sense selectTextOnFocus: en web la selecció arribava DESPRÉS del salt automàtic
          // des dels minuts i la 2a xifra trepitjava la 1a (4:33 quedava 4:03)
        />
        {!compact && <Text style={s.unit}>seg</Text>}
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  row:   { flexDirection: 'row', alignItems: 'center', gap: 6 },
  box: {
    width: 74, borderRadius: 12, borderWidth: 1, backgroundColor: Colors.surfaceSunken,
    alignItems: 'center', paddingTop: 6, paddingBottom: 4,
  },
  input: {
    width: '100%', textAlign: 'center', padding: 0,
    fontFamily: 'BarlowCondensed-Bold', fontSize: 34, lineHeight: 38, color: FitColors.text,
    // web: sense la vora blava del navegador — el focus ja el marca la caixa
    outlineStyle: 'none',
  } as any,
  boxSm:   { width: 44, borderRadius: 9, paddingTop: 4, paddingBottom: 4 },
  inputSm: { fontSize: 20, lineHeight: 24 },
  colonSm: { fontSize: 18 },
  unit:  { fontFamily: 'Barlow-Regular', fontSize: 10, color: Colors.textMuted },
  colon: { fontFamily: 'BarlowCondensed-Bold', fontSize: 30 },
});
