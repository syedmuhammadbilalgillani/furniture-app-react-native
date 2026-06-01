import { FlashList } from '@shopify/flash-list';
import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useProducts } from '@/api/queries';
import { colorsList, materials } from '@/constants/categories';
import { EmptyState, ErrorState, FilterChip, ProductCard, Screen, SearchBar } from '@/components/ui';
import { useDebounce } from '@/hooks/useDebounce';
import type { ProductFilter } from '@/types';

export default function ProductsScreen() {
  const params = useLocalSearchParams<{ category?: string }>();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | undefined>(params.category);
  const [material, setMaterial] = useState<string | undefined>();
  const [color, setColor] = useState<string | undefined>();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const debouncedSearch = useDebounce(search);

  const filter: ProductFilter = useMemo(() => ({ search: debouncedSearch, category, material, color, sort: 'featured' }), [debouncedSearch, category, material, color]);
  const products = useProducts(filter);
  const data = products.data?.data ?? [];

  return (
    <Screen scroll={false} contentClassName="px-0">
      <View className="px-5 pt-3">
        <Text className="font-heading text-4xl text-ink dark:text-white">Discover</Text>
        <SearchBar value={search} onChangeText={setSearch} className="mt-4" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4">
          <FilterChip label="All" selected={!category} onPress={() => setCategory(undefined)} />
          {['Sofas', 'Beds', 'Dining', 'Office', 'Wardrobes', 'Outdoor'].map((item) => <FilterChip key={item} label={item} selected={category === item} onPress={() => setCategory(item)} />)}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3">
          {materials.slice(0, 5).map((item) => <FilterChip key={item} label={item} selected={material === item} onPress={() => setMaterial(material === item ? undefined : item)} />)}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3">
          {colorsList.map((item) => <FilterChip key={item} label={item} selected={color === item} onPress={() => setColor(color === item ? undefined : item)} />)}
        </ScrollView>
        <View className="my-4 flex-row items-center justify-between">
          <Text className="font-bold text-sm text-walnut-500 dark:text-walnut-100">{data.length} products</Text>
          <Pressable onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
            <Text className="font-bold text-gold">{viewMode === 'grid' ? 'List View' : 'Grid View'}</Text>
          </Pressable>
        </View>
      </View>

      {products.isError ? <View className="px-5"><ErrorState onRetry={products.refetch} /></View> : null}
      {!products.isLoading && data.length === 0 ? <View className="px-5"><EmptyState title="No products found" message="Try adjusting your filters." /></View> : null}

      <FlashList
        data={data}
        key={viewMode}
        numColumns={viewMode === 'grid' ? 2 : 1}
        refreshing={products.isRefetching}
        onRefresh={products.refetch}
        estimatedItemSize={320}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}
        ItemSeparatorComponent={() => <View className="h-4" />}
        renderItem={({ item }) => <ProductCard product={item} className={viewMode === 'grid' ? 'mx-1' : 'w-full'} />}
      />
    </Screen>
  );
}
