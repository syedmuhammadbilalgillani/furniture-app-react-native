import { useColorScheme } from 'react-native';
import { useSettingsStore } from '@/store/settings.store';

export function useThemeMode() {
  const systemScheme = useColorScheme();
  const mode = useSettingsStore((state) => state.themeMode);
  const isDark = mode === 'dark' || (mode === 'system' && systemScheme === 'dark');
  return { mode, isDark };
}
