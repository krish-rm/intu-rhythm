// ============================================================================
// intu-rhythm — SessionTimer Component
// Countdown timer + breathing cue text
// ============================================================================

import React from 'react';
import { getBreathCueText } from '../core/engine';
import './SessionTimer.css';

interface SessionTimerProps {
  remainingSeconds: number;
  breathPhase: string;
  isSilence: boolean;
  sessionState: string;
  countdownValue: number;
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

const SessionTimer: React.FC<SessionTimerProps> = ({
  remainingSeconds,
  breathPhase,
  isSilence,
  sessionState,
  countdownValue,
}) => {
  const cueText = getBreathCueText(breathPhase, isSilence);

  if (sessionState === 'COUNTDOWN') {
    return (
      <div className="session-timer">
        <div className="session-timer-countdown">{countdownValue}</div>
        <div className="session-timer-cue">Prepare yourself...</div>
      </div>
    );
  }

  return (
    <div className={`session-timer ${isSilence ? 'silence' : ''}`}>
      <div className="session-timer-cue" key={cueText}>
        {cueText}
      </div>
      <div className="session-timer-time">
        {formatTime(Math.max(0, remainingSeconds))}
      </div>
    </div>
  );
};

export default SessionTimer;
