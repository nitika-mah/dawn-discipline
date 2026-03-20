export const STORAGE_KEYS = {
  SCHEDULE: 'sadhana:schedule',
  DAILY_LOGS: 'sadhana:daily_logs',       // JSON: Record<string, DailyLog>
  SESSIONS: 'sadhana:sessions',           // JSON: PracticeSession[]
  STREAK: 'sadhana:streak',               // JSON: StreakState
  MILESTONES_ACHIEVED: 'sadhana:milestones_achieved', // JSON: number[] (days achieved)
  FUTURE_YOU_MESSAGES: 'sadhana:future_you_messages', // JSON: FutureYouMessage[]
  ONBOARDING_COMPLETE: 'sadhana:onboarding',
  NOTIFICATION_IDS: 'sadhana:notification_ids', // JSON: { alarm?: string; evening?: string }
} as const;
