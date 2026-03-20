import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT } from '../../constants/theme';
import BodyText from '../ui/BodyText';
import { formatDuration } from '../../utils/time';

interface TimelineEntry {
  label: string;
  time: string;
  displayTime: string;
  durationMinutes?: number;
  type: 'wake' | 'practice' | 'ready' | 'commute' | 'office';
  practiceId?: string;
}

interface TimelineViewProps {
  entries: TimelineEntry[];
}

const ENTRY_COLORS: Record<string, string> = {
  wake: COLORS.gold,
  practice: COLORS.gold,
  ready: COLORS.textSecondary,
  commute: COLORS.textSecondary,
  office: COLORS.textMuted,
};

const PRACTICE_COLORS: Record<string, string> = {
  angamardana: COLORS.angamardana,
  shambhavi: COLORS.shambhavi,
};

export default function TimelineView({ entries }: TimelineViewProps) {
  if (entries.length === 0) return null;

  return (
    <View style={styles.container}>
      {entries.map((entry, i) => {
        const isLast = i === entries.length - 1;
        const dotColor =
          entry.practiceId && PRACTICE_COLORS[entry.practiceId]
            ? PRACTICE_COLORS[entry.practiceId]
            : ENTRY_COLORS[entry.type] ?? COLORS.textMuted;

        return (
          <View key={i} style={styles.row}>
            {/* Timeline spine */}
            <View style={styles.spineCol}>
              <View style={[styles.dot, { backgroundColor: dotColor }]} />
              {!isLast && <View style={styles.line} />}
            </View>

            {/* Content */}
            <View style={styles.content}>
              <View style={styles.rowHeader}>
                <BodyText
                  size="sm"
                  weight="semibold"
                  style={{ color: dotColor, flex: 1 }}
                >
                  {entry.label}
                </BodyText>
                <BodyText size="sm" variant="secondary">
                  {entry.displayTime}
                </BodyText>
              </View>
              {entry.durationMinutes !== undefined && (
                <BodyText size="xs" variant="muted" style={styles.duration}>
                  {formatDuration(entry.durationMinutes)}
                </BodyText>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.sm,
  },
  row: {
    flexDirection: 'row',
    minHeight: 48,
  },
  spineCol: {
    width: 24,
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.borderSubtle,
    marginTop: 2,
  },
  content: {
    flex: 1,
    paddingLeft: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  duration: {
    marginTop: 2,
  },
});
