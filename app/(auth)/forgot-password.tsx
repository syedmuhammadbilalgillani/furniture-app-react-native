import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Input, Screen } from '@/components/ui';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  return (
    <Screen contentClassName="flex-grow justify-center">
      <Text className="font-heading text-5xl text-ink dark:text-white">Reset password</Text>
      <Text className="mt-3 font-sans text-base leading-7 text-walnut-500 dark:text-walnut-100">We will send a secure reset link to your email.</Text>
      <View className="mt-8">
        <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <Button title="Send Reset Link" onPress={() => router.back()} disabled={!email.includes('@')} />
      </View>
    </Screen>
  );
}
