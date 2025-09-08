import BrandButton from '@/components/ui/BrandButton';
import Card from '@/components/ui/Card';
import { Cicero } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Login() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login'|'register'>('login');
  const [email, setEmail] = useState('demo@cicero.app');
  const [password, setPassword] = useState('demo1234');
  const [name, setName] = useState('Demo');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    try {
      setLoading(true);
      console.log('Submitting login/register:', { mode, email, password, name });
      if (mode === 'login') {
        await login(email, password);
        console.log('Login success');
      } else {
        await register(email, password, name);
        console.log('Register success');
      }
      router.replace('/');
    } catch (e: any) {
      console.log('Login/Register error:', e);
      Alert.alert('Error', e.message || 'Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['rgba(126, 120, 255, 0.08)', 'rgba(126, 120, 255, 0.02)', 'transparent']}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.push("/onboarding")}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.topContent}>
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={[Cicero.primary, '#7E78FF', '#9B59B6']}
            style={styles.logoGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <MaterialCommunityIcons name="account-check" size={38} color="white" />
            <View style={styles.logoPulse} />
          </LinearGradient>
        </View>
        <Text style={styles.title}>{mode === 'login' ? 'Welcome back' : 'Join the learning journey'}</Text>
        <Text style={styles.subtitle}>
          {mode === 'login' 
            ? 'Log in to continue your speaking practice' 
            : 'Create an account to start improving your skills'}
        </Text>
        <View style={styles.decorativeElements}>
          <View style={[styles.floatingDot, { top: 20, right: 30 }]} />
          <View style={[styles.floatingDot, { bottom: 40, left: 20, opacity: 0.3 }]} />
        </View>
      </View>

      <Card style={styles.formCard}>
        <LinearGradient
          colors={['rgba(255, 255, 255, 0.95)', 'rgba(255, 255, 255, 0.85)']}
          style={styles.cardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.formHeader}>
            <MaterialCommunityIcons 
              name={mode === 'login' ? 'login-variant' : 'account-plus-outline'} 
              size={28} 
              color={Cicero.primary} 
            />
            <Text style={styles.formTitle}>
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </Text>
          </View>

          {mode === 'register' && (
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <View style={styles.inputIconBg}>
                  <MaterialCommunityIcons name="account" size={20} color={Cicero.primary} />
                </View>
                <TextInput 
                  placeholder="Your Full Name" 
                  value={name} 
                  onChangeText={setName} 
                  style={styles.input} 
                  placeholderTextColor={Cicero.textSecondary} 
                />
              </View>
            </View>
          )}
          
          <View style={styles.inputWrapper}>
            <View style={styles.inputContainer}>
              <View style={styles.inputIconBg}>
                <MaterialCommunityIcons name="email-outline" size={20} color={Cicero.primary} />
              </View>
              <TextInput 
                placeholder="Email Address" 
                keyboardType="email-address" 
                value={email} 
                onChangeText={setEmail} 
                style={styles.input} 
                placeholderTextColor={Cicero.textSecondary} 
                autoCapitalize="none"
              />
            </View>
          </View>
          
          <View style={styles.inputWrapper}>
            <View style={styles.inputContainer}>
              <View style={styles.inputIconBg}>
                <MaterialCommunityIcons name="lock-outline" size={20} color={Cicero.primary} />
              </View>
              <TextInput 
                placeholder="Password" 
                secureTextEntry 
                value={password} 
                onChangeText={setPassword} 
                style={styles.input} 
                placeholderTextColor={Cicero.textSecondary} 
              />
            </View>
          </View>
          
          <BrandButton 
            title={loading ? 'Please wait…' : (mode === 'login' ? 'Sign In' : 'Create Account')} 
            onPress={submit} 
            disabled={loading} 
            icon={<MaterialCommunityIcons name={mode === 'login' ? "login" : "account-plus"} size={20} color="white" />}
            style={styles.submitButton}
          />
          
          {mode === 'login' && (
            <TouchableOpacity style={styles.forgotPassword} activeOpacity={0.7}>
              <MaterialCommunityIcons name="help-circle-outline" size={16} color={Cicero.primary} />
              <Text style={styles.forgotPasswordText}>Forgot your password?</Text>
            </TouchableOpacity>
          )}
        </LinearGradient>
      </Card>

      <View style={styles.switchModeContainer}>
        <Text style={styles.switchModeText}>
          {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
        </Text>
        <TouchableOpacity onPress={() => setMode(mode === 'login' ? 'register' : 'login')}>
          <Text style={styles.switchModeButton}>
            {mode === 'login' ? 'Sign up' : 'Log in'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.demoNotice}>
        <MaterialCommunityIcons name="information" size={16} color={Cicero.textSecondary} />
        <Text style={styles.demoText}>Demo credentials are pre-filled for your convenience</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Cicero.background, 
    position: 'relative',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
    zIndex: -1,
  },
  headerContainer: {
    marginBottom: 16,
    padding: 24,
    paddingBottom: 0,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  topContent: {
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 24,
    position: 'relative',
  },
  logoContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 10,
    position: 'relative',
  },
  logoGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  logoPulse: {
    position: 'absolute',
    width: '120%',
    height: '120%',
    borderRadius: 54,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  decorativeElements: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  floatingDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Cicero.primary,
    opacity: 0.6,
  },
  title: { 
    fontSize: 30, 
    fontWeight: '800', 
    color: Cicero.textPrimary, 
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 17,
    color: Cicero.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 24,
    fontWeight: '500',
  },
  formCard: {
    borderRadius: 24,
    overflow: 'hidden',
    marginHorizontal: 24,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  cardGradient: {
    padding: 28,
    gap: 20,
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    gap: 12,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Cicero.textPrimary,
    letterSpacing: -0.3,
  },
  inputWrapper: {
    marginBottom: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#F0F4F8',
    paddingHorizontal: 4,
    paddingVertical: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  inputIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(89, 86, 233, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: { 
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: Cicero.textPrimary,
    fontWeight: '500',
  },
  submitButton: {
    height: 58,
    borderRadius: 18,
    marginTop: 12,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 6,
  },
  forgotPassword: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 6,
  },
  forgotPasswordText: {
    color: Cicero.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  switchModeContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    marginTop: 32,
    marginBottom: 20,
    paddingHorizontal: 24,
  },
  switchModeText: { 
    color: Cicero.textSecondary,
    fontSize: 16,
    fontWeight: '500',
  },
  switchModeButton: {
    color: Cicero.primary, 
    fontWeight: '700',
    fontSize: 16,
  },
  demoNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 24,
    paddingHorizontal: 24,
    opacity: 0.8,
    backgroundColor: 'rgba(126, 120, 255, 0.08)',
    marginHorizontal: 24,
    padding: 16,
    borderRadius: 16,
  },
  demoText: {
    color: Cicero.textSecondary,
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
});
