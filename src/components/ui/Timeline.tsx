import { Text, View } from 'react-native';

type TimelineProps = {
  items: Array<{ label: string; date?: string; completed: boolean }>;
};

export function Timeline({ items }: TimelineProps) {
  return (
    <View className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
      {items.map((item, index) => (
        <View key={item.label} className="flex-row">
          <View className="items-center">
            <View className={item.completed ? 'h-4 w-4 rounded-full bg-gold' : 'h-4 w-4 rounded-full bg-walnut-100'} />
            {index < items.length - 1 ? <View className="h-12 w-px bg-walnut-100" /> : null}
          </View>
          <View className="ml-4 pb-6">
            <Text className="font-bold text-base text-ink dark:text-white">{item.label}</Text>
            <Text className="mt-1 font-sans text-xs text-walnut-500 dark:text-walnut-100">{item.date ?? 'Upcoming'}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}
