export const MORNING_INTENTIONS = [
  'Today I practice for the being that I am, not the person I think I am.',
  'I show up before the world asks anything of me.',
  'This hour belongs to me. Everything else can wait.',
  'I do not practice to become — I practice to be.',
  'My body is a tool. Today I sharpen it.',
  'Stillness is not the absence of movement. It is the presence of self.',
  'Each breath is a return. Each posture is a homecoming.',
];

export const getDailyIntention = (date: string): string => {
  // Deterministic: same date always returns same intention
  const day = new Date(date).getDay();
  return MORNING_INTENTIONS[day % MORNING_INTENTIONS.length];
};
