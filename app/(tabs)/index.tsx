import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const { user } = useAuth();
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.greeting}>Hi {user?.name || 'Speaker'} 👋</Text>
  <Card style={{ gap: 10 }}>
        <Text style={styles.progress}>Level {user?.level ?? 1}</Text>
        <ProgressBar value={((user?.xp ?? 0) % 100)} />
        <Text style={styles.subtext}>{user?.xp ?? 0} XP • Streak {user?.streak ?? 0}🔥</Text>
      </Card>
      <View style={{ gap: 12 }}>
        <Link href={"/challenge" as any} asChild>
          <BrandButton title="Start Daily Challenge" />
        </Link>
        <Link href={"/room" as any} asChild>
          <BrandButton title="Join Speech Pal Room" variant="secondary" />
        </Link>
        <Link href={"/profile" as any} asChild>
          <BrandButton title="View Profile" variant="ghost" />
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Cicero.background, padding: 24, gap: 16 },
  greeting: { fontSize: 24, fontWeight: '700', color: Cicero.textPrimary },
  progress: { fontSize: 18, fontWeight: '700', color: Cicero.textPrimary },
  subtext: { color: Cicero.textSecondary },
});
