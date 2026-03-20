import { useMemo } from 'react';
import { Schedule, WeeklyPlan, DayOfWeek } from '../types';
import {
  calculateWakeTime,
  getPracticeDurationForDay,
  getTodayDayOfWeek,
  formatTimeDisplay,
  minutesUntil,
} from '../utils/time';
import { PRACTICES } from '../constants/practices';

interface MorningTimelineEntry {
  label: string;
  time: string;
  displayTime: string;
  durationMinutes?: number;
  type: 'wake' | 'practice' | 'ready' | 'commute' | 'office';
  practiceId?: string;
}

interface SchedulerResult {
  wakeTime: string;
  wakeTimeDisplay: string;
  minutesUntilWake: number;
  timeline: MorningTimelineEntry[];
  todayPracticeIds: string[];
  todayTotalPracticeMinutes: number;
}

export function useScheduler(schedule: Schedule | null, day?: DayOfWeek): SchedulerResult {
  const targetDay = day ?? getTodayDayOfWeek();

  return useMemo(() => {
    if (!schedule) {
      return {
        wakeTime: '06:00',
        wakeTimeDisplay: '6:00 AM',
        minutesUntilWake: 0,
        timeline: [],
        todayPracticeIds: [],
        todayTotalPracticeMinutes: 0,
      };
    }

    const todayPracticeIds = schedule.weeklyPlan[targetDay] ?? [];
    const practiceDurations: Record<string, number> = {};
    for (const p of schedule.practices) {
      practiceDurations[p.id] = p.durationMinutes;
    }

    const todayTotalPracticeMinutes = getPracticeDurationForDay(
      targetDay,
      schedule.weeklyPlan,
      practiceDurations
    );

    const wakeTime = calculateWakeTime(
      schedule.officeStartTime,
      schedule.commuteMinutes,
      schedule.gettingReadyMinutes,
      schedule.bufferMinutes,
      todayTotalPracticeMinutes
    );

    // Build timeline
    const timeline: MorningTimelineEntry[] = [];
    let cursor = wakeTime;

    const addMinutesToTime = (time: string, mins: number): string => {
      const [h, m] = time.split(':').map(Number);
      const total = h * 60 + m + mins;
      const newH = Math.floor(total / 60) % 24;
      const newM = total % 60;
      return `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
    };

    timeline.push({
      label: 'Wake Up',
      time: cursor,
      displayTime: formatTimeDisplay(cursor),
      type: 'wake',
    });

    // Practices
    for (const practiceId of todayPracticeIds) {
      const duration = practiceDurations[practiceId] ?? PRACTICES[practiceId]?.defaultDurationMinutes ?? 30;
      const startTime = addMinutesToTime(cursor, 5); // 5 min buffer to get ready
      cursor = startTime;
      timeline.push({
        label: PRACTICES[practiceId]?.name ?? practiceId,
        time: cursor,
        displayTime: formatTimeDisplay(cursor),
        durationMinutes: duration,
        type: 'practice',
        practiceId,
      });
      cursor = addMinutesToTime(cursor, duration);
    }

    // Get Ready
    timeline.push({
      label: 'Shower & Get Ready',
      time: cursor,
      displayTime: formatTimeDisplay(cursor),
      durationMinutes: schedule.gettingReadyMinutes,
      type: 'ready',
    });
    cursor = addMinutesToTime(cursor, schedule.gettingReadyMinutes);

    // Commute
    if (schedule.commuteMinutes > 0) {
      timeline.push({
        label: 'Commute',
        time: cursor,
        displayTime: formatTimeDisplay(cursor),
        durationMinutes: schedule.commuteMinutes,
        type: 'commute',
      });
      cursor = addMinutesToTime(cursor, schedule.commuteMinutes);
    }

    // Office
    timeline.push({
      label: 'Office',
      time: schedule.officeStartTime,
      displayTime: formatTimeDisplay(schedule.officeStartTime),
      type: 'office',
    });

    return {
      wakeTime,
      wakeTimeDisplay: formatTimeDisplay(wakeTime),
      minutesUntilWake: minutesUntil(wakeTime),
      timeline,
      todayPracticeIds,
      todayTotalPracticeMinutes,
    };
  }, [schedule, targetDay]);
}
