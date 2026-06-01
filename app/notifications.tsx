import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Screen, SectionHeader } from '@/components/ui';

const notifications = [
  { title: 'Quote updated', message: 'Your custom sofa quote is pending factory approval.', time: '2h ago' },
  { title: 'Order manufacturing', message: 'Your bed order has moved to manufacturing.', time: '1d ago' },
  { title: 'New arrivals', message: 'Explore new walnut office collections.', time: '3d ago' },
];

export default function NotificationsScreen() {
  return (
    <Screen>
      <Pressable onPress={() => router.back()} className="mb-4 h-11 w-11 items-center justify-center rounded-full bg-white dark:bg-neutral-900"><Text className="text-xl">‹</Text></Pressable>
      <SectionHeader title="Notifications" />
      <View className="gap-4">
        {notifications.map((item) => (
          <View key={item.title} className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
            <Text className="font-heading text-2xl text-ink dark:text-white">{item.title}</Text>
            <Text className="mt-2 font-sans text-sm leading-6 text-walnut-500 dark:text-walnut-100">{item.message}</Text>
            <Text className="mt-3 font-bold text-xs text-gold">{item.time}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}
