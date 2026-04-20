// ============================================================================
// intu-rhythm — Frequency Engine
// Sine-wave pulse logic, frequency interpolation, breathing cycle calculation
// ============================================================================

/**
 * Calculate the current orb radius based on frequency-driven sine oscillation.
 * This is the core visual driver — the orb "breathes" at the protocol frequency.
 *
 * @param baseRadius - Base radius in pixels (100px default)
 * @param amplitude - Pulse amplitude (0-1, scaled to pixels)
 * @param frequencyHz - Current frequency in Hz
 * @param elapsedTime - Elapsed time in seconds (high precision from requestAnimationFrame)
 * @returns Current radius in pixels
 */
export function calculateOrbRadius(
  baseRadius: number,
  amplitude: number,
  frequencyHz: number,
  elapsedTime: number
): number {
  if (frequencyHz === 0 || amplitude === 0) {
    return baseRadius * 0.3; // Node/silence: contract to 30%
  }
  const maxAmplitude = baseRadius * 0.2; // 20px at base=100
  const oscillation = maxAmplitude * amplitude * Math.sin(2 * Math.PI * frequencyHz * elapsedTime);
  return baseRadius + oscillation;
}

/**
 * Linearly interpolate between two frequency values based on phase progress.
 *
 * @param startHz - Starting frequency
 * @param endHz - Ending frequency
 * @param progress - 0-1, how far through the phase we are
 * @returns Interpolated frequency in Hz
 */
export function interpolateFrequency(
  startHz: number,
  endHz: number,
  progress: number
): number {
  return startHz + (endHz - startHz) * Math.max(0, Math.min(1, progress));
}

/**
 * Determine the current breath phase based on cycle position.
 *
 * @param cycleElapsed - Time elapsed within the current breathing cycle (seconds)
 * @param inhale - Inhale duration (seconds)
 * @param inhaleHold - Inhale hold duration (seconds)
 * @param exhale - Exhale duration (seconds)
 * @param exhaleHold - Exhale hold duration (seconds)
 * @returns Object with breath phase name and normalized progress within that phase
 */
export function calculateBreathPhase(
  cycleElapsed: number,
  inhale: number,
  inhaleHold: number,
  exhale: number,
  exhaleHold: number
): { phase: 'inhale' | 'inhaleHold' | 'exhale' | 'exhaleHold' | 'none'; progress: number } {
  const totalCycle = inhale + inhaleHold + exhale + exhaleHold;

  if (totalCycle === 0) {
    return { phase: 'none', progress: 0 };
  }

  const pos = cycleElapsed % totalCycle;

  if (pos < inhale) {
    return { phase: 'inhale', progress: pos / inhale };
  }
  if (pos < inhale + inhaleHold) {
    return { phase: 'inhaleHold', progress: (pos - inhale) / inhaleHold };
  }
  if (pos < inhale + inhaleHold + exhale) {
    return { phase: 'exhale', progress: (pos - inhale - inhaleHold) / exhale };
  }
  return { phase: 'exhaleHold', progress: (pos - inhale - inhaleHold - exhale) / exhaleHold };
}

/**
 * Get the text label for a breath phase.
 */
export function getBreathCueText(phase: string, isSilence: boolean): string {
  if (isSilence) return 'Be still...';

  switch (phase) {
    case 'inhale': return 'Breathe in...';
    case 'inhaleHold': return 'Hold...';
    case 'exhale': return 'Breathe out...';
    case 'exhaleHold': return 'Hold...';
    default: return '';
  }
}

/**
 * Get the brainwave band label for a frequency.
 */
export function getBrainwaveBand(frequencyHz: number): string {
  if (frequencyHz <= 0) return '—';
  if (frequencyHz < 4) return 'δ Delta';
  if (frequencyHz < 8) return 'θ Theta';
  if (frequencyHz < 13) return 'α Alpha';
  if (frequencyHz < 30) return 'β Beta';
  return 'γ Gamma';
}

/**
 * Calculate glow layer properties for the orb's 3 concentric glow rings.
 * Each ring has a slight phase offset to create a ripple effect.
 *
 * @param elapsedTime - Current time in seconds
 * @param frequencyHz - Current pulse frequency
 * @param amplitude - Current amplitude (0-1)
 * @returns Array of 3 glow ring configurations
 */
export function calculateGlowLayers(
  elapsedTime: number,
  frequencyHz: number,
  amplitude: number
): Array<{ blur: number; opacity: number; scale: number }> {
  if (frequencyHz === 0 || amplitude === 0) {
    return [
      { blur: 20, opacity: 0, scale: 1 },
      { blur: 40, opacity: 0, scale: 1 },
      { blur: 80, opacity: 0, scale: 1 },
    ];
  }

  const offsets = [0, 0.1, 0.2]; // Phase offset in seconds for ripple effect
  const baseOpacities = [0.4, 0.2, 0.1];
  const blurs = [20, 40, 80];

  return offsets.map((offset, i) => {
    const phase = Math.sin(2 * Math.PI * frequencyHz * (elapsedTime - offset));
    const scale = 1 + 0.1 * amplitude * phase;
    const opacity = baseOpacities[i] * amplitude * (0.5 + 0.5 * phase);
    return { blur: blurs[i], opacity: Math.max(0, opacity), scale };
  });
}
