import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause } from 'lucide-react';

/**
 * Circular pink music-note button displaying playing/paused state across all pages.
 */
export function MusicPlayer({ isPlaying, onToggle, notice }) {
  return (
    <div style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        title={isPlaying ? 'Pause Ishq Wala Love' : 'Play Ishq Wala Love'}
        className={`icon-circle-btn music-btn ${isPlaying ? 'is-playing' : ''}`}
      >
        {isPlaying && <span className="music-pulse-ring" aria-hidden="true" />}
        {isPlaying ? <Pause size={18} strokeWidth={2.2} /> : <Music size={18} strokeWidth={2.2} />}
      </button>

      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            className="music-toast"
            role="status"
          >
            {notice}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
