// ============================================================================
// intu-rhythm — CoherenceGauge Component
// Simulated HRV coherence bar with percentage
// ============================================================================

import React from 'react';
import './CoherenceGauge.css';

interface CoherenceGaugeProps {
  coherence: number;  // 0-100
  accentColor: string;
  isSilence: boolean;
}

const CoherenceGauge: React.FC<CoherenceGaugeProps> = ({
  coherence,
  accentColor,
  isSilence,
}) => {
  const getCoherenceLabel = (value: number): string => {
    if (value >= 80) return 'Deep Coherence';
    if (value >= 60) return 'Good Coherence';
    if (value >= 40) return 'Building...';
    return 'Calibrating...';
  };

  const getBarColor = (value: number): string => {
    if (value >= 80) return 'var(--emerald-400)';
    if (value >= 60) return accentColor;
    if (value >= 40) return accentColor;
    return 'var(--text-muted)';
  };

  return (
    <div className={`coherence-gauge glass-card ${isSilence ? 'silence' : ''}`}>
      <div className="coherence-header">
        <span className="coherence-label">{getCoherenceLabel(coherence)}</span>
        <span className="coherence-value" style={{ color: getBarColor(coherence) }}>
          {Math.round(coherence)}%
        </span>
      </div>
      <div className="coherence-track">
        <div
          className="coherence-fill"
          style={{
            width: `${coherence}%`,
            backgroundColor: getBarColor(coherence),
            boxShadow: coherence >= 60 ? `0 0 12px ${getBarColor(coherence)}` : 'none',
          }}
        />
      </div>
    </div>
  );
};

export default CoherenceGauge;
