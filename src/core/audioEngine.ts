// ============================================================================
// intu-rhythm — Audio Engine (Web Audio API)
// Synthesized audio: ambient drone, binaural tones, node chime (PRD Section 6.4)
// No audio files — everything is generated in-browser.
// ============================================================================

/**
 * Audio Layers:
 * 1. Ambient Drone: Low 60Hz sine, amplitude 0.05
 * 2. Binaural Tone: Left 200Hz, Right 200Hz + currentFrequencyHz
 * 3. Node Chime: 528Hz sine with rapid exponential decay (0.5s)
 *
 * All audio respects user's toggle. If audio is off, no AudioContext is created.
 */
export class AudioEngine {
  private audioContext: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  // Layer 1: Ambient drone
  private droneOscillator: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;

  // Layer 2: Binaural tones
  private binauralLeft: OscillatorNode | null = null;
  private binauralRight: OscillatorNode | null = null;
  private binauralLeftGain: GainNode | null = null;
  private binauralRightGain: GainNode | null = null;
  private binauralMerger: ChannelMergerNode | null = null;

  private isAmbientEnabled: boolean = false;
  private isBinauralEnabled: boolean = false;
  private isRunning: boolean = false;

  constructor() {
    // AudioContext created lazily on first use
  }

  private ensureContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new AudioContext();
      this.masterGain = this.audioContext.createGain();
      this.masterGain.gain.value = 1.0;
      this.masterGain.connect(this.audioContext.destination);
    }
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    return this.audioContext;
  }

  /**
   * Start the audio engine with ambient drone.
   * Fades in over 3 seconds.
   */
  startAmbient(): void {
    if (!this.isAmbientEnabled || this.droneOscillator) return;

    const ctx = this.ensureContext();

    // Create drone: 60Hz sine, amplitude 0.05
    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0;
    this.droneGain.connect(this.masterGain!);

    this.droneOscillator = ctx.createOscillator();
    this.droneOscillator.type = 'sine';
    this.droneOscillator.frequency.value = 60;
    this.droneOscillator.connect(this.droneGain);
    this.droneOscillator.start();

    // Fade in over 3 seconds
    this.droneGain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 3);

    this.isRunning = true;
  }

  /**
   * Start binaural tones.
   * Left: 200Hz, Right: 200Hz + entrainmentFrequency
   */
  startBinaural(entrainmentFrequency: number): void {
    if (!this.isBinauralEnabled) return;
    this.stopBinaural();

    const ctx = this.ensureContext();

    // Create merger for stereo panning
    this.binauralMerger = ctx.createChannelMerger(2);
    const binauralMasterGain = ctx.createGain();
    binauralMasterGain.gain.value = 0.08; // Very quiet — subliminal support
    this.binauralMerger.connect(binauralMasterGain);
    binauralMasterGain.connect(this.masterGain!);

    // Left ear: 200Hz
    this.binauralLeftGain = ctx.createGain();
    this.binauralLeftGain.gain.value = 1.0;
    this.binauralLeft = ctx.createOscillator();
    this.binauralLeft.type = 'sine';
    this.binauralLeft.frequency.value = 200;
    this.binauralLeft.connect(this.binauralLeftGain);
    this.binauralLeftGain.connect(this.binauralMerger, 0, 0);
    this.binauralLeft.start();

    // Right ear: 200Hz + entrainment frequency
    this.binauralRightGain = ctx.createGain();
    this.binauralRightGain.gain.value = 1.0;
    this.binauralRight = ctx.createOscillator();
    this.binauralRight.type = 'sine';
    this.binauralRight.frequency.value = 200 + entrainmentFrequency;
    this.binauralRight.connect(this.binauralRightGain);
    this.binauralRightGain.connect(this.binauralMerger, 0, 1);
    this.binauralRight.start();
  }

  /**
   * Update the binaural frequency difference.
   */
  updateBinauralFrequency(entrainmentFrequency: number): void {
    if (this.binauralRight && entrainmentFrequency > 0) {
      this.binauralRight.frequency.value = 200 + entrainmentFrequency;
    }
  }

  /**
   * Play the Node chime: 528Hz sine with rapid exponential decay (0.5s).
   */
  playNodeChime(): void {
    if (!this.isAmbientEnabled) return;

    const ctx = this.ensureContext();

    const chimeGain = ctx.createGain();
    chimeGain.gain.value = 0.15;
    chimeGain.connect(this.masterGain!);

    const chimeOsc = ctx.createOscillator();
    chimeOsc.type = 'sine';
    chimeOsc.frequency.value = 528;
    chimeOsc.connect(chimeGain);
    chimeOsc.start();

    // Rapid exponential decay over 0.5s
    chimeGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

    // Clean up
    chimeOsc.stop(ctx.currentTime + 0.6);
  }

  /**
   * Stop binaural tones cleanly.
   */
  stopBinaural(): void {
    try {
      if (this.binauralLeft) {
        this.binauralLeft.stop();
        this.binauralLeft.disconnect();
        this.binauralLeft = null;
      }
      if (this.binauralRight) {
        this.binauralRight.stop();
        this.binauralRight.disconnect();
        this.binauralRight = null;
      }
      if (this.binauralLeftGain) {
        this.binauralLeftGain.disconnect();
        this.binauralLeftGain = null;
      }
      if (this.binauralRightGain) {
        this.binauralRightGain.disconnect();
        this.binauralRightGain = null;
      }
      if (this.binauralMerger) {
        this.binauralMerger.disconnect();
        this.binauralMerger = null;
      }
    } catch {
      // Oscillator may already be stopped
    }
  }

  /**
   * Stop all audio. Fades out over 3 seconds.
   */
  stopAll(): void {
    if (this.audioContext && this.droneGain) {
      try {
        this.droneGain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 3);
        setTimeout(() => {
          try {
            if (this.droneOscillator) {
              this.droneOscillator.stop();
              this.droneOscillator.disconnect();
              this.droneOscillator = null;
            }
            if (this.droneGain) {
              this.droneGain.disconnect();
              this.droneGain = null;
            }
          } catch {
            // Already stopped
          }
        }, 3100);
      } catch {
        // Already stopped
      }
    }

    this.stopBinaural();
    this.isRunning = false;
  }

  /**
   * Set audio preferences.
   */
  setPreferences(ambient: boolean, binaural: boolean): void {
    this.isAmbientEnabled = ambient;
    this.isBinauralEnabled = binaural;

    // If toggled off while running, stop
    if (!ambient && this.droneOscillator) {
      this.stopAll();
    }
    if (!binaural && this.binauralLeft) {
      this.stopBinaural();
    }
  }

  /**
   * Clean up all resources.
   */
  destroy(): void {
    this.stopAll();
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }

  getIsRunning(): boolean {
    return this.isRunning;
  }
}
