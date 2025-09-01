import { Cicero } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, Text, TextStyle, TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native';

type Variant = 'primary' | 'secondary' | 'ghost';

type Props = TouchableOpacityProps & {
  title: string;
  variant?: Variant;
};

export default function BrandButton({ title, variant = 'primary', style, ...rest }: Props) {
  const stylesByVariant: { container: ViewStyle; text: TextStyle } = {
    container: [
      s.btn,
      variant === 'primary' && { backgroundColor: Cicero.primary },
      variant === 'secondary' && { backgroundColor: Cicero.secondary },
      variant === 'ghost' && { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#DEE2E6' },
      style as any,
    ] as any,
    text: [ s.btnText, variant === 'ghost' ? { color: Cicero.textPrimary } : { color: 'white' } ] as any,
  } as any;

  return (
    <TouchableOpacity activeOpacity={0.9} style={stylesByVariant.container} {...rest}>
      <Text style={stylesByVariant.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  btn: {
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  btnText: { fontWeight: '700', fontSize: 16 },
});
