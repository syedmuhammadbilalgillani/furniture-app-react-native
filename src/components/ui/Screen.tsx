import { PropsWithChildren } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cn } from '@/utils/cn';

type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
  className?: string;
  contentClassName?: string;
  refreshing?: boolean;
  onRefresh?: () => void;
}>;

export function Screen({ children, scroll = true, className, contentClassName, refreshing = false, onRefresh }: ScreenProps) {
  const containerClass = cn('flex-1 bg-walnut-50 dark:bg-charcoal', className);
  if (!scroll) {
    return (
      <SafeAreaView className={containerClass}>
        <View className={cn('flex-1 px-5', contentClassName)}>{children}</View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className={containerClass}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName={cn('px-5 pb-10', contentClassName)}
        refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} /> : undefined}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
