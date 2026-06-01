import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import type { Product } from '@/types';
import { formatCurrency } from '@/utils/currency';
import { useWishlistStore } from '@/store/wishlist.store';
import { cn } from '@/utils/cn';

type ProductCardProps = {
  product: Product;
  compact?: boolean;
  className?: string;
};

export function ProductCard({ product, compact, className }: ProductCardProps) {
  const toggle = useWishlistStore((state) => state.toggle);
  const isSaved = useWishlistStore((state) => state.isSaved(product.id));

  return (
    <Pressable
      onPress={() => router.push(`/product/${product.id}`)}
      className={cn('overflow-hidden rounded-3xl bg-white shadow-sm dark:bg-neutral-900', compact ? 'w-44' : 'flex-1', className)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${product.name}`}
    >
      <View>
        <Image source={{ uri: product.images[0] }} className={compact ? 'h-36 w-full' : 'h-48 w-full'} contentFit="cover" transition={250} />
        <Pressable
          onPress={(event) => {
            event.stopPropagation();
            toggle(product.id);
          }}
          className="absolute right-3 top-3 h-10 w-10 items-center justify-center rounded-full bg-white/90"
          accessibilityRole="button"
          accessibilityLabel={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Text className="text-lg">{isSaved ? '♥' : '♡'}</Text>
        </Pressable>
      </View>
      <View className="p-4">
        <Text numberOfLines={1} className="font-bold text-base text-ink dark:text-white">{product.name}</Text>
        <Text numberOfLines={1} className="mt-1 font-sans text-xs text-walnut-500 dark:text-walnut-100">
          {product.material} · {product.dimensions}
        </Text>
        <View className="mt-3 flex-row items-center justify-between">
          <Text className="font-heading text-xl text-walnut-900 dark:text-white">{formatCurrency(product.price)}</Text>
          <Text className="font-medium text-xs text-gold">★ {product.rating}</Text>
        </View>
      </View>
    </Pressable>
  );
}
