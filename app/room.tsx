import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { resolveApiBaseUrl } from '@/lib/api';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Room() {
  const { token, user } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [connecting, setConnecting] = useState(true);
  const wsRef = useRef<WebSocket | null>(null);
  const flatListRef = useRef<FlatList>(null);
  const BASE_URL = resolveApiBaseUrl();

  useEffect(() => {
    const url = BASE_URL.replace('http', 'ws') + '/ws';
    const ws = new WebSocket(url);
    wsRef.current = ws;
    
    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'join', token, roomId: 'lobby' }));
      setConnecting(false);
    };
    
    ws.onmessage = (ev) => {
      try { 
        setMessages((m) => [...m, JSON.parse(ev.data as any)]); 
        // Scroll to bottom on new message
        setTimeout(() => {
          flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
      } catch {}
    };
    
    ws.onerror = () => {
      setConnecting(false);
    };
    
    return () => ws.close();
  }, [token]);

  const send = () => {
    if (!wsRef.current || wsRef.current.readyState !== wsRef.current.OPEN) return;
    if (!input.trim()) return;
    wsRef.current.send(JSON.stringify({ type: 'message', text: input.trim() }));
    setInput('');
  };

  // Get a consistent color for each user
  const getUserColor = (name: string) => {
    const colors = ['#4A90E2', '#FF8C42', '#8A65FF', '#50C878', '#FF6B6B'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={['rgba(89, 86, 233, 0.15)', 'rgba(89, 86, 233, 0.05)']}
          style={styles.headerGradient}
        >
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => router.back()}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <View style={styles.headerTitleContainer}>
              <MaterialCommunityIcons name="account-group" size={24} color={Cicero.primary} />
              <Text style={styles.header}>Speech Pal Room</Text>
            </View>
            <Text style={styles.headerSubtitle}>Practice speaking with peers</Text>
          </View>
        </LinearGradient>
      </View>
      
      {connecting ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Cicero.primary} />
          <Text style={styles.loadingText}>Connecting to room...</Text>
        </View>
      ) : (
        <KeyboardAvoidingView 
          style={styles.chatContainer}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={100}
        >
          <FlatList
            ref={flatListRef}
            style={styles.messageList}
            data={messages}
            keyExtractor={(_, i) => String(i)}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
            renderItem={({ item }) => {
              if (item.type === 'system') {
                return (
                  <View style={styles.systemContainer}>
                    <View style={styles.systemBadge}>
                      <MaterialCommunityIcons name="information" size={14} color="#fff" />
                    </View>
                    <Text style={styles.system}>{item.message}</Text>
                  </View>
                );
              }
              
              const isMine = item.from === (user?.name || 'You');
              const initials = (item.from || 'U')
                .split(' ')
                .map((s: string) => s[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();
              
              const userColor = isMine ? Cicero.primary : getUserColor(item.from);
              
              return (
                <View style={[styles.rowMsg, { justifyContent: isMine ? 'flex-end' : 'flex-start' }]}>
                  {!isMine && (
                    <LinearGradient
                      colors={[userColor, shadeColor(userColor, 20)]}
                      style={styles.avatar}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                    >
                      <Text style={styles.avatarText}>{initials}</Text>
                    </LinearGradient>
                  )}
                  
                  <View 
                    style={[
                      styles.bubble, 
                      isMine ? styles.bubbleMine : styles.bubbleOther,
                      isMine && { borderColor: shadeColor(Cicero.primary, -20) }
                    ]}
                  >
                    {!isMine && <Text style={styles.from}>{item.from}</Text>}
                    <Text style={[
                      styles.messageText, 
                      { color: isMine ? 'white' : Cicero.textPrimary }
                    ]}>
                      {item.text}
                    </Text>
                    <Text style={styles.timestamp}>
                      {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </Text>
                  </View>
                  
                  {isMine && (
                    <LinearGradient
                      colors={[Cicero.primary, '#7E78FF']}
                      style={styles.avatar}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                    >
                      <Text style={styles.avatarText}>{initials}</Text>
                    </LinearGradient>
                  )}
                </View>
              );
            }}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <View style={styles.emptyIconContainer}>
                  <MaterialCommunityIcons name="chat-outline" size={48} color="#DDD" />
                </View>
                <Text style={styles.emptyTitle}>No messages yet</Text>
                <Text style={styles.emptySubtitle}>
                  Start the conversation by sending a message below.
                </Text>
              </View>
            }
          />
          
          <View style={styles.inputContainer}>
            <View style={styles.inputRow}>
              <View style={styles.inputWrapper}>
                <TextInput 
                  value={input} 
                  onChangeText={setInput} 
                  placeholder="Type your message here..." 
                  style={styles.input} 
                  multiline
                  maxLength={500}
                  returnKeyType="send"
                  onSubmitEditing={send}
                />
              </View>
              
              <TouchableOpacity 
                onPress={send} 
                style={styles.send}
                disabled={!input.trim()}
              >
                <MaterialCommunityIcons 
                  name="send" 
                  size={22} 
                  color="white" 
                />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.inputHint}>
              <MaterialCommunityIcons name="lightbulb-outline" size={14} color={Cicero.textSecondary} />
              {' '}Tip: Practice clear articulation and concise thoughts
            </Text>
          </View>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
}

// Helper function to darken or lighten a color
function shadeColor(color: string, percent: number) {
  let R = parseInt(color.substring(1, 3), 16);
  let G = parseInt(color.substring(3, 5), 16);
  let B = parseInt(color.substring(5, 7), 16);

  R = Math.floor(R * (100 + percent) / 100);
  G = Math.floor(G * (100 + percent) / 100);
  B = Math.floor(B * (100 + percent) / 100);

  R = R < 255 ? R : 255;
  G = G < 255 ? G : 255;
  B = B < 255 ? B : 255;

  R = R.toString(16).length === 1 ? '0' + R.toString(16) : R.toString(16);
  G = G.toString(16).length === 1 ? '0' + G.toString(16) : G.toString(16);
  B = B.toString(16).length === 1 ? '0' + B.toString(16) : B.toString(16);

  return `#${R}${G}${B}`;
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Cicero.background,
  },
  headerContainer: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  headerGradient: {
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  backButton: {
    marginBottom: 8,
  },
  headerContent: {
    paddingHorizontal: 4,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  header: { 
    fontSize: 22, 
    fontWeight: '700', 
    color: Cicero.textPrimary,
  },
  headerSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: Cicero.textSecondary,
    marginLeft: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: Cicero.textSecondary,
  },
  chatContainer: {
    flex: 1,
  },
  messageList: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  systemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
    gap: 8,
  },
  systemBadge: {
    backgroundColor: Cicero.primary,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  system: { 
    color: Cicero.textSecondary,
    fontSize: 14,
    fontStyle: 'italic',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    marginTop: 40,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F8F8F8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Cicero.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: Cicero.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  rowMsg: { 
    flexDirection: 'row', 
    alignItems: 'flex-end', 
    gap: 8, 
    marginBottom: 16,
  },
  avatar: { 
    width: 34, 
    height: 34, 
    borderRadius: 17, 
    alignItems: 'center', 
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  avatarText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  bubble: { 
    maxWidth: '75%', 
    paddingVertical: 10, 
    paddingHorizontal: 14, 
    borderRadius: 18,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  bubbleMine: { 
    backgroundColor: Cicero.primary,
    borderColor: Cicero.primary,
    borderBottomRightRadius: 4,
    marginRight: 4,
  },
  bubbleOther: { 
    backgroundColor: 'white', 
    borderColor: '#E9ECEF',
    borderBottomLeftRadius: 4,
    marginLeft: 4,
  },
  from: { 
    fontSize: 12, 
    fontWeight: '600',
    color: Cicero.primary, 
    marginBottom: 4,
  },
  messageText: { 
    fontSize: 15,
    lineHeight: 22,
  },
  timestamp: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.7)',
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    backgroundColor: '#FAFAFA',
  },
  inputRow: { 
    flexDirection: 'row', 
    gap: 10, 
    alignItems: 'flex-end',
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    paddingHorizontal: 4,
  },
  input: { 
    minHeight: 42,
    maxHeight: 120,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
  },
  send: { 
    backgroundColor: Cicero.primary, 
    width: 42,
    height: 42,
    borderRadius: 21, 
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  inputHint: {
    fontSize: 12,
    color: Cicero.textSecondary,
    marginTop: 8,
    marginLeft: 6,
  },
});
