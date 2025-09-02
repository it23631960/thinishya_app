import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Onboarding() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient 
          colors={[Cicero.primary, '#7E78FF']} 
          start={{ x: 0, y: 0 }} 
          end={{ x: 1, y: 1 }} 
          style={styles.heroWrap}
        >
          <View style={styles.heroInner}>
            <View style={styles.logoContainer}>
              <MaterialCommunityIcons name="microphone" size={36} color="white" />
            </View>
            <Text style={styles.title}>Cicero</Text>
            <Text style={styles.subtitle}>Master Public Speaking</Text>
            
            <View style={styles.stepIndicator}>
              <View style={styles.stepDot}>
                <MaterialCommunityIcons name="numeric-1-circle" size={22} color="white" />
              </View>
              <View style={styles.stepLine} />
              <View style={styles.stepDot}>
                <MaterialCommunityIcons name="numeric-2-circle" size={22} color="rgba(255,255,255,0.7)" />
              </View>
              <View style={styles.stepLine} />
              <View style={styles.stepDot}>
                <MaterialCommunityIcons name="numeric-3-circle" size={22} color="rgba(255,255,255,0.7)" />
              </View>
            </View>
          </View>
        </LinearGradient>
        
        <View style={styles.content}>
          <Text style={styles.welcomeTitle}>Welcome to Your Speaking Journey</Text>
          <Text style={styles.blurb}>
            Practice daily, track your progress, and join a community of speakers improving together.
          </Text>
          
          <View style={styles.benefitsContainer}>
            <Card style={styles.benefitCard}>
              <LinearGradient
                colors={['rgba(89, 86, 233, 0.1)', 'rgba(89, 86, 233, 0.03)']}
                style={styles.benefitGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.benefitHeader}>
                  <View style={styles.benefitIconContainer}>
                    <MaterialCommunityIcons name="calendar-check" size={24} color={Cicero.primary} />
                  </View>
                  <Text style={styles.benefitTitle}>Daily Challenges</Text>
                </View>
                <Text style={styles.benefitDescription}>
                  Short, focused speaking exercises designed to build your skills one day at a time.
                </Text>
              </LinearGradient>
            </Card>
            
            <Card style={styles.benefitCard}>
              <LinearGradient
                colors={['rgba(89, 86, 233, 0.1)', 'rgba(89, 86, 233, 0.03)']}
                style={styles.benefitGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.benefitHeader}>
                  <View style={styles.benefitIconContainer}>
                    <MaterialCommunityIcons name="account-group" size={24} color={Cicero.primary} />
                  </View>
                  <Text style={styles.benefitTitle}>Practice Rooms</Text>
                </View>
                <Text style={styles.benefitDescription}>
                  Join video rooms with peers to practice presentations and receive feedback.
                </Text>
              </LinearGradient>
            </Card>
            
            <Card style={styles.benefitCard}>
              <LinearGradient
                colors={['rgba(89, 86, 233, 0.1)', 'rgba(89, 86, 233, 0.03)']}
                style={styles.benefitGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.benefitHeader}>
                  <View style={styles.benefitIconContainer}>
                    <MaterialCommunityIcons name="chart-line" size={24} color={Cicero.primary} />
                  </View>
                  <Text style={styles.benefitTitle}>Track Progress</Text>
                </View>
                <Text style={styles.benefitDescription}>
                  Visualize your improvement with XP, levels, and achievement badges.
                </Text>
              </LinearGradient>
            </Card>
          </View>
          
          <View style={styles.actionButtons}>
            <Link href={"/login" as any} asChild>
              <BrandButton 
                title="Get Started" 
                icon={<MaterialCommunityIcons name="arrow-right" size={20} color="white" />}
                style={styles.primaryButton}
              />
            </Link>
            <Link href={"/room" as any} asChild>
              <BrandButton 
                title="Try a Practice Room" 
                variant="secondary" 
                icon={<MaterialCommunityIcons name="account-group" size={20} color={Cicero.primary} />}
              />
            </Link>
          </View>
          
          <View style={styles.testimonialContainer}>
            <View style={styles.quoteIconContainer}>
              <MaterialCommunityIcons name="format-quote-open" size={24} color={Cicero.primary} />
            </View>
            <Text style={styles.testimonialText}>
              "Just one minute of daily practice has transformed my confidence when speaking in meetings."
            </Text>
            <Text style={styles.testimonialAuthor}>— Jane D., Product Manager</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Cicero.background 
  },
  heroWrap: { 
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingVertical: 50, 
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 8,
  },
  heroInner: { 
    alignItems: 'center',
    width: '100%',
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: { 
    fontSize: 42, 
    fontWeight: '700', 
    color: 'white', 
    marginTop: 8, 
  },
  subtitle: { 
    fontSize: 18, 
    color: 'white', 
    opacity: 0.9, 
    marginTop: 8, 
    textAlign: 'center', 
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
  },
  stepDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLine: {
    width: 24,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  content: { 
    padding: 24,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Cicero.textPrimary,
    marginBottom: 12,
    textAlign: 'center',
  },
  blurb: { 
    color: Cicero.textSecondary, 
    textAlign: 'center', 
    fontSize: 16,
    lineHeight: 24,
  },
  benefitsContainer: {
    marginTop: 24,
    gap: 16,
  },
  benefitCard: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: Cicero.primary,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
  benefitGradient: {
    padding: 16,
  },
  benefitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  benefitIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(89, 86, 233, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  benefitTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Cicero.textPrimary,
  },
  benefitDescription: {
    fontSize: 14,
    color: Cicero.textSecondary,
    lineHeight: 20,
    marginLeft: 58,
  },
  actionButtons: {
    marginTop: 30,
    gap: 12,
  },
  primaryButton: {
    height: 56,
    borderRadius: 14,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  testimonialContainer: {
    marginTop: 30,
    marginBottom: 20,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 16,
    alignItems: 'center',
  },
  quoteIconContainer: {
    marginBottom: 8,
  },
  testimonialText: {
    fontSize: 15,
    color: Cicero.textPrimary,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 22,
  },
  testimonialAuthor: {
    marginTop: 12,
    fontSize: 14,
    color: Cicero.textSecondary,
    fontWeight: '500',
  },
});
