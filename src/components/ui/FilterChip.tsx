import { Pressable, Text } from 'react-native';
import { cn } from '@/utils/cn';

type FilterChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export function FilterChip({ label, selected, onPress }: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={cn('mr-2 rounded-full border px-4 py-2', selected ? 'border-walnut-900 bg-walnut-900' : 'border-walnut-100 bg-white dark:bg-neutral-900')}
    >
      <Text className={cn('font-bold text-sm', selected ? 'text-white' : 'text-walnut-700 dark:text-white')}>{label}</Text>
    </Pressable>
  );
}
