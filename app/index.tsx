import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { useAuthStore } from '@/store/auth.store';
import { routes } from '@/constants/routes';

export default function SplashRoute() {
  const hasOnboarded = useAuthStore((state) => state.hasOnboarded);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!hasOnboarded) router.replace(routes.onboarding);
      else if (!isAuthenticated) router.replace(routes.login);
      else router.replace(routes.home);
    }, 1200);
    return () => clearTimeout(timeout);
  }, [hasOnboarded, isAuthenticated]);

  return (
    <LinearGradient colors={['#2B1D16', '#4B2E1E']} className="flex-1 items-center justify-center">
      <Animated.View entering={ZoomIn.duration(700)} className="h-28 w-28 items-center justify-center rounded-full border border-gold bg-white/10">
        <Text className="font-heading text-5xl text-gold">L</Text>
      </Animated.View>
      <Animated.Text entering={FadeIn.delay(300)} className="mt-6 font-heading text-4xl text-white">
        LuxeCraft
      </Animated.Text>
      <Animated.Text entering={FadeIn.delay(450)} className="mt-2 font-sans text-sm tracking-[4px] text-beige">
        FURNITURE MADE PERSONAL
      </Animated.Text>
    </LinearGradient>
  );
}
