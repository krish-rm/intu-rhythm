// ============================================================================
// intu-rhythm — FrequencyMeter Component
// Shows current Hz + brainwave band
// ============================================================================

import React from 'react';
import { Radio } from 'lucide-react';
import { getBrainwaveBand } from '../core/engine';
import './FrequencyMeter.css';

interface FrequencyMeterProps {
  frequencyHz: number;
  accentColor: string;
  isSilence: boolean;
}

const FrequencyMeter: React.FC<FrequencyMeterProps> = ({
  frequencyHz,
  accentColor,
  isSilence,
}) => {
  const band = getBrainwaveBand(frequencyHz);
  const displayHz = isSilence ? '0.0' : frequencyHz.toFixed(1);

  return (
    <div className={`frequency-meter glass-card ${isSilence ? 'silence' : ''}`}>
      <div className="frequency-meter-left">
        <Radio size={16} style={{ color: isSilence ? 'var(--text-muted)' : accentColor }} />
        <span className="frequency-value" style={{ color: isSilence ? 'var(--text-muted)' : accentColor }}>
          {displayHz}Hz
        </span>
      </div>
      <span className="frequency-band">{isSilence ? '— Silence' : band}</span>
    </div>
  );
};

export default FrequencyMeter;
