# Sadhana — App Reference Document

## The Problem
- Can't wake up early enough consistently
- Office work dominates the day, leaving no space for practice
- No accountability or momentum to maintain practices
- Angamardana and Shambhavi Kriya feel optional rather than essential

## App Philosophy: "Sadhana First"
Your morning practice is non-negotiable infrastructure — like brushing your teeth. Everything in the app reinforces this identity shift.

---

## App Name

**Sadhana**

Sanskrit for "daily spiritual practice." Simple, deep, and already means exactly what the app does. The name is the mission.

Runner-ups considered:
- **Usha** — Sanskrit for goddess of dawn; short, beautiful, perfect for a morning practice app
- **Before The World** — poetic; captures that sacred window before office/life begins
- Others explored: RiseKriya, Nithya, Praana, Siddhi, Samskara, Arambha, Inward, Stillness

---

## Target Practices
- **Angamardana** — full body conditioning practice
- **Shambhavi Mahamudra Kriya** — powerful inner energy process

---

## Full Feature Set

### 1. Smart Wake-Up System
- Gradual alarm ladder — gentle vibration 20 mins before, soft alarm 10 mins before, firm alarm at wake time; gradual bell sound + ambient sounds
- **Action-to-dismiss alarm** — alarm cannot be swiped away; must complete one of: 10 conscious breaths, 1 min light breathing guide, 10 squats / Surya Namaskar, or scan yoga mat QR code. Creates an immediate behavior trigger the moment you wake.
- **Morning Ritual Screen** — on alarm, phone opens directly into practice mode and shows: *"Good Morning. Your Sadhana begins in 10 seconds. Today's Flow: Angamardana 70 min · Shambhavi 30 min"*
- **Sleep backward calculator** — input desired finish time, app calculates required wake time and ideal sleep time the night before
- "Don't break the chain" — visual streak calendar; every completed practice adds a link

### 2. Sadhana Scheduler (Smart Wake-Up Planner)
The core differentiator — instead of guessing when to wake up, the app calculates the exact required wake time automatically.

**User inputs once:**
- Office start time, getting ready time, commute time, buffer time
- Which practices to do each day + their durations (e.g. Angamardana 70 min, Shambhavi 30 min)

**App outputs a full Morning Timeline:**
```
6:05  Wake Up
6:10  Angamardana        (70 min)
7:20  Shambhavi Kriya    (30 min)
7:50  Shower / Get Ready (45 min)
8:35  Commute            (20 min)
9:30  Office
```
- Alarm is set automatically to the calculated wake time; no manual alarm setting needed
- **Weekly planner** — different practice combinations per day (e.g. Mon: both, Tue: Shambhavi only, Sun: rest); wake time recalculates automatically for each day
- **Dynamic adjustment** — if you slept late and less time is available, app recalculates and suggests a mini flow (e.g. Angamardana Lite 20 min + Shambhavi 20 min) so you never skip entirely
- **Progress optimization** — app tracks actual completion times and prompts: *"Your fastest Angamardana was 63 min. Want to update your duration?"*

### 3. Practice Companion
- Guided timer with cues — structured specifically for Angamardana and Shambhavi Kriya sequences; gentle audio/haptic cues per phase
- Offline-first — works without internet, zero friction in the morning
- "Minimum viable practice" mode — abbreviated version for days when time is tight; something > nothing
- Body readiness check-in — 10-second energy + sleep quality rating before starting; correlates with practice quality over time
- **Soundscapes** — optional ambient audio during practice: Himalayan bells, temple ambience, rain, silence timer

### 4. The Night-Before Ritual (Critical Missing Link)
- Evening prep prompt (9:30pm, configurable) — "Tomorrow's practice is at 6:00am. Lay out your mat. Set your intention."
- Wind-down mode — 15-min pre-sleep routine suggestion (no screens, breathing exercise) to ensure timely sleep
- "I'm ready for tomorrow" toggle — a nightly micro-commitment that psychologically primes the morning

### 5. Streaks — Spiritual, Not Gamified
- **Meaningful milestone names** instead of generic numbers:
  | Streak | Milestone name |
  |---|---|
  | 3 days | Establishing Discipline |
  | 7 days | Inner Stability |
  | 21 days | Habit Locked |
  | 48 days | Mandala Complete |
  | 90 days | Transformation Cycle |
- **Mandala Tracker** — 48 days is a significant cycle in yogic tradition. A circular mandala visual fills progressively each day. If you miss a day, the mandala cracks and must be restarted. Far more meaningful than a number counter.

### 6. Identity & Mindset Layer
- Practice identity journaling — single post-practice prompt: "How do you feel right now vs. yesterday when you skipped?"
- Subtle affirmations — "You've shown up 14 times. This is who you are now."
- Monthly auto-generated reflection — practice days, best streak, most common skip patterns
- **"Future You" messages** — when feeling lazy, app shows a message from your future self: *"You never regret doing your sadhana. But you always regret skipping it."* You can pre-record these in your own voice.

### 7. Accountability
- **Morning Accountability Circle** — private group of up to 5 friends/practitioners. Every morning shows real-time status:
  ```
  ✔ Rahul completed
  ✔ Arjun completed
  ⌛ You — pending
  ```
  The silent psychological presence of others creates consistency without shame.
- Practice partner system — link with one person; they see completions, not skips
- Compassionate miss handling — no shame; "Missed today. That's okay. Tomorrow is fresh. Want to set a different wake time?"
- Rescue mode — if morning is missed, suggests next available window from your calendar

### 8. AI Coach
- Silently observes patterns over weeks, then surfaces actionable insights:
  - *"You succeed more when you wake at 6:15 instead of 5:45."*
  - *"Tuesday and Thursday practices are often skipped — consider moving Angamardana to weekends."*
  - *"You usually practice after coffee."*
- Suggests schedule adjustments automatically based on observed patterns

### 9. Office Integration
- Calendar awareness — syncs with Google/Apple Calendar; adjusts practice scheduling around early meetings
- "Office starts in X hours" home screen widget — shows practice duration vs. time available
- Commute buffer calculator — factors commute time into morning feasibility

### 10. Progress & Insight Dashboard
- Practice heatmap — GitHub-style contribution graph across the year
- Energy correlation graph — self-rated energy on practice days vs. skip days over time
- Milestone moments — "You've done Shambhavi 100 times. That's X hours of practice."
- Mandala cycles completed, average wake time, best meditation duration — spiritual metrics, not just counts

### 11. Website (Companion)
- Public accountability page — optionally shareable URL showing streak and history
- Practice log — beautiful web view, exportable as PDF
- Community board — global practitioners active at the same time; "1,847 people practiced Shambhavi this morning"

---

## MVP — Build This First

1. **Smart alarm** with backward sleep calculator
2. **Practice timer** — Angamardana + Shambhavi Kriya sequences with phase cues
3. **Streak calendar** — "don't break the chain" visual
4. **Evening prep prompt** — nightly commitment ritual
5. **Energy check-in** — before and after practice

Everything else is v2. The MVP alone is enough to transform the morning routine.

---

## What Makes This Different

| Generic Habit App | Sadhana |
|---|---|
| Tracks any habit | Built around Isha practices specifically |
| Shame-based streaks | Compassion + momentum |
| Morning reminder only | Full 24hr ecosystem (night → morning) |
| No context awareness | Knows your office schedule |
| No "why" capture | Captures how practice feels |

---

## Tech Stack

| Layer | Choice |
|---|---|
| Mobile | React Native (one codebase, iOS + Android) |
| Backend | Supabase (auth + DB + real-time) |
| Notifications | Expo Push Notifications |
| Website | Next.js + Tailwind |
| Calendar sync | Google Calendar API |

---

## Project Status
- [x] Project scaffolded — `/Users/nitikamahiya/App/sadhana/`
- [x] MVP feature 1: Smart alarm + sleep calculator (Sadhana Scheduler + action-to-dismiss alarm)
- [x] MVP feature 2: Practice timer (Angamardana + Shambhavi — phases, bells, haptics, soundscapes)
- [x] MVP feature 3: Streak calendar + Mandala Tracker + milestone celebration
- [x] MVP feature 4: Evening prep prompt (scheduled notification)
- [x] MVP feature 5: Energy check-in (before + after each practice)
