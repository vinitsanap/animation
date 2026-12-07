import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { Button } from '../components/Button';
import { BubuDuduHug } from '../components/illustrations/BubuDuduHug';
import { CustomVisual } from '../components/illustrations/CustomVisual';
import { PhotoMemories } from '../components/PhotoMemories';
import { ASSETS } from '../data/assets';
import { PAGE_CONTENT } from '../data/birthdayContent';

/**
 * Page 7: The Final Birthday Surprise
 * Bubu & Dudu hugging card, heartfelt birthday message, celebratory hearts & confetti,
 * optional memories gallery, and full Replay reset.
 */
export function FinalSurprise({ onReplay, onVideoPlay, onVideoStop }) {
  const content = PAGE_CONTENT.final;
  const prefersReducedMotion = useReducedMotion();

  const celebrationPieces = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${4 + ((idx * 17) % 92)}%`,
        delay: (idx % 7) * 0.38,
        duration: 4.5 + (idx % 4) * 1.1,
        size: 10 + (idx % 3) * 4,
        isHeart: idx % 3 === 0,
        color: ['#E88DA8', '#F8BBD0', '#C45C7A', '#D3B8EE', '#F9C784', '#A6D9EE'][
          idx % 6
        ],
        drift: idx % 2 === 0 ? 22 : -22,
      })),
    []
  );

  return (
    <section
      className="page-section"
      aria-labelledby="final-heading"
      style={{ position: 'relative' }}
    >
      {/* Celebratory Heart & Confetti Shower */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 3,
            overflow: 'hidden',
          }}
        >
          {celebrationPieces.map((piece) => (
            <motion.div
              key={piece.id}
              initial={{ y: -30, x: 0, opacity: 0, rotate: 0 }}
              animate={{
                y: ['0vh', '105vh'],
                x: [0, piece.drift, -piece.drift * 0.6],
                opacity: [0, 0.9, 0.85, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: piece.duration,
                delay: piece.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                position: 'absolute',
                top: 0,
                left: piece.left,
              }}
            >
              {piece.isHeart ? (
                <svg width={piece.size + 3} height={piece.size + 3} viewBox="0 0 24 24" fill={piece.color}>
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ) : (
                <div
                  style={{
                    width: piece.size,
                    height: piece.size * 0.65,
                    borderRadius: 3,
                    background: piece.color,
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Main White Romantic Celebration Card */}
      <motion.div
        className="romantic-card"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          zIndex: 4,
          width: '100%',
          maxWidth: 600,
          padding: '32px 26px 30px',
          background: 'rgba(255, 255, 255, 0.96)',
        }}
      >
        {/* Decorative Pink Corner Hearts */}
        <span
          aria-hidden="true"
          style={{ position: 'absolute', top: 18, left: 20, color: '#F49CB8', opacity: 0.8 }}
        >
          <Heart size={18} fill="#F8BBD0" />
        </span>
        <span
          aria-hidden="true"
          style={{ position: 'absolute', top: 18, right: 20, color: '#F49CB8', opacity: 0.8 }}
        >
          <Heart size={18} fill="#F8BBD0" />
        </span>

        <div style={{ marginBottom: 14 }}>
          <CustomVisual
            asset={ASSETS.illustrations.couple}
            fallback={<BubuDuduHug />}
            style={{ maxHeight: 220, margin: '0 auto' }}
          />
        </div>

        <h1
          id="final-heading"
          className="page-heading"
          style={{ marginBottom: 16 }}
        >
          {content.heading}
        </h1>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            maxWidth: 490,
            margin: '0 auto',
          }}
        >
          {content.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              style={{
                fontSize: index === 0 ? '1.04rem' : '0.97rem',
                fontWeight: index === 0 || index === content.paragraphs.length - 1 ? 500 : 400,
                color:
                  index === 0 || index === content.paragraphs.length - 1
                    ? 'var(--rose-deep)'
                    : 'var(--text-main)',
                lineHeight: 1.75,
              }}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Reusable Photo & Video Memories Gallery (displays automatically if media is configured) */}
        <PhotoMemories onVideoPlay={onVideoPlay} onVideoStop={onVideoStop} />

        <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center' }}>
          <Button
            onClick={onReplay}
            ariaLabel="Replay the birthday surprise from the beginning"
            style={{ gap: 8 }}
          >
            <RotateCcw size={17} strokeWidth={2.2} />
            <span>Replay</span>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
