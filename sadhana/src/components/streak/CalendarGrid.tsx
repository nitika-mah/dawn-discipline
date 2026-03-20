import React from 'react';
import { View, StyleSheet } from 'react-native';
import { format, subWeeks, startOfWeek, addDays, isFuture, isToday } from 'date-fns';
import { DailyLog } from '../../types';
import { COLORS, SPACING, RADIUS } from '../../constants/theme';
import BodyText from '../ui/BodyText';

interface CalendarGridProps {
  dailyLogs: Record<string, DailyLog>;
  weeks?: number;
}

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const CELL_SIZE = 14;
const CELL_GAP = 3;

function getCellColor(log: DailyLog | undefined, dateStr: string): string {
  if (isFuture(new Date(dateStr + 'T12:00:00'))) return COLORS.streakEmpty;
  if (!log) return COLORS.streakEmpty;
  if (!log.allPracticesComplete) return COLORS.streakMiss;

  const energy = log.sessionsCompleted.length;
  // Intensity based on energy (simple: complete = gold)
  return COLORS.streakActive;
}

export default function CalendarGrid({ dailyLogs, weeks = 12 }: CalendarGridProps) {
  const today = new Date();
  const gridStart = startOfWeek(subWeeks(today, weeks - 1));

  const columns: string[][] = [];
  let cursor = gridStart;
  for (let w = 0; w < weeks; w++) {
    const week: string[] = [];
    for (let d = 0; d < 7; d++) {
      week.push(format(cursor, 'yyyy-MM-dd'));
      cursor = addDays(cursor, 1);
    }
    columns.push(week);
  }

  return (
    <View>
      {/* Day labels */}
      <View style={styles.dayLabels}>
        {DAYS.map((d, i) => (
          <BodyText key={i} size="xs" variant="muted" style={styles.dayLabel}>
            {d}
          </BodyText>
        ))}
      </View>

      {/* Grid */}
      <View style={styles.grid}>
        {columns.map((week, wi) => (
          <View key={wi} style={styles.column}>
            {week.map((dateStr, di) => {
              const log = dailyLogs[dateStr];
              const color = getCellColor(log, dateStr);
              const today_ = isToday(new Date(dateStr + 'T12:00:00'));
              return (
                <View
                  key={di}
                  style={[
                    styles.cell,
                    { backgroundColor: color },
                    today_ && styles.cellToday,
                  ]}
                />
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dayLabels: {
    flexDirection: 'column',
    position: 'absolute',
    left: -20,
    top: 0,
  },
  dayLabel: {
    height: CELL_SIZE + CELL_GAP,
    lineHeight: CELL_SIZE,
  },
  grid: {
    flexDirection: 'row',
    gap: CELL_GAP,
    marginLeft: SPACING.lg,
  },
  column: {
    flexDirection: 'column',
    gap: CELL_GAP,
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: RADIUS.sm / 2,
  },
  cellToday: {
    borderWidth: 1.5,
    borderColor: COLORS.gold,
  },
});
