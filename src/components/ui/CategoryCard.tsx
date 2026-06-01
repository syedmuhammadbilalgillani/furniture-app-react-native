import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import type { Category } from '@/types';
import { cn } from '@/utils/cn';

type CategoryCardProps = {
  category: Category;
  selected?: boolean;
  onPress?: () => void;
};

export function CategoryCard({ category, selected, onPress }: CategoryCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={cn('mr-3 w-28 overflow-hidden rounded-3xl border bg-white dark:bg-neutral-900', selected ? 'border-gold' : 'border-transparent')}
    >
      <Image source={{ uri: category.imageUrl }} className="h-24 w-full" contentFit="cover" transition={250} />
      <View className="px-3 py-3">
        <Text numberOfLines={1} className="font-bold text-sm text-ink dark:text-white">{category.name}</Text>
      </View>
    </Pressable>
  );
}
