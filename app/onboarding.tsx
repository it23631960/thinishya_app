import { Cicero } from '@/constants/Colors';
import { Link } from 'expo-router';
import { Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function Onboarding() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <Image source={require('../assets/images/react-logo.png')} style={{ width: 96, height: 96 }} />
  <Text style={styles.title}>Cicero</Text>
        <Text style={styles.subtitle}>Public Speech Coaching App</Text>
      </View>
      <View style={styles.cta}>
  <Link href={"/login" as any} style={styles.button}>Get Started</Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Cicero.background, padding: 24, justifyContent: 'space-between' },
  hero: { alignItems: 'center', marginTop: 40 },
  title: { fontSize: 40, fontWeight: '700', color: Cicero.textPrimary, marginTop: 16, fontFamily: 'Poppins_700Bold' },
  subtitle: { fontSize: 16, color: Cicero.textSecondary, marginTop: 8, textAlign: 'center', fontFamily: 'Poppins_400Regular' },
  cta: { },
  button: { backgroundColor: Cicero.primary, color: 'white', paddingVertical: 16, borderRadius: 14, textAlign: 'center', fontSize: 18, fontFamily: 'Poppins_400Regular' }
});
