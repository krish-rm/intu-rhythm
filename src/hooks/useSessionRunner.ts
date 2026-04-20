// ============================================================================
// intu-rhythm — useSessionRunner Hook
// Hook wrapping the session state machine for React components
// ============================================================================

import { useState, useRef, useCallback, useEffect } from 'react';
import type { Protocol, SessionRunnerState } from '../types';
import { SessionRunner } from '../core/sessionRunner';

const INITIAL_STATE: SessionRunnerState = {
  state: 'IDLE',
  currentPhaseIndex: 0,
  phaseElapsedSeconds: 0,
  sessionElapsedSeconds: 0,
  totalDurationSeconds: 0,
  currentFrequencyHz: 0,
  breathPhase: 'none',
  breathCyclePosition: 0,
  coherenceScore: 40,
  peakCoherence: 40,
  averageCoherence: 40,
  coherenceHistory: [],
  countdownValue: 3,
  isSilence: false,
  currentPhaseName: '',
  amplitude: 0,
};

export function useSessionRunner(protocol: Protocol | null, autoStart: boolean = false) {
  const [runnerState, setRunnerState] = useState<SessionRunnerState>(INITIAL_STATE);
  const runnerRef = useRef<SessionRunner | null>(null);

  // Create a new runner when protocol changes
  useEffect(() => {
    if (!protocol) return;

    const runner = new SessionRunner(protocol, (state) => {
      setRunnerState({ ...state });
    });
    runnerRef.current = runner;

    // Auto-start after a brief delay if requested
    let startTimer: ReturnType<typeof setTimeout> | null = null;
    if (autoStart) {
      startTimer = setTimeout(() => {
        runner.start();
      }, 600);
    }

    return () => {
      if (startTimer) clearTimeout(startTimer);
      runner.destroy();
      runnerRef.current = null;
    };
  }, [protocol, autoStart]);

  const start = useCallback(() => {
    runnerRef.current?.start();
  }, []);

  const pause = useCallback(() => {
    runnerRef.current?.pause();
  }, []);

  const resume = useCallback(() => {
    runnerRef.current?.resume();
  }, []);

  const stop = useCallback(() => {
    runnerRef.current?.stop();
  }, []);

  return {
    runnerState,
    start,
    pause,
    resume,
    stop,
  };
}
