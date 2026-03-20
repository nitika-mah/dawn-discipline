import React from 'react';
import { Text, TextStyle } from 'react-native';
import { COLORS, FONT_SIZE, FONT_WEIGHT } from '../../constants/theme';

interface BodyTextProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'muted' | 'gold';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  style?: TextStyle;
  numberOfLines?: number;
}

export default function BodyText({
  children,
  variant = 'primary',
  size = 'md',
  weight = 'regular',
  style,
  numberOfLines,
}: BodyTextProps) {
  const colorMap = {
    primary: COLORS.textPrimary,
    secondary: COLORS.textSecondary,
    muted: COLORS.textMuted,
    gold: COLORS.gold,
  };

  return (
    <Text
      style={[
        {
          color: colorMap[variant],
          fontSize: FONT_SIZE[size],
          fontWeight: FONT_WEIGHT[weight],
        },
        style,
      ]}
      numberOfLines={numberOfLines}
    >
      {children}
    </Text>
  );
}
