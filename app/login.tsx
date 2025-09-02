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
      if (mode === 'login') await login(email, password); else await register(email, password, name);
      router.replace('/');
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.push("/onboarding")}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={Cicero.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.topContent}>
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={[Cicero.primary, '#7E78FF']}
            style={styles.logoGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <MaterialCommunityIcons name="account-check" size={36} color="white" />
          </LinearGradient>
        </View>
        <Text style={styles.title}>{mode === 'login' ? 'Welcome back' : 'Join the learning journey'}</Text>
        <Text style={styles.subtitle}>
          {mode === 'login' 
            ? 'Log in to continue your speaking practice' 
            : 'Create an account to start improving your skills'}
        </Text>
      </View>

      <Card style={styles.formCard}>
        <LinearGradient
          colors={['rgba(89, 86, 233, 0.05)', 'rgba(255, 255, 255, 0.05)']}
          style={styles.cardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {mode === 'register' && (
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="account" size={22} color={Cicero.textSecondary} style={styles.inputIcon} />
              <TextInput 
                placeholder="Your Name" 
                value={name} 
                onChangeText={setName} 
                style={styles.input} 
                placeholderTextColor={Cicero.textSecondary} 
              />
            </View>
          )}
          
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="email" size={22} color={Cicero.textSecondary} style={styles.inputIcon} />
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
          
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="lock" size={22} color={Cicero.textSecondary} style={styles.inputIcon} />
            <TextInput 
              placeholder="Password" 
              secureTextEntry 
              value={password} 
              onChangeText={setPassword} 
              style={styles.input} 
              placeholderTextColor={Cicero.textSecondary} 
            />
          </View>
          
          <BrandButton 
            title={loading ? 'Please wait…' : (mode === 'login' ? 'Login' : 'Create Account')} 
            onPress={submit} 
            disabled={loading} 
            icon={<MaterialCommunityIcons name={mode === 'login' ? "login" : "account-plus"} size={20} color="white" />}
            style={styles.submitButton}
          />
          
          {mode === 'login' && (
            <TouchableOpacity style={styles.forgotPassword}>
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
    padding: 24, 
  },
  headerContainer: {
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  topContent: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 8,
  },
  logoGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { 
    fontSize: 28, 
    fontWeight: '700', 
    color: Cicero.textPrimary, 
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: Cicero.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  formCard: {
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
    gap: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: { 
    flex: 1,
    padding: 14,
  },
  submitButton: {
    height: 54,
    borderRadius: 14,
    marginTop: 8,
    shadowColor: Cicero.primary,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: 16,
  },
  forgotPasswordText: {
    color: Cicero.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  switchModeContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    marginTop: 24,
    marginBottom: 16,
  },
  switchModeText: { 
    color: Cicero.textSecondary,
    fontSize: 15,
  },
  switchModeButton: {
    color: Cicero.primary, 
    fontWeight: '700',
    fontSize: 15,
  },
  demoNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    opacity: 0.7,
  },
  demoText: {
    color: Cicero.textSecondary,
    marginLeft: 6,
    fontSize: 13,
  },
});
