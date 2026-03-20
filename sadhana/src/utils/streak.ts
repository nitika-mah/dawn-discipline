import { differenceInCalendarDays, parseISO } from 'date-fns';
import { DailyLog, StreakState } from '../types';

/**
 * Recompute streak from all daily logs.
 * Called on app foreground and after each session completion.
 */
export function computeStreak(
  logs: Record<string, DailyLog>,
  today: string
): StreakState {
  const completedDates = Object.values(logs)
    .filter((log) => log.allPracticesComplete)
    .map((log) => log.date)
    .sort();

  if (completedDates.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      totalDaysCompleted: 0,
      mandalaProgress: 0,
      mandalaCount: 0,
    };
  }

  const totalDaysCompleted = completedDates.length;
  const lastCompletedDate = completedDates[completedDates.length - 1];

  // Check if streak is still active (last completed = today or yesterday)
  const daysSinceLast = differenceInCalendarDays(
    parseISO(today),
    parseISO(lastCompletedDate)
  );
  const streakActive = daysSinceLast <= 1;

  // Calculate current streak by walking backwards from last completed
  let currentStreak = 0;
  if (streakActive) {
    let checkDate = lastCompletedDate;
    for (let i = completedDates.length - 1; i >= 0; i--) {
      const date = completedDates[i];
      const diff = differenceInCalendarDays(parseISO(checkDate), parseISO(date));
      if (diff === 0 || (i === completedDates.length - 1 && diff === 0)) {
        currentStreak++;
        checkDate = date;
      } else if (diff === 1) {
        currentStreak++;
        checkDate = date;
      } else {
        break;
      }
    }
  }

  // Calculate longest streak
  let longestStreak = 0;
  let tempStreak = 1;
  for (let i = 1; i < completedDates.length; i++) {
    const diff = differenceInCalendarDays(
      parseISO(completedDates[i]),
      parseISO(completedDates[i - 1])
    );
    if (diff === 1) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 1;
    }
  }
  longestStreak = Math.max(longestStreak, currentStreak, 1);

  // Mandala progress: how many days into the current 48-day cycle
  const mandalaProgress = streakActive ? currentStreak % 48 : 0;
  const mandalaCount = streakActive ? Math.floor(currentStreak / 48) : 0;

  return {
    currentStreak,
    longestStreak,
    lastCompletedDate,
    totalDaysCompleted,
    mandalaProgress,
    mandalaCount,
  };
}

/**
 * Check if completing today would extend an existing streak
 */
export function wouldExtendStreak(lastCompletedDate: string | null, today: string): boolean {
  if (!lastCompletedDate) return false;
  const diff = differenceInCalendarDays(parseISO(today), parseISO(lastCompletedDate));
  return diff === 1;
}
