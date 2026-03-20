import { useState, useEffect, useRef, useCallback } from 'react';
import { AppState } from 'react-native';
import { PracticePhase } from '../types';
import { soundscapeService } from '../services/audio/soundscape';
import { hapticPatterns } from '../services/haptics/patterns';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'complete';

interface TimerState {
  status: TimerStatus;
  currentPhaseIndex: number;
  secondsRemainingInPhase: number;
  totalSecondsElapsed: number;
  totalSecondsInPractice: number;
  currentPhase: PracticePhase | null;
  progressPercent: number; // 0-1 overall
  phaseProgressPercent: number; // 0-1 within current phase
}

interface UseTimerReturn extends TimerState {
  start: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

export function useTimer(phases: PracticePhase[]): UseTimerReturn {
  const totalSeconds = phases.reduce((sum, p) => sum + p.durationSeconds, 0);

  const [status, setStatus] = useState<TimerStatus>('idle');
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsInPhase, setSecondsInPhase] = useState(phases[0]?.durationSeconds ?? 0);
  const [elapsed, setElapsed] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const backgroundTimeRef = useRef<number | null>(null);

  const clearTick = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const advancePhase = useCallback(
    (currentPhaseIdx: number) => {
      const nextIdx = currentPhaseIdx + 1;
      if (nextIdx >= phases.length) {
        setStatus('complete');
        clearTick();
        hapticPatterns.practiceComplete();
        return;
      }
      setPhaseIndex(nextIdx);
      setSecondsInPhase(phases[nextIdx].durationSeconds);
      if (phases[nextIdx].bellOnStart) {
        soundscapeService.playBell();
        hapticPatterns.phaseTransition();
      }
    },
    [phases]
  );

  const tick = useCallback(() => {
    setSecondsInPhase((prev) => {
      if (prev <= 1) {
        setPhaseIndex((idx) => {
          advancePhase(idx);
          return idx; // will be updated by advancePhase
        });
        return 0;
      }
      return prev - 1;
    });
    setElapsed((e) => e + 1);
  }, [advancePhase]);

  // Handle app going to background while timer runs
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'background' && status === 'running') {
        backgroundTimeRef.current = Date.now();
      } else if (state === 'active' && status === 'running' && backgroundTimeRef.current) {
        const secondsPassed = Math.floor((Date.now() - backgroundTimeRef.current) / 1000);
        backgroundTimeRef.current = null;
        // Fast-forward elapsed time
        setElapsed((e) => e + secondsPassed);
        setSecondsInPhase((prev) => Math.max(0, prev - secondsPassed));
      }
    });
    return () => sub.remove();
  }, [status]);

  const start = useCallback(() => {
    if (phases.length === 0) return;
    setStatus('running');
    setPhaseIndex(0);
    setSecondsInPhase(phases[0].durationSeconds);
    setElapsed(0);
    if (phases[0].bellOnStart) {
      soundscapeService.playBell();
      hapticPatterns.phaseTransition();
    }
    intervalRef.current = setInterval(tick, 1000);
  }, [phases, tick]);

  const pause = useCallback(() => {
    clearTick();
    setStatus('paused');
  }, []);

  const resume = useCallback(() => {
    setStatus('running');
    intervalRef.current = setInterval(tick, 1000);
  }, [tick]);

  const stop = useCallback(() => {
    clearTick();
    setStatus('idle');
    setPhaseIndex(0);
    setSecondsInPhase(phases[0]?.durationSeconds ?? 0);
    setElapsed(0);
    soundscapeService.stopAmbience();
  }, [phases]);

  useEffect(() => {
    return () => clearTick();
  }, []);

  const currentPhase = phases[phaseIndex] ?? null;
  const phaseTotalSeconds = currentPhase?.durationSeconds ?? 1;

  return {
    status,
    currentPhaseIndex: phaseIndex,
    secondsRemainingInPhase: secondsInPhase,
    totalSecondsElapsed: elapsed,
    totalSecondsInPractice: totalSeconds,
    currentPhase,
    progressPercent: totalSeconds > 0 ? elapsed / totalSeconds : 0,
    phaseProgressPercent:
      phaseTotalSeconds > 0 ? 1 - secondsInPhase / phaseTotalSeconds : 0,
    start,
    pause,
    resume,
    stop,
  };
}
