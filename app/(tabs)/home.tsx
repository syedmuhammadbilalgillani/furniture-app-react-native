import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, ScrollView, Text, View } from 'react-native';
import { useCategories, useProducts } from '@/api/queries';
import {
  Avatar,
  Button,
  CategoryCard,
  LoadingSkeleton,
  ProductCard,
  Screen,
  SearchBar,
  SectionHeader,
} from '@/components/ui';
import { routes } from '@/constants/routes';
import { useAuthStore } from '@/store/auth.store';
import { SafeAreaView } from 'react-native-safe-area-context';

const quickActions = [
  { title: 'Request Quote', route: routes.customOrder },
  { title: 'Custom Order', route: routes.customOrder },
  { title: 'Book Visit', route: routes.showroom },
  { title: 'Contact Expert', route: routes.showroom },
] as const;

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const user = useAuthStore((state) => state.user);
  const categories = useCategories();
  const products = useProducts({ search });

  return (
    <SafeAreaView edges={['top', 'bottom']} className='flex-1'>
      <Screen refreshing={products.isRefetching} onRefresh={products.refetch}>
        <View className="mt-2 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Avatar uri={user?.avatarUrl} name={user?.name} />
            <View className="ml-3">
              <Text className="font-sans text-sm text-walnut-500 dark:text-walnut-100">
                Good morning
              </Text>
              <Text className="font-heading text-2xl text-ink dark:text-white">
                {user?.name ?? 'Guest'}
              </Text>
            </View>
          </View>
          <Pressable
            onPress={() => router.push(routes.notifications)}
            className="h-11 w-11 items-center justify-center rounded-full bg-white dark:bg-neutral-900"
          >
            <Text className="text-lg">🔔</Text>
          </Pressable>
        </View>

        <SearchBar value={search} onChangeText={setSearch} className="mt-6" />

        <LinearGradient
          colors={['#2B1D16', '#8B5E34']}
          className="mt-6 overflow-hidden rounded-[32px] p-6"
        >
          <Text className="font-heading text-4xl leading-tight text-white">
            Luxury living, crafted your way
          </Text>
          <Text className="mt-3 font-sans text-sm leading-6 text-beige">
            Explore seasonal collections or request a custom build from our factory.
          </Text>
          <Button
            title="Request Custom Furniture"
            variant="secondary"
            className="mt-6"
            onPress={() => router.push(routes.customOrder)}
          />
        </LinearGradient>

        <SectionHeader
          title="Categories"
          action="View all"
          onPressAction={() => router.push(routes.products)}
        />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories.data ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CategoryCard
              category={item}
              onPress={() =>
                router.push({ pathname: routes.products, params: { category: item.name } })
              }
            />
          )}
        />

        <SectionHeader
          title="Featured Products"
          action="Shop all"
          onPressAction={() => router.push(routes.products)}
        />
        {products.isLoading ? (
          <View className="flex-row gap-4">
            <LoadingSkeleton className="h-64 flex-1" />
            <LoadingSkeleton className="h-64 flex-1" />
          </View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {(products.data?.data ?? []).slice(0, 5).map((product) => (
              <ProductCard key={product.id} product={product} compact className="mr-4" />
            ))}
          </ScrollView>
        )}

        <SectionHeader title="Quick Actions" />
        <View className="flex-row flex-wrap gap-3">
          {quickActions.map((action) => (
            <Pressable
              key={action.title}
              onPress={() => router.push(action.route)}
              className="w-[48%] rounded-3xl bg-white p-5 dark:bg-neutral-900"
            >
              <Text className="font-heading text-xl text-ink dark:text-white">{action.title}</Text>
              <Text className="mt-2 font-sans text-xs text-walnut-500 dark:text-walnut-100">
                Tap to continue
              </Text>
            </Pressable>
          ))}
        </View>

        <SectionHeader title="Recent Projects" />
        <View className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
          <Text className="font-heading text-2xl text-ink dark:text-white">
            Private villa installation
          </Text>
          <Text className="mt-2 font-sans text-sm leading-6 text-walnut-500 dark:text-walnut-100">
            Bespoke wardrobes, media wall and dining suite completed in 28 days.
          </Text>
        </View>
      </Screen>
    </SafeAreaView>
  );
}
