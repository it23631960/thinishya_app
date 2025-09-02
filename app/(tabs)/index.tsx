import BadgeChip from '@/components/ui/BadgeChip';
import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const { user } = useAuth();
  const level = user?.level ?? 1;
  const xpInLevel = (user?.xp ?? 0) % 100;
  const xpToNextLevel = 100 - xpInLevel;
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={['rgba(89, 86, 233, 0.15)', 'rgba(89, 86, 233, 0.05)']}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Hi {user?.name || 'Speaker'} 👋</Text>
              <Text style={styles.subgreeting}>Your speaking journey continues today</Text>
            </View>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={[Cicero.primary, '#7E78FF']}
                style={styles.avatar}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.avatarText}>{(user?.name?.charAt(0) || 'S').toUpperCase()}</Text>
              </LinearGradient>
              <View style={styles.badgeIndicator}>
                <MaterialCommunityIcons name="star-four-points" size={12} color="#FFF" />
              </View>
            </View>
          </View>
        </LinearGradient>
      </View>
      
      <Card style={styles.levelCard}>
        <View style={styles.levelHeader}>
          <View style={styles.levelTitleContainer}>
            <MaterialCommunityIcons name="school" size={22} color={Cicero.primary} style={styles.levelIcon} />
            <Text style={styles.progress}>Level {level}</Text>
          </View>
          <BadgeChip label={`${user?.streak ?? 0} 🔥`} tone="accent" />
        </View>
        
        <View style={styles.progressSection}>
          <View style={styles.progressBarContainer}>
            <ProgressBar value={xpInLevel} style={styles.progressBar} />
            <View style={styles.progressMarker}>
              <MaterialCommunityIcons name="flag-checkered" size={18} color={Cicero.primary} />
            </View>
          </View>
          
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabel}>{xpInLevel}% complete</Text>
            <Text style={styles.progressRemaining}>{xpToNextLevel} XP to level {level + 1}</Text>
          </View>
        </View>
        
        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <View style={[styles.statIconBg, { backgroundColor: '#E9F5FF' }]}>
              <MaterialCommunityIcons name="trophy-award" size={18} color="#4A90E2" />
            </View>
            <Text style={styles.statValue}>{user?.xp ?? 0}</Text>
            <Text style={styles.statLabel}>Total XP</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={[styles.statIconBg, { backgroundColor: '#FFF2E9' }]}>
              <MaterialCommunityIcons name="fire" size={18} color="#FF8C42" />
            </View>
            <Text style={styles.statValue}>{user?.streak ?? 0}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={[styles.statIconBg, { backgroundColor: '#F2EEFF' }]}>
              <MaterialCommunityIcons name="microphone" size={18} color="#8A65FF" />
            </View>
            <Text style={styles.statValue}>1</Text>
            <Text style={styles.statLabel}>Challenge</Text>
          </View>
        </View>
      </Card>
      
      <Card style={styles.nudgeCard}>
        <LinearGradient
          colors={['#F9F9FF', '#F0F0FF']}
          style={styles.nudgeGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.nudgeContent}>
            <View style={styles.nudgeIconContainer}>
              <MaterialCommunityIcons name="lightbulb-on" size={24} color="#FFD700" />
            </View>
            <View style={styles.nudgeTextContainer}>
              <Text style={styles.nudgeSubtitle}>Today's learning tip</Text>
              <Text style={styles.nudgeTitle}>Practice makes progress. Just one minute of focused speaking builds lasting skills.</Text>
            </View>
          </View>
          <View style={styles.tipTag}>
            <Text style={styles.tipTagText}>NEW</Text>
          </View>
        </LinearGradient>
      </Card>
      
      <View style={styles.actionButtons}>
        <Link href={"/challenge" as any} asChild>
          <BrandButton 
            title="Start Daily Speaking Challenge" 
            icon={<MaterialCommunityIcons name="microphone" size={22} color="white" />}
            style={styles.primaryButton}
          />
        </Link>
        
        <View style={styles.buttonRow}>
          <Link href={"/room" as any} asChild style={styles.buttonHalf}>
            <BrandButton 
              title="Practice Room" 
              variant="secondary" 
              icon={<MaterialCommunityIcons name="account-group" size={20} color={Cicero.primary} />}
            />
          </Link>
          <Link href={"/roadmap" as any} asChild style={styles.buttonHalf}>
            <BrandButton 
              title="Learning Path" 
              variant="secondary" 
              icon={<MaterialCommunityIcons name="map-marker-path" size={20} color={Cicero.primary} />}
            />
          </Link>
        </View>
        
        <Link href={"/profile" as any} asChild>
          <BrandButton 
            title="My Learning Profile" 
            variant="ghost" 
            icon={<MaterialCommunityIcons name="account-details" size={20} color={Cicero.textSecondary} />}
          />
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Cicero.background, 
    padding: 0, 
    gap: 18
  },
  headerContainer: {
    marginBottom: 4,
  },
  headerGradient: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: { 
    fontSize: 28, 
    fontWeight: '700', 
    color: Cicero.textPrimary,
    letterSpacing: -0.5,
  },
  subgreeting: {
    fontSize: 16,
    color: Cicero.textSecondary,
    marginTop: 4,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 22,
    fontWeight: '600',
  },
  badgeIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Cicero.primary,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  levelCard: { 
    gap: 16,
    padding: 20,
    borderRadius: 18,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
    marginHorizontal: 20,
    marginTop: 4,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  levelTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelIcon: {
    marginRight: 8,
  },
  progress: { 
    fontSize: 20, 
    fontWeight: '700', 
    color: Cicero.textPrimary,
  },
  progressSection: {
    gap: 8,
  },
  progressBarContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    height: 14,
  },
  progressBar: {
    flex: 1,
    height: 10,
    borderRadius: 5,
  },
  progressMarker: {
    position: 'absolute',
    right: 0,
    top: -8,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Cicero.primary,
  },
  progressRemaining: {
    fontSize: 14,
    color: Cicero.textSecondary,
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 6,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderRadius: 14,
    padding: 12,
    gap: 4,
  },
  statIconBg: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Cicero.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: Cicero.textSecondary,
  },
  nudgeCard: {
    borderRadius: 18,
    overflow: 'hidden',
    marginHorizontal: 20,
    shadowColor: '#8A65FF',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
  nudgeGradient: {
    position: 'relative',
  },
  nudgeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 18,
  },
  nudgeIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFAED',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  nudgeTextContainer: {
    flex: 1,
  },
  nudgeSubtitle: {
    color: Cicero.primary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  nudgeTitle: {
    color: Cicero.textPrimary,
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
  },
  tipTag: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Cicero.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderBottomLeftRadius: 8,
  },
  tipTagText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
  },
  actionButtons: {
    gap: 14,
    marginTop: 6,
    paddingHorizontal: 20,
  },
  primaryButton: {
    height: 58,
    borderRadius: 14,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  buttonHalf: {
    flex: 1,
  },
  subtext: { 
    color: Cicero.textSecondary 
  },
});
