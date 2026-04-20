// ============================================================================
// intu-rhythm — Type Definitions
// All TypeScript interfaces for the application
// ============================================================================

export interface BreathingPattern {
  inhaleSeconds: number;
  inhaleHoldSeconds: number;
  exhaleSeconds: number;
  exhaleHoldSeconds: number;
}

export interface ProtocolPhase {
  name: string;
  durationSeconds: number;
  startFrequencyHz: number;
  endFrequencyHz: number;
  amplitude: number;       // 0-1, controls orb pulse intensity
  breathingPattern: BreathingPattern;
  isSilence: boolean;      // true = "The Node" — orb stops, screen goes dark
}

export interface Protocol {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  durationMinutes: number;
  accentColor: string;     // CSS variable name
  glowColor: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  unlockAfterSessions: number;
  phases: ProtocolPhase[];
}

export type BreathPhase = 'inhale' | 'inhaleHold' | 'exhale' | 'exhaleHold' | 'none';

export type SessionState = 'IDLE' | 'COUNTDOWN' | 'RUNNING' | 'PAUSED' | 'COMPLETED';

export interface SessionRunnerState {
  state: SessionState;
  currentPhaseIndex: number;
  phaseElapsedSeconds: number;
  sessionElapsedSeconds: number;
  totalDurationSeconds: number;
  currentFrequencyHz: number;
  breathPhase: BreathPhase;
  breathCyclePosition: number; // 0-1, position within current breath cycle
  coherenceScore: number;
  peakCoherence: number;
  averageCoherence: number;
  coherenceHistory: number[];
  countdownValue: number;
  isSilence: boolean;
  currentPhaseName: string;
  amplitude: number;
}

export interface SessionRecord {
  id: string;
  protocolId: string;
  date: string;                  // ISO date string
  durationSeconds: number;       // actual duration
  completed: boolean;
  averageCoherence: number;      // 0-100
  peakCoherence: number;         // highest coherence reached
}

export interface UserPreferences {
  ambientAudio: boolean;
  binauralTones: boolean;
  hapticFeedback: boolean;
}

export interface AppState {
  sessions: SessionRecord[];
  preferences: UserPreferences;
  firstSessionDate: string | null;
}

export const STORAGE_KEY = 'intu_rhythm_app_state';

export const DEFAULT_APP_STATE: AppState = {
  sessions: [],
  preferences: {
    ambientAudio: true,
    binauralTones: false,
    hapticFeedback: false,
  },
  firstSessionDate: null,
};

// Motivational messages for session completion
export const COMPLETION_MESSAGES: string[] = [
  "Your nervous system thanks you.",
  "Another layer of calm, woven in.",
  "The rhythm stays with you, even after the screen dims.",
  "Stillness practiced is stillness earned.",
  "You showed up. That's the hardest part.",
  "Each session rewires a little more peace into your baseline.",
  "The body remembers what the mind forgets.",
  "You just spent time with yourself. That's rare and valuable.",
  "Coherence isn't a destination — it's a practice. Well practiced.",
  "The zero point is always available. You just proved it."
];
