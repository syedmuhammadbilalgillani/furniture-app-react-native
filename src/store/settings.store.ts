import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ThemeMode = 'system' | 'light' | 'dark';

type SettingsState = {
  themeMode: ThemeMode;
  notificationsEnabled: boolean;
  language: 'en' | 'ar';
  setThemeMode: (mode: ThemeMode) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setLanguage: (language: 'en' | 'ar') => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themeMode: 'system',
      notificationsEnabled: true,
      language: 'en',
      setThemeMode: (themeMode) => set({ themeMode }),
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'luxecraft-settings',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
