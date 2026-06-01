import { ActivityIndicator, Pressable, Text, type PressableProps } from 'react-native';
import { cn } from '@/utils/cn';
import { lightImpact } from '@/utils/haptics';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'dark';

type ButtonProps = PressableProps & {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
  fullWidth?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-walnut-900',
  secondary: 'bg-beige',
  ghost: 'bg-transparent border border-walnut-200',
  dark: 'bg-charcoal',
};

const textClasses: Record<ButtonVariant, string> = {
  primary: 'text-white',
  secondary: 'text-walnut-900',
  ghost: 'text-walnut-900 dark:text-white',
  dark: 'text-white',
};

export function Button({ title, variant = 'primary', loading, disabled, fullWidth = true, className, onPress, ...props }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={async (event) => {
        await lightImpact();
        onPress?.(event);
      }}
      className={cn(
        'h-14 items-center justify-center rounded-2xl px-5 active:opacity-80',
        variantClasses[variant],
        fullWidth && 'w-full',
        (disabled || loading) && 'opacity-50',
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' || variant === 'ghost' ? '#2B1D16' : '#FFFFFF'} />
      ) : (
        <Text className={cn('font-bold text-base', textClasses[variant])}>{title}</Text>
      )}
    </Pressable>
  );
}
