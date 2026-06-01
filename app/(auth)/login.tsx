import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, Text, View } from 'react-native';
import { z } from 'zod';
import { mockApi } from '@/api/mock';
import { Button, Input, Screen } from '@/components/ui';
import { routes } from '@/constants/routes';
import { useAuthStore } from '@/store/auth.store';

const schema = z.object({
  identifier: z.string().min(3, 'Enter phone or email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof schema>;

export default function LoginScreen() {
  const login = useAuthStore((state) => state.login);
  const { control, handleSubmit, formState } = useForm<LoginForm>({
    resolver: zodResolver(schema),
    defaultValues: { identifier: 'sophia@example.com', password: 'password' },
  });

  const onSubmit = handleSubmit(async (values) => {
    const response = await mockApi.login(values.identifier, values.password);
    login(response.user, response.token);
    router.replace(routes.home);
  });

  return (
    <Screen contentClassName="flex-grow justify-center">
      <Text className="font-heading text-5xl text-ink dark:text-white">Welcome back</Text>
      <Text className="mt-3 font-sans text-base leading-7 text-walnut-500 dark:text-walnut-100">Login with phone, email or Google to continue your luxury furniture journey.</Text>

      <View className="mt-8">
        <Controller control={control} name="identifier" render={({ field, fieldState }) => (
          <Input label="Phone or Email" value={field.value} onChangeText={field.onChange} autoCapitalize="none" keyboardType="email-address" error={fieldState.error?.message} />
        )} />
        <Controller control={control} name="password" render={({ field, fieldState }) => (
          <Input label="Password" value={field.value} onChangeText={field.onChange} secureTextEntry error={fieldState.error?.message} />
        )} />
        <Pressable onPress={() => router.push('/(auth)/forgot-password')} className="mb-6 items-end">
          <Text className="font-bold text-sm text-gold">Forgot password?</Text>
        </Pressable>
        <Button title="Login" onPress={onSubmit} loading={formState.isSubmitting} />
        <Button title="Continue with Google" variant="ghost" className="mt-3" onPress={() => {}} />
        <Pressable onPress={() => router.push(routes.register)} className="mt-7 items-center">
          <Text className="font-sans text-sm text-walnut-500 dark:text-walnut-100">New customer? <Text className="font-bold text-gold">Create account</Text></Text>
        </Pressable>
      </View>
    </Screen>
  );
}
