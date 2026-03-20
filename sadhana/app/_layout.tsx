import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSadhanaStore } from '../src/store';
import { useNotificationListener } from '../src/hooks/useNotifications';
import { COLORS } from '../src/constants/theme';

export default function RootLayout() {
  const hydrate = useSadhanaStore((s) => s.hydrate);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    hydrate().then(() => setReady(true));
  }, []);

  useNotificationListener();

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={COLORS.gold} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0D1117' } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="alarm/dismiss" options={{ presentation: 'fullScreenModal' }} />
        <Stack.Screen name="alarm/morning-ritual" options={{ presentation: 'fullScreenModal' }} />
        <Stack.Screen name="timer/[practice]" options={{ presentation: 'fullScreenModal' }} />
        <Stack.Screen name="timer/complete" options={{ presentation: 'modal' }} />
      </Stack>
    </>
  );
}
