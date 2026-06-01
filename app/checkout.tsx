import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { products } from '@/api/mock';
import { Button, EmptyState, Screen, SectionHeader } from '@/components/ui';
import { routes } from '@/constants/routes';
import { useCartStore } from '@/store/cart.store';
import { formatCurrency } from '@/utils/currency';

export default function CheckoutScreen() {
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const cartProducts = items.map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) })).filter((item) => item.product);
  const total = cartProducts.reduce((sum, item) => sum + (item.product?.price ?? 0) * item.quantity, 0);

  return (
    <Screen>
      <Pressable onPress={() => router.back()} className="mb-4 h-11 w-11 items-center justify-center rounded-full bg-white dark:bg-neutral-900"><Text className="text-xl">‹</Text></Pressable>
      <SectionHeader title="Checkout" />
      {cartProducts.length === 0 ? <EmptyState title="Cart is empty" action="Shop Products" onAction={() => router.push(routes.products)} /> : null}
      <View className="gap-4">
        {cartProducts.map((item) => (
          <View key={item.productId} className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
            <Text className="font-heading text-2xl text-ink dark:text-white">{item.product?.name}</Text>
            <Text className="mt-2 font-sans text-sm text-walnut-500 dark:text-walnut-100">Qty {item.quantity}</Text>
            <Text className="mt-4 font-bold text-base text-ink dark:text-white">{formatCurrency((item.product?.price ?? 0) * item.quantity)}</Text>
          </View>
        ))}
      </View>
      {cartProducts.length > 0 ? <View className="mt-6 rounded-3xl bg-white p-5 dark:bg-neutral-900"><Text className="font-heading text-3xl text-ink dark:text-white">Total {formatCurrency(total)}</Text><Button title="Place Order" className="mt-5" onPress={clear} /></View> : null}
    </Screen>
  );
}
