import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()}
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
          
          <View style={styles.streakChip}>
            <MaterialCommunityIcons name="fire" size={16} color="#FF8C42" />
            <Text style={styles.streakText}>{user.streak} day streak</Text>
          </View>
        </View>
        
        <Card style={styles.statsCard}>
          <Text style={styles.cardTitle}>
            <MaterialCommunityIcons name="school-outline" size={20} color={Cicero.primary} />
            {' '}Learning Progress
          </Text>
          
          <View style={styles.statGrid}>
            <View style={styles.statBox}>
              <View style={[styles.statIconBg, { backgroundColor: '#E9F5FF' }]}>
                <MaterialCommunityIcons name="trophy-award" size={20} color="#4A90E2" />
              </View>
              <Text style={styles.statValue}>{user.level}</Text>
              <Text style={styles.statLabel}>Current Level</Text>
            </View>
            
            <View style={styles.statBox}>
              <View style={[styles.statIconBg, { backgroundColor: '#FFF2E9' }]}>
                <MaterialCommunityIcons name="star-circle" size={20} color="#FF8C42" />
              </View>
              <Text style={styles.statValue}>{user.xp}</Text>
              <Text style={styles.statLabel}>Total XP</Text>
            </View>
            
            <View style={styles.statBox}>
              <View style={[styles.statIconBg, { backgroundColor: '#F2EEFF' }]}>
                <MaterialCommunityIcons name="microphone-variant" size={20} color="#8A65FF" />
              </View>
              <Text style={styles.statValue}>{totalChallenges}</Text>
              <Text style={styles.statLabel}>Challenges</Text>
            </View>
          </View>
          
          <View style={styles.levelProgressContainer}>
            <View style={styles.levelProgressHeader}>
              <Text style={styles.levelProgressText}>Level {user.level} Progress</Text>
              <Text style={styles.levelProgressPercent}>{xpInLevel}%</Text>
            </View>
            <View style={styles.levelProgressBar}>
              <View style={[styles.levelProgressFill, { width: `${xpInLevel}%` }]} />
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
                <View key={index} style={styles.badgeItem}>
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
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyBadgesContainer}>
              <MaterialCommunityIcons 
                name="trophy-outline" 
                size={48} 
                color="#DDD" 
              />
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
          
          <View style={styles.insightRow}>
            <MaterialCommunityIcons name="clock-outline" size={18} color={Cicero.textSecondary} />
            <Text style={styles.insightLabel}>Total speaking time</Text>
            <Text style={styles.insightValue}>{totalChallenges * 1} min</Text>
          </View>
          
          <View style={styles.insightRow}>
            <MaterialCommunityIcons name="calendar-check" size={18} color={Cicero.textSecondary} />
            <Text style={styles.insightLabel}>Active days</Text>
            <Text style={styles.insightValue}>{user.streak + Math.floor(Math.random() * 5)}</Text>
          </View>
          
          <View style={styles.insightRow}>
            <MaterialCommunityIcons name="trending-up" size={18} color={Cicero.textSecondary} />
            <Text style={styles.insightLabel}>Learning streak</Text>
            <Text style={styles.insightValue}>{user.streak} days</Text>
          </View>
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
  backButton: {
    padding: 12,
    marginLeft: 12,
    marginTop: 8,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  avatarGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 6,
  },
  avatarText: { 
    color: 'white', 
    fontWeight: '700', 
    fontSize: 32 
  },
  name: { 
    fontSize: 24, 
    fontWeight: '700', 
    color: Cicero.textPrimary,
    marginBottom: 4,
  },
  email: { 
    fontSize: 16,
    color: Cicero.textSecondary,
    marginBottom: 12,
  },
  streakChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF2E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  streakText: {
    color: '#FF8C42',
    fontWeight: '600',
    fontSize: 14,
  },
  statsCard: {
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 16,
  },
  statGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FAFAFA',
    borderRadius: 14,
    marginHorizontal: 4,
  },
  statIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: Cicero.textSecondary,
    textAlign: 'center',
  },
  levelProgressContainer: {
    marginTop: 8,
  },
  levelProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  levelProgressText: {
    fontSize: 15,
    fontWeight: '600',
    color: Cicero.textPrimary,
  },
  levelProgressPercent: {
    fontSize: 14,
    fontWeight: '700',
    color: Cicero.primary,
  },
  levelProgressBar: {
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  levelProgressFill: {
    height: '100%',
    backgroundColor: Cicero.primary,
    borderRadius: 4,
  },
  levelProgressHint: {
    fontSize: 13,
    color: Cicero.textSecondary,
    marginTop: 8,
    textAlign: 'right',
  },
  badgesCard: {
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#8A65FF',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  badgeItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 16,
  },
  badgeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  badgeTitle: {
    fontSize: 12,
    color: Cicero.textPrimary,
    textAlign: 'center',
    fontWeight: '500',
  },
  emptyBadgesContainer: {
    alignItems: 'center',
    padding: 24,
  },
  emptyBadgesText: {
    color: Cicero.textSecondary,
    textAlign: 'center',
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
  },
  insightsCard: {
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  insightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  insightLabel: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: Cicero.textPrimary,
  },
  insightValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Cicero.textPrimary,
  },
});
