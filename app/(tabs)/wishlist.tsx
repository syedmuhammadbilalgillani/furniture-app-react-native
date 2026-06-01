import { router } from 'expo-router';
import { View } from 'react-native';
import { products } from '@/api/mock';
import { EmptyState, ProductCard, Screen, SectionHeader } from '@/components/ui';
import { routes } from '@/constants/routes';
import { useWishlistStore } from '@/store/wishlist.store';

export default function WishlistScreen() {
  const ids = useWishlistStore((state) => state.productIds);
  const savedProducts = products.filter((product) => ids.includes(product.id));

  return (
    <Screen>
      <SectionHeader title="Wishlist" />
      {savedProducts.length === 0 ? (
        <EmptyState title="No saved products" message="Save products to compare, share or request a quotation later." action="Browse Products" onAction={() => router.push(routes.products)} />
      ) : (
        <View className="flex-row flex-wrap gap-4">
          {savedProducts.map((product) => <ProductCard key={product.id} product={product} className="w-[47%]" />)}
        </View>
      )}
    </Screen>
  );
}
