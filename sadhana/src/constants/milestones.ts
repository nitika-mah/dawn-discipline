import { Milestone } from '../types';

export const MILESTONES: Milestone[] = [
  {
    days: 3,
    name: 'Establishing Discipline',
    description: 'You have begun to carve the first grooves of a new samskara.',
    icon: '🌱',
  },
  {
    days: 7,
    name: 'Inner Stability',
    description: 'Seven days of showing up. The foundation is forming.',
    icon: '🏔️',
  },
  {
    days: 21,
    name: 'Habit Locked',
    description: 'Twenty-one days — the neural patterns are deepening. This is becoming who you are.',
    icon: '🔒',
  },
  {
    days: 48,
    name: 'Mandala Complete',
    description: 'A full mandala. Forty-eight days of unbroken practice — a significant yogic cycle.',
    icon: '🌀',
  },
  {
    days: 90,
    name: 'Transformation Cycle',
    description: 'Ninety days. You have not just built a habit — you have transformed.',
    icon: '✨',
  },
];

export const getMilestoneForStreak = (streak: number): Milestone | null => {
  // Returns milestone if streak exactly hits a milestone day
  return MILESTONES.find((m) => m.days === streak) ?? null;
};

export const getNextMilestone = (streak: number): Milestone | null => {
  return MILESTONES.find((m) => m.days > streak) ?? null;
};
