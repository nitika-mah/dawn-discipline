import { useState } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { useSadhanaStore } from '../../src/store';
import { useScheduler } from '../../src/hooks/useScheduler';
import { scheduleWeeklyAlarms, cancelAllAlarms } from '../../src/services/notifications/alarm';
import { scheduleEveningPrompt, cancelEveningPrompt } from '../../src/services/notifications/evening-prompt';
import { Schedule } from '../../src/types';
import { COLORS, SPACING } from '../../src/constants/theme';
import { formatTimeDisplay } from '../../src/utils/time';
import BodyText from '../../src/components/ui/BodyText';
import Button from '../../src/components/ui/Button';
import Card from '../../src/components/ui/Card';
import TimelineView from '../../src/components/scheduler/TimelineView';

export default function SettingsScreen() {
  const { schedule, setSchedule } = useSadhanaStore();
  const { wakeTimeDisplay, timeline } = useScheduler(schedule);
  const [saving, setSaving] = useState(false);

  if (!schedule) return null;

  const updateSchedule = async (updates: Partial<Schedule>) => {
    const updated = { ...schedule, ...updates };
    setSchedule(updated);
    setSaving(true);
    await cancelAllAlarms();
    if (updated.alarmEnabled) await scheduleWeeklyAlarms(updated);
    if (updates.eveningNotificationTime) {
      await cancelEveningPrompt();
      await scheduleEveningPrompt(updated.eveningNotificationTime);
    }
    setSaving(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <BodyText size="xxl" weight="bold" style={styles.title}>Settings</BodyText>

        {/* Wake time summary */}
        <Card elevated style={styles.wakeCard}>
          <BodyText size="xs" variant="muted">Calculated wake time</BodyText>
          <BodyText style={styles.wakeTime}>{wakeTimeDisplay}</BodyText>
        </Card>

        {/* Alarm */}
        <Card style={styles.section}>
          <BodyText size="sm" weight="semibold" variant="secondary" style={styles.sectionTitle}>Alarm</BodyText>
          <View style={styles.row}>
            <BodyText size="sm">Enable alarm</BodyText>
            <Switch
              value={schedule.alarmEnabled}
              onValueChange={(v) => updateSchedule({ alarmEnabled: v })}
              trackColor={{ true: COLORS.gold }}
              thumbColor={COLORS.textPrimary}
            />
          </View>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <BodyText size="sm">Dismiss mode</BodyText>
              <BodyText size="xs" variant="muted">How to turn off the alarm</BodyText>
            </View>
          </View>
          <View style={styles.dismissOptions}>
            {(['breath', 'tap-sequence'] as const).map((mode) => (
              <TouchableOpacity
                key={mode}
                onPress={() => updateSchedule({ alarmDismissMode: mode })}
                style={[styles.dismissOption, schedule.alarmDismissMode === mode && styles.dismissSelected]}
              >
                <BodyText size="xs" style={{ color: schedule.alarmDismissMode === mode ? COLORS.gold : COLORS.textMuted }}>
                  {mode === 'breath' ? '🌬️ Breath Count' : '👆 Tap Sequence'}
                </BodyText>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Evening prompt */}
        <Card style={styles.section}>
          <BodyText size="sm" weight="semibold" variant="secondary" style={styles.sectionTitle}>Evening Reminder</BodyText>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <BodyText size="sm">Prep reminder</BodyText>
              <BodyText size="xs" variant="muted">
                "Lay out your mat. Set your intention."
              </BodyText>
            </View>
            <BodyText size="sm" variant="gold">
              {formatTimeDisplay(schedule.eveningNotificationTime)}
            </BodyText>
          </View>
        </Card>

        {/* Practices */}
        <Card style={styles.section}>
          <BodyText size="sm" weight="semibold" variant="secondary" style={styles.sectionTitle}>Practices</BodyText>
          {schedule.practices.map((p) => (
            <View key={p.id} style={styles.row}>
              <BodyText size="sm" style={{ flex: 1 }}>
                {p.id === 'angamardana' ? 'Angamardana' : 'Shambhavi Kriya'}
              </BodyText>
              <BodyText size="sm" variant="gold">{p.durationMinutes} min</BodyText>
            </View>
          ))}
          <BodyText size="xs" variant="muted" style={{ marginTop: SPACING.sm }}>
            To edit durations or practices, complete onboarding setup again.
          </BodyText>
        </Card>

        {/* Timeline preview */}
        {timeline.length > 0 && (
          <Card style={styles.section}>
            <BodyText size="sm" weight="semibold" variant="secondary" style={styles.sectionTitle}>Morning Timeline</BodyText>
            <TimelineView entries={timeline} />
          </Card>
        )}

        {saving && (
          <BodyText size="xs" variant="muted" style={{ textAlign: 'center' }}>
            Updating alarms...
          </BodyText>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: SPACING.xl, gap: SPACING.md, paddingBottom: SPACING.xxl },
  title: { marginBottom: SPACING.sm },
  wakeCard: { alignItems: 'center', paddingVertical: SPACING.lg },
  wakeTime: { fontSize: 48, fontWeight: '700', color: COLORS.gold, letterSpacing: -2 },
  section: {},
  sectionTitle: { marginBottom: SPACING.sm },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: SPACING.sm },
  dismissOptions: { flexDirection: 'row', gap: SPACING.sm, flexWrap: 'wrap', marginTop: SPACING.xs },
  dismissOption: { paddingHorizontal: SPACING.sm, paddingVertical: SPACING.xs, borderRadius: 99, borderWidth: 1, borderColor: COLORS.border },
  dismissSelected: { borderColor: COLORS.gold, backgroundColor: COLORS.bgElevated },
});
