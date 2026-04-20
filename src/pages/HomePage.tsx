// ============================================================================
// intu-rhythm — HomePage
// Dashboard with greeting, quick session, stats, and recent sessions
// ============================================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Play, Target, Zap, Waves, Flame } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { protocols } from '../core/protocols';
import { getProtocolColor, getProtocolColorClass } from '../core/protocols';
import StatsGrid from '../components/StatsGrid';
import AmbientBackground from '../components/AmbientBackground';
import './HomePage.css';

const protocolIcons: Record<string, React.FC<{ size: number }>> = {
  ground: Target,
  edge: Zap,
  flow: Waves,
  deep: Flame,
};

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    getCompletedSessionCount,
    getStreakDays,
    getTotalMinutes,
    getAverageCoherence,
  } = useAppContext();

  // Greeting logic
  const hour = new Date().getHours();
  let greeting = 'Good evening';
  if (hour < 12) greeting = 'Good morning';
  else if (hour < 17) greeting = 'Good afternoon';

  // Day count from first session
  const dayCount = state.firstSessionDate
    ? Math.max(1, Math.ceil((Date.now() - new Date(state.firstSessionDate).getTime()) / (1000 * 60 * 60 * 24)))
    : 0;

  // Recommended session logic
  const completedCount = getCompletedSessionCount();
  const todaySessions = state.sessions.filter(
    s => new Date(s.date).toDateString() === new Date().toDateString()
  );
  const didGroundToday = todaySessions.some(s => s.protocolId === 'ground');

  let recommendedProtocol = protocols[0]; // Default: Ground
  if (completedCount >= 20) {
    recommendedProtocol = protocols[3]; // Deep
  } else if (completedCount >= 7) {
    recommendedProtocol = protocols[2]; // Flow
  } else if (didGroundToday) {
    recommendedProtocol = protocols[1]; // Edge
  }

  const recColor = getProtocolColor(recommendedProtocol);
  const recColorClass = getProtocolColorClass(recommendedProtocol);
  const RecIcon = protocolIcons[recommendedProtocol.id] || Target;

  // Recent sessions (max 5)
  const recentSessions = [...state.sessions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div className="page-content page-transition">
      <AmbientBackground />

      <div className="container home-container">
        {/* Header */}
        <header className="home-header">
          <div>
            <h1 className="home-logo">IntuRhythm</h1>
          </div>
          <button
            className="home-settings-btn"
            onClick={() => navigate('/profile')}
            aria-label="Settings"
          >
            <Settings size={20} />
          </button>
        </header>

        {/* Greeting */}
        <section className="home-greeting">
          <h2>{greeting}, Practitioner</h2>
          {dayCount > 0 ? (
            <p className="text-secondary">Day {dayCount} of your journey</p>
          ) : (
            <p className="text-secondary">Begin your journey today</p>
          )}
        </section>

        {/* Quick Session Card */}
        <section className="home-quick-session">
          <div
            className="quick-session-card glass-card"
            onClick={() => navigate(`/session/${recommendedProtocol.id}`)}
            style={{ '--card-accent': recColor } as React.CSSProperties}
            role="button"
            tabIndex={0}
            aria-label={`Start ${recommendedProtocol.name} session`}
            onKeyDown={(e) => e.key === 'Enter' && navigate(`/session/${recommendedProtocol.id}`)}
          >
            <div className="quick-session-accent" style={{ backgroundColor: recColor }} />
            <div className="quick-session-content">
              <div className="quick-session-icon" style={{ color: recColor }}>
                <RecIcon size={28} />
              </div>
              <div className="quick-session-info">
                <span className="quick-session-label text-secondary">Recommended</span>
                <h3 className="quick-session-title">{recommendedProtocol.name} — {recommendedProtocol.subtitle.split('·')[0].trim()}</h3>
                <p className="quick-session-meta text-muted">
                  {recommendedProtocol.durationMinutes} min · {recommendedProtocol.phases[1]?.startFrequencyHz || recommendedProtocol.phases[0]?.startFrequencyHz}Hz Entrainment
                </p>
              </div>
              <button className={`btn-primary ${recColorClass}`} aria-label="Begin session">
                <Play size={16} />
                Begin
              </button>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="home-stats">
          <StatsGrid
            streak={getStreakDays()}
            totalMinutes={getTotalMinutes()}
            avgCoherence={getAverageCoherence()}
            totalSessions={state.sessions.length}
          />
        </section>

        {/* Recent Sessions */}
        {recentSessions.length > 0 && (
          <section className="home-recent">
            <h3 className="section-title">Recent Sessions</h3>
            <div className="recent-list">
              {recentSessions.map((session) => {
                const protocol = protocols.find(p => p.id === session.protocolId);
                if (!protocol) return null;
                const pColor = getProtocolColor(protocol);
                const PIcon = protocolIcons[protocol.id] || Target;
                const date = new Date(session.date);
                const mins = Math.round(session.durationSeconds / 60);

                return (
                  <div key={session.id} className="recent-item glass-card">
                    <div className="recent-icon" style={{ color: pColor }}>
                      <PIcon size={18} />
                    </div>
                    <div className="recent-info">
                      <span className="recent-name">{protocol.name}</span>
                      <span className="recent-meta text-muted">
                        {mins} min · {session.averageCoherence}% coherence
                      </span>
                    </div>
                    <div className="recent-date text-muted">
                      {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default HomePage;
