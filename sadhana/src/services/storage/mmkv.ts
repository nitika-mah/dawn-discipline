/**
 * Synchronous storage implementation using a memory cache + AsyncStorage persistence.
 * Swap this file with a true MMKV implementation when moving to a development build.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

// In-memory cache so reads are synchronous after hydration
const cache: Record<string, string> = {};
let hydrated = false;

export async function hydrateStorage(): Promise<void> {
  if (hydrated) return;
  try {
    const keys = (await AsyncStorage.getAllKeys()) as string[];
    await Promise.all(
      keys.map(async (k) => {
        const v = await AsyncStorage.getItem(k);
        if (v !== null) cache[k] = v;
      })
    );
  } catch {
    // ignore
  }
  hydrated = true;
}

export const mmkvStorage = {
  get<T>(key: string): T | null {
    const value = cache[key];
    if (value === undefined) return null;
    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  },

  set<T>(key: string, value: T): void {
    const serialized = JSON.stringify(value);
    cache[key] = serialized;
    // Persist asynchronously — reads stay fast via cache
    AsyncStorage.setItem(key, serialized).catch(() => {});
  },

  delete(key: string): void {
    delete cache[key];
    AsyncStorage.removeItem(key).catch(() => {});
  },

  has(key: string): boolean {
    return key in cache;
  },

  clearAll(): void {
    Object.keys(cache).forEach((k) => delete cache[k]);
    AsyncStorage.clear().catch(() => {});
  },
};
