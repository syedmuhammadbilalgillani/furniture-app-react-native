import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Text, View } from 'react-native';
import { z } from 'zod';
import { mockApi } from '@/api/mock';
import { Button, Input, Screen } from '@/components/ui';
import { useAuthStore } from '@/store/auth.store';

const schema = z.object({
  name: z.string().min(2, 'Enter your name'),
  phone: z.string().min(7, 'Enter valid phone'),
  email: z.string().email('Enter valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterForm = z.infer<typeof schema>;

export default function RegisterScreen() {
  const login = useAuthStore((state) => state.login);
  const { control, handleSubmit, formState } = useForm<RegisterForm>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit(async (values) => {
    const response = await mockApi.register(values);
    login(response.user, response.token);
    router.push('/(auth)/otp');
  });

  return (
    <Screen>
      <View className="pt-10">
        <Text className="font-heading text-5xl text-ink dark:text-white">Create account</Text>
        <Text className="mt-3 font-sans text-base leading-7 text-walnut-500 dark:text-walnut-100">Save favorites, request quotes and track custom furniture orders.</Text>
      </View>
      <View className="mt-8">
        <Controller control={control} name="name" render={({ field, fieldState }) => <Input label="Full Name" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="phone" render={({ field, fieldState }) => <Input label="Phone" value={field.value} onChangeText={field.onChange} keyboardType="phone-pad" error={fieldState.error?.message} />} />
        <Controller control={control} name="email" render={({ field, fieldState }) => <Input label="Email" value={field.value} onChangeText={field.onChange} keyboardType="email-address" autoCapitalize="none" error={fieldState.error?.message} />} />
        <Controller control={control} name="password" render={({ field, fieldState }) => <Input label="Password" value={field.value} onChangeText={field.onChange} secureTextEntry error={fieldState.error?.message} />} />
        <Button title="Create Account" onPress={onSubmit} loading={formState.isSubmitting} />
      </View>
    </Screen>
  );
}
