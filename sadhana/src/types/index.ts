export interface WeeklyPlan {
  monday: string[];
  tuesday: string[];
  wednesday: string[];
  thursday: string[];
  friday: string[];
  saturday: string[];
  sunday: string[];
}

export interface ScheduledPractice {
  id: string;
  enabled: boolean;
  durationMinutes: number;
  order: number;
}

export interface Schedule {
  officeStartTime: string; // "09:00" 24h
  commuteMinutes: number;
  gettingReadyMinutes: number;
  bufferMinutes: number;
  practices: ScheduledPractice[];
  weeklyPlan: WeeklyPlan;
  calculatedWakeTime: string; // derived
  alarmEnabled: boolean;
  alarmDismissMode: 'breath' | 'tap-sequence' | 'qr-scan';
  eveningNotificationTime: string; // "21:30"
  windDownEnabled: boolean;
}

export interface PracticePhase {
  id: string;
  name: string;
  description: string;
  durationSeconds: number;
  bellOnStart: boolean;
}

export interface Practice {
  id: string;
  name: string;
  defaultDurationMinutes: number;
  phases: PracticePhase[];
  description: string;
  color: string;
}

export interface PracticeSession {
  id: string;
  practiceId: string;
  date: string; // "YYYY-MM-DD"
  startedAt: number; // Unix ms
  completedAt: number | null;
  durationSeconds: number;
  completed: boolean;
  energyBefore: number | null; // 1-5
  energyAfter: number | null;
}

export interface DailyLog {
  date: string;
  sessionsCompleted: string[]; // PracticeSession ids
  allPracticesComplete: boolean;
  intention: string | null;
  journalEntry: string | null;
}

export interface StreakState {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  totalDaysCompleted: number;
  mandalaProgress: number; // 0-48
  mandalaCount: number;
}

export interface Milestone {
  days: number;
  name: string;
  description: string;
  icon: string;
}

export interface FutureYouMessage {
  id: string;
  text: string;
  audioUri: string | null;
  createdAt: number;
}

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';
