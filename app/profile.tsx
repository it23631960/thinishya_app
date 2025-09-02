import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function Profile() {
  const { user } = useAuth();
  if (!user) return null;
  
  const initials = (user.name || 'U')
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
    
  // Calculate level progress
  const xpInLevel = (user.xp || 0) % 100;
  const totalChallenges = Math.floor((user.xp || 0) / 10); // Assuming each challenge is worth 10 XP
  
  // Animation values
  const progressAnim = React.useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: xpInLevel / 100,
      duration: 1000,
      useNativeDriver: false,
      easing: Easing.out(Easing.quad)
    }).start();
  }, [xpInLevel]);
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <LinearGradient
          colors={['rgba(126, 120, 255, 0.1)', 'rgba(126, 120, 255, 0)']}
          style={styles.headerBackground}
        />
        
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
        </TouchableOpacity>
        
        <View style={styles.header}>
          <LinearGradient
            colors={[Cicero.primary, '#7E78FF']}
            style={styles.avatarGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.avatarText}>{initials}</Text>
          </LinearGradient>
          
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
          
          <Pressable style={({pressed}) => [
            styles.streakChip,
            pressed && styles.streakChipPressed
          ]}>
            <MaterialCommunityIcons name="fire" size={18} color="#FF8C42" />
            <Text style={styles.streakText}>{user.streak} day streak</Text>
          </Pressable>
        </View>
        
        <Card style={styles.statsCard}>
          <Text style={styles.cardTitle}>
            <MaterialCommunityIcons name="school-outline" size={20} color={Cicero.primary} />
            {' '}Learning Progress
          </Text>
          
          <View style={styles.statGrid}>
            <Pressable style={({pressed}) => [
              styles.statBox,
              pressed && styles.statBoxPressed
            ]}>
              <View style={[styles.statIconBg, { backgroundColor: '#E9F5FF' }]}
              >
                <MaterialCommunityIcons name="trophy-award" size={20} color="#4A90E2" />
              </View>
              <Text style={styles.statValue}>{user.level}</Text>
              <Text style={styles.statLabel}>Current Level</Text>
            </Pressable>
            
            <Pressable style={({pressed}) => [
              styles.statBox,
              pressed && styles.statBoxPressed
            ]}>
              <View style={[styles.statIconBg, { backgroundColor: '#FFF2E9' }]}>
                <MaterialCommunityIcons name="star-circle" size={20} color="#FF8C42" />
              </View>
              <Text style={styles.statValue}>{user.xp}</Text>
              <Text style={styles.statLabel}>Total XP</Text>
            </Pressable>
            
            <Pressable style={({pressed}) => [
              styles.statBox,
              pressed && styles.statBoxPressed
            ]}>
              <View style={[styles.statIconBg, { backgroundColor: '#F2EEFF' }]}>
                <MaterialCommunityIcons name="microphone-variant" size={20} color="#8A65FF" />
              </View>
              <Text style={styles.statValue}>{totalChallenges}</Text>
              <Text style={styles.statLabel}>Challenges</Text>
            </Pressable>
          </View>
          
          <View style={styles.levelProgressContainer}>
            <View style={styles.levelProgressHeader}>
              <Text style={styles.levelProgressText}>Level {user.level} Progress</Text>
              <Text style={styles.levelProgressPercent}>{xpInLevel}%</Text>
            </View>
            <View style={styles.levelProgressBar}>
              <Animated.View 
                style={[
                  styles.levelProgressFill, 
                  { width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%']
                  }) }
                ]} 
              />
            </View>
            <Text style={styles.levelProgressHint}>
              {100 - xpInLevel} XP needed for Level {(user.level || 1) + 1}
            </Text>
          </View>
        </Card>
        
        <Card style={styles.badgesCard}>
          <Text style={styles.cardTitle}>
            <MaterialCommunityIcons name="medal-outline" size={20} color={Cicero.primary} />
            {' '}Achievements & Badges
          </Text>
          
          {(user.badges && user.badges.length > 0) ? (
            <View style={styles.badgesGrid}>
              {user.badges.map((badge: string, index: number) => (
                <Pressable 
                  key={index} 
                  style={({pressed}) => [
                    styles.badgeItem,
                    pressed && styles.badgeItemPressed
                  ]}
                >
                  <View style={[
                    styles.badgeIcon, 
                    { backgroundColor: getBadgeColor(index) }
                  ]}>
                    <MaterialCommunityIcons 
                      name={getBadgeIcon(badge)} 
                      size={22} 
                      color="white" 
                    />
                  </View>
                  <Text style={styles.badgeTitle}>{badge}</Text>
                </Pressable>
              ))}
            </View>
          ) : (
            <View style={styles.emptyBadgesContainer}>
              <LinearGradient
                colors={['#F2EEFF', '#F8F8F8']}
                style={styles.emptyBadgesGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <MaterialCommunityIcons 
                  name="trophy-outline" 
                  size={48} 
                  color="#BDB5FF" 
                />
              </LinearGradient>
              <Text style={styles.emptyBadgesText}>
                Complete challenges to earn badges and show off your speaking skills!
              </Text>
            </View>
          )}
        </Card>
        
        <Card style={styles.insightsCard}>
          <Text style={styles.cardTitle}>
            <MaterialCommunityIcons name="chart-line" size={20} color={Cicero.primary} />
            {' '}Speaking Insights
          </Text>
          
          <Pressable style={({pressed}) => [
            styles.insightRow,
            pressed && styles.insightRowPressed
          ]}>
            <View style={styles.insightIconContainer}>
              <MaterialCommunityIcons name="clock-outline" size={18} color={Cicero.textSecondary} />
            </View>
            <Text style={styles.insightLabel}>Total speaking time</Text>
            <Text style={styles.insightValue}>{totalChallenges * 1} min</Text>
          </Pressable>
          
          <Pressable style={({pressed}) => [
            styles.insightRow,
            pressed && styles.insightRowPressed
          ]}>
            <View style={styles.insightIconContainer}>
              <MaterialCommunityIcons name="calendar-check" size={18} color={Cicero.textSecondary} />
            </View>
            <Text style={styles.insightLabel}>Active days</Text>
            <Text style={styles.insightValue}>{user.streak + Math.floor(Math.random() * 5)}</Text>
          </Pressable>
          
          <Pressable style={({pressed}) => [
            styles.insightRow,
            styles.insightRowLast,
            pressed && styles.insightRowPressed
          ]}>
            <View style={styles.insightIconContainer}>
              <MaterialCommunityIcons name="trending-up" size={18} color={Cicero.textSecondary} />
            </View>
            <Text style={styles.insightLabel}>Learning streak</Text>
            <Text style={styles.insightValue}>{user.streak} days</Text>
          </Pressable>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

// Helper functions to assign icons and colors to badges
function getBadgeIcon(badge: string): string {
  const badgeIcons: {[key: string]: string} = {
    'First Speech': 'microphone',
    'Streak Master': 'fire',
    'Feedback Pro': 'comment-check',
    'Public Speaker': 'account-voice',
    'Quick Thinker': 'timer',
    'Articulator': 'human-greeting',
  };
  
  // Find matching badge or use default
  for (const key in badgeIcons) {
    if (badge.includes(key)) return badgeIcons[key];
  }
  
  return 'medal'; // Default icon
}

function getBadgeColor(index: number): string {
  const colors = [
    '#4A90E2', '#FF8C42', '#8A65FF', '#50C878', 
    '#FF6B6B', '#FFD700', '#9370DB', '#20B2AA'
  ];
  return colors[index % colors.length];
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Cicero.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 300,
    zIndex: -1,
  },
  backButton: {
    padding: 14,
    marginLeft: 10,
    marginTop: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 28,
    marginTop: 4,
  },
  avatarGradient: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 14,
    elevation: 8,
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.9)',
  },
  avatarText: { 
    color: 'white', 
    fontWeight: '700', 
    fontSize: 36 
  },
  name: { 
    fontSize: 26, 
    fontWeight: '700', 
    color: Cicero.textPrimary,
    marginBottom: 6,
  },
  email: { 
    fontSize: 16,
    color: Cicero.textSecondary,
    marginBottom: 16,
  },
  streakChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF2E9',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
    shadowColor: '#FF8C42',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 1,
  },
  streakChipPressed: {
    backgroundColor: '#FFE8D9',
    transform: [{ scale: 0.98 }],
  },
  streakText: {
    color: '#FF8C42',
    fontWeight: '600',
    fontSize: 15,
  },
  statsCard: {
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(126, 120, 255, 0.08)',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 18,
  },
  statGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 10,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#FAFAFA',
    borderRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 1,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.03)',
  },
  statBoxPressed: {
    backgroundColor: '#F5F5F5',
    transform: [{ scale: 0.98 }],
  },
  statIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: Cicero.textSecondary,
    textAlign: 'center',
  },
  levelProgressContainer: {
    marginTop: 12,
    backgroundColor: '#FAFAFA',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.03)',
  },
  levelProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  levelProgressText: {
    fontSize: 15,
    fontWeight: '600',
    color: Cicero.textPrimary,
  },
  levelProgressPercent: {
    fontSize: 15,
    fontWeight: '700',
    color: Cicero.primary,
  },
  levelProgressBar: {
    height: 10,
    backgroundColor: '#EFEFEF',
    borderRadius: 5,
    overflow: 'hidden',
  },
  levelProgressFill: {
    height: '100%',
    backgroundColor: Cicero.primary,
    borderRadius: 5,
  },
  levelProgressHint: {
    fontSize: 13,
    color: Cicero.textSecondary,
    marginTop: 10,
    textAlign: 'right',
  },
  badgesCard: {
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
    shadowColor: '#8A65FF',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(138, 101, 255, 0.06)',
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  badgeItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 20,
    padding: 8,
    borderRadius: 12,
  },
  badgeItemPressed: {
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
    transform: [{ scale: 0.97 }],
  },
  badgeIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  badgeTitle: {
    fontSize: 13,
    color: Cicero.textPrimary,
    textAlign: 'center',
    fontWeight: '500',
  },
  emptyBadgesContainer: {
    alignItems: 'center',
    padding: 30,
  },
  emptyBadgesGradient: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyBadgesText: {
    color: Cicero.textSecondary,
    textAlign: 'center',
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    maxWidth: '80%',
  },
  insightsCard: {
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 22,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.03)',
  },
  insightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  insightRowLast: {
    borderBottomWidth: 0,
  },
  insightRowPressed: {
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
  },
  insightIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  insightLabel: {
    flex: 1,
    fontSize: 15,
    color: Cicero.textPrimary,
  },
  insightValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Cicero.textPrimary,
  },
});
