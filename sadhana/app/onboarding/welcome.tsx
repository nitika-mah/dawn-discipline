import { View, StyleSheet, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { COLORS, SPACING, FONT_SIZE } from '../../src/constants/theme';
import Button from '../../src/components/ui/Button';
import BodyText from '../../src/components/ui/BodyText';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <BodyText style={styles.lotus}>🪷</BodyText>
          <BodyText size="xxl" weight="bold" style={styles.title}>
            Sadhana
          </BodyText>
          <BodyText size="md" variant="secondary" style={styles.subtitle}>
            Your daily practice, before the world begins.
          </BodyText>
        </View>

        <View style={styles.points}>
          {[
            { emoji: '⏰', text: 'Calculates exactly when to wake up for your practices' },
            { emoji: '🧘', text: 'Guided timers for Angamardana & Shambhavi Kriya' },
            { emoji: '🌀', text: 'Track your 48-day Mandala and spiritual milestones' },
            { emoji: '🌙', text: 'Evening ritual to prepare your morning' },
          ].map((p, i) => (
            <View key={i} style={styles.point}>
              <BodyText style={styles.pointEmoji}>{p.emoji}</BodyText>
              <BodyText size="sm" variant="secondary" style={{ flex: 1 }}>
                {p.text}
              </BodyText>
            </View>
          ))}
        </View>

        <Button
          label="Set Up My Sadhana"
          onPress={() => router.push('/onboarding/scheduler-setup')}
          style={styles.cta}
        />
        <BodyText size="xs" variant="muted" style={styles.hint}>
          Takes 2 minutes. Works fully offline.
        </BodyText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  container: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
    justifyContent: 'space-between',
    paddingBottom: SPACING.xxl,
    paddingTop: SPACING.xxl,
  },
  hero: { alignItems: 'center', gap: SPACING.sm },
  lotus: { fontSize: 64, marginBottom: SPACING.sm },
  title: { fontSize: 40, color: COLORS.gold, letterSpacing: -1 },
  subtitle: { textAlign: 'center', lineHeight: 22 },
  points: { gap: SPACING.md },
  point: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.sm },
  pointEmoji: { fontSize: FONT_SIZE.lg, width: 28 },
  cta: { marginTop: SPACING.lg },
  hint: { textAlign: 'center', marginTop: SPACING.sm },
});
