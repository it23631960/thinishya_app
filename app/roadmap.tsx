import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Roadmap() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Learning Roadmap</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.introSection}>
          <Text style={styles.introTitle}>Your Public Speaking Journey</Text>
          <Text style={styles.introText}>
            Track your progress and preview upcoming features designed to help you master communication skills.
          </Text>
        </View>

        <Card style={styles.roadmapCard}>
          <LinearGradient
            colors={['rgba(89, 86, 233, 0.1)', 'rgba(89, 86, 233, 0.03)']}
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
                
                <View style={styles.featureItem}>
                  <View style={[styles.featureIcon, styles.featureIconActive]}>
                    <MaterialCommunityIcons name="microphone" size={20} color="white" />
                  </View>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>Daily Speaking Challenges</Text>
                    <Text style={styles.featureSub}>
                      Practice speaking with new prompts each day, earn XP and track your progress.
                    </Text>
                  </View>
                </View>
                
                <View style={styles.featureItem}>
                  <View style={[styles.featureIcon, styles.featureIconActive]}>
                    <MaterialCommunityIcons name="account-group" size={20} color="white" />
                  </View>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>Speech Pal Rooms</Text>
                    <Text style={styles.featureSub}>
                      Practice with peers in real-time and give each other feedback on delivery.
                    </Text>
                  </View>
                </View>
                
                <View style={styles.featureItem}>
                  <View style={[styles.featureIcon, styles.featureIconActive]}>
                    <MaterialCommunityIcons name="trophy" size={20} color="white" />
                  </View>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>Achievement System</Text>
                    <Text style={styles.featureSub}>
                      Earn badges and track your speaking streak to stay motivated.
                    </Text>
                  </View>
                </View>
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
                
                <View style={styles.featureItem}>
                  <View style={[styles.featureIcon, styles.featureIconUpcoming]}>
                    <MaterialCommunityIcons name="account-voice" size={20} color="white" />
                  </View>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>AI Audience Simulation</Text>
                    <Text style={styles.featureSub}>
                      Practice to virtual crowds with real-time feedback on delivery, pacing, and clarity.
                    </Text>
                    <View style={styles.comingSoonBadge}>
                      <Text style={styles.comingSoonText}>July 2023</Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.featureItem}>
                  <View style={[styles.featureIcon, styles.featureIconUpcoming]}>
                    <MaterialCommunityIcons name="account-tie" size={20} color="white" />
                  </View>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>Mentor Marketplace</Text>
                    <Text style={styles.featureSub}>
                      Book vetted speaking coaches for 1:1 feedback and personalized growth plans.
                    </Text>
                    <View style={styles.comingSoonBadge}>
                      <Text style={styles.comingSoonText}>August 2023</Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.featureItem}>
                  <View style={[styles.featureIcon, styles.featureIconUpcoming]}>
                    <MaterialCommunityIcons name="video" size={20} color="white" />
                  </View>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>Video Analysis Tools</Text>
                    <Text style={styles.featureSub}>
                      Record your practice speeches and get AI-powered analysis on body language and delivery.
                    </Text>
                    <View style={styles.comingSoonBadge}>
                      <Text style={styles.comingSoonText}>Q4 2023</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
            
            <TouchableOpacity style={styles.requestFeatureButton}>
              <MaterialCommunityIcons name="lightbulb-on" size={16} color={Cicero.textSecondary} />
              <Text style={styles.requestFeatureText}>Have a feature request? Let us know!</Text>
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
  introSection: {
    marginBottom: 20,
  },
  introTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 8,
  },
  introText: {
    fontSize: 16,
    color: Cicero.textSecondary,
    lineHeight: 22,
  },
  roadmapCard: {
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
  currentFeaturesSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  currentIconBg: {
    backgroundColor: 'rgba(80, 200, 120, 0.15)',
  },
  upcomingIconBg: {
    backgroundColor: 'rgba(74, 144, 226, 0.15)',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Cicero.textPrimary,
  },
  timelineContainer: {
    position: 'relative',
    marginLeft: 14,
  },
  timelineLine: {
    position: 'absolute',
    left: 10,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: '#50C878',
  },
  timelineUpcoming: {
    backgroundColor: '#4A90E2',
  },
  featureItem: {
    flexDirection: 'row',
    marginBottom: 20,
    position: 'relative',
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    marginTop: 4,
    zIndex: 1,
  },
  featureIconActive: {
    backgroundColor: '#50C878',
  },
  featureIconUpcoming: {
    backgroundColor: '#4A90E2',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Cicero.textPrimary,
    marginBottom: 4,
  },
  featureSub: {
    fontSize: 14,
    color: Cicero.textSecondary,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginVertical: 20,
  },
  upcomingFeaturesSection: {
    marginBottom: 20,
  },
  comingSoonBadge: {
    backgroundColor: 'rgba(74, 144, 226, 0.1)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  comingSoonText: {
    fontSize: 12,
    color: '#4A90E2',
    fontWeight: '600',
  },
  requestFeatureButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 12,
    gap: 8,
  },
  requestFeatureText: {
    fontSize: 14,
    color: Cicero.textSecondary,
  },
  buttonContainer: {
    marginTop: 20,
    marginBottom: 30,
  },
  button: {
    borderRadius: 14,
    height: 54,
  },
});
