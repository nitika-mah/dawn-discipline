import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Milestone } from '../../types';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import BodyText from '../ui/BodyText';
import Card from '../ui/Card';

interface MilestoneCardProps {
  milestone: Milestone;
  achieved: boolean;
  currentStreak: number;
}

export default function MilestoneCard({ milestone, achieved, currentStreak }: MilestoneCardProps) {
  const progress = Math.min(currentStreak / milestone.days, 1);
  const daysLeft = Math.max(milestone.days - currentStreak, 0);

  return (
    <Card style={[styles.card, achieved ? styles.achieved : undefined]}>
      <View style={styles.row}>
        <BodyText style={styles.icon}>{milestone.icon}</BodyText>
        <View style={styles.info}>
          <BodyText size="sm" weight="semibold" style={{ color: achieved ? COLORS.gold : COLORS.textPrimary }}>
            {milestone.name}
          </BodyText>
          <BodyText size="xs" variant="muted">
            {achieved ? `Achieved at ${milestone.days} days` : `${daysLeft} days to go`}
          </BodyText>
        </View>
        <BodyText size="sm" variant={achieved ? 'gold' : 'muted'} weight="semibold">
          {milestone.days}d
        </BodyText>
      </View>

      {/* Progress bar */}
      {!achieved && (
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${progress * 100}%` }]} />
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: SPACING.sm,
  },
  achieved: {
    borderColor: COLORS.goldDim,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  icon: {
    fontSize: FONT_SIZE.xl,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  barTrack: {
    height: 3,
    backgroundColor: COLORS.borderSubtle,
    borderRadius: RADIUS.full,
    marginTop: SPACING.sm,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: COLORS.gold,
    borderRadius: RADIUS.full,
  },
});
