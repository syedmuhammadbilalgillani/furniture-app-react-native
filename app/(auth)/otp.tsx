import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Input, Screen } from '@/components/ui';
import { routes } from '@/constants/routes';

export default function OtpScreen() {
  const [code, setCode] = useState('123456');
  return (
    <Screen contentClassName="flex-grow justify-center">
      <Text className="font-heading text-5xl text-ink dark:text-white">Verify OTP</Text>
      <Text className="mt-3 font-sans text-base leading-7 text-walnut-500 dark:text-walnut-100">
        Enter the 6-digit code sent to your phone number.
      </Text>
      <View className="mt-8">
        <Input
          label="OTP Code"
          value={code}
          onChangeText={setCode}
          keyboardType="number-pad"
          maxLength={6}
        />
        <Button
          title="Verify"
          onPress={() => router.replace(routes.home)}
          disabled={code.length < 6}
        />
        <Button title="Resend Code" variant="ghost" className="mt-3" onPress={() => {}} />
      </View>
    </Screen>
  );
}
