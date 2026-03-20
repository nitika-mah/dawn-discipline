import * as Notifications from 'expo-notifications';
import { storage } from '../storage';
import { STORAGE_KEYS } from '../storage/keys';

export async function scheduleEveningPrompt(timeString: string): Promise<void> {
  // Cancel existing
  await cancelEveningPrompt();

  const [hour, minute] = timeString.split(':').map(Number);

  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: '🧘 Prepare for Tomorrow',
      body: "Lay out your mat. Set your intention. You've got this.",
      data: { url: '/(tabs)/' },
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    },
  });

  const ids = storage.get<Record<string, string>>(STORAGE_KEYS.NOTIFICATION_IDS) ?? {};
  storage.set(STORAGE_KEYS.NOTIFICATION_IDS, { ...ids, evening: id });
}

export async function cancelEveningPrompt(): Promise<void> {
  const ids = storage.get<Record<string, string>>(STORAGE_KEYS.NOTIFICATION_IDS) ?? {};
  if (ids.evening) {
    await Notifications.cancelScheduledNotificationAsync(ids.evening);
    const { evening, ...rest } = ids;
    storage.set(STORAGE_KEYS.NOTIFICATION_IDS, rest);
  }
}
