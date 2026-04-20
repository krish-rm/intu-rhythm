// ============================================================================
// intu-rhythm — PhaseTimeline Component
// Horizontal timeline showing session phases
// ============================================================================

import React from 'react';
import type { ProtocolPhase } from '../types';
import './PhaseTimeline.css';

interface PhaseTimelineProps {
  phases: ProtocolPhase[];
  currentPhaseIndex: number;
  phaseElapsedSeconds: number;
  accentColor: string;
}

const PhaseTimeline: React.FC<PhaseTimelineProps> = ({
  phases,
  currentPhaseIndex,
  phaseElapsedSeconds,
  accentColor,
}) => {
  const totalDuration = phases.reduce((sum, p) => sum + p.durationSeconds, 0);

  return (
    <div className="phase-timeline glass-card">
      <div className="phase-timeline-bar">
        {phases.map((phase, i) => {
          const widthPercent = (phase.durationSeconds / totalDuration) * 100;
          const isActive = i === currentPhaseIndex;
          const isCompleted = i < currentPhaseIndex;

          let fillPercent = 0;
          if (isCompleted) fillPercent = 100;
          else if (isActive) fillPercent = (phaseElapsedSeconds / phase.durationSeconds) * 100;

          return (
            <div
              key={i}
              className={`phase-segment ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''} ${phase.isSilence ? 'silence' : ''}`}
              style={{ width: `${widthPercent}%` }}
              title={phase.name}
              aria-label={`Phase: ${phase.name}${isActive ? ' (current)' : ''}`}
            >
              <div
                className="phase-fill"
                style={{
                  width: `${fillPercent}%`,
                  backgroundColor: phase.isSilence ? 'var(--text-muted)' : accentColor,
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="phase-labels">
        {phases.map((phase, i) => {
          const widthPercent = (phase.durationSeconds / totalDuration) * 100;
          if (widthPercent < 5) return null; // Too small to show label

          return (
            <span
              key={i}
              className={`phase-label ${i === currentPhaseIndex ? 'active' : ''}`}
              style={{ width: `${widthPercent}%` }}
            >
              {phase.name}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default PhaseTimeline;
