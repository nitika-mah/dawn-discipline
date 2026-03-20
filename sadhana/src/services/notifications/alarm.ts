import * as Notifications from 'expo-notifications';
import { Schedule, DayOfWeek } from '../../types';
import { storage } from '../storage';
import { STORAGE_KEYS } from '../storage/keys';
import { calculateWakeTime, getPracticeDurationForDay } from '../../utils/time';
import { PRACTICES } from '../../constants/practices';

const DAY_MAP: Record<DayOfWeek, number> = {
  sunday: 1, monday: 2, tuesday: 3, wednesday: 4,
  thursday: 5, friday: 6, saturday: 7,
};

const DAY_NAMES: DayOfWeek[] = [
  'sunday', 'monday', 'tuesday', 'wednesday',
  'thursday', 'friday', 'saturday',
];

export async function scheduleWeeklyAlarms(schedule: Schedule): Promise<void> {
  // Cancel existing alarms first
  await cancelAllAlarms();

  if (!schedule.alarmEnabled) return;

  const practiceDurations: Record<string, number> = {};
  for (const p of schedule.practices) {
    practiceDurations[p.id] = p.durationMinutes;
  }

  const notificationIds: Record<string, string> = {};

  for (const day of DAY_NAMES) {
    const practiceIds = schedule.weeklyPlan[day] ?? [];
    if (practiceIds.length === 0) continue; // rest day

    const totalMinutes = getPracticeDurationForDay(day, schedule.weeklyPlan, practiceDurations);
    if (totalMinutes === 0) continue;

    const wakeTime = calculateWakeTime(
      schedule.officeStartTime,
      schedule.commuteMinutes,
      schedule.gettingReadyMinutes,
      schedule.bufferMinutes,
      totalMinutes
    );

    const [hour, minute] = wakeTime.split(':').map(Number);
    const practiceNames = practiceIds
      .map((id) => PRACTICES[id]?.name ?? id)
      .join(' · ');

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: '🌅 Time for Sadhana',
        body: `Today: ${practiceNames}`,
        data: { url: '/alarm/dismiss', wakeTime, practiceIds },
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday: DAY_MAP[day],
        hour,
        minute,
      },
    });

    notificationIds[day] = id;
  }

  storage.set(STORAGE_KEYS.NOTIFICATION_IDS, notificationIds);
}

export async function cancelAllAlarms(): Promise<void> {
  const ids = storage.get<Record<string, string>>(STORAGE_KEYS.NOTIFICATION_IDS) ?? {};
  for (const id of Object.values(ids)) {
    await Notifications.cancelScheduledNotificationAsync(id);
  }
  storage.set(STORAGE_KEYS.NOTIFICATION_IDS, {});
}
