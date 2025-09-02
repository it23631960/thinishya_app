import { Cicero } from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ColorValue, StyleSheet, Text, TouchableOpacity, TouchableOpacityProps, View, ViewStyle } from 'react-native';

type Variant = 'primary' | 'secondary' | 'ghost';

type Props = TouchableOpacityProps & {
  title: string;
  variant?: Variant;
};

export default function BrandButton({ title, variant = 'primary', style, disabled, ...rest }: Props) {
  const isGhost = variant === 'ghost';
  const gradientColors = (variant === 'primary'
    ? ['#0096FF', '#37B0FF']
    : ['#FF7C26', '#FFA15F']) as readonly [ColorValue, ColorValue];

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[s.btnWrapper, disabled && { opacity: 0.6 }, style as ViewStyle]}
      disabled={disabled}
      {...rest}
    >
      {isGhost ? (
        <View style={[s.btn, s.ghost]}> 
          <Text style={[s.btnText, { color: Cicero.textPrimary }]}>{title}</Text>
        </View>
      ) : (
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[s.btn]}
        >
          <Text style={[s.btnText, { color: 'white' }]}>{title}</Text>
        </LinearGradient>
      )}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  btnWrapper: {
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  btn: {
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#DEE2E6' },
  btnText: { fontWeight: '700', fontSize: 16 },
});
