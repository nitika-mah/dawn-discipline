import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useSadhanaStore } from '../../src/store';
import { useScheduler } from '../../src/hooks/useScheduler';
import { PRACTICES } from '../../src/constants/practices';
import { COLORS, SPACING } from '../../src/constants/theme';
import { getTodayDateString } from '../../src/utils/time';
import { getDailyIntention } from '../../src/constants/intentions';
import BodyText from '../../src/components/ui/BodyText';
import Button from '../../src/components/ui/Button';
import Card from '../../src/components/ui/Card';

export default function MorningRitualScreen() {
  const schedule = useSadhanaStore((s) => s.schedule);
  const { wakeTimeDisplay, todayPracticeIds, todayTotalPracticeMinutes } = useScheduler(schedule);
  const today = getTodayDateString();
  const intention = getDailyIntention(today);

  return (
    <View style={styles.container}>
      <BodyText size="xs" variant="muted">{wakeTimeDisplay}</BodyText>
      <BodyText style={styles.greeting}>Good Morning 🪷</BodyText>
      <BodyText size="sm" variant="secondary" style={styles.intention}>
        "{intention}"
      </BodyText>

      <Card elevated style={styles.flowCard}>
        <BodyText size="xs" variant="muted" style={{ marginBottom: SPACING.sm }}>
          Today's Sadhana
        </BodyText>
        {todayPracticeIds.map((id) => {
          const p = PRACTICES[id];
          if (!p) return null;
          const duration = schedule?.practices.find((sp) => sp.id === id)?.durationMinutes ?? p.defaultDurationMinutes;
          return (
            <View key={id} style={styles.practiceRow}>
              <View style={[styles.dot, { backgroundColor: p.color }]} />
              <BodyText size="sm" style={{ flex: 1 }}>{p.name}</BodyText>
              <BodyText size="sm" variant="muted">{duration} min</BodyText>
            </View>
          );
        })}
        <BodyText size="xs" variant="muted" style={{ marginTop: SPACING.sm }}>
          Total: {todayTotalPracticeMinutes} minutes
        </BodyText>
      </Card>

      {todayPracticeIds.length > 0 && (
        <Button
          label={`Begin ${PRACTICES[todayPracticeIds[0]]?.name ?? 'Practice'}`}
          onPress={() => router.replace(`/timer/${todayPracticeIds[0]}`)}
          style={styles.btn}
        />
      )}
      <Button
        label="Go to Home"
        onPress={() => router.replace('/(tabs)/')}
        variant="ghost"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  greeting: { fontSize: 40, fontWeight: '700', color: COLORS.gold, letterSpacing: -1, textAlign: 'center' },
  intention: { textAlign: 'center', fontStyle: 'italic', lineHeight: 22, maxWidth: 300 },
  flowCard: { width: '100%', marginTop: SPACING.sm },
  practiceRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, paddingVertical: SPACING.xs },
  dot: { width: 8, height: 8, borderRadius: 4 },
  btn: { width: '100%' },
});
