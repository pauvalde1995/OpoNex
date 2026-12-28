import { useState, type ReactNode } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, type TextInputProps } from 'react-native';
import { IconEye, IconEyeOff } from '@tabler/icons-react-native';
import { Colors } from '@/core/theme/colors';

// Campo de texto del onboarding y del login. Antes eran cajas pintadas con un
// <Text> de placeholder: se veían como inputs pero no se podía escribir.
//
// El borde se enciende en azul con el foco y en rojo con `invalid` — el error
// se marca en el campo que lo tiene, no solo en un mensaje al pie.

type Props = Omit<TextInputProps, 'style' | 'secureTextEntry'> & {
  icon: (color: string) => ReactNode;
  invalid?: boolean;
  password?: boolean;
};

export function TextField({ icon, invalid = false, password = false, onFocus, onBlur, onEndEditing, ...input }: Props) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);

  const tint = invalid ? Colors.error : focused ? Colors.blue : Colors.textVeryMuted;

  return (
    <View style={[s.wrap, focused && s.focused, invalid && s.invalid]}>
      {icon(tint)}
      <TextInput
        {...input}
        style={s.input}
        placeholderTextColor={Colors.textMuted}
        secureTextEntry={password && !visible}
        onFocus={e => { setFocused(true); onFocus?.(e); }}
        onBlur={e => { setFocused(false); onBlur?.(e); }}
        // 29/12/2026: en alguns Android, el que omple l'emplenament automàtic no arriba per
        // onChangeText (es veu escrit però l'estat queda buit). En sortir del camp es recupera.
        onEndEditing={e => {
          const t = e.nativeEvent.text;
          if (typeof t === 'string' && t !== input.value) input.onChangeText?.(t);
          onEndEditing?.(e);
        }}
      />
      {password && (
        <TouchableOpacity
          onPress={() => setVisible(v => !v)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityLabel={visible ? 'Amaga la contrasenya' : 'Mostra la contrasenya'}
        >
          {visible
            ? <IconEyeOff size={16} color={Colors.textMuted} />
            : <IconEye size={16} color={Colors.textMuted} />}
        </TouchableOpacity>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 46,
    gap: 10,
  },
  focused: { borderColor: Colors.blue },
  invalid: { borderColor: Colors.error },
  input: {
    flex: 1,
    minWidth: 0,   // si no, en un camp estret l'<input> web s'empassa la icona
    height: '100%',
    fontSize: 14,
    color: Colors.textPrimary,
    fontFamily: 'Barlow-Regular',
    // En web el <input> pinta su propio anillo de foco encima del borde
    outlineStyle: 'none',
  } as object,
});
