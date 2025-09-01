import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';
import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
        <View style={styles.card}>
          <Text style={styles.title}>{challenge.title}</Text>
          <Text style={styles.desc}>{challenge.description}</Text>
          <TouchableOpacity onPress={complete} disabled={done} style={[styles.button, done && { backgroundColor: '#A8D5FF' }]}>
            <Text style={styles.buttonText}>{done ? 'Completed' : `Complete (+${challenge.xp} XP)`}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text>No challenge today.</Text>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Cicero.background, padding: 24 },
  card: { backgroundColor: 'white', padding: 20, borderRadius: 16, gap: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8 },
  title: { fontSize: 22, fontWeight: '700', color: Cicero.textPrimary },
  desc: { color: Cicero.textSecondary },
  button: { backgroundColor: Cicero.primary, borderRadius: 12, padding: 14, marginTop: 8 },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: '700' },
});
