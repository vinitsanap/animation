import { ArrowLeft } from 'lucide-react';
import { TOTAL_PAGES } from '../data/birthdayContent';
import { MusicPlayer } from './MusicPlayer';

/**
 * Persistent top navigation bar:
 * - Top left: Circular back arrow on Pages 2–7
 * - Center: Subtle progress dots
 * - Top right: Circular music toggle across all pages
 */
export function Navigation({ currentPage, onBack, isMusicPlaying, onToggleMusic, musicNotice }) {
  return (
    <header className="top-nav">
      <div className="top-nav-group" style={{ minWidth: 46 }}>
        {currentPage > 1 && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back to previous page"
            className="icon-circle-btn"
          >
            <ArrowLeft size={19} strokeWidth={2.2} />
          </button>
        )}
      </div>

      <nav aria-label="Surprise progress" className="progress-dots">
        {Array.from({ length: TOTAL_PAGES }, (_, index) => {
          const pageNum = index + 1;
          const isActive = pageNum === currentPage;
          const isVisited = pageNum < currentPage;
          return (
            <span
              key={pageNum}
              aria-current={isActive ? 'step' : undefined}
              className={`progress-dot ${isActive ? 'is-active' : ''} ${isVisited ? 'is-visited' : ''}`}
            />
          );
        })}
      </nav>

      <div className="top-nav-group">
        <MusicPlayer
          isPlaying={isMusicPlaying}
          onToggle={onToggleMusic}
          notice={musicNotice}
        />
      </div>
    </header>
  );
}
