import * as Linking from 'expo-linking';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { Button, Screen, SectionHeader } from '@/components/ui';

export default function ShowroomScreen() {
  const phone = '+15551234567';
  return (
    <Screen>
      <Pressable onPress={() => router.back()} className="mb-4 h-11 w-11 items-center justify-center rounded-full bg-white dark:bg-neutral-900"><Text className="text-xl">‹</Text></Pressable>
      <Image source={{ uri: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' }} className="h-64 rounded-[32px]" contentFit="cover" />
      <SectionHeader title="Main Showroom" />
      <View className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
        <Text className="font-bold text-base text-ink dark:text-white">Working Hours</Text>
        <Text className="mt-2 font-sans text-sm text-walnut-500 dark:text-walnut-100">Mon–Sat · 10:00 AM to 8:00 PM</Text>
        <Text className="mt-5 font-bold text-base text-ink dark:text-white">Address</Text>
        <Text className="mt-2 font-sans text-sm leading-6 text-walnut-500 dark:text-walnut-100">221 Luxe Avenue, Design District, New York</Text>
        <Text className="mt-5 font-bold text-base text-ink dark:text-white">Contact</Text>
        <Text className="mt-2 font-sans text-sm text-walnut-500 dark:text-walnut-100">{phone}</Text>
      </View>
      <View className="mt-6 gap-3">
        <Button title="Book Appointment" onPress={() => {}} />
        <Button title="Open Google Maps" variant="ghost" onPress={() => Linking.openURL(process.env.EXPO_PUBLIC_GOOGLE_MAPS_URL ?? 'https://maps.google.com')} />
        <Button title="Call Showroom" variant="ghost" onPress={() => Linking.openURL(`tel:${phone}`)} />
        <Button title="WhatsApp" variant="ghost" onPress={() => Linking.openURL(`https://wa.me/${process.env.EXPO_PUBLIC_WHATSAPP_NUMBER ?? '15551234567'}`)} />
      </View>
    </Screen>
  );
}
