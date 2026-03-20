import { View, StyleSheet, SafeAreaView, ScrollView, Modal } from 'react-native';
import { useSadhanaStore } from '../../src/store';
import { useStreak } from '../../src/hooks/useStreak';
import { COLORS, SPACING } from '../../src/constants/theme';
import { MILESTONES, getNextMilestone } from '../../src/constants/milestones';
import CalendarGrid from '../../src/components/streak/CalendarGrid';
import MilestoneCard from '../../src/components/streak/MilestoneCard';
import BodyText from '../../src/components/ui/BodyText';
import Button from '../../src/components/ui/Button';
import Card from '../../src/components/ui/Card';

export default function StreakScreen() {
  const { streak, dailyLogs } = useStreak();
  const milestonesAchieved = useSadhanaStore((s) => s.milestonesAchieved);
  const justAchievedMilestone = useSadhanaStore((s) => s.justAchievedMilestone);
  const clearJustAchievedMilestone = useSadhanaStore((s) => s.clearJustAchievedMilestone);

  const nextMilestone = getNextMilestone(streak.currentStreak);
  const celebrationMilestone = MILESTONES.find((m) => m.days === justAchievedMilestone);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <BodyText size="xxl" weight="bold" style={styles.title}>Your Practice</BodyText>

        {/* Streak stats */}
        <View style={styles.statsRow}>
          <Card elevated style={styles.statCard}>
            <BodyText style={styles.statNumber}>{streak.currentStreak}</BodyText>
            <BodyText size="xs" variant="muted">Current streak</BodyText>
          </Card>
          <Card elevated style={styles.statCard}>
            <BodyText style={styles.statNumber}>{streak.longestStreak}</BodyText>
            <BodyText size="xs" variant="muted">Longest streak</BodyText>
          </Card>
          <Card elevated style={styles.statCard}>
            <BodyText style={styles.statNumber}>{streak.totalDaysCompleted}</BodyText>
            <BodyText size="xs" variant="muted">Total days</BodyText>
          </Card>
        </View>

        {/* Mandala progress */}
        <Card elevated style={styles.mandalaCard}>
          <View style={styles.mandalaHeader}>
            <BodyText size="sm" weight="semibold">Mandala Progress</BodyText>
            <BodyText size="xs" variant="muted">{streak.mandalaProgress}/48 days</BodyText>
          </View>
          <View style={styles.mandalaBar}>
            <View style={[styles.mandalaFill, { width: `${(streak.mandalaProgress / 48) * 100}%` }]} />
          </View>
          {streak.mandalaCount > 0 && (
            <BodyText size="xs" variant="gold" style={{ marginTop: SPACING.xs }}>
              🌀 {streak.mandalaCount} mandala{streak.mandalaCount > 1 ? 's' : ''} completed
            </BodyText>
          )}
          {nextMilestone && (
            <BodyText size="xs" variant="muted" style={{ marginTop: SPACING.xs }}>
              Next: {nextMilestone.name} in {nextMilestone.days - streak.currentStreak} days
            </BodyText>
          )}
        </Card>

        {/* Calendar grid */}
        <Card style={styles.calendarCard}>
          <BodyText size="sm" weight="semibold" variant="secondary" style={{ marginBottom: SPACING.md }}>
            Last 12 Weeks
          </BodyText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <CalendarGrid dailyLogs={dailyLogs} weeks={12} />
          </ScrollView>
        </Card>

        {/* Milestones */}
        <BodyText size="sm" weight="semibold" variant="secondary" style={styles.milestonesTitle}>
          Milestones
        </BodyText>
        {MILESTONES.map((m) => (
          <MilestoneCard
            key={m.days}
            milestone={m}
            achieved={milestonesAchieved.includes(m.days)}
            currentStreak={streak.currentStreak}
          />
        ))}
      </ScrollView>

      {/* Milestone celebration modal */}
      <Modal visible={!!celebrationMilestone} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <BodyText style={{ fontSize: 64, textAlign: 'center', marginBottom: SPACING.sm }}>
              {celebrationMilestone?.icon}
            </BodyText>
            <BodyText size="xxl" weight="bold" style={styles.modalTitle}>
              {celebrationMilestone?.name}
            </BodyText>
            <BodyText size="sm" variant="secondary" style={styles.modalDesc}>
              {celebrationMilestone?.description}
            </BodyText>
            <Button
              label="Continue"
              onPress={clearJustAchievedMilestone}
              style={{ marginTop: SPACING.xl }}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: SPACING.xl, gap: SPACING.md, paddingBottom: SPACING.xxl },
  title: { marginBottom: SPACING.sm },
  statsRow: { flexDirection: 'row', gap: SPACING.sm },
  statCard: { flex: 1, alignItems: 'center', paddingVertical: SPACING.md },
  statNumber: { fontSize: 32, fontWeight: '700', color: COLORS.gold },
  mandalaCard: {},
  mandalaHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.sm },
  mandalaBar: { height: 6, backgroundColor: COLORS.streakEmpty, borderRadius: 3, overflow: 'hidden' },
  mandalaFill: { height: '100%', backgroundColor: COLORS.gold, borderRadius: 3 },
  calendarCard: { paddingBottom: SPACING.sm },
  milestonesTitle: { marginTop: SPACING.sm },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', alignItems: 'center', justifyContent: 'center', padding: SPACING.xl },
  modalCard: { backgroundColor: COLORS.bgCard, borderRadius: 24, padding: SPACING.xl, alignItems: 'center', width: '100%', borderWidth: 1, borderColor: COLORS.goldDim },
  modalTitle: { color: COLORS.gold, textAlign: 'center', marginBottom: SPACING.sm },
  modalDesc: { textAlign: 'center', lineHeight: 22 },
});
