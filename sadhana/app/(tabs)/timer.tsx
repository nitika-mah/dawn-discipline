import { View, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useSadhanaStore } from '../../src/store';
import { useScheduler } from '../../src/hooks/useScheduler';
import { PRACTICES } from '../../src/constants/practices';
import { COLORS, SPACING, RADIUS } from '../../src/constants/theme';
import { formatDuration, getTodayDayOfWeek } from '../../src/utils/time';
import BodyText from '../../src/components/ui/BodyText';
import Card from '../../src/components/ui/Card';

export default function TimerTab() {
  const schedule = useSadhanaStore((s) => s.schedule);
  const { todayPracticeIds } = useScheduler(schedule);

  const allPractices = Object.values(PRACTICES);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <BodyText size="xxl" weight="bold" style={styles.title}>Practice</BodyText>
        <BodyText size="sm" variant="secondary" style={styles.subtitle}>
          Tap a practice to begin. Phone enters focus mode.
        </BodyText>

        {allPractices.map((practice) => {
          const isToday = todayPracticeIds.includes(practice.id);
          return (
            <TouchableOpacity
              key={practice.id}
              onPress={() => router.push(`/timer/${practice.id}`)}
              activeOpacity={0.8}
            >
              <Card elevated style={styles.card}>
                <View style={[styles.colorBar, { backgroundColor: practice.color }]} />
                <View style={styles.cardContent}>
                  <View style={{ flex: 1 }}>
                    <BodyText size="lg" weight="semibold">{practice.name}</BodyText>
                    <BodyText size="sm" variant="secondary" style={{ marginTop: 4, lineHeight: 18 }} numberOfLines={2}>
                      {practice.description}
                    </BodyText>
                    <BodyText size="xs" variant="muted" style={{ marginTop: SPACING.sm }}>
                      {practice.phases.length} phases · {formatDuration(practice.defaultDurationMinutes)}
                    </BodyText>
                  </View>
                  {isToday && (
                    <View style={styles.todayBadge}>
                      <BodyText size="xs" style={{ color: COLORS.gold }}>Today</BodyText>
                    </View>
                  )}
                </View>
              </Card>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  container: { flex: 1, padding: SPACING.xl, gap: SPACING.md },
  title: { marginBottom: SPACING.xs },
  subtitle: { marginBottom: SPACING.sm },
  card: { overflow: 'hidden', padding: 0 },
  colorBar: { height: 4, width: '100%' },
  cardContent: { flexDirection: 'row', alignItems: 'flex-start', padding: SPACING.md, gap: SPACING.sm },
  todayBadge: {
    borderWidth: 1,
    borderColor: COLORS.goldDim,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
});
