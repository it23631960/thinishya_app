import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const { user } = useAuth();
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.greeting}>Hi {user?.name || 'Speaker'} 👋</Text>
      <View style={styles.card}>
        <Text style={styles.progress}>Level {user?.level ?? 1}</Text>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBar, { width: `${((user?.xp ?? 0) % 100)}%` }]} />
        </View>
        <Text style={styles.subtext}>{user?.xp ?? 0} XP • Streak {user?.streak ?? 0}🔥</Text>
      </View>
      <View style={{ gap: 12 }}>
        <Link href={"/challenge" as any} asChild>
          <TouchableOpacity style={styles.primaryBtn}><Text style={styles.primaryBtnText}>Start Daily Challenge</Text></TouchableOpacity>
        </Link>
        <Link href={"/room" as any} asChild>
          <TouchableOpacity style={styles.secondaryBtn}><Text style={styles.secondaryBtnText}>Join Speech Pal Room</Text></TouchableOpacity>
        </Link>
        <Link href={"/profile" as any} asChild>
          <TouchableOpacity style={styles.ghostBtn}><Text style={styles.ghostBtnText}>View Profile</Text></TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Cicero.background, padding: 24, gap: 16 },
  greeting: { fontSize: 24, fontWeight: '700', color: Cicero.textPrimary },
  card: { backgroundColor: 'white', borderRadius: 16, padding: 20, gap: 10, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8 },
  progress: { fontSize: 18, fontWeight: '700', color: Cicero.textPrimary },
  progressBarBg: { height: 10, backgroundColor: '#E9ECEF', borderRadius: 6, overflow: 'hidden' },
  progressBar: { height: '100%', backgroundColor: Cicero.primary },
  subtext: { color: Cicero.textSecondary },
  primaryBtn: { backgroundColor: Cicero.primary, borderRadius: 14, padding: 16 },
  primaryBtnText: { color: 'white', textAlign: 'center', fontWeight: '700' },
  secondaryBtn: { backgroundColor: Cicero.secondary, borderRadius: 14, padding: 16 },
  secondaryBtnText: { color: 'white', textAlign: 'center', fontWeight: '700' },
  ghostBtn: { backgroundColor: 'transparent', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#DEE2E6' },
  ghostBtnText: { color: Cicero.textPrimary, textAlign: 'center', fontWeight: '700' },
});
