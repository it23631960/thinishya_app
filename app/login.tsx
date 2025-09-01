import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { Link, router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Login() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login'|'register'>('login');
  const [email, setEmail] = useState('demo@cicero.app');
  const [password, setPassword] = useState('demo1234');
  const [name, setName] = useState('Demo');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    try {
      setLoading(true);
      if (mode === 'login') await login(email, password); else await register(email, password, name);
      router.replace('/');
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
  <Text style={styles.title}>{mode === 'login' ? 'Welcome back' : 'Create your account'}</Text>
      {mode === 'register' && (
        <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} placeholderTextColor={Cicero.textSecondary} />
      )}
      <TextInput placeholder="Email" keyboardType="email-address" value={email} onChangeText={setEmail} style={styles.input} placeholderTextColor={Cicero.textSecondary} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={styles.input} placeholderTextColor={Cicero.textSecondary} />

      <TouchableOpacity onPress={submit} disabled={loading} style={[styles.button, loading && { opacity: 0.7 }]}> 
        <Text style={styles.buttonText}>{loading ? 'Please wait…' : (mode === 'login' ? 'Login' : 'Sign up')}</Text>
      </TouchableOpacity>

      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 16 }}>
        <Text style={{ color: Cicero.textSecondary }}>Or </Text>
        <Text onPress={() => setMode(mode === 'login' ? 'register' : 'login')} style={{ color: Cicero.primary, fontWeight: '600' }}>
          {mode === 'login' ? 'create an account' : 'login to your account'}
        </Text>
      </View>

  <Link href={"/onboarding" as any} style={{ color: Cicero.textSecondary, textAlign: 'center', marginTop: 24 }}>Back</Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Cicero.background, padding: 24, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: Cicero.textPrimary, marginBottom: 24, textAlign: 'center', fontFamily: 'Poppins_700Bold' },
  input: { backgroundColor: 'white', borderRadius: 12, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#E9ECEF', fontFamily: 'Poppins_400Regular' },
  button: { backgroundColor: Cicero.primary, borderRadius: 12, padding: 16, marginTop: 8, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8 },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: '700', fontSize: 16, fontFamily: 'Poppins_400Regular' }
});
