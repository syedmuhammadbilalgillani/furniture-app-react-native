import { Image } from 'expo-image';
import { useState } from 'react';
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, ScrollView, View } from 'react-native';

const width = Dimensions.get('window').width;

type CarouselProps = {
  images: string[];
  height?: number;
};

export function Carousel({ images, height = 300 }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setIndex(nextIndex);
  };

  return (
    <View>
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} onScroll={onScroll} scrollEventThrottle={16}>
        {images.map((uri) => (
          <Image key={uri} source={{ uri }} style={{ width, height }} contentFit="cover" transition={250} />
        ))}
      </ScrollView>
      <View className="absolute bottom-4 w-full flex-row justify-center gap-2">
        {images.map((uri, itemIndex) => (
          <View key={uri} className={itemIndex === index ? 'h-2 w-7 rounded-full bg-gold' : 'h-2 w-2 rounded-full bg-white/70'} />
        ))}
      </View>
    </View>
  );
}
