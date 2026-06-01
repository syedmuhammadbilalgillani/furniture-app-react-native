import { router } from 'expo-router';
import { Pressable, Switch, Text, View } from 'react-native';
import { Avatar, Button, Screen, SectionHeader } from '@/components/ui';
import { routes } from '@/constants/routes';
import { useAuthStore } from '@/store/auth.store';
import { useSettingsStore } from '@/store/settings.store';

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const themeMode = useSettingsStore((state) => state.themeMode);
  const setThemeMode = useSettingsStore((state) => state.setThemeMode);
  const notificationsEnabled = useSettingsStore((state) => state.notificationsEnabled);
  const setNotificationsEnabled = useSettingsStore((state) => state.setNotificationsEnabled);

  const menu = [
    ['Saved addresses', 'Manage delivery addresses'],
    ['Orders', 'Track active and delivered orders'],
    ['Wishlist', 'Saved products and collections'],
    ['Quotes', 'Review quotation history'],
    ['Privacy Policy', 'Read privacy terms'],
    ['Terms', 'Read app terms'],
  ];

  return (
    <Screen>
      <View className="mt-3 items-center rounded-[32px] bg-white p-6 dark:bg-neutral-900">
        <Avatar uri={user?.avatarUrl} name={user?.name} size={84} />
        <Text className="mt-4 font-heading text-3xl text-ink dark:text-white">{user?.name ?? 'Guest'}</Text>
        <Text className="mt-1 font-sans text-sm text-walnut-500 dark:text-walnut-100">{user?.email ?? 'guest@example.com'}</Text>
      </View>

      <SectionHeader title="Settings" />
      <View className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between border-b border-walnut-100 pb-4 dark:border-neutral-800">
          <View><Text className="font-bold text-base text-ink dark:text-white">Dark Mode</Text><Text className="mt-1 font-sans text-xs text-walnut-500 dark:text-walnut-100">Current: {themeMode}</Text></View>
          <Switch value={themeMode === 'dark'} onValueChange={(value) => setThemeMode(value ? 'dark' : 'light')} />
        </View>
        <View className="mt-4 flex-row items-center justify-between">
          <View><Text className="font-bold text-base text-ink dark:text-white">Notifications</Text><Text className="mt-1 font-sans text-xs text-walnut-500 dark:text-walnut-100">Quote, order and promotion alerts</Text></View>
          <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
        </View>
      </View>

      <SectionHeader title="Account" />
      <View className="rounded-3xl bg-white p-2 dark:bg-neutral-900">
        {menu.map(([title, subtitle]) => (
          <Pressable key={title} className="rounded-2xl px-4 py-4 active:bg-walnut-50" onPress={() => {
            if (title === 'Orders') router.push(routes.orders);
            if (title === 'Wishlist') router.push(routes.wishlist);
            if (title === 'Quotes') router.push(routes.quotes);
          }}>
            <Text className="font-bold text-base text-ink dark:text-white">{title}</Text>
            <Text className="mt-1 font-sans text-xs text-walnut-500 dark:text-walnut-100">{subtitle}</Text>
          </Pressable>
        ))}
      </View>
      <Button title="Logout" variant="ghost" className="mt-6" onPress={() => { logout(); router.replace(routes.login); }} />
    </Screen>
  );
}
