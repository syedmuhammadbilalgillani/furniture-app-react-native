import { Text, TextInput, View } from 'react-native';
import { cn } from '@/utils/cn';

type SearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  showVoice?: boolean;
  className?: string;
};

export function SearchBar({ value, onChangeText, placeholder = 'Search furniture', showVoice = true, className }: SearchBarProps) {
  return (
    <View className={cn('h-14 flex-row items-center rounded-2xl bg-white px-4 shadow-sm dark:bg-neutral-900', className)}>
      <Text className="mr-3 text-lg">⌕</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9B8A7C"
        className="flex-1 font-sans text-base text-ink dark:text-white"
        returnKeyType="search"
        accessibilityLabel="Search furniture"
      />
      {showVoice ? <Text accessibilityLabel="Voice search" className="ml-3 text-lg">🎙</Text> : null}
    </View>
  );
}
