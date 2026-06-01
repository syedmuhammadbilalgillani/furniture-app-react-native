import { forwardRef, type ReactNode } from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';
import { cn } from '@/utils/cn';

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  right?: ReactNode;
};

export const Input = forwardRef<TextInput, InputProps>(({ label, error, right, className, ...props }, ref) => {
  return (
    <View className="mb-4">
      {label ? <Text className="mb-2 font-medium text-sm text-walnut-700 dark:text-walnut-100">{label}</Text> : null}
      <View
        className={cn(
          'min-h-14 flex-row items-center rounded-2xl border bg-surface px-4 dark:bg-neutral-900',
          error ? 'border-red-500' : 'border-walnut-100 dark:border-neutral-800',
        )}
      >
        <TextInput
          ref={ref}
          placeholderTextColor="#9B8A7C"
          className={cn('flex-1 font-sans text-base text-ink dark:text-white', className)}
          {...props}
        />
        {right}
      </View>
      {error ? <Text className="mt-1 text-xs text-red-600">{error}</Text> : null}
    </View>
  );
});

Input.displayName = 'Input';
