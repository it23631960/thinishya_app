import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Challenge() {
  const { token, refresh } = useAuth();
  const [challenge, setChallenge] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [done, setDone] = useState(false);
  const [timer, setTimer] = useState(60); // 60 seconds for the challenge
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    (async () => {
      if (!token) return;
      try { 
        const today = await api.today(token);
        setChallenge(today); 
      } finally { 
        setLoading(false); 
      }
    })();
  }, [token]);

  useEffect(() => {
    // Timer logic
    let interval: NodeJS.Timeout;
    
    if (timerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(prevTime => prevTime - 1);
      }, 1000);
    } else if (timer === 0 && timerActive) {
      setTimerActive(false);
      Alert.alert(
        "Time's up!", 
        "You've completed today's speaking challenge.",
        [{ text: 'Mark Complete', onPress: complete }]
      );
    }
    
    return () => clearInterval(interval);
  }, [timerActive, timer]);

  const startChallenge = () => {
    setTimerActive(true);
  };

  const stopChallenge = () => {
    setTimerActive(false);
  };

  const resetChallenge = () => {
    setTimer(60);
    setTimerActive(false);
  };

  const complete = async () => {
    if (!token || !challenge) return;
    try {
      await api.progress(token, challenge.xp || 10);
      await refresh();
      setDone(true);
      setTimerActive(false);
      Alert.alert(
        '🎉 Challenge Complete!', 
        `Great job! You earned ${challenge.xp || 10} XP toward your speaking skills.`,
        [{ text: 'Continue Learning', style: 'default' }]
      );
    } catch (e: any) { 
      Alert.alert('Error', e.message || 'Failed to record progress'); 
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Cicero.primary} />
          <Text style={styles.loadingText}>Loading today's challenge...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Daily Speaking Challenge</Text>
      </View>

      {challenge ? (
        <View style={styles.content}>
          <Card style={styles.challengeCard}>
            <LinearGradient
              colors={['rgba(89, 86, 233, 0.1)', 'rgba(89, 86, 233, 0.03)']}
              style={styles.cardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.challengeHeader}>
                <View style={styles.iconContainer}>
                  <MaterialCommunityIcons name="microphone" size={28} color={Cicero.primary} />
                </View>
                <View style={styles.challengeMeta}>
                  <Text style={styles.title}>{challenge.title}</Text>
                  <View style={styles.xpBadge}>
                    <MaterialCommunityIcons name="star" size={14} color="#FFD700" />
                    <Text style={styles.xpText}>{challenge.xp || 10} XP</Text>
                  </View>
                </View>
              </View>
              
              <Text style={styles.desc}>{challenge.description}</Text>
              
              <View style={styles.timerCard}>
                <Text style={styles.timerLabel}>
                  {timerActive ? "Speaking Time Remaining:" : "Challenge Duration:"}
                </Text>
                <Text style={[
                  styles.timerText,
                  timer < 10 && timerActive && styles.timerWarning
                ]}>
                  {formatTime(timer)}
                </Text>
                <View style={styles.timerProgress}>
                  <View 
                    style={[
                      styles.timerProgressFill, 
                      { width: `${(timer / 60) * 100}%` }
                    ]} 
                  />
                </View>
              </View>
              
              <View style={styles.tipsContainer}>
                <Text style={styles.tipsTitle}>Speaking Tips:</Text>
                <View style={styles.tipItem}>
                  <MaterialCommunityIcons name="check-circle-outline" size={16} color={Cicero.primary} />
                  <Text style={styles.tipText}>Speak clearly and at a moderate pace</Text>
                </View>
                <View style={styles.tipItem}>
                  <MaterialCommunityIcons name="check-circle-outline" size={16} color={Cicero.primary} />
                  <Text style={styles.tipText}>Use natural hand gestures if appropriate</Text>
                </View>
                <View style={styles.tipItem}>
                  <MaterialCommunityIcons name="check-circle-outline" size={16} color={Cicero.primary} />
                  <Text style={styles.tipText}>Practice makes perfect - don't worry about mistakes</Text>
                </View>
              </View>
            </LinearGradient>
          </Card>
          
          <View style={styles.buttonContainer}>
            {!done ? (
              timerActive ? (
                <View style={styles.activeButtons}>
                  <BrandButton 
                    title="Stop" 
                    onPress={stopChallenge} 
                    variant="secondary"
                    icon={<MaterialCommunityIcons name="pause" size={20} color={Cicero.primary} />}
                    style={styles.button}
                  />
                  <BrandButton 
                    title="Complete Challenge" 
                    onPress={complete}
                    icon={<MaterialCommunityIcons name="check" size={20} color="white" />}
                    style={styles.button}
                  />
                </View>
              ) : (
                <View style={styles.inactiveButtons}>
                  {timer < 60 && (
                    <BrandButton 
                      title="Reset" 
                      onPress={resetChallenge} 
                      variant="ghost"
                      icon={<MaterialCommunityIcons name="refresh" size={20} color={Cicero.textSecondary} />}
                      style={styles.button}
                    />
                  )}
                  <BrandButton 
                    title="Start Speaking" 
                    onPress={startChallenge} 
                    icon={<MaterialCommunityIcons name="play" size={20} color="white" />}
                    style={[styles.button, styles.primaryButton]}
                  />
                </View>
              )
            ) : (
              <View style={styles.completedContainer}>
                <View style={styles.completedBadge}>
                  <MaterialCommunityIcons name="check-circle" size={32} color="#50C878" />
                  <Text style={styles.completedText}>Challenge Completed!</Text>
                </View>
                <BrandButton 
                  title="Back to Home" 
                  onPress={() => router.replace("/")} 
                  variant="secondary"
                  icon={<MaterialCommunityIcons name="home" size={20} color={Cicero.primary} />}
                  style={styles.button}
                />
              </View>
            )}
          </View>
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconContainer}>
            <MaterialCommunityIcons name="calendar-check" size={48} color="#DDD" />
          </View>
          <Text style={styles.emptyTitle}>No Challenge Available</Text>
          <Text style={styles.emptyText}>
            You've completed all challenges for today. Check back tomorrow for a new speaking exercise!
          </Text>
          <BrandButton 
            title="Back to Home" 
            onPress={() => router.replace("/")} 
            variant="secondary"
            icon={<MaterialCommunityIcons name="home" size={20} color={Cicero.primary} />}
            style={styles.emptyButton}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Cicero.background,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Cicero.textPrimary,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: Cicero.textSecondary,
  },
  challengeCard: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },
  cardGradient: {
    padding: 20,
  },
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(89, 86, 233, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  challengeMeta: {
    flex: 1,
  },
  title: { 
    fontSize: 22, 
    fontWeight: '700', 
    color: Cicero.textPrimary,
    marginBottom: 6,
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  xpText: {
    marginLeft: 4,
    fontWeight: '600',
    color: '#B8860B',
  },
  desc: { 
    color: Cicero.textSecondary,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  timerCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  timerLabel: {
    fontSize: 14,
    color: Cicero.textSecondary,
    marginBottom: 8,
  },
  timerText: {
    fontSize: 32,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 8,
  },
  timerWarning: {
    color: '#FF6B6B',
  },
  timerProgress: {
    height: 6,
    backgroundColor: '#F0F0F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  timerProgressFill: {
    height: '100%',
    backgroundColor: Cicero.primary,
    borderRadius: 3,
  },
  tipsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 16,
    padding: 16,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Cicero.textPrimary,
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  tipText: {
    marginLeft: 8,
    color: Cicero.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  buttonContainer: {
    marginTop: 20,
  },
  button: {
    borderRadius: 14,
    height: 54,
  },
  primaryButton: {
    shadowColor: Cicero.primary,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  activeButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  inactiveButtons: {
    gap: 12,
  },
  completedContainer: {
    gap: 16,
    alignItems: 'center',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(80, 200, 120, 0.15)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    gap: 10,
  },
  completedText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#50C878',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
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
    fontSize: 20,
    fontWeight: '600',
    color: Cicero.textPrimary,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: Cicero.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  emptyButton: {
    minWidth: 200,
  },
});
