// ============================================================================
// intu-rhythm — SessionCard Component
// Protocol selection card for Library and Home pages
// ============================================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Lock, Target, Zap, Waves, Flame } from 'lucide-react';
import type { Protocol } from '../types';
import { getProtocolColor, getProtocolColorClass } from '../core/protocols';
import './SessionCard.css';

interface SessionCardProps {
  protocol: Protocol;
  isLocked: boolean;
  sessionsToUnlock?: number;
  isCompact?: boolean;
}

const protocolIcons: Record<string, React.FC<{ size: number }>> = {
  ground: Target,
  edge: Zap,
  flow: Waves,
  deep: Flame,
};

const SessionCard: React.FC<SessionCardProps> = ({
  protocol,
  isLocked,
  sessionsToUnlock = 0,
  isCompact = false,
}) => {
  const navigate = useNavigate();
  const color = getProtocolColor(protocol);
  const colorClass = getProtocolColorClass(protocol);
  const Icon = protocolIcons[protocol.id] || Target;

  const handleClick = () => {
    if (isLocked) return;
    navigate(`/session/${protocol.id}`);
  };

  return (
    <div
      className={`session-card glass-card ${isLocked ? 'locked' : ''} ${isCompact ? 'compact' : ''}`}
      onClick={handleClick}
      style={{ '--card-accent': color } as React.CSSProperties}
      role="button"
      tabIndex={0}
      aria-label={`${protocol.name} session${isLocked ? ' (locked)' : ''}`}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className="session-card-accent" style={{ backgroundColor: color }} />

      <div className="session-card-content">
        <div className="session-card-header">
          <div className="session-card-icon" style={{ color }}>
            <Icon size={24} />
          </div>
          <div className="session-card-meta">
            <h3 className="session-card-title">{protocol.name}</h3>
            <p className="session-card-subtitle">{protocol.subtitle}</p>
          </div>
        </div>

        {!isCompact && (
          <p className="session-card-description">{protocol.description}</p>
        )}

        <div className="session-card-details">
          <span className="session-card-duration">
            {protocol.durationMinutes} min
          </span>
          <span className="session-card-dot">·</span>
          <span className="session-card-difficulty">{protocol.difficulty}</span>
        </div>

        <div className="session-card-action">
          {isLocked ? (
            <div className="session-card-locked">
              <Lock size={16} />
              <span>Complete {sessionsToUnlock} more sessions to unlock</span>
            </div>
          ) : (
            <button
              className={`btn-primary ${colorClass}`}
              onClick={(e) => { e.stopPropagation(); handleClick(); }}
              aria-label={`Start ${protocol.name} session`}
            >
              <Play size={16} />
              Start Session
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SessionCard;
