import { Image } from 'expo-image';
import { Text, View } from 'react-native';

type AvatarProps = {
  uri?: string;
  name?: string;
  size?: number;
};

export function Avatar({ uri, name = 'Guest', size = 44 }: AvatarProps) {
  if (uri) {
    return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} contentFit="cover" />;
  }
  return (
    <View
      className="items-center justify-center rounded-full bg-walnut-900"
      style={{ width: size, height: size, borderRadius: size / 2 }}
    >
      <Text className="font-bold text-white">{name.slice(0, 1).toUpperCase()}</Text>
    </View>
  );
}
