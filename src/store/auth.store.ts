import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { User } from '@/types';

type AuthState = {
  user: User | null;
  token: string | null;
  hasOnboarded: boolean;
  isAuthenticated: boolean;
  completeOnboarding: () => void;
  login: (user: User, token: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      hasOnboarded: false,
      isAuthenticated: false,
      completeOnboarding: () => set({ hasOnboarded: true }),
      login: (user, token) => set({ user, token, isAuthenticated: true, hasOnboarded: true }),
      logout: () => set({ user: null, token: null, isAuthenticated: false }),
    }),
    {
      name: 'luxecraft-auth',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
