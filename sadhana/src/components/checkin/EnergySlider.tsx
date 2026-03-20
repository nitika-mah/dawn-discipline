import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../constants/theme';
import BodyText from '../ui/BodyText';

interface EnergySliderProps {
  value: number | null;
  onChange: (value: number) => void;
  label?: string;
}

const LEVELS = [
  { value: 1, emoji: '😴', label: 'Drained' },
  { value: 2, emoji: '😔', label: 'Low' },
  { value: 3, emoji: '😐', label: 'Okay' },
  { value: 4, emoji: '😊', label: 'Good' },
  { value: 5, emoji: '🔥', label: 'Energised' },
];

export default function EnergySlider({ value, onChange, label = 'Energy level' }: EnergySliderProps) {
  return (
    <View style={styles.container}>
      <BodyText size="sm" variant="secondary" style={styles.label}>
        {label}
      </BodyText>
      <View style={styles.row}>
        {LEVELS.map((level) => {
          const selected = value === level.value;
          return (
            <TouchableOpacity
              key={level.value}
              style={[styles.option, selected && styles.selected]}
              onPress={() => onChange(level.value)}
              activeOpacity={0.7}
            >
              <BodyText style={styles.emoji}>{level.emoji}</BodyText>
              <BodyText size="xs" variant={selected ? 'gold' : 'muted'}>
                {level.label}
              </BodyText>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SPACING.sm,
  },
  label: {
    marginBottom: SPACING.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  option: {
    alignItems: 'center',
    padding: SPACING.sm,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: 'transparent',
    flex: 1,
    marginHorizontal: 2,
    gap: 4,
  },
  selected: {
    borderColor: COLORS.goldDim,
    backgroundColor: COLORS.bgElevated,
  },
  emoji: {
    fontSize: FONT_SIZE.xl,
  },
});
