import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function Profile() {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <SafeAreaView style={styles.container}>
  <Card>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <View style={styles.row}><Text>Level</Text><Text style={styles.value}>{user.level}</Text></View>
        <View style={styles.row}><Text>XP</Text><Text style={styles.value}>{user.xp}</Text></View>
        <View style={styles.row}><Text>Streak</Text><Text style={styles.value}>{user.streak} days</Text></View>
        <Text style={[styles.email, { marginTop: 8 }]}>Badges: {user.badges?.join(', ') || '—'}</Text>
  </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Cicero.background, padding: 24 },
  name: { fontSize: 22, fontWeight: '700', color: Cicero.textPrimary },
  email: { color: Cicero.textSecondary },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  value: { fontWeight: '700', color: Cicero.textPrimary },
});
