import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';
import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text } from 'react-native';

export default function Challenge() {
  const { token, refresh } = useAuth();
  const [challenge, setChallenge] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    (async () => {
      if (!token) return;
      try { setChallenge(await api.today(token)); } finally { setLoading(false); }
    })();
  }, [token]);

  const complete = async () => {
    if (!token || !challenge) return;
    try {
      await api.progress(token, challenge.xp || 10);
      await refresh();
      setDone(true);
      Alert.alert('Nice work!', `You earned ${challenge.xp || 10} XP`);
    } catch (e: any) { Alert.alert('Error', e.message || 'Failed'); }
  };

  if (loading) return null;
  return (
    <SafeAreaView style={styles.container}>
      {challenge ? (
        <Card style={{ gap: 12 }}>
          <Text style={styles.title}>{challenge.title}</Text>
          <Text style={styles.desc}>{challenge.description}</Text>
          <BrandButton onPress={complete} disabled={done} title={done ? 'Completed' : `Complete (+${challenge.xp} XP)`} />
        </Card>
      ) : (
        <Text>No challenge today.</Text>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Cicero.background, padding: 24 },
  title: { fontSize: 22, fontWeight: '700', color: Cicero.textPrimary },
  desc: { color: Cicero.textSecondary },
});
