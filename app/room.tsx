import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { resolveApiBaseUrl } from '@/lib/api';
import React, { useEffect, useRef, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Room() {
  const { token, user } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const wsRef = useRef<WebSocket | null>(null);
  const BASE_URL = resolveApiBaseUrl();

  useEffect(() => {
    const url = BASE_URL.replace('http', 'ws') + '/ws';
    const ws = new WebSocket(url);
    wsRef.current = ws;
    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'join', token, roomId: 'lobby' }));
    };
    ws.onmessage = (ev) => {
      try { setMessages((m) => [...m, JSON.parse(ev.data as any)]); } catch {}
    };
    return () => ws.close();
  }, [token]);

  const send = () => {
    if (!wsRef.current || wsRef.current.readyState !== wsRef.current.OPEN) return;
    if (!input.trim()) return;
    wsRef.current.send(JSON.stringify({ type: 'message', text: input.trim() }));
    setInput('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Speech Pal: Lobby</Text>
      <FlatList style={{ flex: 1 }} data={messages} keyExtractor={(_, i) => String(i)} renderItem={({ item }) => (
        <Text style={{ marginVertical: 4, color: item.type === 'system' ? Cicero.textSecondary : Cicero.textPrimary }}>
          {item.type === 'message' ? `${item.from}: ${item.text}` : `• ${item.message}`}
        </Text>
      )} />
      <View style={styles.inputRow}>
        <TextInput value={input} onChangeText={setInput} placeholder="Say something" style={styles.input} />
        <TouchableOpacity onPress={send} style={styles.send}><Text style={{ color: 'white', fontWeight: '600' }}>Send</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Cicero.background, padding: 16 },
  header: { fontSize: 20, fontWeight: '700', color: Cicero.textPrimary, marginBottom: 12 },
  inputRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  input: { flex: 1, backgroundColor: 'white', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#E9ECEF' },
  send: { backgroundColor: Cicero.secondary, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12 },
});
