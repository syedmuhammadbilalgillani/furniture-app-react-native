import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { QueryClient, QueryClientProvider, focusManager, onlineManager } from '@tanstack/react-query';
import NetInfo from '@react-native-community/netinfo';
import { AppState, AppStateStatus, Platform, View, Text } from 'react-native';
import { PropsWithChildren, useEffect, useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { useThemeMode } from '@/hooks/useThemeMode';

function onAppStateChange(status: AppStateStatus) {
  if (Platform.OS !== 'web') {
    focusManager.setFocused(status === 'active');
  }
}

function OfflineBanner() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;
  return (
    <View className="absolute left-4 right-4 top-14 z-50 rounded-2xl bg-walnut-900 px-4 py-3 shadow-lg">
      <Text className="text-center font-medium text-white">You are offline. Cached content is available.</Text>
    </View>
  );
}

export function AppProviders({ children }: PropsWithChildren) {
  const queryClient = useMemo(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 2,
            refetchOnReconnect: true,
            refetchOnWindowFocus: false,
          },
        },
      }),
    [],
  );
  const { isDark } = useThemeMode();

  useEffect(() => {
    onlineManager.setEventListener((setOnline) => {
      return NetInfo.addEventListener((state) => {
        setOnline(Boolean(state.isConnected && state.isInternetReachable !== false));
      });
    });

    const subscription = AppState.addEventListener('change', onAppStateChange);
    return () => subscription.remove();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <BottomSheetModalProvider>
        <View className={isDark ? 'dark flex-1 bg-charcoal' : 'flex-1 bg-walnut-50'}>
          <StatusBar style={isDark ? 'light' : 'dark'} />
          {children}
          <OfflineBanner />
        </View>
      </BottomSheetModalProvider>
    </QueryClientProvider>
  );
}
