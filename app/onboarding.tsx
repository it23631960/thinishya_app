import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Onboarding() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.stagger(200, [
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic),
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic),
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.out(Easing.back(1.2)),
        }),
      ]),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <LinearGradient 
          colors={[Cicero.primary, '#7E78FF', '#9B59B6']} 
          start={{ x: 0, y: 0 }} 
          end={{ x: 1, y: 1 }} 
          style={styles.heroWrap}
        >
          <Animated.View 
            style={[
              styles.heroInner,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
              }
            ]}
          >
            <View style={styles.logoContainer}>
              <MaterialCommunityIcons name="microphone" size={40} color="white" />
              <View style={styles.logoPulse} />
            </View>
            <Text style={styles.title}>Cicero</Text>
            <Text style={styles.subtitle}>Master Public Speaking with AI</Text>
            
            <View style={styles.stepIndicator}>
              <View style={[styles.stepDot, styles.stepDotActive]}>
                <MaterialCommunityIcons name="numeric-1-circle" size={24} color="white" />
              </View>
              <View style={styles.stepLine} />
              <View style={styles.stepDot}>
                <MaterialCommunityIcons name="numeric-2-circle" size={24} color="rgba(255,255,255,0.7)" />
              </View>
              <View style={styles.stepLine} />
              <View style={styles.stepDot}>
                <MaterialCommunityIcons name="numeric-3-circle" size={24} color="rgba(255,255,255,0.7)" />
              </View>
            </View>

            {/* Decorative floating elements */}
            <View style={styles.floatingElements}>
              <View style={[styles.floatingCircle, { top: 40, right: 30 }]} />
              <View style={[styles.floatingCircle, { bottom: 60, left: 20, opacity: 0.4 }]} />
              <View style={[styles.floatingCircle, { top: 120, left: 40, opacity: 0.3 }]} />
            </View>
          </Animated.View>
        </LinearGradient>
        
        <Animated.View 
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }
          ]}
        >
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeTitle}>Welcome to Your Speaking Journey</Text>
            <Text style={styles.blurb}>
              Practice daily, track your progress, and join a community of speakers improving together.
            </Text>
          </View>
          
          <View style={styles.benefitsContainer}>
            {[
              {
                icon: 'calendar-check' as any,
                title: 'Daily Challenges',
                description: 'Short, focused speaking exercises designed to build your skills one day at a time.',
                colors: ['rgba(74, 144, 226, 0.15)', 'rgba(74, 144, 226, 0.05)'] as const,
              },
              {
                icon: 'account-group' as any,
                title: 'Practice Rooms',
                description: 'Join video rooms with peers to practice presentations and receive feedback.',
                colors: ['rgba(255, 140, 66, 0.15)', 'rgba(255, 140, 66, 0.05)'] as const,
              },
              {
                icon: 'chart-line' as any,
                title: 'Track Progress',
                description: 'Visualize your improvement with XP, levels, and achievement badges.',
                colors: ['rgba(138, 101, 255, 0.15)', 'rgba(138, 101, 255, 0.05)'] as const,
              },
            ].map((benefit, index) => (
              <Animated.View
                key={benefit.title}
                style={[
                  { opacity: fadeAnim },
                  {
                    transform: [{
                      translateY: fadeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [30, 0],
                      }),
                    }],
                  },
                ]}
              >
                <Card style={styles.benefitCard}>
                  <LinearGradient
                    colors={benefit.colors}
                    style={styles.benefitGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <View style={styles.benefitHeader}>
                      <View style={[styles.benefitIconContainer, { backgroundColor: benefit.colors[0] }]}>
                        <MaterialCommunityIcons name={benefit.icon} size={26} color={Cicero.primary} />
                      </View>
                      <Text style={styles.benefitTitle}>{benefit.title}</Text>
                    </View>
                    <Text style={styles.benefitDescription}>{benefit.description}</Text>
                  </LinearGradient>
                </Card>
              </Animated.View>
            ))}
          </View>
          <View style={styles.actionButtons}>
            <Link href={"/login" as any} asChild>
              <BrandButton 
                title="Get Started" 
                icon={<MaterialCommunityIcons name="arrow-right" size={22} color="white" />}
                style={styles.primaryButton}
              />
            </Link>
            <Link href={"/room" as any} asChild>
              <BrandButton 
                title="Try a Practice Room" 
                variant="secondary" 
                icon={<MaterialCommunityIcons name="account-group" size={20} color={Cicero.primary} />}
                style={styles.secondaryButton}
              />
            </Link>
          </View>
          
          <View style={styles.testimonialContainer}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.7)']}
              style={styles.testimonialGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.quoteIconContainer}>
                <MaterialCommunityIcons name="format-quote-open" size={28} color={Cicero.primary} />
              </View>
              <Text style={styles.testimonialText}>
                "Just one minute of daily practice has transformed my confidence when speaking in meetings."
              </Text>
              <View style={styles.testimonialAuthorContainer}>
                <View style={styles.testimonialAvatar}>
                  <Text style={styles.testimonialAvatarText}>JD</Text>
                </View>
                <View>
                  <Text style={styles.testimonialAuthor}>Jane D.</Text>
                  <Text style={styles.testimonialTitle}>Product Manager</Text>
                </View>
              </View>
            </LinearGradient>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Cicero.background 
  },
  scrollContent: {
    flexGrow: 1,
  },
  heroWrap: { 
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    paddingVertical: 60, 
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    elevation: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  heroInner: { 
    alignItems: 'center',
    width: '100%',
    position: 'relative',
    zIndex: 2,
  },
  logoContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    position: 'relative',
  },
  logoPulse: {
    position: 'absolute',
    width: '130%',
    height: '130%',
    borderRadius: 62,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    top: -14,
    left: -14,
  },
  title: { 
    fontSize: 48, 
    fontWeight: '800', 
    color: 'white', 
    marginTop: 8,
    letterSpacing: -1,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: { 
    fontSize: 20, 
    color: 'white', 
    opacity: 0.95, 
    marginTop: 12, 
    textAlign: 'center',
    fontWeight: '500',
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 36,
    zIndex: 3,
  },
  stepDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  stepDotActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  stepLine: {
    width: 32,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: 1.5,
  },
  floatingElements: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  floatingCircle: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    opacity: 0.6,
  },
  content: { 
    padding: 24,
  },
  welcomeSection: {
    marginBottom: 32,
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Cicero.textPrimary,
    marginBottom: 16,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  blurb: { 
    color: Cicero.textSecondary, 
    textAlign: 'center', 
    fontSize: 17,
    lineHeight: 26,
    fontWeight: '500',
    maxWidth: 300,
  },
  benefitsContainer: {
    marginBottom: 36,
    gap: 20,
  },
  benefitCard: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  benefitGradient: {
    padding: 20,
  },
  benefitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  benefitIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(89, 86, 233, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
  benefitTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Cicero.textPrimary,
    letterSpacing: -0.3,
  },
  benefitDescription: {
    fontSize: 15,
    color: Cicero.textSecondary,
    lineHeight: 22,
    marginLeft: 68,
    fontWeight: '500',
  },
  actionButtons: {
    marginBottom: 36,
    gap: 16,
  },
  primaryButton: {
    height: 60,
    borderRadius: 18,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 6,
  },
  secondaryButton: {
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(126, 120, 255, 0.2)',
  },
  testimonialContainer: {
    marginBottom: 24,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
  testimonialGradient: {
    padding: 24,
    alignItems: 'center',
  },
  quoteIconContainer: {
    marginBottom: 16,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(126, 120, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  testimonialText: {
    fontSize: 16,
    color: Cicero.textPrimary,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
    fontWeight: '500',
  },
  testimonialAuthorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  testimonialAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Cicero.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  testimonialAvatarText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  testimonialAuthor: {
    fontSize: 16,
    color: Cicero.textPrimary,
    fontWeight: '600',
  },
  testimonialTitle: {
    fontSize: 14,
    color: Cicero.textSecondary,
    fontWeight: '500',
  },
});
