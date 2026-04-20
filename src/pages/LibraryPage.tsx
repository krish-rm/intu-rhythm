// ============================================================================
// intu-rhythm — LibraryPage
// Browse all 4 protocols with lock/unlock state
// ============================================================================

import React from 'react';
import { useAppContext } from '../context/AppContext';
import { protocols } from '../core/protocols';
import SessionCard from '../components/SessionCard';
import AmbientBackground from '../components/AmbientBackground';
import './LibraryPage.css';

const LibraryPage: React.FC = () => {
  const { getCompletedSessionCount } = useAppContext();
  const completedCount = getCompletedSessionCount();

  return (
    <div className="page-content page-transition">
      <AmbientBackground />

      <div className="container library-container">
        <header className="library-header">
          <h1>Rhythm Library</h1>
          <p className="text-secondary">Choose your entrainment protocol</p>
        </header>

        <div className="library-grid">
          {protocols.map((protocol, i) => {
            const isLocked = completedCount < protocol.unlockAfterSessions;
            const sessionsToUnlock = Math.max(0, protocol.unlockAfterSessions - completedCount);

            return (
              <div
                key={protocol.id}
                className="library-card-wrapper"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <SessionCard
                  protocol={protocol}
                  isLocked={isLocked}
                  sessionsToUnlock={sessionsToUnlock}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LibraryPage;
