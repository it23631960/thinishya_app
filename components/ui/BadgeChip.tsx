import { Cicero } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, Text, View, ViewProps } from 'react-native';

type Props = ViewProps & { label: string; tone?: 'primary' | 'secondary' | 'neutral' };

export default function BadgeChip({ label, tone = 'neutral', style, ...rest }: Props) {
  const bg = tone === 'primary' ? '#E6F4FF' : tone === 'secondary' ? '#FFE8D8' : '#F1F3F5';
  const fg = tone === 'primary' ? Cicero.primary : tone === 'secondary' ? Cicero.secondary : Cicero.textPrimary;
  return (
    <View style={[styles.chip, { backgroundColor: bg }, style]} {...rest}>
      <Text style={[styles.text, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, alignSelf: 'flex-start', borderWidth: 1, borderColor: '#E6EDF3' },
  text: { fontSize: 12, fontWeight: '700' },
});
