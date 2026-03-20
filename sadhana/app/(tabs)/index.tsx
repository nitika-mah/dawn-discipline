import { View, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useSadhanaStore } from '../../src/store';
import { useScheduler } from '../../src/hooks/useScheduler';
import { useStreak } from '../../src/hooks/useStreak';
import { COLORS, SPACING } from '../../src/constants/theme';
import { PRACTICES } from '../../src/constants/practices';
import { formatDuration, getTodayDateString } from '../../src/utils/time';
import { getDailyIntention } from '../../src/constants/intentions';
import { getRandomFutureYouMessage } from '../../src/constants/futureYouMessages';
import BodyText from '../../src/components/ui/BodyText';
import Button from '../../src/components/ui/Button';
import Card from '../../src/components/ui/Card';
import TimelineView from '../../src/components/scheduler/TimelineView';

function WakeCountdown({ minutesUntilWake }: { minutesUntilWake: number }) {
  if (minutesUntilWake <= 0) return null;
  const h = Math.floor(minutesUntilWake / 60);
  const m = minutesUntilWake % 60;
  const label = h > 0 ? `${h}h ${m}m` : `${m}m`;
  return (
    <BodyText size="xs" variant="muted" style={{ marginTop: SPACING.xs }}>
      Wake in {label}
    </BodyText>
  );
}

export default function HomeScreen() {
  const schedule = useSadhanaStore((s) => s.schedule);
  const dailyLogs = useSadhanaStore((s) => s.dailyLogs);
  const { streak } = useStreak();
  const { wakeTimeDisplay, minutesUntilWake, timeline, todayPracticeIds } = useScheduler(schedule);

  const today = getTodayDateString();
  const todayLog = dailyLogs[today];
  const completedToday = todayLog?.sessionsCompleted.length ?? 0;
  const allDoneToday = todayLog?.allPracticesComplete ?? false;
  const intention = getDailyIntention(today);
  const missedYesterday = (() => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = yesterday.toISOString().slice(0, 10);
    return !dailyLogs[yStr]?.allPracticesComplete && streak.currentStreak === 0;
  })();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <BodyText size="xs" variant="muted">{today}</BodyText>
            <BodyText size="xxl" weight="bold" style={{ color: COLORS.gold }}>
              Good {new Date().getHours() < 12 ? 'Morning' : 'Day'} 🪷
            </BodyText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <BodyText size="xxl" weight="bold" style={{ color: COLORS.gold }}>
              {streak.currentStreak}
            </BodyText>
            <BodyText size="xs" variant="muted">day streak 🔥</BodyText>
          </View>
        </View>

        {/* Missed yesterday compassionate message */}
        {missedYesterday && (
          <Card style={styles.missCard}>
            <BodyText size="sm" variant="secondary">
              Yesterday's practice was missed. That's okay. Today is a fresh start.
            </BodyText>
          </Card>
        )}

        {/* Wake time card */}
        <Card elevated style={styles.wakeCard}>
          <BodyText size="xs" variant="muted">Wake up at</BodyText>
          <BodyText style={styles.wakeTime}>{wakeTimeDisplay}</BodyText>
          <WakeCountdown minutesUntilWake={minutesUntilWake} />
        </Card>

        {/* Today's practices */}
        {todayPracticeIds.length > 0 && (
          <Card style={styles.section}>
            <BodyText size="sm" weight="semibold" variant="secondary" style={{ marginBottom: SPACING.sm }}>
              Today's Practices
            </BodyText>
            {todayPracticeIds.map((id) => {
              const p = PRACTICES[id];
              if (!p) return null;
              const done = todayLog?.sessionsCompleted.some((sid) => sid.includes(id));
              return (
                <View key={id} style={styles.practiceRow}>
                  <View style={[styles.practiceDot, { backgroundColor: done ? p.color : COLORS.borderSubtle }]} />
                  <BodyText size="sm" style={{ flex: 1, color: done ? COLORS.textSecondary : COLORS.textPrimary }}>
                    {p.name}
                  </BodyText>
                  <BodyText size="xs" variant="muted">{formatDuration(p.defaultDurationMinutes)}</BodyText>
                </View>
              );
            })}
            {!allDoneToday && (
              <Button
                label="Begin Practice"
                onPress={() => router.push('/(tabs)/timer')}
                style={{ marginTop: SPACING.md }}
              />
            )}
            {allDoneToday && (
              <BodyText size="sm" style={{ color: COLORS.success, marginTop: SPACING.sm, textAlign: 'center' }}>
                ✓ All practices complete for today
              </BodyText>
            )}
          </Card>
        )}

        {/* Morning intention */}
        <Card style={styles.section}>
          <BodyText size="xs" variant="muted" style={{ marginBottom: SPACING.xs }}>Today's intention</BodyText>
          <BodyText size="sm" variant="secondary" style={{ lineHeight: 20, fontStyle: 'italic' }}>
            "{intention}"
          </BodyText>
        </Card>

        {/* Future you message teaser */}
        <Card style={[styles.section, { borderColor: COLORS.goldDim }]}>
          <BodyText size="xs" variant="muted" style={{ marginBottom: SPACING.xs }}>From your future self</BodyText>
          <BodyText size="sm" variant="secondary" style={{ lineHeight: 20 }}>
            {getRandomFutureYouMessage()}
          </BodyText>
        </Card>

        {/* Timeline */}
        {timeline.length > 0 && (
          <Card style={styles.section}>
            <BodyText size="sm" weight="semibold" variant="secondary" style={{ marginBottom: SPACING.sm }}>
              Morning Timeline
            </BodyText>
            <TimelineView entries={timeline} />
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: SPACING.xl, gap: SPACING.md, paddingBottom: SPACING.xxl },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: SPACING.sm },
  missCard: { borderColor: COLORS.amberDim, backgroundColor: '#1A1408' },
  wakeCard: { alignItems: 'center', paddingVertical: SPACING.lg },
  wakeTime: { fontSize: 48, fontWeight: '700', color: COLORS.gold, letterSpacing: -2 },
  section: {},
  practiceRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, paddingVertical: SPACING.xs },
  practiceDot: { width: 8, height: 8, borderRadius: 4 },
});
