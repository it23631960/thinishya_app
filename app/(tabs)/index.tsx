import BadgeChip from '@/components/ui/BadgeChip';
import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { BrandButton as PkgBrandButton } from '@cicero/expo-cicero-utils';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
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

export default function HomeScreen() {
  const { user } = useAuth();
  const level = user?.level ?? 1;
  const xpInLevel = (user?.xp ?? 0) % 100;
  const xpToNextLevel = 100 - xpInLevel;
  
  // Animations
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const tipAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    // Animate progress bar
    Animated.timing(progressAnim, {
      toValue: xpInLevel / 100,
      duration: 1200,
      useNativeDriver: false,
      easing: Easing.out(Easing.quad)
    }).start();
    
    // Pulse animation for the main CTA
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1200,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.sin)
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.sin)
        })
      ])
    ).start();
    
    // Slide in the tip card
    Animated.timing(tipAnim, {
      toValue: 1,
      duration: 800,
      delay: 400,
      useNativeDriver: true,
      easing: Easing.out(Easing.back(1.5))
    }).start();
  }, [xpInLevel]);
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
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
              <TouchableOpacity 
                style={styles.avatarContainer}
                activeOpacity={0.8}
                onPress={() => router.push('/profile' as any)}
              >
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
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>

        <Card style={styles.levelCard}>
        <View style={styles.levelHeader}>
          <View style={styles.levelTitleContainer}>
            <MaterialCommunityIcons name="school" size={22} color={Cicero.primary} style={styles.levelIcon} />
            <Text style={styles.progress}>Level {level}</Text>
          </View>
          <Pressable style={({pressed}) => [
            styles.streakContainer,
            pressed && {transform: [{scale: 0.95}]}
          ]}>
            <BadgeChip label={`${user?.streak ?? 0} 🔥`} tone="secondary" />
          </Pressable>
        </View>
        
        <View style={styles.progressSection}>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressTrack}>
              <Animated.View 
                style={[
                  styles.progressFill, 
                  { 
                    width: progressAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '100%']
                    })
                  }
                ]} 
              />
            </View>
            <Animated.View 
              style={[
                styles.progressMarker,
                {
                  right: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['100%', '0%']
                  }),
                  opacity: progressAnim.interpolate({
                    inputRange: [0, 0.1],
                    outputRange: [0, 1]
                  })
                }
              ]}
            >
              <MaterialCommunityIcons name="flag-checkered" size={18} color={Cicero.primary} />
            </Animated.View>
          </View>
          
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabel}>{xpInLevel}% complete</Text>
            <Text style={styles.progressRemaining}>{xpToNextLevel} XP to level {level + 1}</Text>
          </View>
        </View>
        
        <View style={styles.statsSection}>
          <Pressable style={({pressed}) => [
            styles.statCard,
            pressed && styles.statCardPressed
          ]}>
            <View style={[styles.statIconBg, { backgroundColor: '#E9F5FF' }]}>
              <MaterialCommunityIcons name="trophy-award" size={18} color="#4A90E2" />
            </View>
            <Text style={styles.statValue}>{user?.xp ?? 0}</Text>
            <Text style={styles.statLabel}>Total XP</Text>
          </Pressable>
          
          <Pressable style={({pressed}) => [
            styles.statCard,
            pressed && styles.statCardPressed
          ]}>
            <View style={[styles.statIconBg, { backgroundColor: '#FFF2E9' }]}>
              <MaterialCommunityIcons name="fire" size={18} color="#FF8C42" />
            </View>
            <Text style={styles.statValue}>{user?.streak ?? 0}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </Pressable>
          
          <Pressable style={({pressed}) => [
            styles.statCard,
            pressed && styles.statCardPressed
          ]}>
            <View style={[styles.statIconBg, { backgroundColor: '#F2EEFF' }]}>
              <MaterialCommunityIcons name="microphone" size={18} color="#8A65FF" />
            </View>
            <Text style={styles.statValue}>1</Text>
            <Text style={styles.statLabel}>Challenge</Text>
          </Pressable>
        </View>
        </Card>

        <Animated.View style={{
        transform: [{ translateY: tipAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [50, 0]
        }) }],
        opacity: tipAnim
      }}>
        <Card style={styles.nudgeCard}>
          <LinearGradient
            colors={['#F9F9FF', '#F0F0FF']}
            style={styles.nudgeGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Pressable style={({pressed}) => [
              styles.nudgeContent,
              pressed && styles.nudgeContentPressed
            ]}>
              <View style={styles.nudgeIconContainer}>
                <MaterialCommunityIcons name="lightbulb-on" size={24} color="#FFD700" />
              </View>
              <View style={styles.nudgeTextContainer}>
                <Text style={styles.nudgeSubtitle}>Today's learning tip</Text>
                <Text style={styles.nudgeTitle}>Practice makes progress. Just one minute of focused speaking builds lasting skills.</Text>
              </View>
            </Pressable>
            <View style={styles.tipTag}>
              <Text style={styles.tipTagText}>NEW</Text>
            </View>
          </LinearGradient>
        </Card>
        </Animated.View>

        <View style={styles.actionButtons}>
          <PkgBrandButton title="From local package" variant="ghost" />
          <Link href={"/challenge" as any} asChild>
            <Animated.View style={{
              transform: [{ scale: pulseAnim }],
              width: '100%'
            }}>
              <BrandButton 
                title="Start Daily Speaking Challenge" 
                icon={<MaterialCommunityIcons name="microphone" size={22} color="white" />}
                style={styles.primaryButton}
              />
            </Animated.View>
          </Link>
          
          <View style={styles.buttonRow}>
            <Link href={"/room" as any} asChild style={styles.buttonHalf}>
              <BrandButton 
                title="Practice Room" 
                variant="secondary" 
                icon={<MaterialCommunityIcons name="account-group" size={20} color={Cicero.primary} />}
                style={styles.secondaryButton}
              />
            </Link>
            <Link href={"/roadmap" as any} asChild style={styles.buttonHalf}>
              <BrandButton 
                title="Learning Path" 
                variant="secondary" 
                icon={<MaterialCommunityIcons name="map-marker-path" size={20} color={Cicero.primary} />}
                style={styles.secondaryButton}
              />
            </Link>
          </View>
          
          <Link href={"/profile" as any} asChild>
            <BrandButton 
              title="My Learning Profile" 
              variant="ghost" 
              icon={<MaterialCommunityIcons name="account-details" size={20} color={Cicero.textSecondary} />}
              style={styles.ghostButton}
            />
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Cicero.background, 
    padding: 0, 
    gap: 20
  },
  scrollContent: {
    paddingBottom: 32,
    gap: 20,
  },
  headerContainer: {
    marginBottom: 4,
  },
  headerGradient: {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 26,
    marginBottom: 8,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 5,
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
    marginTop: 6,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.7)',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  avatarText: {
    color: 'white',
    fontSize: 24,
    fontWeight: '600',
  },
  badgeIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: Cicero.primary,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  streakContainer: {
    transform: [{scale: 1}],
  },
  levelCard: { 
    gap: 18,
    padding: 22,
    borderRadius: 24,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 6,
    marginHorizontal: 20,
    marginTop: 4,
    borderWidth: 1,
    borderColor: 'rgba(126, 120, 255, 0.08)',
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
    marginRight: 10,
  },
  progress: { 
    fontSize: 20, 
    fontWeight: '700', 
    color: Cicero.textPrimary,
  },
  progressSection: {
    gap: 10,
  },
  progressBarContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    height: 14,
    marginTop: 6,
  },
  progressTrack: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#F0F0F0',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Cicero.primary,
    borderRadius: 5,
  },
  progressMarker: {
    position: 'absolute',
    top: -8,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 15,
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
    marginTop: 8,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderRadius: 16,
    padding: 14,
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 1,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.03)',
  },
  statCardPressed: {
    backgroundColor: '#F5F5F5',
    transform: [{scale: 0.98}],
  },
  statIconBg: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 19,
    fontWeight: '700',
    color: Cicero.textPrimary,
  },
  statLabel: {
    fontSize: 13,
    color: Cicero.textSecondary,
  },
  nudgeCard: {
    borderRadius: 22,
    overflow: 'hidden',
    marginHorizontal: 20,
    shadowColor: '#8A65FF',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(138, 101, 255, 0.08)',
  },
  nudgeGradient: {
    position: 'relative',
  },
  nudgeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 20,
  },
  nudgeContentPressed: {
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
  },
  nudgeIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFFAED',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
    shadowColor: '#FFD700',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  nudgeTextContainer: {
    flex: 1,
  },
  nudgeSubtitle: {
    color: Cicero.primary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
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
    height: 60,
    borderRadius: 16,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },
  secondaryButton: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(126, 120, 255, 0.2)',
  },
  ghostButton: {
    borderRadius: 14,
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
