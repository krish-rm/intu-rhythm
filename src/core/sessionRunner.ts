// ============================================================================
// intu-rhythm — Session Runner (State Machine)
// Executes a protocol step-by-step (PRD Section 6.2)
// ============================================================================

import type { Protocol, SessionRunnerState, SessionState } from '../types';
import { interpolateFrequency, calculateBreathPhase } from './engine';
import { CoherenceModel } from './coherenceModel';

/**
 * Session Runner State Machine:
 * IDLE → COUNTDOWN → RUNNING → PAUSED → COMPLETED
 *
 * The runner uses setInterval(1000) for the timer (authoritative)
 * and requestAnimationFrame for the visual animation loop (cosmetic).
 */
export class SessionRunner {
  private protocol: Protocol;
  private coherenceModel: CoherenceModel;
  private state: SessionState = 'IDLE';
  private currentPhaseIndex: number = 0;
  private phaseElapsedSeconds: number = 0;
  private sessionElapsedSeconds: number = 0;
  private countdownValue: number = 3;
  private timerInterval: ReturnType<typeof setInterval> | null = null;
  private countdownInterval: ReturnType<typeof setInterval> | null = null;
  private onStateChange: (state: SessionRunnerState) => void;

  constructor(protocol: Protocol, onStateChange: (state: SessionRunnerState) => void) {
    this.protocol = protocol;
    this.coherenceModel = new CoherenceModel();
    this.onStateChange = onStateChange;
  }

  private getTotalDuration(): number {
    return this.protocol.phases.reduce((sum, p) => sum + p.durationSeconds, 0);
  }

  private getCurrentPhase() {
    return this.protocol.phases[this.currentPhaseIndex];
  }

  private getPhaseProgress(): number {
    const phase = this.getCurrentPhase();
    if (!phase || phase.durationSeconds === 0) return 0;
    return this.phaseElapsedSeconds / phase.durationSeconds;
  }

  private emitState(): void {
    const phase = this.getCurrentPhase();
    const progress = this.getPhaseProgress();

    let currentFrequencyHz = 0;
    let breathPhaseResult: { phase: 'inhale' | 'inhaleHold' | 'exhale' | 'exhaleHold' | 'none'; progress: number } = { phase: 'none', progress: 0 };
    let isSilence = false;
    let amplitude = 0;
    let phaseName = '';

    if (phase) {
      currentFrequencyHz = interpolateFrequency(
        phase.startFrequencyHz,
        phase.endFrequencyHz,
        progress
      );
      breathPhaseResult = calculateBreathPhase(
        this.phaseElapsedSeconds,
        phase.breathingPattern.inhaleSeconds,
        phase.breathingPattern.inhaleHoldSeconds,
        phase.breathingPattern.exhaleSeconds,
        phase.breathingPattern.exhaleHoldSeconds
      );
      isSilence = phase.isSilence;
      amplitude = phase.amplitude;
      phaseName = phase.name;
    }

    this.onStateChange({
      state: this.state,
      currentPhaseIndex: this.currentPhaseIndex,
      phaseElapsedSeconds: this.phaseElapsedSeconds,
      sessionElapsedSeconds: this.sessionElapsedSeconds,
      totalDurationSeconds: this.getTotalDuration(),
      currentFrequencyHz,
      breathPhase: breathPhaseResult.phase,
      breathCyclePosition: breathPhaseResult.progress,
      coherenceScore: this.coherenceModel.getCoherence(),
      peakCoherence: this.coherenceModel.getPeakCoherence(),
      averageCoherence: this.coherenceModel.getAverageCoherence(),
      coherenceHistory: [],
      countdownValue: this.countdownValue,
      isSilence,
      currentPhaseName: phaseName,
      amplitude,
    });
  }

  start(): void {
    if (this.state !== 'IDLE') return;
    this.state = 'COUNTDOWN';
    this.countdownValue = 3;
    this.emitState();

    this.countdownInterval = setInterval(() => {
      this.countdownValue--;
      if (this.countdownValue <= 0) {
        if (this.countdownInterval) clearInterval(this.countdownInterval);
        this.countdownInterval = null;
        this.state = 'RUNNING';
        this.startTimer();
      }
      this.emitState();
    }, 1000);
  }

  private startTimer(): void {
    this.timerInterval = setInterval(() => {
      if (this.state !== 'RUNNING') return;
      this.tick();
    }, 1000);
  }

  private tick(): void {
    this.sessionElapsedSeconds++;
    this.phaseElapsedSeconds++;

    const phase = this.getCurrentPhase();

    // Update coherence
    this.coherenceModel.tick(phase?.isSilence ?? false);

    // Check if phase is complete
    if (phase && this.phaseElapsedSeconds >= phase.durationSeconds) {
      this.advancePhase();
    }

    this.emitState();
  }

  private advancePhase(): void {
    this.currentPhaseIndex++;
    this.phaseElapsedSeconds = 0;

    if (this.currentPhaseIndex >= this.protocol.phases.length) {
      this.complete();
    }
  }

  private complete(): void {
    this.state = 'COMPLETED';
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = null;
    this.emitState();
  }

  pause(): void {
    if (this.state !== 'RUNNING') return;
    this.state = 'PAUSED';
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = null;
    this.emitState();
  }

  resume(): void {
    if (this.state !== 'PAUSED') return;
    this.state = 'RUNNING';
    this.startTimer();
    this.emitState();
  }

  stop(): void {
    this.state = 'IDLE';
    if (this.timerInterval) clearInterval(this.timerInterval);
    if (this.countdownInterval) clearInterval(this.countdownInterval);
    this.timerInterval = null;
    this.countdownInterval = null;
    this.emitState();
  }

  getState(): SessionState {
    return this.state;
  }

  getSessionElapsed(): number {
    return this.sessionElapsedSeconds;
  }

  getAverageCoherence(): number {
    return this.coherenceModel.getAverageCoherence();
  }

  getPeakCoherence(): number {
    return this.coherenceModel.getPeakCoherence();
  }

  destroy(): void {
    if (this.timerInterval) clearInterval(this.timerInterval);
    if (this.countdownInterval) clearInterval(this.countdownInterval);
    this.timerInterval = null;
    this.countdownInterval = null;
  }
}
