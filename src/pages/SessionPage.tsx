// ============================================================================
// intu-rhythm — SessionPage (The Core Experience)
// Active meditation session with BreathOrb, timer, coherence, and phase controls
// ============================================================================

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, Pause, Play, Check } from 'lucide-react';
import { useSessionRunner } from '../hooks/useSessionRunner';
import { useAppContext } from '../context/AppContext';
import { getProtocolById, getProtocolColor, getProtocolGlowColor } from '../core/protocols';
import { AudioEngine } from '../core/audioEngine';
import BreathOrb from '../components/BreathOrb';
import SessionTimer from '../components/SessionTimer';
import FrequencyMeter from '../components/FrequencyMeter';
import CoherenceGauge from '../components/CoherenceGauge';
import PhaseTimeline from '../components/PhaseTimeline';
import AmbientBackground from '../components/AmbientBackground';
import { COMPLETION_MESSAGES } from '../types';
import type { SessionRecord } from '../types';
import './SessionPage.css';

const SessionPage: React.FC = () => {
  const { protocolId } = useParams<{ protocolId: string }>();
  const navigate = useNavigate();
  const { state, addSession } = useAppContext();

  const protocol = useMemo(() => protocolId ? getProtocolById(protocolId) : undefined, [protocolId]);

  const { runnerState, pause, resume, stop } = useSessionRunner(protocol || null, true);

  const [showExitDialog, setShowExitDialog] = useState(false);
  const audioEngineRef = useRef<AudioEngine | null>(null);
  const prevSilenceRef = useRef(false);
  const completionMessageRef = useRef('');

  // Pick random completion message once
  useEffect(() => {
    completionMessageRef.current = COMPLETION_MESSAGES[Math.floor(Math.random() * COMPLETION_MESSAGES.length)];
  }, []);


  useEffect(() => {
    const engine = new AudioEngine();
    engine.setPreferences(state.preferences.ambientAudio, state.preferences.binauralTones);
    audioEngineRef.current = engine;

    return () => {
      engine.destroy();
    };
  }, [state.preferences.ambientAudio, state.preferences.binauralTones]);

  // Audio integration with session state
  useEffect(() => {
    const engine = audioEngineRef.current;
    if (!engine) return;

    if (runnerState.state === 'RUNNING') {
      // Start ambient on first run
      engine.startAmbient();

      // Start/update binaural
      if (runnerState.currentFrequencyHz > 0) {
        engine.updateBinauralFrequency(runnerState.currentFrequencyHz);
        if (!runnerState.isSilence) {
          engine.startBinaural(runnerState.currentFrequencyHz);
        }
      }

      // Node chime
      if (runnerState.isSilence && !prevSilenceRef.current) {
        engine.playNodeChime();
        engine.stopBinaural();
      }

      prevSilenceRef.current = runnerState.isSilence;
    }

    if (runnerState.state === 'COMPLETED' || runnerState.state === 'IDLE') {
      engine.stopAll();
    }
  }, [runnerState.state, runnerState.isSilence, runnerState.currentFrequencyHz]);

  // Haptic integration
  useEffect(() => {
    if (!state.preferences.hapticFeedback) return;
    if (runnerState.state !== 'RUNNING') return;
    if (runnerState.isSilence) return;
    if (runnerState.currentFrequencyHz <= 0) return;
    if (!navigator.vibrate) return;

    const vibrateDuration = 50;
    const pauseDuration = Math.max(50, (1000 / runnerState.currentFrequencyHz) - vibrateDuration);
    navigator.vibrate([vibrateDuration, pauseDuration]);
  }, [
    runnerState.state,
    runnerState.isSilence,
    runnerState.currentFrequencyHz,
    runnerState.sessionElapsedSeconds,
    state.preferences.hapticFeedback,
  ]);

  // Keyboard: Spacebar for pause/resume
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (runnerState.state === 'RUNNING') pause();
        else if (runnerState.state === 'PAUSED') resume();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [runnerState.state, pause, resume]);

  const handleExit = useCallback(() => {
    setShowExitDialog(true);
  }, []);

  const confirmExit = useCallback(() => {
    stop();
    navigate('/');
  }, [stop, navigate]);

  const handleComplete = useCallback(() => {
    if (!protocol) return;

    const session: SessionRecord = {
      id: crypto.randomUUID(),
      protocolId: protocol.id,
      date: new Date().toISOString(),
      durationSeconds: runnerState.sessionElapsedSeconds,
      completed: true,
      averageCoherence: runnerState.averageCoherence,
      peakCoherence: runnerState.peakCoherence,
    };

    addSession(session);
    navigate('/');
  }, [protocol, runnerState, addSession, navigate]);

  if (!protocol) {
    return (
      <div className="page-content session-page">
        <div className="container" style={{ paddingTop: 'var(--space-16)', textAlign: 'center' }}>
          <h2>Protocol not found</h2>
          <p className="text-secondary" style={{ marginTop: 'var(--space-4)' }}>
            The requested protocol doesn't exist.
          </p>
          <button className="btn-ghost" style={{ marginTop: 'var(--space-6)' }} onClick={() => navigate('/library')}>
            Browse Library
          </button>
        </div>
      </div>
    );
  }

  const accentColor = getProtocolColor(protocol);
  const glowColor = getProtocolGlowColor(protocol);
  const remainingSeconds = runnerState.totalDurationSeconds - runnerState.sessionElapsedSeconds;

  // Completion overlay
  if (runnerState.state === 'COMPLETED') {
    const mins = Math.round(runnerState.sessionElapsedSeconds / 60);

    return (
      <div className="page-content session-page session-complete">
        <AmbientBackground accentColor={accentColor} />
        <div className="completion-overlay">
          <div className="completion-content">
            <div className="completion-icon" style={{ color: accentColor }}>
              <Check size={48} />
            </div>
            <h2 className="completion-title">Session Complete</h2>
            <p className="completion-message">{completionMessageRef.current}</p>

            <div className="completion-stats">
              <div className="completion-stat">
                <span className="completion-stat-value">{mins}</span>
                <span className="completion-stat-label">minutes</span>
              </div>
              <div className="completion-stat">
                <span className="completion-stat-value" style={{ color: 'var(--emerald-400)' }}>
                  {runnerState.averageCoherence}%
                </span>
                <span className="completion-stat-label">avg coherence</span>
              </div>
              <div className="completion-stat">
                <span className="completion-stat-value" style={{ color: accentColor }}>
                  {runnerState.peakCoherence}%
                </span>
                <span className="completion-stat-label">peak coherence</span>
              </div>
            </div>

            <button className={`btn-primary cyan`} onClick={handleComplete} aria-label="Done">
              <Check size={16} />
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`page-content session-page ${runnerState.isSilence ? 'silence-mode' : ''}`}>
      <AmbientBackground isSilence={runnerState.isSilence} accentColor={accentColor} />

      {/* Session Header */}
      <div className="session-header">
        <button className="session-exit-btn" onClick={handleExit} aria-label="Exit session">
          <X size={22} />
        </button>
        <span className="session-phase-label text-secondary">
          {runnerState.state === 'COUNTDOWN' ? 'Get Ready' : runnerState.currentPhaseName}
        </span>
      </div>

      {/* Main Content */}
      <div className="session-main">
        {/* Breath Orb */}
        <BreathOrb
          frequencyHz={runnerState.currentFrequencyHz}
          amplitude={runnerState.amplitude}
          isSilence={runnerState.isSilence}
          accentColor={accentColor}
          glowColor={glowColor}
          isRunning={runnerState.state === 'RUNNING'}
          sessionState={runnerState.state}
        />

        {/* Timer + Breathing Cue */}
        <SessionTimer
          remainingSeconds={remainingSeconds}
          breathPhase={runnerState.breathPhase}
          isSilence={runnerState.isSilence}
          sessionState={runnerState.state}
          countdownValue={runnerState.countdownValue}
        />
      </div>

      {/* Metrics */}
      <div className="session-metrics container">
        <FrequencyMeter
          frequencyHz={runnerState.currentFrequencyHz}
          accentColor={accentColor}
          isSilence={runnerState.isSilence}
        />
        <CoherenceGauge
          coherence={runnerState.coherenceScore}
          accentColor={accentColor}
          isSilence={runnerState.isSilence}
        />
        <PhaseTimeline
          phases={protocol.phases}
          currentPhaseIndex={runnerState.currentPhaseIndex}
          phaseElapsedSeconds={runnerState.phaseElapsedSeconds}
          accentColor={accentColor}
        />
      </div>

      {/* Controls */}
      <div className="session-controls">
        {runnerState.state === 'RUNNING' && (
          <button className="session-control-btn" onClick={pause} aria-label="Pause session">
            <Pause size={24} />
          </button>
        )}
        {runnerState.state === 'PAUSED' && (
          <button className="session-control-btn" onClick={resume} aria-label="Resume session">
            <Play size={24} />
          </button>
        )}
      </div>

      {/* Exit Dialog */}
      {showExitDialog && (
        <div className="dialog-overlay" onClick={() => setShowExitDialog(false)}>
          <div className="dialog-content" onClick={(e) => e.stopPropagation()}>
            <h3>End session early?</h3>
            <p>Your progress won't be saved.</p>
            <div className="dialog-actions">
              <button className="btn-ghost" onClick={() => setShowExitDialog(false)}>
                Continue
              </button>
              <button className="btn-danger" onClick={confirmExit}>
                End Session
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Paused Overlay */}
      {runnerState.state === 'PAUSED' && !showExitDialog && (
        <div className="paused-overlay" onClick={resume}>
          <div className="paused-content">
            <h2>Paused</h2>
            <p className="text-secondary">Tap anywhere or press Space to resume</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionPage;
