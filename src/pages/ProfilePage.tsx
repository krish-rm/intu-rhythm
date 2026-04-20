// ============================================================================
// intu-rhythm — ProfilePage
// Stats, session history, streak calendar, and settings
// ============================================================================

import React, { useState } from 'react';
import { Volume2, Headphones, Vibrate, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { protocols } from '../core/protocols';
import { getProtocolColor } from '../core/protocols';
import StreakCalendar from '../components/StreakCalendar';
import StatsGrid from '../components/StatsGrid';
import AmbientBackground from '../components/AmbientBackground';
import './ProfilePage.css';

const ProfilePage: React.FC = () => {
  const {
    state,
    updatePreferences,
    clearAllData,
    getCompletedSessionCount,
    getStreakDays,
    getTotalMinutes,
    getAverageCoherence,
  } = useAppContext();

  const [showClearDialog, setShowClearDialog] = useState(false);

  // Protocol breakdown
  const protocolCounts = protocols.map(p => ({
    protocol: p,
    count: state.sessions.filter(s => s.protocolId === p.id && s.completed).length,
  }));
  const maxCount = Math.max(...protocolCounts.map(p => p.count), 1);

  // Session history
  const sessionHistory = [...state.sessions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 20);

  const handleClearData = () => {
    clearAllData();
    setShowClearDialog(false);
  };

  return (
    <div className="page-content page-transition">
      <AmbientBackground />

      <div className="container profile-container">
        <header className="profile-header">
          <h1>Your Journey</h1>
        </header>

        {/* Streak Calendar */}
        <section className="profile-section" style={{ animationDelay: '0.1s' }}>
          <h3 className="section-title">Activity</h3>
          <div className="glass-card" style={{ padding: 'var(--space-4)' }}>
            <StreakCalendar sessions={state.sessions} />
          </div>
        </section>

        {/* Lifetime Stats */}
        <section className="profile-section" style={{ animationDelay: '0.15s' }}>
          <h3 className="section-title">Lifetime Stats</h3>
          <StatsGrid
            streak={getStreakDays()}
            totalMinutes={getTotalMinutes()}
            avgCoherence={getAverageCoherence()}
            totalSessions={getCompletedSessionCount()}
          />
        </section>

        {/* Protocol Breakdown */}
        <section className="profile-section" style={{ animationDelay: '0.2s' }}>
          <h3 className="section-title">Protocol Breakdown</h3>
          <div className="protocol-breakdown glass-card">
            {protocolCounts.map(({ protocol, count }) => (
              <div key={protocol.id} className="breakdown-row">
                <span className="breakdown-name" style={{ color: getProtocolColor(protocol) }}>
                  {protocol.name}
                </span>
                <div className="breakdown-bar-track">
                  <div
                    className="breakdown-bar-fill"
                    style={{
                      width: `${(count / maxCount) * 100}%`,
                      backgroundColor: getProtocolColor(protocol),
                    }}
                  />
                </div>
                <span className="breakdown-count">{count}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Session History */}
        {sessionHistory.length > 0 && (
          <section className="profile-section" style={{ animationDelay: '0.25s' }}>
            <h3 className="section-title">Session History</h3>
            <div className="history-list">
              {sessionHistory.map((session) => {
                const protocol = protocols.find(p => p.id === session.protocolId);
                if (!protocol) return null;
                const date = new Date(session.date);
                const mins = Math.round(session.durationSeconds / 60);

                return (
                  <div key={session.id} className="history-item glass-card">
                    <div className="history-date">
                      <span className="history-day">{date.getDate()}</span>
                      <span className="history-month">
                        {date.toLocaleDateString('en-US', { month: 'short' })}
                      </span>
                    </div>
                    <div className="history-info">
                      <span className="history-name" style={{ color: getProtocolColor(protocol) }}>
                        {protocol.name}
                      </span>
                      <span className="history-meta text-muted">
                        {mins} min · {session.averageCoherence}% avg · {session.completed ? 'Completed' : 'Partial'}
                      </span>
                    </div>
                    <div className="history-coherence">
                      <span
                        className="history-coherence-value"
                        style={{ color: session.peakCoherence >= 70 ? 'var(--emerald-400)' : 'var(--text-secondary)' }}
                      >
                        {session.peakCoherence}%
                      </span>
                      <span className="history-coherence-label text-muted">peak</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Settings */}
        <section className="profile-section" style={{ animationDelay: '0.3s' }}>
          <h3 className="section-title">Settings</h3>
          <div className="settings-list glass-card">
            <div className="settings-item">
              <div className="settings-item-left">
                <Volume2 size={18} />
                <span>Ambient Audio</span>
              </div>
              <button
                className={`toggle-switch ${state.preferences.ambientAudio ? 'active' : ''}`}
                onClick={() => updatePreferences({ ambientAudio: !state.preferences.ambientAudio })}
                aria-label="Toggle ambient audio"
                role="switch"
                aria-checked={state.preferences.ambientAudio}
              />
            </div>
            <div className="settings-item">
              <div className="settings-item-left">
                <Headphones size={18} />
                <span>Binaural Tones</span>
              </div>
              <button
                className={`toggle-switch ${state.preferences.binauralTones ? 'active' : ''}`}
                onClick={() => updatePreferences({ binauralTones: !state.preferences.binauralTones })}
                aria-label="Toggle binaural tones"
                role="switch"
                aria-checked={state.preferences.binauralTones}
              />
            </div>
            <div className="settings-item">
              <div className="settings-item-left">
                <Vibrate size={18} />
                <span>Haptic Feedback</span>
              </div>
              <button
                className={`toggle-switch ${state.preferences.hapticFeedback ? 'active' : ''}`}
                onClick={() => updatePreferences({ hapticFeedback: !state.preferences.hapticFeedback })}
                aria-label="Toggle haptic feedback"
                role="switch"
                aria-checked={state.preferences.hapticFeedback}
              />
            </div>
            <div className="settings-divider" />
            <div className="settings-item">
              <button
                className="btn-danger"
                onClick={() => setShowClearDialog(true)}
                aria-label="Clear all data"
              >
                <Trash2 size={16} />
                Clear All Data
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Clear Data Dialog */}
      {showClearDialog && (
        <div className="dialog-overlay" onClick={() => setShowClearDialog(false)}>
          <div className="dialog-content" onClick={(e) => e.stopPropagation()}>
            <h3>Clear All Data?</h3>
            <p>This will permanently delete all your sessions, streaks, and preferences. This cannot be undone.</p>
            <div className="dialog-actions">
              <button className="btn-ghost" onClick={() => setShowClearDialog(false)}>
                Cancel
              </button>
              <button className="btn-danger" onClick={handleClearData}>
                <Trash2 size={16} />
                Delete Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
