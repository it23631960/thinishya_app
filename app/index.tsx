import { useAuth } from '@/contexts/AuthContext';
import { Redirect } from 'expo-router';

export default function Index() {
  const { token, loading } = useAuth();
  if (loading) return null;
  return <Redirect href={(token ? '/(tabs)' : '/onboarding') as any} />;
}
