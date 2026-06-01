import { Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';

type ErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};

export function ErrorState({ message = 'Something went wrong.', onRetry }: ErrorStateProps) {
  return (
    <View className="items-center justify-center rounded-3xl bg-white p-8 dark:bg-neutral-900">
      <Text className="text-4xl">!</Text>
      <Text className="mt-4 text-center font-heading text-2xl text-ink dark:text-white">Unable to load</Text>
      <Text className="mt-2 text-center font-sans text-sm text-walnut-500 dark:text-walnut-100">{message}</Text>
      {onRetry ? <Button title="Try again" onPress={onRetry} className="mt-6" /> : null}
    </View>
  );
}
