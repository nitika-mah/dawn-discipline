import { format, parse, addMinutes, subMinutes } from 'date-fns';
import { Schedule, WeeklyPlan, DayOfWeek } from '../types';

/**
 * Parse "HH:mm" string to total minutes from midnight
 */
export function timeStringToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

/**
 * Convert total minutes from midnight to "HH:mm" string
 */
export function minutesToTimeString(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/**
 * Calculate wake time given schedule inputs
 */
export function calculateWakeTime(
  officeStartTime: string,
  commuteMinutes: number,
  gettingReadyMinutes: number,
  bufferMinutes: number,
  practiceDurationMinutes: number
): string {
  const officeMinutes = timeStringToMinutes(officeStartTime);
  const totalBefore =
    commuteMinutes + gettingReadyMinutes + bufferMinutes + practiceDurationMinutes;
  const wakeMinutes = officeMinutes - totalBefore;
  return minutesToTimeString(wakeMinutes);
}

/**
 * Get total practice minutes for a given day from weekly plan
 */
export function getPracticeDurationForDay(
  day: DayOfWeek,
  weeklyPlan: WeeklyPlan,
  practiceDurations: Record<string, number>
): number {
  const practices = weeklyPlan[day] ?? [];
  return practices.reduce((sum, id) => sum + (practiceDurations[id] ?? 0), 0);
}

/**
 * Get today's day of week as DayOfWeek
 */
export function getTodayDayOfWeek(): DayOfWeek {
  const days: DayOfWeek[] = [
    'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday',
  ];
  return days[new Date().getDay()];
}

/**
 * Get date string "YYYY-MM-DD" for today
 */
export function getTodayDateString(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

/**
 * Format seconds to MM:SS display
 */
export function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Format minutes to human readable "1h 10m" or "30 min"
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

/**
 * Format "HH:mm" to "6:30 AM"
 */
export function formatTimeDisplay(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const displayH = h % 12 === 0 ? 12 : h % 12;
  return `${displayH}:${String(m).padStart(2, '0')} ${period}`;
}

/**
 * Minutes until a given HH:mm time today
 */
export function minutesUntil(timeString: string): number {
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const targetMinutes = timeStringToMinutes(timeString);
  const diff = targetMinutes - nowMinutes;
  return diff < 0 ? diff + 24 * 60 : diff; // wrap to next day
}
