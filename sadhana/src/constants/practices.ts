import { Practice } from '../types';

export const PRACTICES: Record<string, Practice> = {
  angamardana: {
    id: 'angamardana',
    name: 'Angamardana',
    description: 'A full-body physical preparation that builds a foundation of strength, flexibility, and endurance.',
    defaultDurationMinutes: 70,
    color: '#E05D44',
    phases: [
      {
        id: 'centering',
        name: 'Centering',
        description: 'Settle into the practice. Sit comfortably and bring awareness inward.',
        durationSeconds: 120,
        bellOnStart: true,
      },
      {
        id: 'warmup',
        name: 'Warm-Up',
        description: 'Gentle mobilization of joints and activation of muscles.',
        durationSeconds: 600,
        bellOnStart: true,
      },
      {
        id: 'sequence_1',
        name: 'Main Sequence — Part 1',
        description: 'Core Angamardana movements. Stay present with each posture.',
        durationSeconds: 1200,
        bellOnStart: true,
      },
      {
        id: 'sequence_2',
        name: 'Main Sequence — Part 2',
        description: 'Deeper intensity. Notice sensations without resistance.',
        durationSeconds: 1200,
        bellOnStart: true,
      },
      {
        id: 'cooldown',
        name: 'Cool-Down',
        description: 'Gradually release tension and return to baseline.',
        durationSeconds: 600,
        bellOnStart: true,
      },
      {
        id: 'shavasana',
        name: 'Shavasana',
        description: 'Complete stillness. Allow the body to integrate the practice.',
        durationSeconds: 480,
        bellOnStart: true,
      },
    ],
  },

  shambhavi: {
    id: 'shambhavi',
    name: 'Shambhavi Mahamudra',
    description: 'A powerful kriya that works on the energy body, bringing inner stillness and clarity.',
    defaultDurationMinutes: 30,
    color: '#6E8EDA',
    phases: [
      {
        id: 'preparation',
        name: 'Preparation & Nadi Shuddhi',
        description: 'Purification of the energy channels. Breathe slowly and consciously.',
        durationSeconds: 300,
        bellOnStart: true,
      },
      {
        id: 'kriya',
        name: 'Shambhavi Kriya',
        description: 'The kriya itself. Follow the process without interference.',
        durationSeconds: 1020,
        bellOnStart: true,
      },
      {
        id: 'rest',
        name: 'Rest',
        description: 'Remain absolutely still. Do not move until the bell sounds.',
        durationSeconds: 480,
        bellOnStart: true,
      },
    ],
  },
};

export const PRACTICE_LIST = Object.values(PRACTICES);
