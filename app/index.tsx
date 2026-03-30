import { Redirect } from 'expo-router';
import LoadingScreen from '../components/LoadingScreen';
import { useAuth } from '../contexts/AuthContext';

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;
  if (user) return <Redirect href="/(tabs)" />;
  return <Redirect href="/login" />;
}