// ============================================================================
// intu-rhythm — StreakCalendar Component
// GitHub-style heatmap showing last 12 weeks of sessions
// ============================================================================

import React from 'react';
import type { SessionRecord } from '../types';
import './StreakCalendar.css';

interface StreakCalendarProps {
  sessions: SessionRecord[];
}

const protocolColors: Record<string, string> = {
  ground: '#06b6d4',
  edge: '#8b5cf6',
  flow: '#d946ef',
  deep: '#f59e0b',
};

const StreakCalendar: React.FC<StreakCalendarProps> = ({ sessions }) => {
  // Generate last 12 weeks (84 days)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days: Array<{ date: Date; sessions: SessionRecord[] }> = [];

  for (let i = 83; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toDateString();
    const daySessions = sessions.filter(
      s => new Date(s.date).toDateString() === dateStr
    );
    days.push({ date, sessions: daySessions });
  }

  // Group into weeks (columns)
  const weeks: typeof days[] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const getColor = (daySessions: SessionRecord[]): string => {
    if (daySessions.length === 0) return 'var(--bg-elevated)';
    if (daySessions.length >= 2) return '#f1f5f9'; // Multiple = brightest

    // Color by protocol type
    const protocol = daySessions[0].protocolId;
    return protocolColors[protocol] || 'var(--cyan-500)';
  };

  const getOpacity = (daySessions: SessionRecord[]): number => {
    if (daySessions.length === 0) return 1;
    return Math.min(0.4 + daySessions.length * 0.3, 1);
  };

  const dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

  return (
    <div className="streak-calendar">
      <div className="streak-labels">
        {dayLabels.map((label, i) => (
          <span key={i} className="streak-label">{label}</span>
        ))}
      </div>
      <div className="streak-grid">
        {weeks.map((week, wi) => (
          <div key={wi} className="streak-column">
            {week.map((day, di) => (
              <div
                key={di}
                className="streak-cell"
                style={{
                  backgroundColor: getColor(day.sessions),
                  opacity: getOpacity(day.sessions),
                  animationDelay: `${(wi * 7 + di) * 50}ms`,
                }}
                title={`${day.date.toLocaleDateString()} — ${day.sessions.length} session${day.sessions.length !== 1 ? 's' : ''}`}
                aria-label={`${day.date.toLocaleDateString()}: ${day.sessions.length} sessions`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StreakCalendar;
