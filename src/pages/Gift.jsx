import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CustomVisual } from '../components/illustrations/CustomVisual';
import { GiftBoxVisual } from '../components/illustrations/GiftBoxVisual';
import { ASSETS } from '../data/assets';
import { PAGE_CONTENT } from '../data/birthdayContent';

const BURST_PARTICLES = Array.from({ length: 16 }, (_, idx) => {
  const angle = (idx / 16) * Math.PI * 2;
  return {
    id: idx,
    tx: Math.cos(angle) * (90 + (idx % 3) * 28),
    ty: Math.sin(angle) * (85 + (idx % 2) * 30) - 24,
    color: ['#F8BBD0', '#E88DA8', '#C45C7A', '#F9C784', '#D3B8EE'][idx % 5],
    size: 8 + (idx % 3) * 4,
  };
});

/**
 * Page 6: One Last Thing...
 * Pastel pink gift box that shakes, pops its lid with glowing pink particles,
 * and transitions smoothly into the final surprise.
 */
export function Gift({ onOpenGift }) {
  const content = PAGE_CONTENT.gift;
  const [stage, setStage] = useState('idle'); // 'idle' | 'shaking' | 'opened'
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleTapGift = () => {
    if (stage !== 'idle') return;
    setStage('shaking');

    const t1 = window.setTimeout(() => {
      setStage('opened');
    }, 520);

    const t2 = window.setTimeout(() => {
      onOpenGift();
    }, 1450);

    timersRef.current.push(t1, t2);
  };

  return (
    <section className="page-section" aria-labelledby="gift-heading">
      <h1 id="gift-heading" className="page-heading">
        {content.heading}
      </h1>

      <p className="page-subtitle">{content.subtitle}</p>

      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 340,
          minHeight: 290,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <motion.button
          type="button"
          onClick={handleTapGift}
          disabled={stage !== 'idle'}
          aria-label="Tap the gift box to open your final surprise"
          whileHover={stage === 'idle' ? { scale: 1.04 } : undefined}
          whileTap={stage === 'idle' ? { scale: 0.96 } : undefined}
          style={{
            position: 'relative',
            padding: 12,
            borderRadius: 28,
            cursor: stage === 'idle' ? 'pointer' : 'default',
          }}
        >
          <CustomVisual
            asset={ASSETS.illustrations.gift}
            fallback={<GiftBoxVisual stage={stage} />}
            style={{ maxHeight: 240, margin: '0 auto' }}
          />

          {/* Glowing Pink Particle Burst on Open */}
          {stage === 'opened' && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {BURST_PARTICLES.map((particle) => (
                <motion.span
                  key={particle.id}
                  initial={{ x: 0, y: 0, scale: 0.5, opacity: 1 }}
                  animate={{
                    x: particle.tx,
                    y: particle.ty,
                    scale: [0.6, 1.25, 0.3],
                    opacity: [1, 1, 0],
                  }}
                  transition={{ duration: 0.85, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    width: particle.size,
                    height: particle.size,
                    borderRadius: particle.id % 2 === 0 ? '50%' : '3px',
                    background: particle.color,
                    boxShadow: `0 0 10px ${particle.color}`,
                  }}
                />
              ))}
            </div>
          )}
        </motion.button>

        <p
          style={{
            marginTop: 12,
            fontSize: '1rem',
            color: 'var(--rose-deep)',
            fontWeight: 500,
          }}
        >
          {stage === 'idle' ? content.tapPrompt : 'Opening your surprise... ✨'}
        </p>
      </div>
    </section>
  );
}
