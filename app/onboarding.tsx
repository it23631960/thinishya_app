import BrandButton from '@/components/ui/BrandButton';
import { Cicero } from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function Onboarding() {
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={[Cicero.primary, '#5BB9FF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroWrap}>
        <View style={styles.heroInner}>
          <Image source={require('../assets/images/react-logo.png')} style={{ width: 96, height: 96 }} />
          <Text style={styles.title}>Cicero</Text>
          <Text style={styles.subtitle}>Practice. Improve. Shine.</Text>
        </View>
      </LinearGradient>
      <View style={styles.content}>
        <Text style={styles.blurb}>Daily coaching challenges, friendly breakout rooms, and a simple way to track your progress.</Text>
        <View style={{ gap: 12, marginTop: 16 }}>
          <Link href={"/login" as any} asChild>
            <BrandButton title="Continue with Email" />
          </Link>
          <Link href={"/room" as any} asChild>
            <BrandButton title="Try a Room (Guest)" variant="ghost" />
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Cicero.background },
  heroWrap: { margin: 24, borderRadius: 20, paddingVertical: 40, alignItems: 'center' },
  heroInner: { alignItems: 'center' },
  title: { fontSize: 40, fontWeight: '700', color: 'white', marginTop: 16, fontFamily: 'Poppins_700Bold' },
  subtitle: { fontSize: 16, color: 'white', opacity: 0.9, marginTop: 8, textAlign: 'center', fontFamily: 'Poppins_400Regular' },
  content: { paddingHorizontal: 24 },
  blurb: { color: Cicero.textSecondary, textAlign: 'center', fontFamily: 'Poppins_400Regular', fontSize: 16 },
});
