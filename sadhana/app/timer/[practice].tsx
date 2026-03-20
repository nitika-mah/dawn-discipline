import { useEffect, useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { PRACTICES } from '../../src/constants/practices';
import { useSadhanaStore } from '../../src/store';
import { useTimer } from '../../src/hooks/useTimer';
import { soundscapeService } from '../../src/services/audio/soundscape';
import { COLORS, SPACING, FONT_SIZE } from '../../src/constants/theme';
import ProgressRing from '../../src/components/timer/ProgressRing';
import PhaseDisplay from '../../src/components/timer/PhaseDisplay';
import EnergySlider from '../../src/components/checkin/EnergySlider';
import BodyText from '../../src/components/ui/BodyText';
import Button from '../../src/components/ui/Button';

type Screen = 'energy-before' | 'practice' | 'complete';

export default function PracticeTimerScreen() {
  const { practice: practiceId } = useLocalSearchParams<{ practice: string }>();
  const practice = PRACTICES[practiceId ?? ''];
  const { startSession, completeSession, cancelSession } = useSadhanaStore();

  const [screen, setScreen] = useState<Screen>('energy-before');
  const [energyBefore, setEnergyBefore] = useState<number | null>(null);
  const [energyAfter, setEnergyAfter] = useState<number | null>(null);
  const [soundscape, setSoundscape] = useState<'bells' | 'temple' | 'rain' | 'silence'>('silence');

  const timer = useTimer(practice?.phases ?? []);

  useEffect(() => {
    activateKeepAwakeAsync();
    return () => {
      deactivateKeepAwake();
      soundscapeService.cleanup();
      timer.stop();
    };
  }, []);

  useEffect(() => {
    if (timer.status === 'complete') {
      setScreen('complete');
    }
  }, [timer.status]);

  if (!practice) {
    return (
      <SafeAreaView style={styles.safe}>
        <BodyText variant="secondary">Practice not found.</BodyText>
      </SafeAreaView>
    );
  }

  const handleBegin = () => {
    startSession(practice.id, energyBefore);
    setScreen('practice');
    timer.start();
    soundscapeService.startAmbience(soundscape);
  };

  const handleComplete = () => {
    completeSession(energyAfter);
    router.replace('/(tabs)/');
  };

  const handleQuit = () => {
    Alert.alert('Stop Practice?', 'Progress will not be saved.', [
      { text: 'Keep Going', style: 'cancel' },
      {
        text: 'Stop',
        style: 'destructive',
        onPress: () => {
          cancelSession();
          timer.stop();
          router.back();
        },
      },
    ]);
  };

  // Energy before screen
  if (screen === 'energy-before') {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <BodyText variant="secondary">← Back</BodyText>
          </TouchableOpacity>
          <View style={styles.centered}>
            <View style={[styles.colorAccent, { backgroundColor: practice.color }]} />
            <BodyText size="xxl" weight="bold" style={{ marginBottom: SPACING.sm }}>
              {practice.name}
            </BodyText>
            <BodyText size="sm" variant="secondary" style={styles.practiceDesc}>
              {practice.description}
            </BodyText>

            <View style={styles.energySection}>
              <EnergySlider
                value={energyBefore}
                onChange={setEnergyBefore}
                label="How are you feeling right now?"
              />
            </View>

            {/* Soundscape picker */}
            <View style={styles.soundSection}>
              <BodyText size="sm" variant="secondary" style={{ marginBottom: SPACING.sm }}>
                Ambience
              </BodyText>
              <View style={styles.soundRow}>
                {(['silence', 'bells', 'temple', 'rain'] as const).map((s) => (
                  <TouchableOpacity
                    key={s}
                    onPress={() => setSoundscape(s)}
                    style={[styles.soundBtn, soundscape === s && styles.soundBtnActive]}
                  >
                    <BodyText size="xs" style={{ color: soundscape === s ? COLORS.gold : COLORS.textMuted }}>
                      {s === 'silence' ? '🔇 Silent' : s === 'bells' ? '🔔 Bells' : s === 'temple' ? '🏛️ Temple' : '🌧️ Rain'}
                    </BodyText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <Button label="Begin Practice" onPress={handleBegin} style={styles.beginBtn} />
            <BodyText size="xs" variant="muted" style={{ textAlign: 'center', marginTop: SPACING.sm }}>
              Notifications muted during practice
            </BodyText>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Practice screen
  if (screen === 'practice') {
    const nextPhase = practice.phases[timer.currentPhaseIndex + 1] ?? null;
    return (
      <View style={styles.safeFullscreen}>
        {/* Quit button */}
        <TouchableOpacity onPress={handleQuit} style={styles.quitBtn}>
          <BodyText size="sm" variant="muted">✕</BodyText>
        </TouchableOpacity>

        <View style={styles.timerContainer}>
          <ProgressRing
            size={280}
            strokeWidth={8}
            progress={timer.progressPercent}
            color={practice.color}
          >
            <ProgressRing
              size={240}
              strokeWidth={4}
              progress={timer.phaseProgressPercent}
              color={COLORS.gold}
            >
              <PhaseDisplay
                phase={timer.currentPhase}
                secondsRemaining={timer.secondsRemainingInPhase}
                nextPhase={nextPhase}
              />
            </ProgressRing>
          </ProgressRing>

          {/* Pause / Resume */}
          <TouchableOpacity
            onPress={timer.status === 'running' ? timer.pause : timer.resume}
            style={styles.pauseBtn}
          >
            <BodyText size="lg" variant="secondary">
              {timer.status === 'running' ? '⏸ Pause' : '▶ Resume'}
            </BodyText>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Complete screen
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.centered}>
          <BodyText style={styles.completeEmoji}>✨</BodyText>
          <BodyText size="xxl" weight="bold" style={{ marginBottom: SPACING.sm }}>
            Practice Complete
          </BodyText>
          <BodyText size="sm" variant="secondary" style={{ marginBottom: SPACING.xl }}>
            {practice.name} · {Math.floor(timer.totalSecondsElapsed / 60)} min
          </BodyText>

          <EnergySlider
            value={energyAfter}
            onChange={setEnergyAfter}
            label="How do you feel now?"
          />

          {energyBefore !== null && energyAfter !== null && (
            <View style={styles.energyDiff}>
              <BodyText size="sm" variant="secondary">
                Energy shifted: {energyBefore} → {energyAfter}
                {energyAfter > energyBefore ? ' ↑' : energyAfter < energyBefore ? ' ↓' : ' →'}
              </BodyText>
            </View>
          )}

          <Button
            label="Save & Continue"
            onPress={handleComplete}
            style={{ marginTop: SPACING.xl }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  safeFullscreen: { flex: 1, backgroundColor: COLORS.bg },
  container: { flex: 1, padding: SPACING.xl },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: SPACING.md },
  backBtn: { marginBottom: SPACING.md },
  colorAccent: { width: 40, height: 4, borderRadius: 2, marginBottom: SPACING.sm },
  practiceDesc: { textAlign: 'center', lineHeight: 20, maxWidth: 300 },
  energySection: { width: '100%', marginTop: SPACING.lg },
  soundSection: { width: '100%' },
  soundRow: { flexDirection: 'row', gap: SPACING.sm, flexWrap: 'wrap' },
  soundBtn: { paddingHorizontal: SPACING.sm, paddingVertical: SPACING.xs, borderRadius: 99, borderWidth: 1, borderColor: COLORS.border },
  soundBtnActive: { borderColor: COLORS.gold, backgroundColor: COLORS.bgElevated },
  beginBtn: { width: '100%' },
  timerContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: SPACING.xxl },
  quitBtn: { position: 'absolute', top: 60, right: SPACING.xl, padding: SPACING.sm, zIndex: 10 },
  pauseBtn: { padding: SPACING.lg },
  completeEmoji: { fontSize: 64, marginBottom: SPACING.sm },
  energyDiff: { marginTop: SPACING.sm, padding: SPACING.md, backgroundColor: COLORS.bgCard, borderRadius: 8 },
});
