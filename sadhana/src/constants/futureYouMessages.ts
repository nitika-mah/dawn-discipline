export const DEFAULT_FUTURE_YOU_MESSAGES = [
  "You never regret doing your sadhana. But you always regret skipping it.",
  "The version of you who skips is not the version you want to become.",
  "Get up. You will thank yourself in 90 minutes.",
  "This is the most important thing you will do today. Everything else is secondary.",
  "You have done this before. You know how good it feels. Go.",
  "The mat is waiting. It has always been waiting.",
  "You built this habit for a reason. Honor it.",
];

export const getRandomFutureYouMessage = (): string => {
  return DEFAULT_FUTURE_YOU_MESSAGES[
    Math.floor(Math.random() * DEFAULT_FUTURE_YOU_MESSAGES.length)
  ];
};
