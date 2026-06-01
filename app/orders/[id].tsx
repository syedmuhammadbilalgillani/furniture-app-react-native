import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useOrder } from '@/api/queries';
import { Badge, Button, ErrorState, LoadingSkeleton, Screen, SectionHeader, Timeline } from '@/components/ui';
import { formatCurrency } from '@/utils/currency';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useOrder(id);

  if (order.isLoading) return <Screen><LoadingSkeleton className="h-72" /></Screen>;
  if (order.isError || !order.data) return <Screen><ErrorState onRetry={order.refetch} /></Screen>;

  const item = order.data;

  return (
    <Screen>
      <Pressable onPress={() => router.back()} className="mb-4 h-11 w-11 items-center justify-center rounded-full bg-white dark:bg-neutral-900">
        <Text className="text-xl">‹</Text>
      </Pressable>
      <View className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
        <View className="flex-row items-start justify-between">
          <View>
            <Text className="font-heading text-4xl text-ink dark:text-white">{item.orderNo}</Text>
            <Text className="mt-2 font-sans text-sm text-walnut-500 dark:text-walnut-100">{item.productName}</Text>
          </View>
          <Badge label={item.status} tone="gold" />
        </View>
        <Text className="mt-5 font-heading text-3xl text-walnut-900 dark:text-white">{formatCurrency(item.amount)}</Text>
        <Text className="mt-3 font-sans text-sm leading-6 text-walnut-500 dark:text-walnut-100">Delivery: {item.deliveryAddress}</Text>
      </View>

      <SectionHeader title="Manufacturing Timeline" />
      <Timeline items={item.timeline} />

      <SectionHeader title="Payment Details" />
      <View className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
        <Text className="font-bold text-base text-ink dark:text-white">Deposit paid · Balance due before delivery</Text>
        <Text className="mt-2 font-sans text-sm text-walnut-500 dark:text-walnut-100">Payment confirmation and final invoice will be available after quality check.</Text>
      </View>
      <Button title="Contact Consultant" className="mt-6" onPress={() => {}} />
    </Screen>
  );
}
