import Constants from 'expo-constants';
import { useAuthStore } from '@/store/auth.store';

const manifestApiUrl = Constants.expoConfig?.extra?.apiUrl as string | undefined;
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? manifestApiUrl ?? '';

export class ApiError extends Error {
  status: number;
  payload: unknown;

  constructor(message: string, status: number, payload: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.payload = payload;
  }
}

export async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const token = useAuthStore.getState().token;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError('Request failed', response.status, payload);
  }
  return payload as T;
}
