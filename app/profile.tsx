import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function Profile() {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <View style={styles.row}><Text>Level</Text><Text style={styles.value}>{user.level}</Text></View>
        <View style={styles.row}><Text>XP</Text><Text style={styles.value}>{user.xp}</Text></View>
        <View style={styles.row}><Text>Streak</Text><Text style={styles.value}>{user.streak} days</Text></View>
        <Text style={[styles.email, { marginTop: 8 }]}>Badges: {user.badges?.join(', ') || '—'}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Cicero.background, padding: 24 },
  card: { backgroundColor: 'white', borderRadius: 16, padding: 20, gap: 8, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8 },
  name: { fontSize: 22, fontWeight: '700', color: Cicero.textPrimary },
  email: { color: Cicero.textSecondary },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  value: { fontWeight: '700', color: Cicero.textPrimary },
});
