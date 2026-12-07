import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Button } from '../components/Button';
import { PAGE_CONTENT } from '../data/birthdayContent';

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function BalloonGraphic({ balloon }) {
  const gradId = `grad-${balloon.id}`;
  return (
    <svg
      viewBox="0 0 110 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 98, height: 138, overflow: 'visible' }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor={balloon.colorLight} />
          <stop offset="55%" stopColor={balloon.colorMain} />
          <stop offset="100%" stopColor={balloon.colorDark} />
        </radialGradient>
      </defs>

      {/* Swaying string */}
      <path
        d="M55 106 Q49 120 57 132 Q62 142 53 153"
        stroke="#C49BAE"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Balloon knot */}
      <path d="M50 102 L60 102 L55 109 Z" fill={balloon.colorDark} />

      {/* Glossy 3D balloon body */}
      <ellipse cx="55" cy="54" rx="40" ry="48" fill={`url(#${gradId})`} />

      {/* Soft rim highlight */}
      <ellipse
        cx="55"
        cy="54"
        rx="39"
        ry="47"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.5"
      />

      {/* Specular glossy shine */}
      <ellipse
        cx="38"
        cy="34"
        rx="9"
        ry="16"
        transform="rotate(-22 38 34)"
        fill="rgba(255, 255, 255, 0.58)"
      />
      <circle cx="32" cy="53" r="3.4" fill="rgba(255, 255, 255, 0.5)" />
    </svg>
  );
}

/**
 * Page 2: Pop the Balloons
 * 2x2 grid of 4 glossy pastel balloons revealing "Khushi makes life beautiful".
 */
export function Balloons({ poppedIds, onPopBalloon, onContinue }) {
  const content = PAGE_CONTENT.balloons;
  const prefersReducedMotion = useReducedMotion();
  const [recentBurstId, setRecentBurstId] = useState(null);

  const allPopped = content.items.every((item) => poppedIds.includes(item.id));

  const handlePop = (id) => {
    if (poppedIds.includes(id)) return;
    setRecentBurstId(id);
    onPopBalloon(id);
  };

  return (
    <section className="page-section" aria-labelledby="balloons-title">
      <p
        style={{
          fontSize: '0.95rem',
          color: 'var(--rose-deep)',
          fontWeight: 500,
          marginBottom: 6,
        }}
      >
        {content.heading}
      </p>

      <h1 id="balloons-title" className="page-heading">
        {content.title}
      </h1>

      <p className="page-subtitle">{content.subtitle}</p>

      {/* 2x2 Balloon Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(128px, 175px))',
          gap: '20px 26px',
          justifyContent: 'center',
          width: '100%',
          maxWidth: 410,
          margin: '4px auto 26px',
        }}
      >
        {content.items.map((balloon) => {
          const isPopped = poppedIds.includes(balloon.id);
          const showBurst = recentBurstId === balloon.id;

          return (
            <div
              key={balloon.id}
              style={{
                position: 'relative',
                minHeight: 152,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <AnimatePresence mode="wait">
                {!isPopped ? (
                  <motion.button
                    key="balloon"
                    type="button"
                    onClick={() => handlePop(balloon.id)}
                    aria-label={`Pop ${balloon.label}`}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={
                      prefersReducedMotion
                        ? { scale: 1, opacity: 1 }
                        : {
                            scale: 1,
                            opacity: 1,
                            y: [-5, 5, -5],
                            rotate: [-1.8, 1.8, -1.8],
                          }
                    }
                    exit={{ scale: 1.38, opacity: 0 }}
                    transition={{
                      y: {
                        duration: 3.2,
                        delay: balloon.floatDelay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      rotate: {
                        duration: 3.8,
                        delay: balloon.floatDelay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      scale: { duration: 0.22 },
                      opacity: { duration: 0.22 },
                    }}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.94 }}
                    style={{
                      padding: 6,
                      borderRadius: 24,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <BalloonGraphic balloon={balloon} />
                  </motion.button>
                ) : (
                  <motion.div
                    key="word"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="romantic-card"
                    style={{
                      padding: '18px 16px',
                      width: '100%',
                      minHeight: 96,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(255, 255, 255, 0.96)',
                    }}
                  >
                    <span
                      className="font-script"
                      style={{
                        fontSize: 'clamp(2rem, 5vw, 2.65rem)',
                        color: 'var(--rose-deep)',
                        lineHeight: 1.1,
                      }}
                    >
                      {balloon.word}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Particle Burst on Pop */}
              {showBurst && (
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
                  {BURST_ANGLES.map((angle) => {
                    const rad = (angle * Math.PI) / 180;
                    const tx = Math.cos(rad) * 56;
                    const ty = Math.sin(rad) * 56;
                    return (
                      <motion.span
                        key={angle}
                        initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                        animate={{ x: tx, y: ty, scale: 0.2, opacity: 0 }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                        style={{
                          position: 'absolute',
                          width: 9,
                          height: 9,
                          borderRadius: '50%',
                          background: balloon.colorMain,
                          boxShadow: `0 0 8px ${balloon.colorMain}`,
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Combined Sentence & Continue Button */}
      <AnimatePresence>
        {allPopped && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div
              className="romantic-card"
              style={{
                padding: '16px 28px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #FFFFFF 0%, #FFF0F5 100%)',
              }}
            >
              <p
                className="font-display"
                style={{
                  fontSize: 'clamp(1.15rem, 3vw, 1.45rem)',
                  fontWeight: 600,
                  color: 'var(--rose-deep)',
                }}
              >
                {content.finalSentence}
              </p>
            </div>

            <Button onClick={onContinue} ariaLabel="Continue to make a wish">
              {content.continueLabel}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
