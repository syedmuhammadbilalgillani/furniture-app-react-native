import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useOrders } from '@/api/queries';
import { Badge, EmptyState, ErrorState, Screen, SectionHeader } from '@/components/ui';
import { formatCurrency } from '@/utils/currency';

export default function OrdersScreen() {
  const orders = useOrders();
  const data = orders.data ?? [];

  return (
    <Screen refreshing={orders.isRefetching} onRefresh={orders.refetch}>
      <SectionHeader title="Orders" />
      {orders.isError ? <ErrorState onRetry={orders.refetch} /> : null}
      {!orders.isLoading && data.length === 0 ? <EmptyState title="No orders" message="Your purchased and custom furniture orders will appear here." /> : null}
      <View className="gap-4">
        {data.map((order) => (
          <Pressable key={order.id} onPress={() => router.push(`/orders/${order.id}`)} className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
            <View className="flex-row items-start justify-between">
              <View>
                <Text className="font-heading text-2xl text-ink dark:text-white">{order.orderNo}</Text>
                <Text className="mt-1 font-sans text-sm text-walnut-500 dark:text-walnut-100">{order.productName}</Text>
              </View>
              <Badge label={order.status} tone="gold" />
            </View>
            <View className="mt-5 flex-row justify-between">
              <Text className="font-bold text-base text-ink dark:text-white">{formatCurrency(order.amount)}</Text>
              <Text className="font-sans text-sm text-walnut-500 dark:text-walnut-100">Placed {order.placedAt}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
