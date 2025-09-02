import { Cicero } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function ProgressBar({ value = 0 }: { value?: number }) {
  return (
    <View style={styles.bg}>
      <View style={[styles.fill, { width: `${Math.max(0, Math.min(100, value))}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { height: 10, backgroundColor: '#E9ECEF', borderRadius: 999, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: Cicero.primary, borderRadius: 999 },
});
