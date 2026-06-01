import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useProduct, useRelatedProducts } from '@/api/queries';
import { Button, Carousel, ErrorState, LoadingSkeleton, ProductCard, Screen, SectionHeader } from '@/components/ui';
import { useCartStore } from '@/store/cart.store';
import { useWishlistStore } from '@/store/wishlist.store';
import { formatCurrency } from '@/utils/currency';

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = useProduct(id);
  const related = useRelatedProducts(id);
  const add = useCartStore((state) => state.add);
  const toggle = useWishlistStore((state) => state.toggle);
  const isSaved = useWishlistStore((state) => state.isSaved(id));

  if (product.isLoading) {
    return <Screen><LoadingSkeleton className="h-96" /><LoadingSkeleton className="mt-6 h-40" /></Screen>;
  }

  if (product.isError || !product.data) {
    return <Screen><ErrorState onRetry={product.refetch} /></Screen>;
  }

  const item = product.data;

  return (
    <View className="flex-1 bg-walnut-50 dark:bg-charcoal">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          <Carousel images={item.images} height={390} />
          <Pressable onPress={() => router.back()} className="absolute left-5 top-14 h-11 w-11 items-center justify-center rounded-full bg-white/90">
            <Text className="text-xl">‹</Text>
          </Pressable>
        </View>
        <View className="-mt-7 rounded-t-[32px] bg-walnut-50 px-5 pb-32 pt-7 dark:bg-charcoal">
          <View className="flex-row items-start justify-between">
            <View className="flex-1 pr-3">
              <Text className="font-heading text-4xl leading-tight text-ink dark:text-white">{item.name}</Text>
              <Text className="mt-2 font-medium text-gold">★ {item.rating} · {item.reviewsCount} reviews</Text>
            </View>
            <Pressable onPress={() => toggle(item.id)} className="h-12 w-12 items-center justify-center rounded-full bg-white dark:bg-neutral-900">
              <Text className="text-xl">{isSaved ? '♥' : '♡'}</Text>
            </Pressable>
          </View>
          <Text className="mt-5 font-heading text-3xl text-walnut-900 dark:text-white">{formatCurrency(item.price)}</Text>
          <Text className="mt-4 font-sans text-base leading-7 text-walnut-500 dark:text-walnut-100">{item.description}</Text>

          <SectionHeader title="Overview" />
          <View className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
            {[
              ['Material', item.material],
              ['Dimensions', item.dimensions],
              ['Warranty', item.warranty],
              ['Category', item.category],
            ].map(([label, value]) => (
              <View key={label} className="mb-4 flex-row justify-between border-b border-walnut-100 pb-4 last:mb-0 last:border-b-0 last:pb-0">
                <Text className="font-sans text-sm text-walnut-500 dark:text-walnut-100">{label}</Text>
                <Text className="max-w-[55%] text-right font-bold text-sm text-ink dark:text-white">{value}</Text>
              </View>
            ))}
          </View>

          <SectionHeader title="Reviews" />
          <View className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
            <Text className="font-bold text-base text-ink dark:text-white">Excellent craftsmanship</Text>
            <Text className="mt-2 font-sans text-sm leading-6 text-walnut-500 dark:text-walnut-100">Premium finishing, on-time delivery and very helpful showroom consultant.</Text>
          </View>

          <SectionHeader title="Related Products" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {(related.data ?? []).map((relatedProduct) => <ProductCard key={relatedProduct.id} product={relatedProduct} compact className="mr-4" />)}
          </ScrollView>
        </View>
      </ScrollView>
      <View className="absolute bottom-0 left-0 right-0 flex-row gap-3 border-t border-walnut-100 bg-surface px-5 py-5 dark:border-neutral-800 dark:bg-neutral-950">
        <Button title="Request Quote" variant="ghost" onPress={() => router.push('/custom-order')} className="flex-1" fullWidth={false} />
        <Button title="Add to Cart" onPress={() => add(item.id)} className="flex-1" fullWidth={false} />
      </View>
    </View>
  );
}
