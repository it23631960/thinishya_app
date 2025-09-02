import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { 
  SafeAreaView, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View,
  Animated,
  Easing
} from 'react-native';

export default function Roadmap() {
  // Animation values
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(20)).current;
  
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      })
    ]).start();
  }, []);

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
        <Text style={styles.headerTitle}>Learning Roadmap</Text>
      </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View 
          style={[
            styles.introSection,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]}
        >
          <Text style={styles.introTitle}>Your Public Speaking Journey</Text>
          <Text style={styles.introText}>
            Track your progress and preview upcoming features designed to help you master communication skills.
          </Text>
        </Animated.View>

        <Card style={styles.roadmapCard}>
          <LinearGradient
            colors={['rgba(89, 86, 233, 0.12)', 'rgba(89, 86, 233, 0.04)']}
            style={styles.cardGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.currentFeaturesSection}>
              <View style={styles.sectionHeader}>
                <View style={[styles.iconContainer, styles.currentIconBg]}>
                  <MaterialCommunityIcons name="check-circle" size={24} color="#50C878" />
                </View>
                <Text style={styles.sectionTitle}>Current Features</Text>
              </View>
              
              <View style={styles.timelineContainer}>
                <View style={styles.timelineLine} />
                
                {/* Feature items with staggered animation */}
                {[
                  {
                    icon: "microphone",
                    title: "Daily Speaking Challenges",
                    description: "Practice speaking with new prompts each day, earn XP and track your progress.",
                    delay: 100
                  },
                  {
                    icon: "account-group",
                    title: "Speech Pal Rooms",
                    description: "Practice with peers in real-time and give each other feedback on delivery.",
                    delay: 200
                  },
                  {
                    icon: "trophy",
                    title: "Achievement System",
                    description: "Earn badges and track your speaking streak to stay motivated.",
                    delay: 300
                  }
                ].map((item, index) => (
                  <FeatureItem 
                    key={index}
                    icon={item.icon}
                    title={item.title}
                    description={item.description}
                    active={true}
                    date={null}
                    delay={item.delay}
                  />
                ))}
              </View>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.upcomingFeaturesSection}>
              <View style={styles.sectionHeader}>
                <View style={[styles.iconContainer, styles.upcomingIconBg]}>
                  <MaterialCommunityIcons name="rocket-launch" size={24} color="#4A90E2" />
                </View>
                <Text style={styles.sectionTitle}>Coming Soon</Text>
              </View>
              
              <View style={styles.timelineContainer}>
                <View style={[styles.timelineLine, styles.timelineUpcoming]} />
                
                {/* Upcoming feature items with staggered animation */}
                {[
                  {
                    icon: "account-voice",
                    title: "AI Audience Simulation",
                    description: "Practice to virtual crowds with real-time feedback on delivery, pacing, and clarity.",
                    date: "July 2023",
                    delay: 400
                  },
                  {
                    icon: "account-tie",
                    title: "Mentor Marketplace",
                    description: "Book vetted speaking coaches for 1:1 feedback and personalized growth plans.",
                    date: "August 2023",
                    delay: 500
                  },
                  {
                    icon: "video",
                    title: "Video Analysis Tools",
                    description: "Record your practice speeches and get AI-powered analysis on body language and delivery.",
                    date: "Q4 2023",
                    delay: 600
                  }
                ].map((item, index) => (
                  <FeatureItem 
                    key={index}
                    icon={item.icon}
                    title={item.title}
                    description={item.description}
                    active={false}
                    date={item.date}
                    delay={item.delay}
                  />
                ))}
              </View>
            </View>
            
            <TouchableOpacity 
              style={styles.requestFeatureButton}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['rgba(89, 86, 233, 0.08)', 'rgba(89, 86, 233, 0.04)']}
                style={styles.requestGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <MaterialCommunityIcons name="lightbulb-on" size={18} color={Cicero.primary} />
                <Text style={styles.requestFeatureText}>Have a feature request? Let us know!</Text>
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </Card>

        <View style={styles.buttonContainer}>
          <BrandButton 
            title="Back to Home" 
            onPress={() => router.replace("/")}
            variant="secondary"
            icon={<MaterialCommunityIcons name="home" size={20} color={Cicero.primary} />}
            style={styles.button}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Extracted Feature Item component with animations
function FeatureItem({ icon, title, description, active, date, delay = 0 }) {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(20)).current;
  
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic)
      })
    ]).start();
  }, []);

  return (
    <Animated.View 
      style={[
        styles.featureItem, 
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
      ]}
    >
      <View style={[
        styles.featureIcon, 
        active ? styles.featureIconActive : styles.featureIconUpcoming,
        styles.featureIconShadow
      ]}>
        <MaterialCommunityIcons name={icon} size={20} color="white" />
      </View>
      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureSub}>{description}</Text>
        {date && (
          <View style={styles.comingSoonBadge}>
            <Text style={styles.comingSoonText}>{date}</Text>
          </View>
        )}
      </View>
    </Animated.View>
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
    marginRight: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Cicero.textPrimary,
    letterSpacing: -0.5,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  introSection: {
    marginBottom: 24,
  },
  introTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Cicero.textPrimary,
    marginBottom: 10,
    letterSpacing: -0.5,
  },
  introText: {
    fontSize: 16,
    color: Cicero.textSecondary,
    lineHeight: 24,
  },
  roadmapCard: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    elevation: 7,
  },
  cardGradient: {
    padding: 24,
  },
  currentFeaturesSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  currentIconBg: {
    backgroundColor: 'rgba(80, 200, 120, 0.15)',
  },
  upcomingIconBg: {
    backgroundColor: 'rgba(74, 144, 226, 0.15)',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Cicero.textPrimary,
    letterSpacing: -0.5,
  },
  timelineContainer: {
    position: 'relative',
    marginLeft: 16,
  },
  timelineLine: {
    position: 'absolute',
    left: 10,
    top: 10,
    bottom: 10,
    width: 3,
    backgroundColor: '#50C878',
    borderRadius: 1.5,
  },
  timelineUpcoming: {
    backgroundColor: '#4A90E2',
  },
  featureItem: {
    flexDirection: 'row',
    marginBottom: 26,
    position: 'relative',
  },
  featureIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    marginTop: 4,
    zIndex: 1,
  },
  featureIconShadow: {
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
  featureIconActive: {
    backgroundColor: '#50C878',
  },
  featureIconUpcoming: {
    backgroundColor: '#4A90E2',
  },
  featureContent: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.5)',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 1,
  },
  featureTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  featureSub: {
    fontSize: 14,
    color: Cicero.textSecondary,
    lineHeight: 21,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginVertical: 24,
  },
  upcomingFeaturesSection: {
    marginBottom: 24,
  },
  comingSoonBadge: {
    backgroundColor: 'rgba(74, 144, 226, 0.15)',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 10,
    shadowColor: '#4A90E2',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 1,
  },
  comingSoonText: {
    fontSize: 12,
    color: '#4A90E2',
    fontWeight: '700',
  },
  requestFeatureButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
    marginTop: 8,
  },
  requestGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 10,
  },
  requestFeatureText: {
    fontSize: 14,
    fontWeight: '600',
    color: Cicero.primary,
  },
  buttonContainer: {
    marginTop: 30,
    marginBottom: 10,
  },
  button: {
    borderRadius: 16,
    height: 56,
  },
});
