// ============================================================================
// intu-rhythm — AmbientBackground Component
// Animated gradient background with subtle movement
// ============================================================================

import React from 'react';
import './AmbientBackground.css';

interface AmbientBackgroundProps {
  isSilence?: boolean;
  accentColor?: string;
}

const AmbientBackground: React.FC<AmbientBackgroundProps> = ({
  isSilence = false,
  accentColor,
}) => {
  return (
    <div
      className={`ambient-background ${isSilence ? 'silence' : ''}`}
      style={accentColor ? { '--ambient-color': accentColor } as React.CSSProperties : undefined}
    >
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />
    </div>
  );
};

export default AmbientBackground;
