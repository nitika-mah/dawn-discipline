# Sadhana App — Full Implementation Plan

## Context
Building the Sadhana mobile app from scratch. Zero code exists — only planning docs in this folder. The app helps maintain daily Angamardana and Shambhavi Kriya practices by solving the core problem: not waking up early enough and getting consumed by office work before practice happens. Philosophy: "Sadhana First" — morning practice is non-negotiable infrastructure.

Tech stack: Expo (React Native), MMKV local storage → Supabase (v2+), Zustand, Expo Router, Next.js + Tailwind (website, v2).

---

## Project Scaffold

```bash
npx create-expo-app sadhana --template expo-template-blank-typescript
# Location: /Users/nitikamahiya/App/sadhana/
```

---

## Folder Structure

```
sadhana/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Bottom tab navigator
│   │   ├── index.tsx            # Home / Morning Dashboard
│   │   ├── timer.tsx            # Practice selection
│   │   ├── streak.tsx           # Streak Calendar + Mandala
│   │   └── settings.tsx         # Schedule config + preferences
│   ├── onboarding/
│   │   ├── welcome.tsx
│   │   └── scheduler-setup.tsx  # First-time schedule input
│   ├── alarm/
│   │   ├── dismiss.tsx          # Action-to-dismiss screen
│   │   └── morning-ritual.tsx   # Post-alarm morning screen
│   ├── timer/
│   │   ├── [practice].tsx       # Dynamic: angamardana | shambhavi
│   │   └── complete.tsx         # Post-session energy check-in
│   ├── journal/
│   │   └── index.tsx            # Identity journaling + Future You messages
│   ├── insights/
│   │   └── index.tsx            # Progress dashboard + AI coach insights
│   └── _layout.tsx
│
├── src/
│   ├── components/
│   │   ├── ui/                  # Button, Text, Card, Icon primitives
│   │   ├── scheduler/
│   │   │   ├── TimelineView.tsx # Visual morning timeline
│   │   │   └── PracticeBlock.tsx
│   │   ├── timer/
│   │   │   ├── ProgressRing.tsx # Animated SVG ring (Reanimated)
│   │   │   └── PhaseDisplay.tsx # Current phase + countdown
│   │   ├── streak/
│   │   │   ├── CalendarGrid.tsx # 12-week chain grid
│   │   │   ├── MandalaTracker.tsx # 48-day circular mandala visual
│   │   │   └── MilestoneCard.tsx
│   │   ├── checkin/
│   │   │   └── EnergySlider.tsx # 1-5 rating widget
│   │   └── accountability/
│   │       └── CircleStatus.tsx # Morning circle real-time status
│   │
│   ├── hooks/
│   │   ├── useScheduler.ts      # Wake time calculation logic
│   │   ├── useTimer.ts          # Phase-based countdown engine
│   │   ├── useStreak.ts         # Streak read/write/compute + milestones
│   │   ├── useAlarm.ts          # Alarm scheduling/cancellation
│   │   ├── useNotifications.ts  # Permission + registration
│   │   ├── useInsights.ts       # Pattern analysis for AI coach
│   │   └── useCheckin.ts        # Energy check-in CRUD
│   │
│   ├── services/
│   │   ├── storage/
│   │   │   ├── index.ts         # Unified API — Supabase swap point
│   │   │   ├── mmkv.ts          # MMKV implementation (MVP)
│   │   │   └── keys.ts          # All storage key constants
│   │   ├── notifications/
│   │   │   ├── alarm.ts         # Schedule/cancel/reschedule alarm
│   │   │   └── evening-prompt.ts# Configurable nightly reminder
│   │   ├── audio/
│   │   │   └── soundscape.ts    # expo-av: bells, ambience, rain
│   │   └── haptics/
│   │       └── patterns.ts      # Named haptic patterns
│   │
│   ├── store/index.ts           # Zustand store
│   ├── constants/
│   │   ├── practices.ts         # Phase definitions — core domain logic
│   │   ├── milestones.ts        # Streak milestone names
│   │   ├── intentions.ts        # 7 rotating morning intentions
│   │   ├── futureYouMessages.ts # Default "Future You" messages
│   │   └── theme.ts             # Colors, spacing, typography
│   ├── types/index.ts           # All TypeScript interfaces
│   └── utils/
│       ├── time.ts              # Wake time math, formatting
│       └── streak.ts            # Chain calculation helpers
│
└── assets/
    └── audio/                   # Bell sounds, ambience (MP3/OGG)
```

---

## Key Dependencies

```json
{
  "zustand": "^5.x",
  "react-native-mmkv": "^3.x",
  "expo-notifications": "~0.29.x",
  "expo-haptics": "~14.x",
  "expo-av": "~15.x",
  "expo-keep-awake": "~14.x",
  "react-native-reanimated": "~3.x",
  "react-native-gesture-handler": "~2.x",
  "react-native-svg": "~15.x",
  "date-fns": "^3.x",
  "expo-blur": "~14.x",
  "expo-camera": "~16.x"
}
```

---

## Data Models (`src/types/index.ts`)

```typescript
interface Schedule {
  officeStartTime: string;         // "09:00" 24h
  commuteMinutes: number;
  gettingReadyMinutes: number;
  bufferMinutes: number;           // default 10
  practices: ScheduledPractice[];
  weeklyPlan: WeeklyPlan;          // per-day practice selection
  calculatedWakeTime: string;      // derived, stored for display
  alarmEnabled: boolean;
  alarmDismissMode: 'breath' | 'tap-sequence' | 'qr-scan';
  eveningNotificationTime: string; // "21:30"
  windDownEnabled: boolean;
}

interface WeeklyPlan {
  monday: string[];    // practice ids enabled this day
  tuesday: string[];
  wednesday: string[];
  thursday: string[];
  friday: string[];
  saturday: string[];
  sunday: string[];    // empty = rest day
}

interface ScheduledPractice {
  id: string;          // 'angamardana' | 'shambhavi'
  enabled: boolean;
  durationMinutes: number;
  order: number;
}

interface Practice {
  id: string;
  name: string;
  defaultDurationMinutes: number;
  phases: PracticePhase[];
}

interface PracticePhase {
  id: string;
  name: string;
  description: string;
  durationSeconds: number;
  bellOnStart: boolean;
}

interface PracticeSession {
  id: string;
  practiceId: string;
  date: string;                    // "2026-03-12"
  startedAt: number;               // Unix timestamp
  completedAt: number | null;
  durationSeconds: number;         // actual time spent
  completed: boolean;
  energyBefore: number | null;     // 1-5
  energyAfter: number | null;
}

interface DailyLog {
  date: string;
  sessionsCompleted: string[];     // PracticeSession ids
  allPracticesComplete: boolean;   // drives streak chain
  intention: string | null;
  journalEntry: string | null;
}

interface StreakState {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  totalDaysCompleted: number;
  mandalaProgress: number;         // 0-48 (resets on crack)
  mandalaCount: number;            // completed mandalas
}

interface FutureYouMessage {
  id: string;
  text: string;
  audioUri: string | null;         // user's own voice recording
  createdAt: number;
}
```

---

## Core Business Logic

### Wake Time Formula (useScheduler.ts)
```
wakeTime = officeStart - commute - gettingReady - sum(todaysPracticeDurations) - buffer
```
Recalculates live on every input change. Different per day based on WeeklyPlan.

### Practice Phases (`src/constants/practices.ts`)
**Angamardana** (default 70 min):
Centering (2 min) → Warm-Up (10 min) → Main Sequence 1 (20 min) → Main Sequence 2 (20 min) → Cool-Down (10 min) → Shavasana (8 min)

**Shambhavi Kriya** (default 30 min):
Preparation & Nadi Shuddhi (5 min) → Shambhavi Kriya (17 min) → Rest (8 min)

Bell sound + haptic fires on every phase transition.

### Streak Logic (useStreak.ts)
- Day = complete when `DailyLog.allPracticesComplete === true`
- Streak increments if `lastCompletedDate` is today or yesterday
- AppState listener recalculates on every app foreground
- Mandala progress increments with streak; resets to 0 on miss
- Edge case: completion after midnight counts toward previous day within 2 hours

### Alarm Architecture
- `expo-notifications` → `scheduleNotificationAsync` with `CalendarTrigger`
- Different wake time per day of week (WeeklyPlan aware)
- Notification tap deep-links to `/alarm/dismiss` via `url` field
- Dismiss screen: full-screen modal, no back navigation
- Action-to-dismiss: breath cycles (10x animated guide) OR tap sequence OR QR scan
- Re-schedule tomorrow's alarm immediately after dismissal

---

## Spiritual Milestones

| Streak | Name |
|--------|------|
| 3 days | Establishing Discipline |
| 7 days | Inner Stability |
| 21 days | Habit Locked |
| 48 days | Mandala Complete |
| 90 days | Transformation Cycle |

---

## Feature Coverage by Version

### MVP (v1)
Smart Wake-Up System, Sadhana Scheduler, Practice Companion (timer + soundscapes), Night-Before Ritual, Streaks + Mandala Tracker, Energy Check-In

### v2
Identity & Mindset (journaling, Future You messages, affirmations), Accountability (Morning Circle, partner, rescue mode), Office Integration (calendar sync, widget), Progress Dashboard

### v3
AI Coach, Website (Next.js), Public accountability page, Supabase backend, Community board

---

## Build Order

### Phase 1 — Foundation
1. Scaffold Expo project, install all dependencies
2. Configure Expo Router, folder structure, TypeScript
3. Theme constants, TypeScript interfaces
4. Storage service abstraction (MMKV behind `storage/index.ts`)
5. Zustand store skeleton

### Phase 2 — Sadhana Scheduler
6. `useScheduler` hook — live wake time math, weekly plan aware
7. Onboarding: Welcome + Scheduler Setup screens
8. Settings screen
9. `TimelineView` component
10. `WeeklyPlan` editor
11. Persist to MMKV, surface on Home

### Phase 3 — Notifications & Alarm
12. Notification permissions (onboarding)
13. `alarm.ts` — weekly-plan aware scheduling
14. `evening-prompt.ts` + wind-down prompt
15. Alarm Dismiss screen (breath counter)
16. Alarm Dismiss screen (tap-sequence)
17. Morning Ritual screen
18. Wire notification tap → deep link

### Phase 4 — Practice Timer
19. `useTimer` hook
20. `ProgressRing` (SVG + Reanimated)
21. `PhaseDisplay` component
22. Timer screen (Sadhana Mode — focus, no notifications)
23. Bell + haptics on phase transitions
24. Soundscapes (bells, ambience, rain, silence)
25. Timer Complete + Energy Check-In
26. Save session + update DailyLog

### Phase 5 — Streak Calendar + Mandala
27. `useStreak` hook
28. `CalendarGrid` (12-week)
29. `MandalaTracker` (48-day circular visual)
30. `MilestoneCard`
31. Streak screen + milestone celebration modal

### Phase 6 — Polish & Home Screen
32. Home screen with real data
33. Compassionate miss handling
34. AppState streak recalculation
35. Edge cases, splash screen, app icon

### Phase 7 — Identity & Mindset (v2)
36. Journal prompt post-practice
37. Affirmations engine
38. Monthly reflection screen
39. Future You message recorder (text + voice)

### Phase 8 — Accountability (v2)
40. Morning Accountability Circle
41. Practice partner system
42. Rescue mode + calendar sync

### Phase 9 — Progress Dashboard (v2)
43. Practice heatmap (full year)
44. Energy correlation graph
45. AI Coach insights screen

### Phase 10 — Website + Backend (v3)
46. Supabase (replace mmkv.ts, same interface)
47. Auth flow
48. Next.js website — profile page, practice log, community board

---

## Supabase Migration Path
Replace `src/services/storage/mmkv.ts` with `src/services/storage/supabase.ts`.
Same interface from `src/services/storage/index.ts` — all hooks unaffected.

---

## Verification Checklist

- [ ] Scheduler: office time + practices → correct wake time + full timeline
- [ ] Weekly plan: different practices per day → different wake times
- [ ] Alarm: notification → dismiss screen → breath counter → morning ritual → tomorrow re-scheduled
- [ ] Timer: phase transitions → bell + haptic → complete → energy check-in → session saved
- [ ] Soundscapes: each plays and stops cleanly
- [ ] Streak: consecutive days → increments → milestones fire at 3/7/21/48 days
- [ ] Mandala: miss a day → cracks, resets to 0
- [ ] Evening prompt: arrives at configured time
- [ ] Miss a day → compassionate message on next open
- [ ] App works fully offline
- [ ] Real device required for notifications + haptics
