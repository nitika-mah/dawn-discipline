import { Tabs, Redirect } from 'expo-router';
import { View } from 'react-native';
import { useSadhanaStore } from '../../src/store';
import { COLORS, FONT_SIZE } from '../../src/constants/theme';
import BodyText from '../../src/components/ui/BodyText';

function TabIcon({ focused, emoji, label }: { focused: boolean; emoji: string; label: string }) {
  return (
    <View style={{ alignItems: 'center', gap: 2 }}>
      <BodyText style={{ fontSize: FONT_SIZE.lg, opacity: focused ? 1 : 0.4 }}>{emoji}</BodyText>
    </View>
  );
}

export default function TabsLayout() {
  const onboardingComplete = useSadhanaStore((s) => s.onboardingComplete);

  if (!onboardingComplete) {
    return <Redirect href="/onboarding/welcome" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.bgCard,
          borderTopColor: COLORS.borderSubtle,
          borderTopWidth: 1,
          height: 72,
          paddingBottom: 12,
        },
        tabBarActiveTintColor: COLORS.gold,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: { fontSize: 10 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} emoji="🏠" label="Home" />,
        }}
      />
      <Tabs.Screen
        name="timer"
        options={{
          title: 'Practice',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} emoji="🧘" label="Practice" />,
        }}
      />
      <Tabs.Screen
        name="streak"
        options={{
          title: 'Streak',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} emoji="🔥" label="Streak" />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} emoji="⚙️" label="Settings" />,
        }}
      />
    </Tabs>
  );
}
