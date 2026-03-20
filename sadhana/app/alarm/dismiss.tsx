import { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { router } from 'expo-router';
import { useSadhanaStore } from '../../src/store';
import { useScheduler } from '../../src/hooks/useScheduler';
import { hapticPatterns } from '../../src/services/haptics/patterns';
import { COLORS, SPACING, FONT_SIZE } from '../../src/constants/theme';
import BodyText from '../../src/components/ui/BodyText';
import { getRandomFutureYouMessage } from '../../src/constants/futureYouMessages';

const TOTAL_BREATHS = 10;

export default function AlarmDismissScreen() {
  const schedule = useSadhanaStore((s) => s.schedule);
  const { wakeTimeDisplay } = useScheduler(schedule);

  const mode = schedule?.alarmDismissMode ?? 'breath';
  const [breathCount, setBreathCount] = useState(0);
  const [phase, setPhase] = useState<'inhale' | 'exhale'>('inhale');
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const message = useRef(getRandomFutureYouMessage()).current;

  useEffect(() => {
    animateBreath();
  }, [phase]);

  const animateBreath = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: phase === 'inhale' ? 1.6 : 1,
        duration: phase === 'inhale' ? 4000 : 4000,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (phase === 'inhale') {
        setPhase('exhale');
      } else {
        const next = breathCount + 1;
        setBreathCount(next);
        hapticPatterns.tap();
        if (next >= TOTAL_BREATHS) {
          router.replace('/alarm/morning-ritual');
          return;
        }
        setPhase('inhale');
      }
    });
  };

  return (
    <View style={styles.container}>
      <BodyText size="xs" variant="muted" style={styles.time}>{wakeTimeDisplay}</BodyText>
      <BodyText size="xl" weight="semibold" style={styles.greeting}>
        Time for Sadhana 🪷
      </BodyText>

      <BodyText size="sm" variant="secondary" style={styles.message}>
        "{message}"
      </BodyText>

      {mode === 'breath' && (
        <View style={styles.breathSection}>
          <BodyText size="sm" variant="muted" style={{ marginBottom: SPACING.xl }}>
            {breathCount}/{TOTAL_BREATHS} breaths to dismiss
          </BodyText>
          <TouchableOpacity activeOpacity={1} onPress={() => {}}>
            <Animated.View
              style={[styles.breathCircle, { transform: [{ scale: scaleAnim }] }]}
            >
              <BodyText size="lg" weight="semibold" style={{ color: COLORS.gold }}>
                {phase === 'inhale' ? 'Inhale' : 'Exhale'}
              </BodyText>
            </Animated.View>
          </TouchableOpacity>
          <BodyText size="xs" variant="muted" style={{ marginTop: SPACING.xl }}>
            Follow the circle
          </BodyText>
        </View>
      )}

      {mode === 'tap-sequence' && (
        <View style={styles.breathSection}>
          <BodyText size="sm" variant="secondary" style={{ textAlign: 'center', marginBottom: SPACING.xl }}>
            Tap the circle {TOTAL_BREATHS} times to dismiss
          </BodyText>
          <TouchableOpacity
            onPress={() => {
              hapticPatterns.tap();
              const next = breathCount + 1;
              setBreathCount(next);
              if (next >= TOTAL_BREATHS) {
                router.replace('/alarm/morning-ritual');
              }
            }}
            activeOpacity={0.8}
          >
            <View style={[styles.breathCircle, { backgroundColor: COLORS.bgElevated }]}>
              <BodyText style={{ fontSize: FONT_SIZE.xxl, color: COLORS.gold }}>
                {TOTAL_BREATHS - breathCount}
              </BodyText>
            </View>
          </TouchableOpacity>
          <BodyText size="xs" variant="muted" style={{ marginTop: SPACING.xl }}>
            Taps remaining
          </BodyText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  time: { marginBottom: SPACING.xs },
  greeting: { color: COLORS.gold, textAlign: 'center' },
  message: { textAlign: 'center', fontStyle: 'italic', lineHeight: 22, maxWidth: 300 },
  breathSection: { alignItems: 'center', marginTop: SPACING.xl },
  breathCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 2,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.bgCard,
  },
});
