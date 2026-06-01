import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, ScrollView, Text, View } from 'react-native';
import { Button } from '@/components/ui';
import { routes } from '@/constants/routes';
import { useAuthStore } from '@/store/auth.store';

const width = Dimensions.get('window').width;

const slides = [
  {
    title: 'Browse premium furniture',
    message: 'Discover curated sofas, beds, dining sets, office pieces and luxury collections.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Design custom furniture',
    message: 'Share dimensions, materials, colors and references directly with the factory team.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Track every order stage',
    message: 'Follow quotation, manufacturing, quality check and delivery updates in one place.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const completeOnboarding = useAuthStore((state) => state.completeOnboarding);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIndex(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  const finish = () => {
    completeOnboarding();
    router.replace(routes.login);
  };

  return (
    <View className="flex-1 bg-walnut-50 dark:bg-charcoal">
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} onScroll={onScroll} scrollEventThrottle={16}>
        {slides.map((slide) => (
          <View key={slide.title} style={{ width }} className="flex-1">
            <Image source={{ uri: slide.image }} className="h-[58%] w-full" contentFit="cover" />
            <View className="flex-1 px-6 pt-8">
              <Text className="font-heading text-4xl leading-tight text-ink dark:text-white">{slide.title}</Text>
              <Text className="mt-4 font-sans text-base leading-7 text-walnut-500 dark:text-walnut-100">{slide.message}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <View className="px-6 pb-10">
        <View className="mb-6 flex-row justify-center gap-2">
          {slides.map((slide, slideIndex) => (
            <View key={slide.title} className={slideIndex === index ? 'h-2 w-8 rounded-full bg-gold' : 'h-2 w-2 rounded-full bg-walnut-200'} />
          ))}
        </View>
        <Button title={index === slides.length - 1 ? 'Start Shopping' : 'Skip and Continue'} onPress={finish} />
      </View>
    </View>
  );
}
