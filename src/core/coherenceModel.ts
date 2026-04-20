// ============================================================================
// intu-rhythm — Coherence Model
// Simulated HRV coherence model (PRD Section 6.3)
// ============================================================================

/**
 * Coherence Model Rules (from PRD):
 * 1. Coherence starts at 40 (out of 100) at session begin.
 * 2. During active entrainment phases:
 *    - Coherence drifts upward by +0.3/second (base rate)
 *    - Every 15 seconds, apply a random perturbation: ±5
 * 3. During Node/silence phases:
 *    - +8 bonus if coherence was already above 60
 *    - -3 penalty if coherence was below 40
 * 4. Coherence is clamped to [0, 100].
 * 5. Coherence has momentum — exponential moving average (alpha=0.15)
 */

const INITIAL_COHERENCE = 40;
const BASE_DRIFT_PER_SECOND = 0.3;
const PERTURBATION_INTERVAL = 15;
const PERTURBATION_RANGE = 5;
const NODE_BONUS_THRESHOLD = 60;
const NODE_BONUS = 8;
const NODE_PENALTY_THRESHOLD = 40;
const NODE_PENALTY = -3;
const EMA_ALPHA = 0.15;

export class CoherenceModel {
  private rawCoherence: number = INITIAL_COHERENCE;
  private smoothedCoherence: number = INITIAL_COHERENCE;
  private peakCoherence: number = INITIAL_COHERENCE;
  private totalCoherence: number = 0;
  private tickCount: number = 0;
  private lastPerturbationTick: number = 0;

  constructor() {
    this.reset();
  }

  reset(): void {
    this.rawCoherence = INITIAL_COHERENCE;
    this.smoothedCoherence = INITIAL_COHERENCE;
    this.peakCoherence = INITIAL_COHERENCE;
    this.totalCoherence = 0;
    this.tickCount = 0;
    this.lastPerturbationTick = 0;
  }

  /**
   * Update coherence by one second tick.
   * @param isSilence - Whether we're in a Node/silence phase
   * @returns Current smoothed coherence score (0-100)
   */
  tick(isSilence: boolean): number {
    this.tickCount++;

    if (isSilence) {
      // Node/silence phase behavior
      if (this.rawCoherence >= NODE_BONUS_THRESHOLD) {
        this.rawCoherence += NODE_BONUS;
      } else if (this.rawCoherence < NODE_PENALTY_THRESHOLD) {
        this.rawCoherence += NODE_PENALTY;
      }
    } else {
      // Active entrainment phase
      this.rawCoherence += BASE_DRIFT_PER_SECOND;

      // Random perturbation every 15 seconds
      if (this.tickCount - this.lastPerturbationTick >= PERTURBATION_INTERVAL) {
        const perturbation = (Math.random() * 2 - 1) * PERTURBATION_RANGE;
        this.rawCoherence += perturbation;
        this.lastPerturbationTick = this.tickCount;
      }
    }

    // Clamp raw value
    this.rawCoherence = Math.max(0, Math.min(100, this.rawCoherence));

    // Apply EMA smoothing
    this.smoothedCoherence = EMA_ALPHA * this.rawCoherence + (1 - EMA_ALPHA) * this.smoothedCoherence;
    this.smoothedCoherence = Math.max(0, Math.min(100, this.smoothedCoherence));

    // Track peak
    if (this.smoothedCoherence > this.peakCoherence) {
      this.peakCoherence = this.smoothedCoherence;
    }

    // Track total for average
    this.totalCoherence += this.smoothedCoherence;

    return this.smoothedCoherence;
  }

  getCoherence(): number {
    return Math.round(this.smoothedCoherence);
  }

  getPeakCoherence(): number {
    return Math.round(this.peakCoherence);
  }

  getAverageCoherence(): number {
    if (this.tickCount === 0) return INITIAL_COHERENCE;
    return Math.round(this.totalCoherence / this.tickCount);
  }
}
