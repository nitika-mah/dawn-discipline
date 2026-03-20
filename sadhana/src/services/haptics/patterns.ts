import * as Haptics from 'expo-haptics';

export const hapticPatterns = {
  phaseTransition: () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  },

  practiceComplete: async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium), 300);
    setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light), 600);
  },

  milestoneAchieved: async () => {
    for (let i = 0; i < 3; i++) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      await new Promise((r) => setTimeout(r, 200));
    }
  },

  tap: () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  },

  warning: () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  },
};
