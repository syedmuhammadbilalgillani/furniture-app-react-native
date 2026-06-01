import { Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';

type EmptyStateProps = {
  title: string;
  message?: string;
  action?: string;
  onAction?: () => void;
};

export function EmptyState({ title, message, action, onAction }: EmptyStateProps) {
  return (
    <View className="items-center justify-center rounded-3xl bg-white p-8 dark:bg-neutral-900">
      <Text className="text-4xl">◇</Text>
      <Text className="mt-4 text-center font-heading text-2xl text-ink dark:text-white">{title}</Text>
      {message ? <Text className="mt-2 text-center font-sans text-sm text-walnut-500 dark:text-walnut-100">{message}</Text> : null}
      {action ? <Button title={action} onPress={onAction} className="mt-6" /> : null}
    </View>
  );
}
