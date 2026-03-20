import { useEffect } from 'react';
import { AppState } from 'react-native';
import { useSadhanaStore } from '../store';

export function useStreak() {
  const streak = useSadhanaStore((s) => s.streak);
  const dailyLogs = useSadhanaStore((s) => s.dailyLogs);
  const refreshStreak = useSadhanaStore((s) => s.refreshStreak);

  // Recalculate streak every time app comes to foreground
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        refreshStreak();
      }
    });
    return () => sub.remove();
  }, [refreshStreak]);

  return { streak, dailyLogs };
}
