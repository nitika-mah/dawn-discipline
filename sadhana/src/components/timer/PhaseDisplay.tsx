import React from 'react';
import { View, StyleSheet } from 'react-native';
import { PracticePhase } from '../../types';
import BodyText from '../ui/BodyText';
import { formatCountdown } from '../../utils/time';
import { SPACING, COLORS } from '../../constants/theme';

interface PhaseDisplayProps {
  phase: PracticePhase | null;
  secondsRemaining: number;
  nextPhase?: PracticePhase | null;
}

export default function PhaseDisplay({ phase, secondsRemaining, nextPhase }: PhaseDisplayProps) {
  return (
    <View style={styles.container}>
      <BodyText size="xxl" weight="bold" style={styles.countdown}>
        {formatCountdown(secondsRemaining)}
      </BodyText>
      <BodyText size="lg" weight="medium" style={styles.phaseName}>
        {phase?.name ?? '—'}
      </BodyText>
      {phase?.description && (
        <BodyText size="sm" variant="secondary" style={styles.description} numberOfLines={2}>
          {phase.description}
        </BodyText>
      )}
      {nextPhase && (
        <BodyText size="xs" variant="muted" style={styles.next}>
          Next: {nextPhase.name}
        </BodyText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  countdown: {
    fontSize: 64,
    letterSpacing: -2,
    color: COLORS.textPrimary,
  },
  phaseName: {
    color: COLORS.gold,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  description: {
    marginTop: SPACING.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
  next: {
    marginTop: SPACING.md,
  },
});
