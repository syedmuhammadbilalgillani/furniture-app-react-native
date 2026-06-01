import { Text, View } from 'react-native';
import { cn } from '@/utils/cn';

type BadgeProps = {
  label: string;
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'gold';
};

const classes = {
  neutral: 'bg-walnut-100 text-walnut-700',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-amber-100 text-amber-800',
  danger: 'bg-red-100 text-red-800',
  gold: 'bg-yellow-100 text-yellow-800',
};

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  return (
    <View className="self-start rounded-full px-3 py-1">
      <Text className={cn('rounded-full px-3 py-1 font-bold text-xs', classes[tone])}>{label}</Text>
    </View>
  );
}
