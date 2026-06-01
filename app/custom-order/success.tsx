import { router } from 'expo-router';
import { Text } from 'react-native';
import { Button, Screen } from '@/components/ui';
import { routes } from '@/constants/routes';

export default function CustomOrderSuccessScreen() {
  return (
    <Screen contentClassName="flex-grow items-center justify-center">
      <Text className="text-6xl">✓</Text>
      <Text className="mt-6 text-center font-heading text-4xl text-ink dark:text-white">Request submitted</Text>
      <Text className="mt-3 text-center font-sans text-base leading-7 text-walnut-500 dark:text-walnut-100">Our consultant will review your custom furniture request and share a quotation soon.</Text>
      <Button title="Back to Home" className="mt-8" onPress={() => router.replace(routes.home)} />
    </Screen>
  );
}
