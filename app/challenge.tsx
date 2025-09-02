import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useState, useRef } from 'react';
import { 
  ActivityIndicator, 
  Alert, 
  SafeAreaView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View,
  Animated,
  Easing
} from 'react-native';

export default function Challenge() {
  const { token, refresh } = useAuth();
  const [challenge, setChallenge] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [done, setDone] = useState(false);
  const [timer, setTimer] = useState(60); // 60 seconds for the challenge
  const [timerActive, setTimerActive] = useState(false);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const progressAnim = useRef(new Animated.Value(1)).current;
  const timerColorAnim = useRef(new Animated.Value(0)).current;
  
  // Animated timer color interpolation
  const timerColor = timerColorAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [Cicero.textPrimary, '#FF9500', '#FF3B30']
  });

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
    
    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
        easing: Easing.out(Easing.back(1.5))
      })
    ]).start();
  }, [token]);

  useEffect(() => {
    // Timer logic
    let interval: NodeJS.Timeout;
    
    if (timerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(prevTime => prevTime - 1);
      }, 1000);
      
      // Animate progress
      Animated.timing(progressAnim, {
        toValue: timer / 60,
        duration: 1000,
        useNativeDriver: false,
        easing: Easing.linear
      }).start();
      
      // Animate timer color based on remaining time
      Animated.timing(timerColorAnim, {
        toValue: timer < 10 ? 1 : timer < 30 ? 0.5 : 0,
        duration: 500,
        useNativeDriver: false
      }).start();
      
    } else if (timer === 0 && timerActive) {
      setTimerActive(false);
      // Celebration animation for challenge completion
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 200,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic)
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic)
        })
      ]).start();
      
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
    // Button press animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.97,
        duration: 100,
        useNativeDriver: true
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true
      })
    ]).start();
  };

  const stopChallenge = () => {
    setTimerActive(false);
  };

  const resetChallenge = () => {
    setTimer(60);
    setTimerActive(false);
    progressAnim.setValue(1);
    timerColorAnim.setValue(0);
  };

  const complete = async () => {
    if (!token || !challenge) return;
    try {
      await api.progress(token, challenge.xp || 10);
      await refresh();
      setDone(true);
      setTimerActive(false);
      
      // Celebration animation
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 200,
          useNativeDriver: true
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true
        })
      ]).start();
      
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
        <View style={styles.headerContainer}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Daily Speaking Challenge</Text>
        </View>
        <View style={styles.loadingContainer}>
          <View style={styles.loadingIconContainer}>
            <ActivityIndicator size="large" color={Cicero.primary} />
          </View>
          <Text style={styles.loadingTitle}>Loading Challenge</Text>
          <Text style={styles.loadingText}>Preparing your daily speaking exercise...</Text>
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
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Daily Speaking Challenge</Text>
      </View>

      {challenge ? (
        <Animated.View 
          style={[
            styles.content,
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
          ]}
        >
          <Card style={styles.challengeCard}>
            <LinearGradient
              colors={['rgba(89, 86, 233, 0.15)', 'rgba(89, 86, 233, 0.05)']}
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
                <LinearGradient
                  colors={['rgba(255,255,255,0.9)', 'rgba(250,250,255,0.95)']}
                  style={styles.timerGradient}
                >
                  <Text style={styles.timerLabel}>
                    {timerActive ? "Speaking Time Remaining:" : "Challenge Duration:"}
                  </Text>
                  <Animated.Text 
                    style={[
                      styles.timerText,
                      { color: timerActive ? timerColor : Cicero.textPrimary }
                    ]}
                  >
                    {formatTime(timer)}
                  </Animated.Text>
                  <View style={styles.timerProgress}>
                    <Animated.View 
                      style={[
                        styles.timerProgressFill, 
                        { 
                          width: progressAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['0%', '100%']
                          }),
                          backgroundColor: timerActive ? 
                            timerColorAnim.interpolate({
                              inputRange: [0, 0.5, 1],
                              outputRange: [Cicero.primary, '#FF9500', '#FF3B30']
                            }) : Cicero.primary
                        }
                      ]} 
                    />
                  </View>
                  
                  {timerActive && (
                    <View style={styles.timerStatus}>
                      <View style={styles.recordingIndicator} />
                      <Text style={styles.recordingText}>Speaking in progress...</Text>
                    </View>
                  )}
                </LinearGradient>
              </View>
              
              <View style={styles.tipsContainer}>
                <Text style={styles.tipsTitle}>Speaking Tips:</Text>
                <View style={styles.tipsList}>
                  {[
                    "Speak clearly and at a moderate pace",
                    "Use natural hand gestures if appropriate",
                    "Practice makes perfect - don't worry about mistakes",
                    "Maintain good posture while speaking"
                  ].map((tip, index) => (
                    <View key={index} style={styles.tipItem}>
                      <View style={styles.tipIconContainer}>
                        <MaterialCommunityIcons name="check-circle" size={16} color={Cicero.primary} />
                      </View>
                      <Text style={styles.tipText}>{tip}</Text>
                    </View>
                  ))}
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
                    style={[styles.button, styles.primaryButton]}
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
                <LinearGradient
                  colors={['rgba(80, 200, 120, 0.2)', 'rgba(80, 200, 120, 0.05)']}
                  style={styles.completedGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <MaterialCommunityIcons name="check-circle" size={36} color="#50C878" />
                  <View style={styles.completedContent}>
                    <Text style={styles.completedText}>Challenge Completed!</Text>
                    <Text style={styles.completedSubtext}>You've earned {challenge.xp || 10} XP today</Text>
                  </View>
                </LinearGradient>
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
        </Animated.View>
      ) : (
        <Animated.View 
          style={[
            styles.emptyContainer,
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
          ]}
        >
          <View style={styles.emptyContent}>
            <LinearGradient
              colors={['rgba(89, 86, 233, 0.1)', 'rgba(89, 86, 233, 0.03)']}
              style={styles.emptyGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.emptyIconContainer}>
                <MaterialCommunityIcons name="calendar-check" size={48} color={Cicero.primary} />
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
            </LinearGradient>
          </View>
        </Animated.View>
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
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.03)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.03)',
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Cicero.textPrimary,
    letterSpacing: -0.5,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(89, 86, 233, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  loadingTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  loadingText: {
    fontSize: 16,
    color: Cicero.textSecondary,
    textAlign: 'center',
    maxWidth: 280,
  },
  challengeCard: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.14,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    elevation: 6,
    marginBottom: 20,
  },
  cardGradient: {
    padding: 24,
  },
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(89, 86, 233, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  challengeMeta: {
    flex: 1,
  },
  title: { 
    fontSize: 22, 
    fontWeight: '800', 
    color: Cicero.textPrimary,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  xpText: {
    marginLeft: 4,
    fontWeight: '700',
    color: '#B8860B',
    fontSize: 13,
  },
  desc: { 
    color: Cicero.textSecondary,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
    letterSpacing: -0.2,
  },
  timerCard: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
  timerGradient: {
    padding: 20,
    borderRadius: 20,
  },
  timerLabel: {
    fontSize: 14,
    color: Cicero.textSecondary,
    marginBottom: 10,
    fontWeight: '500',
  },
  timerText: {
    fontSize: 38,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 12,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  timerProgress: {
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  timerProgressFill: {
    height: '100%',
    backgroundColor: Cicero.primary,
    borderRadius: 4,
  },
  timerStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  recordingIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
    marginRight: 6,
  },
  recordingText: {
    fontSize: 14,
    color: Cicero.textSecondary,
    fontWeight: '500',
  },
  tipsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  tipsTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 14,
    letterSpacing: -0.3,
  },
  tipsList: {
    gap: 12,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tipIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(89, 86, 233, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  tipText: {
    flex: 1,
    color: Cicero.textSecondary,
    lineHeight: 20,
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: -0.2,
  },
  buttonContainer: {
    marginTop: 10,
    marginBottom: 20,
  },
  button: {
    borderRadius: 16,
    height: 56,
  },
  primaryButton: {
    shadowColor: Cicero.primary,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },
  activeButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  inactiveButtons: {
    gap: 12,
  },
  completedContainer: {
    gap: 20,
  },
  completedGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    shadowColor: '#50C878',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
  completedContent: {
    marginLeft: 16,
  },
  completedText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#50C878',
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  completedSubtext: {
    fontSize: 14,
    color: Cicero.textSecondary,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyContent: {
    width: '100%',
    maxWidth: 400,
  },
  emptyGradient: {
    alignItems: 'center',
    padding: 30,
    borderRadius: 24,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
  emptyIconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Cicero.textPrimary,
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  emptyText: {
    fontSize: 16,
    color: Cicero.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
    maxWidth: 300,
    letterSpacing: -0.2,
  },
  emptyButton: {
    minWidth: 200,
    borderRadius: 16,
    height: 56,
  },
});
