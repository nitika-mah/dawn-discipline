import { create } from 'zustand';
import { Schedule, StreakState, PracticeSession, DailyLog, FutureYouMessage } from '../types';
import { storage } from '../services/storage';
import { hydrateStorage } from '../services/storage/mmkv';
import { STORAGE_KEYS } from '../services/storage/keys';
import { computeStreak } from '../utils/streak';
import { getTodayDateString } from '../utils/time';

interface ActiveSession {
  practiceId: string;
  startedAt: number;
  energyBefore: number | null;
}

interface SadhanaStore {
  // Persisted state (loaded from storage on init)
  schedule: Schedule | null;
  streak: StreakState;
  sessions: PracticeSession[];
  dailyLogs: Record<string, DailyLog>;
  milestonesAchieved: number[];
  futureYouMessages: FutureYouMessage[];
  onboardingComplete: boolean;

  // Ephemeral session state
  activeSession: ActiveSession | null;
  justAchievedMilestone: number | null; // days count for celebration modal

  // Actions
  hydrate: () => Promise<void>;
  setSchedule: (schedule: Schedule) => void;
  setOnboardingComplete: () => void;
  startSession: (practiceId: string, energyBefore: number | null) => void;
  completeSession: (energyAfter: number | null) => void;
  cancelSession: () => void;
  refreshStreak: () => void;
  clearJustAchievedMilestone: () => void;
}

const DEFAULT_STREAK: StreakState = {
  currentStreak: 0,
  longestStreak: 0,
  lastCompletedDate: null,
  totalDaysCompleted: 0,
  mandalaProgress: 0,
  mandalaCount: 0,
};

export const useSadhanaStore = create<SadhanaStore>((set, get) => ({
  schedule: null,
  streak: DEFAULT_STREAK,
  sessions: [],
  dailyLogs: {},
  milestonesAchieved: [],
  futureYouMessages: [],
  onboardingComplete: false,
  activeSession: null,
  justAchievedMilestone: null,

  hydrate: async () => {
    await hydrateStorage();
    const schedule = storage.get<Schedule>(STORAGE_KEYS.SCHEDULE);
    const sessions = storage.get<PracticeSession[]>(STORAGE_KEYS.SESSIONS) ?? [];
    const dailyLogs = storage.get<Record<string, DailyLog>>(STORAGE_KEYS.DAILY_LOGS) ?? {};
    const milestonesAchieved = storage.get<number[]>(STORAGE_KEYS.MILESTONES_ACHIEVED) ?? [];
    const futureYouMessages = storage.get<FutureYouMessage[]>(STORAGE_KEYS.FUTURE_YOU_MESSAGES) ?? [];
    const onboardingComplete = storage.get<boolean>(STORAGE_KEYS.ONBOARDING_COMPLETE) ?? false;
    const streak = computeStreak(dailyLogs, getTodayDateString());

    set({ schedule, sessions, dailyLogs, milestonesAchieved, futureYouMessages, onboardingComplete, streak });
  },

  setSchedule: (schedule) => {
    storage.set(STORAGE_KEYS.SCHEDULE, schedule);
    set({ schedule });
  },

  setOnboardingComplete: () => {
    storage.set(STORAGE_KEYS.ONBOARDING_COMPLETE, true);
    set({ onboardingComplete: true });
  },

  startSession: (practiceId, energyBefore) => {
    set({ activeSession: { practiceId, startedAt: Date.now(), energyBefore } });
  },

  completeSession: (energyAfter) => {
    const { activeSession, sessions, dailyLogs, schedule, milestonesAchieved } = get();
    if (!activeSession) return;

    const today = getTodayDateString();
    const session: PracticeSession = {
      id: `${Date.now()}-${activeSession.practiceId}`,
      practiceId: activeSession.practiceId,
      date: today,
      startedAt: activeSession.startedAt,
      completedAt: Date.now(),
      durationSeconds: Math.floor((Date.now() - activeSession.startedAt) / 1000),
      completed: true,
      energyBefore: activeSession.energyBefore,
      energyAfter,
    };

    const updatedSessions = [...sessions, session];

    // Update daily log
    const todayLog: DailyLog = dailyLogs[today] ?? {
      date: today,
      sessionsCompleted: [],
      allPracticesComplete: false,
      intention: null,
      journalEntry: null,
    };

    const updatedSessionIds = [...todayLog.sessionsCompleted, session.id];

    // Check if all today's practices are complete
    const todayPracticeIds = schedule
      ? (() => {
          const days = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'] as const;
          const day = days[new Date().getDay()];
          return schedule.weeklyPlan[day] ?? [];
        })()
      : [activeSession.practiceId];

    const completedPracticeIds = updatedSessions
      .filter((s) => s.date === today && s.completed)
      .map((s) => s.practiceId);

    const allComplete = todayPracticeIds.every((id) => completedPracticeIds.includes(id));

    const updatedLog: DailyLog = {
      ...todayLog,
      sessionsCompleted: updatedSessionIds,
      allPracticesComplete: allComplete,
    };

    const updatedLogs = { ...dailyLogs, [today]: updatedLog };

    // Persist
    storage.set(STORAGE_KEYS.SESSIONS, updatedSessions);
    storage.set(STORAGE_KEYS.DAILY_LOGS, updatedLogs);

    // Recompute streak
    const newStreak = computeStreak(updatedLogs, today);

    // Check for new milestone
    let justAchievedMilestone: number | null = null;
    const { MILESTONES } = require('../constants/milestones');
    for (const milestone of MILESTONES) {
      if (
        newStreak.currentStreak === milestone.days &&
        !milestonesAchieved.includes(milestone.days)
      ) {
        justAchievedMilestone = milestone.days;
        const updatedAchieved = [...milestonesAchieved, milestone.days];
        storage.set(STORAGE_KEYS.MILESTONES_ACHIEVED, updatedAchieved);
        set({ milestonesAchieved: updatedAchieved });
        break;
      }
    }

    set({
      sessions: updatedSessions,
      dailyLogs: updatedLogs,
      streak: newStreak,
      activeSession: null,
      justAchievedMilestone,
    });
  },

  cancelSession: () => {
    set({ activeSession: null });
  },

  refreshStreak: () => {
    const { dailyLogs } = get();
    const streak = computeStreak(dailyLogs, getTodayDateString());
    set({ streak });
  },

  clearJustAchievedMilestone: () => {
    set({ justAchievedMilestone: null });
  },
}));
