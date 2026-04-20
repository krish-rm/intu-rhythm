// ============================================================================
// intu-rhythm — Protocol Definitions
// All 4 protocols with complete phase arrays as defined in PRD Section 6.1
// Ground: 7 phases, Edge: 7 phases, Flow: 10 phases, Deep: 13 phases
// ============================================================================

import type { Protocol } from '../types';

export const protocols: Protocol[] = [
  // ── Protocol 1: Ground (8 minutes) — Cyan Accent ──────────────────────────
  // Maps to Intuvara TB1 Protocol 1: "Ground" — Parasympathetic Activation
  {
    id: 'ground',
    name: 'Ground',
    subtitle: 'Deep Calm · Parasympathetic Activation',
    description: 'Activate your vagal tone. Breathing-synchronized pulses extend your exhale, shifting the nervous system toward rest and coherence.',
    durationMinutes: 8,
    accentColor: '--cyan-500',
    glowColor: '--cyan-glow',
    difficulty: 'beginner',
    unlockAfterSessions: 0,
    phases: [
      {
        name: 'Baseline',
        durationSeconds: 30,
        startFrequencyHz: 7.83,   // Schumann resonance — grounding anchor
        endFrequencyHz: 7.83,
        amplitude: 0.3,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 0, exhaleSeconds: 6, exhaleHoldSeconds: 0 },
        isSilence: false
      },
      {
        name: 'Entrainment',
        durationSeconds: 150,     // 2.5 min
        startFrequencyHz: 6,
        endFrequencyHz: 6,
        amplitude: 0.7,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 0, exhaleSeconds: 6, exhaleHoldSeconds: 0 },
        isSilence: false
      },
      {
        name: 'Descent',
        durationSeconds: 180,     // 3 min
        startFrequencyHz: 6,
        endFrequencyHz: 4.5,       // gradual deepening
        amplitude: 0.6,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 0, exhaleSeconds: 7, exhaleHoldSeconds: 0 },
        isSilence: false
      },
      {
        name: 'Node',
        durationSeconds: 4,
        startFrequencyHz: 0,
        endFrequencyHz: 0,
        amplitude: 0,
        breathingPattern: { inhaleSeconds: 0, inhaleHoldSeconds: 0, exhaleSeconds: 0, exhaleHoldSeconds: 0 },
        isSilence: true
      },
      {
        name: 'Sustain',
        durationSeconds: 90,      // 1.5 min
        startFrequencyHz: 4.5,
        endFrequencyHz: 4.5,
        amplitude: 0.5,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 0, exhaleSeconds: 7, exhaleHoldSeconds: 0 },
        isSilence: false
      },
      {
        name: 'Final Node',
        durationSeconds: 6,
        startFrequencyHz: 0,
        endFrequencyHz: 0,
        amplitude: 0,
        breathingPattern: { inhaleSeconds: 0, inhaleHoldSeconds: 0, exhaleSeconds: 0, exhaleHoldSeconds: 0 },
        isSilence: true
      },
      {
        name: 'Return',
        durationSeconds: 20,
        startFrequencyHz: 4.5,
        endFrequencyHz: 7.83,      // gentle rise back to Schumann
        amplitude: 0.4,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 0, exhaleSeconds: 6, exhaleHoldSeconds: 0 },
        isSilence: false
      }
    ]
  },

  // ── Protocol 2: Edge (6 minutes) — Violet Accent ──────────────────────────
  // Maps to Intuvara TB1 Protocol 2: "Edge" — Focused Attention / Beta Band
  {
    id: 'edge',
    name: 'Edge',
    subtitle: 'Focused Attention · Beta Band',
    description: 'Sharpen attention without tension. Rapid micro-pulses entrain the brain\'s focus frequency while biofeedback prevents overstimulation.',
    durationMinutes: 6,
    accentColor: '--violet-500',
    glowColor: '--violet-glow',
    difficulty: 'intermediate',
    unlockAfterSessions: 0,
    phases: [
      {
        name: 'Baseline',
        durationSeconds: 30,
        startFrequencyHz: 10,      // start at alpha as a ramp-up
        endFrequencyHz: 10,
        amplitude: 0.3,
        breathingPattern: { inhaleSeconds: 3, inhaleHoldSeconds: 1, exhaleSeconds: 3, exhaleHoldSeconds: 1 },
        isSilence: false
      },
      {
        name: 'Activation',
        durationSeconds: 90,      // 1.5 min
        startFrequencyHz: 12,
        endFrequencyHz: 12,
        amplitude: 0.6,
        breathingPattern: { inhaleSeconds: 3, inhaleHoldSeconds: 1, exhaleSeconds: 3, exhaleHoldSeconds: 1 },
        isSilence: false
      },
      {
        name: 'Intensify',
        durationSeconds: 120,     // 2 min — the peak focus zone
        startFrequencyHz: 12,
        endFrequencyHz: 14,        // ascending into high-beta
        amplitude: 0.8,
        breathingPattern: { inhaleSeconds: 3, inhaleHoldSeconds: 1, exhaleSeconds: 3, exhaleHoldSeconds: 1 },
        isSilence: false
      },
      {
        name: 'Sustain',
        durationSeconds: 60,      // 1 min — hold the peak
        startFrequencyHz: 14,
        endFrequencyHz: 14,
        amplitude: 0.7,
        breathingPattern: { inhaleSeconds: 3, inhaleHoldSeconds: 1, exhaleSeconds: 3, exhaleHoldSeconds: 1 },
        isSilence: false
      },
      {
        name: 'Transition Node',
        durationSeconds: 3,
        startFrequencyHz: 0,
        endFrequencyHz: 0,
        amplitude: 0,
        breathingPattern: { inhaleSeconds: 0, inhaleHoldSeconds: 0, exhaleSeconds: 0, exhaleHoldSeconds: 0 },
        isSilence: true
      },
      {
        name: 'Cool Down',
        durationSeconds: 45,
        startFrequencyHz: 14,
        endFrequencyHz: 10,        // descend back to alpha
        amplitude: 0.4,
        breathingPattern: { inhaleSeconds: 3, inhaleHoldSeconds: 1, exhaleSeconds: 3, exhaleHoldSeconds: 1 },
        isSilence: false
      },
      {
        name: 'Close',
        durationSeconds: 12,
        startFrequencyHz: 10,
        endFrequencyHz: 7.83,
        amplitude: 0.3,
        breathingPattern: { inhaleSeconds: 3, inhaleHoldSeconds: 0, exhaleSeconds: 4, exhaleHoldSeconds: 0 },
        isSilence: false
      }
    ]
  },

  // ── Protocol 3: Flow (10 minutes) — Fuchsia Accent ────────────────────────
  // Maps to Intuvara TB1 Protocol 3: "Flow" — Alpha-Beta Bridge with Adaptive Drift Detection
  {
    id: 'flow',
    name: 'Flow',
    subtitle: 'Flow State · Alpha-Beta Bridge',
    description: 'Find and sustain the flow channel. The rhythm adapts to your coherence — reinforcing when you\'re in the zone, nudging when you drift.',
    durationMinutes: 10,
    accentColor: '--fuchsia-500',
    glowColor: '--fuchsia-glow',
    difficulty: 'intermediate',
    unlockAfterSessions: 7,
    phases: [
      {
        name: 'Arrival',
        durationSeconds: 30,
        startFrequencyHz: 7.83,    // Schumann grounding
        endFrequencyHz: 7.83,
        amplitude: 0.3,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 2, exhaleSeconds: 6, exhaleHoldSeconds: 2 },
        isSilence: false
      },
      {
        name: 'Bridge',
        durationSeconds: 90,      // 1.5 min — rise into alpha-beta zone
        startFrequencyHz: 8,
        endFrequencyHz: 10,
        amplitude: 0.5,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 2, exhaleSeconds: 6, exhaleHoldSeconds: 2 },
        isSilence: false
      },
      {
        name: 'Flow Lock',
        durationSeconds: 120,     // 2 min — the "zone"
        startFrequencyHz: 10,
        endFrequencyHz: 10,
        amplitude: 0.6,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 2, exhaleSeconds: 6, exhaleHoldSeconds: 2 },
        isSilence: false
      },
      {
        name: 'Drift Nudge',
        durationSeconds: 15,      // brief 12Hz burst to refocus
        startFrequencyHz: 12,
        endFrequencyHz: 12,
        amplitude: 0.8,           // higher amplitude = the "nudge"
        breathingPattern: { inhaleSeconds: 3, inhaleHoldSeconds: 1, exhaleSeconds: 3, exhaleHoldSeconds: 1 },
        isSilence: false
      },
      {
        name: 'Flow Lock 2',
        durationSeconds: 120,     // 2 min — back to the zone
        startFrequencyHz: 10,
        endFrequencyHz: 10,
        amplitude: 0.6,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 2, exhaleSeconds: 6, exhaleHoldSeconds: 2 },
        isSilence: false
      },
      {
        name: 'Drift Nudge 2',
        durationSeconds: 15,
        startFrequencyHz: 12,
        endFrequencyHz: 12,
        amplitude: 0.8,
        breathingPattern: { inhaleSeconds: 3, inhaleHoldSeconds: 1, exhaleSeconds: 3, exhaleHoldSeconds: 1 },
        isSilence: false
      },
      {
        name: 'Deep Flow',
        durationSeconds: 90,      // 1.5 min — if you're still here, you're deep
        startFrequencyHz: 10,
        endFrequencyHz: 8,         // slight descent — the body takes over
        amplitude: 0.4,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 2, exhaleSeconds: 6, exhaleHoldSeconds: 2 },
        isSilence: false
      },
      {
        name: 'Flow Node',
        durationSeconds: 5,
        startFrequencyHz: 0,
        endFrequencyHz: 0,
        amplitude: 0,
        breathingPattern: { inhaleSeconds: 0, inhaleHoldSeconds: 0, exhaleSeconds: 0, exhaleHoldSeconds: 0 },
        isSilence: true
      },
      {
        name: 'Return',
        durationSeconds: 30,
        startFrequencyHz: 8,
        endFrequencyHz: 7.83,
        amplitude: 0.3,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 0, exhaleSeconds: 6, exhaleHoldSeconds: 0 },
        isSilence: false
      },
      {
        name: 'Close',
        durationSeconds: 15,
        startFrequencyHz: 7.83,
        endFrequencyHz: 7.83,
        amplitude: 0.2,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 0, exhaleSeconds: 6, exhaleHoldSeconds: 0 },
        isSilence: false
      }
    ]
  },

  // ── Protocol 4: Deep (15 minutes) — Amber Accent ──────────────────────────
  // Maps to Intuvara TB1 Protocol 4: "Deep" — Theta-State / Zero-Point Access (Bentov's Model)
  {
    id: 'deep',
    name: 'Deep',
    subtitle: 'Theta State · The Zero Point',
    description: 'Journey to the threshold of consciousness. Progressive silence periods — "The Node" — create the contrast that opens access to altered states.',
    durationMinutes: 15,
    accentColor: '--amber-500',
    glowColor: '--amber-glow',
    difficulty: 'advanced',
    unlockAfterSessions: 20,
    phases: [
      {
        name: 'Ground Prelude',
        durationSeconds: 60,      // 1 min — abbreviated Ground protocol
        startFrequencyHz: 7.83,
        endFrequencyHz: 6,
        amplitude: 0.4,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 4, exhaleSeconds: 8, exhaleHoldSeconds: 4 },
        isSilence: false
      },
      {
        name: 'Descent I',
        durationSeconds: 120,     // 2 min
        startFrequencyHz: 6,
        endFrequencyHz: 5,
        amplitude: 0.5,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 4, exhaleSeconds: 8, exhaleHoldSeconds: 4 },
        isSilence: false
      },
      {
        name: 'Descent II',
        durationSeconds: 120,     // 2 min
        startFrequencyHz: 5,
        endFrequencyHz: 4.5,
        amplitude: 0.5,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 4, exhaleSeconds: 8, exhaleHoldSeconds: 4 },
        isSilence: false
      },
      {
        name: 'Descent III',
        durationSeconds: 120,     // 2 min — entering theta territory
        startFrequencyHz: 4.5,
        endFrequencyHz: 4,
        amplitude: 0.4,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 4, exhaleSeconds: 8, exhaleHoldSeconds: 4 },
        isSilence: false
      },
      {
        name: 'Deep Theta',
        durationSeconds: 120,     // 2 min — the deepest active phase
        startFrequencyHz: 4,
        endFrequencyHz: 3.5,
        amplitude: 0.3,           // barely perceptible — "the band whispers"
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 4, exhaleSeconds: 8, exhaleHoldSeconds: 4 },
        isSilence: false
      },
      {
        name: 'Node I',
        durationSeconds: 4,       // short silence — first taste
        startFrequencyHz: 0,
        endFrequencyHz: 0,
        amplitude: 0,
        breathingPattern: { inhaleSeconds: 0, inhaleHoldSeconds: 0, exhaleSeconds: 0, exhaleHoldSeconds: 0 },
        isSilence: true
      },
      {
        name: 'Recovery I',
        durationSeconds: 30,      // brief return
        startFrequencyHz: 3.5,
        endFrequencyHz: 3.5,
        amplitude: 0.25,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 4, exhaleSeconds: 8, exhaleHoldSeconds: 4 },
        isSilence: false
      },
      {
        name: 'Node II',
        durationSeconds: 6,       // longer silence — deepening contrast
        startFrequencyHz: 0,
        endFrequencyHz: 0,
        amplitude: 0,
        breathingPattern: { inhaleSeconds: 0, inhaleHoldSeconds: 0, exhaleSeconds: 0, exhaleHoldSeconds: 0 },
        isSilence: true
      },
      {
        name: 'Recovery II',
        durationSeconds: 30,
        startFrequencyHz: 3.5,
        endFrequencyHz: 3.5,
        amplitude: 0.2,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 4, exhaleSeconds: 8, exhaleHoldSeconds: 4 },
        isSilence: false
      },
      {
        name: 'The Zero Point',
        durationSeconds: 10,      // THE longest stillness — Bentov's peak
        startFrequencyHz: 0,
        endFrequencyHz: 0,
        amplitude: 0,
        breathingPattern: { inhaleSeconds: 0, inhaleHoldSeconds: 0, exhaleSeconds: 0, exhaleHoldSeconds: 0 },
        isSilence: true
      },
      {
        name: 'Gentle Return',
        durationSeconds: 60,      // 1 min — slow re-emergence
        startFrequencyHz: 3.5,
        endFrequencyHz: 5,
        amplitude: 0.3,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 2, exhaleSeconds: 6, exhaleHoldSeconds: 2 },
        isSilence: false
      },
      {
        name: 'Rise',
        durationSeconds: 60,      // 1 min — coming back
        startFrequencyHz: 5,
        endFrequencyHz: 7.83,
        amplitude: 0.4,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 0, exhaleSeconds: 6, exhaleHoldSeconds: 0 },
        isSilence: false
      },
      {
        name: 'Close',
        durationSeconds: 20,
        startFrequencyHz: 7.83,
        endFrequencyHz: 7.83,
        amplitude: 0.3,
        breathingPattern: { inhaleSeconds: 4, inhaleHoldSeconds: 0, exhaleSeconds: 6, exhaleHoldSeconds: 0 },
        isSilence: false
      }
    ]
  }
];

/**
 * Get a protocol by its ID.
 */
export function getProtocolById(id: string): Protocol | undefined {
  return protocols.find(p => p.id === id);
}

/**
 * Get the CSS color value for a protocol's accent color.
 */
export function getProtocolColor(protocol: Protocol): string {
  const colorMap: Record<string, string> = {
    '--cyan-500': '#06b6d4',
    '--violet-500': '#8b5cf6',
    '--fuchsia-500': '#d946ef',
    '--amber-500': '#f59e0b',
  };
  return colorMap[protocol.accentColor] || '#06b6d4';
}

/**
 * Get the CSS glow color value for a protocol.
 */
export function getProtocolGlowColor(protocol: Protocol): string {
  const glowMap: Record<string, string> = {
    '--cyan-glow': 'rgba(6, 182, 212, 0.35)',
    '--violet-glow': 'rgba(139, 92, 246, 0.35)',
    '--fuchsia-glow': 'rgba(217, 70, 239, 0.35)',
    '--amber-glow': 'rgba(245, 158, 11, 0.35)',
  };
  return glowMap[protocol.glowColor] || 'rgba(6, 182, 212, 0.35)';
}

/**
 * Get the 400-level color variant for a protocol (used for lighter accents).
 */
export function getProtocolColor400(protocol: Protocol): string {
  const colorMap: Record<string, string> = {
    '--cyan-500': '#22d3ee',
    '--violet-500': '#a78bfa',
    '--fuchsia-500': '#e879f9',
    '--amber-500': '#fbbf24',
  };
  return colorMap[protocol.accentColor] || '#22d3ee';
}

/**
 * Get the color class name for a protocol.
 */
export function getProtocolColorClass(protocol: Protocol): string {
  const classMap: Record<string, string> = {
    '--cyan-500': 'cyan',
    '--violet-500': 'violet',
    '--fuchsia-500': 'fuchsia',
    '--amber-500': 'amber',
  };
  return classMap[protocol.accentColor] || 'cyan';
}
