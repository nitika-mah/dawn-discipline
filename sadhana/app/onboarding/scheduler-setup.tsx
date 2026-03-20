import { useState, useMemo } from 'react';
import {
  View, StyleSheet, SafeAreaView, ScrollView,
  TextInput, Switch, TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../src/constants/theme';
import { Schedule, ScheduledPractice, WeeklyPlan } from '../../src/types';
import { useSadhanaStore } from '../../src/store';
import { requestNotificationPermissions } from '../../src/hooks/useNotifications';
import { scheduleWeeklyAlarms } from '../../src/services/notifications/alarm';
import { scheduleEveningPrompt } from '../../src/services/notifications/evening-prompt';
import { PRACTICES } from '../../src/constants/practices';
import { calculateWakeTime, formatTimeDisplay } from '../../src/utils/time';
import Button from '../../src/components/ui/Button';
import BodyText from '../../src/components/ui/BodyText';
import Card from '../../src/components/ui/Card';
import TimelineView from '../../src/components/scheduler/TimelineView';

const ALL_DAYS = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'] as const;
const DAY_SHORT = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

function NumberInput({ label, value, onChange, suffix = 'min' }: {
  label: string; value: number; onChange: (v: number) => void; suffix?: string;
}) {
  return (
    <View style={inputStyles.row}>
      <BodyText size="sm" variant="secondary" style={{ flex: 1 }}>{label}</BodyText>
      <View style={inputStyles.inputWrap}>
        <TouchableOpacity onPress={() => onChange(Math.max(0, value - 5))} style={inputStyles.btn}>
          <BodyText size="lg" variant="gold">−</BodyText>
        </TouchableOpacity>
        <BodyText size="sm" weight="semibold" style={inputStyles.val}>
          {value} {suffix}
        </BodyText>
        <TouchableOpacity onPress={() => onChange(value + 5)} style={inputStyles.btn}>
          <BodyText size="lg" variant="gold">+</BodyText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const inputStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: SPACING.sm },
  inputWrap: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  btn: { padding: SPACING.sm },
  val: { minWidth: 64, textAlign: 'center' },
});

export default function SchedulerSetupScreen() {
  const { setSchedule, setOnboardingComplete } = useSadhanaStore();

  const [officeHour, setOfficeHour] = useState(9);
  const [officeMinute, setOfficeMinute] = useState(30);
  const [commute, setCommute] = useState(20);
  const [getReady, setGetReady] = useState(45);
  const [buffer, setBuffer] = useState(10);
  const [angamardanaDuration, setAngamardanaDuration] = useState(70);
  const [shambhaviDuration, setShambhaviDuration] = useState(30);
  const [enableAngamardana, setEnableAngamardana] = useState(true);
  const [enableShambhavi, setEnableShambhavi] = useState(true);
  const [loading, setLoading] = useState(false);

  const officeStart = `${String(officeHour).padStart(2,'0')}:${String(officeMinute).padStart(2,'0')}`;

  const totalPractice = (enableAngamardana ? angamardanaDuration : 0) + (enableShambhavi ? shambhaviDuration : 0);
  const wakeTime = calculateWakeTime(officeStart, commute, getReady, buffer, totalPractice);
  const wakeDisplay = formatTimeDisplay(wakeTime);

  const timelineEntries = useMemo(() => {
    const entries: any[] = [];
    const addMins = (t: string, m: number) => {
      const [h, min] = t.split(':').map(Number);
      const total = h * 60 + min + m;
      return `${String(Math.floor(total/60)%24).padStart(2,'0')}:${String(total%60).padStart(2,'0')}`;
    };
    let cursor = wakeTime;
    entries.push({ label: 'Wake Up', time: cursor, displayTime: formatTimeDisplay(cursor), type: 'wake' });
    cursor = addMins(cursor, 5);
    if (enableAngamardana) {
      entries.push({ label: 'Angamardana', time: cursor, displayTime: formatTimeDisplay(cursor), durationMinutes: angamardanaDuration, type: 'practice', practiceId: 'angamardana' });
      cursor = addMins(cursor, angamardanaDuration);
    }
    if (enableShambhavi) {
      entries.push({ label: 'Shambhavi Kriya', time: cursor, displayTime: formatTimeDisplay(cursor), durationMinutes: shambhaviDuration, type: 'practice', practiceId: 'shambhavi' });
      cursor = addMins(cursor, shambhaviDuration);
    }
    entries.push({ label: 'Shower & Get Ready', time: cursor, displayTime: formatTimeDisplay(cursor), durationMinutes: getReady, type: 'ready' });
    cursor = addMins(cursor, getReady);
    if (commute > 0) {
      entries.push({ label: 'Commute', time: cursor, displayTime: formatTimeDisplay(cursor), durationMinutes: commute, type: 'commute' });
    }
    entries.push({ label: 'Office', time: officeStart, displayTime: formatTimeDisplay(officeStart), type: 'office' });
    return entries;
  }, [wakeTime, enableAngamardana, enableShambhavi, angamardanaDuration, shambhaviDuration, getReady, commute, officeStart]);

  const handleSave = async () => {
    setLoading(true);
    const practices: ScheduledPractice[] = [];
    if (enableAngamardana) practices.push({ id: 'angamardana', enabled: true, durationMinutes: angamardanaDuration, order: 0 });
    if (enableShambhavi) practices.push({ id: 'shambhavi', enabled: true, durationMinutes: shambhaviDuration, order: 1 });

    const enabledIds = practices.map(p => p.id);
    const weeklyPlan: WeeklyPlan = {
      monday: enabledIds, tuesday: enabledIds, wednesday: enabledIds,
      thursday: enabledIds, friday: enabledIds, saturday: enabledIds, sunday: [],
    };

    const schedule: Schedule = {
      officeStartTime: officeStart,
      commuteMinutes: commute,
      gettingReadyMinutes: getReady,
      bufferMinutes: buffer,
      practices,
      weeklyPlan,
      calculatedWakeTime: wakeTime,
      alarmEnabled: true,
      alarmDismissMode: 'breath',
      eveningNotificationTime: '21:30',
      windDownEnabled: true,
    };

    setSchedule(schedule);
    setOnboardingComplete();

    await requestNotificationPermissions();
    await scheduleWeeklyAlarms(schedule);
    await scheduleEveningPrompt('21:30');

    setLoading(false);
    router.replace('/(tabs)/');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <BodyText size="xxl" weight="bold" style={styles.title}>Set Up Your Morning</BodyText>
        <BodyText size="sm" variant="secondary" style={styles.subtitle}>
          We'll calculate exactly when you need to wake up.
        </BodyText>

        {/* Wake time preview */}
        <Card elevated style={styles.wakeCard}>
          <BodyText size="xs" variant="muted">Wake up at</BodyText>
          <BodyText style={styles.wakeTime}>{wakeDisplay}</BodyText>
          <BodyText size="xs" variant="muted">to finish before {formatTimeDisplay(officeStart)}</BodyText>
        </Card>

        {/* Office time */}
        <Card style={styles.section}>
          <BodyText size="sm" weight="semibold" style={styles.sectionTitle}>Office Start Time</BodyText>
          <View style={{ flexDirection: 'row', gap: SPACING.sm, alignItems: 'center', marginTop: SPACING.sm }}>
            <TouchableOpacity onPress={() => setOfficeHour(Math.max(6, officeHour - 1))} style={inputStyles.btn}>
              <BodyText size="lg" variant="gold">−</BodyText>
            </TouchableOpacity>
            <BodyText size="lg" weight="semibold" style={{ minWidth: 48, textAlign: 'center' }}>
              {String(officeHour).padStart(2,'0')}
            </BodyText>
            <TouchableOpacity onPress={() => setOfficeHour(Math.min(23, officeHour + 1))} style={inputStyles.btn}>
              <BodyText size="lg" variant="gold">+</BodyText>
            </TouchableOpacity>
            <BodyText size="lg" variant="secondary">:</BodyText>
            <TouchableOpacity onPress={() => setOfficeMinute(officeMinute === 0 ? 45 : officeMinute - 15)} style={inputStyles.btn}>
              <BodyText size="lg" variant="gold">−</BodyText>
            </TouchableOpacity>
            <BodyText size="lg" weight="semibold" style={{ minWidth: 32, textAlign: 'center' }}>
              {String(officeMinute).padStart(2,'0')}
            </BodyText>
            <TouchableOpacity onPress={() => setOfficeMinute((officeMinute + 15) % 60)} style={inputStyles.btn}>
              <BodyText size="lg" variant="gold">+</BodyText>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Practices */}
        <Card style={styles.section}>
          <BodyText size="sm" weight="semibold" style={styles.sectionTitle}>Practices</BodyText>
          <View style={styles.practiceRow}>
            <View style={{ flex: 1 }}>
              <BodyText size="sm">Angamardana</BodyText>
              <BodyText size="xs" variant="muted">{angamardanaDuration} min</BodyText>
            </View>
            <Switch
              value={enableAngamardana}
              onValueChange={setEnableAngamardana}
              trackColor={{ true: COLORS.gold }}
              thumbColor={COLORS.textPrimary}
            />
          </View>
          {enableAngamardana && (
            <NumberInput label="Duration" value={angamardanaDuration} onChange={setAngamardanaDuration} />
          )}
          <View style={[styles.practiceRow, { marginTop: SPACING.sm }]}>
            <View style={{ flex: 1 }}>
              <BodyText size="sm">Shambhavi Kriya</BodyText>
              <BodyText size="xs" variant="muted">{shambhaviDuration} min</BodyText>
            </View>
            <Switch
              value={enableShambhavi}
              onValueChange={setEnableShambhavi}
              trackColor={{ true: COLORS.gold }}
              thumbColor={COLORS.textPrimary}
            />
          </View>
          {enableShambhavi && (
            <NumberInput label="Duration" value={shambhaviDuration} onChange={setShambhaviDuration} />
          )}
        </Card>

        {/* Logistics */}
        <Card style={styles.section}>
          <BodyText size="sm" weight="semibold" style={styles.sectionTitle}>Morning Logistics</BodyText>
          <NumberInput label="Commute time" value={commute} onChange={setCommute} />
          <NumberInput label="Shower & get ready" value={getReady} onChange={setGetReady} />
          <NumberInput label="Buffer time" value={buffer} onChange={setBuffer} />
        </Card>

        {/* Timeline preview */}
        <Card style={styles.section}>
          <BodyText size="sm" weight="semibold" style={styles.sectionTitle}>Your Morning Timeline</BodyText>
          <TimelineView entries={timelineEntries} />
        </Card>

        <Button
          label="Start My Sadhana"
          onPress={handleSave}
          loading={loading}
          style={styles.cta}
        />
        <BodyText size="xs" variant="muted" style={{ textAlign: 'center', marginBottom: SPACING.xl }}>
          You can change all of this later in Settings.
        </BodyText>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: SPACING.xl, gap: SPACING.md },
  title: { marginBottom: SPACING.xs },
  subtitle: { marginBottom: SPACING.sm },
  wakeCard: { alignItems: 'center', paddingVertical: SPACING.lg },
  wakeTime: { fontSize: 48, fontWeight: '700', color: COLORS.gold, letterSpacing: -2 },
  section: {},
  sectionTitle: { marginBottom: SPACING.xs, color: COLORS.textSecondary },
  practiceRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: SPACING.xs },
  cta: { marginTop: SPACING.sm },
});
