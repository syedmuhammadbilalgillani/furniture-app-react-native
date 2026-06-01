import { Pressable, Text, View } from 'react-native';

type SectionHeaderProps = {
  title: string;
  action?: string;
  onPressAction?: () => void;
};

export function SectionHeader({ title, action, onPressAction }: SectionHeaderProps) {
  return (
    <View className="mb-4 mt-7 flex-row items-center justify-between">
      <Text className="font-heading text-2xl text-ink dark:text-white">{title}</Text>
      {action ? (
        <Pressable onPress={onPressAction} accessibilityRole="button">
          <Text className="font-bold text-sm text-gold">{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
