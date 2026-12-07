import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '../components/Button';
import { BubuDuduBirthday } from '../components/illustrations/BubuDuduBirthday';
import { CustomVisual } from '../components/illustrations/CustomVisual';
import { ASSETS } from '../data/assets';
import { PAGE_CONTENT } from '../data/birthdayContent';

const MAX_ESCAPE_ATTEMPTS = 5;

const TEASE_MESSAGES = [
  '',
  'Hey! Wrong button, Chudail 🙈',
  'Nope, try the pink one! 💗',
  'Almost caught it... not! 😜',
  'Okay okay, one more try...',
];

/**
 * Page 1: The Welcome Surprise
 * Features Bubu & Dudu birthday card, Yes button (starts experience + music),
 * and a playfully escaping No button that never overlaps Yes and eventually vanishes.
 */
export function Welcome({ onStart }) {
  const content = PAGE_CONTENT.welcome;
  const arenaRef = useRef(null);
  const yesRef = useRef(null);
  const noRef = useRef(null);

  const [attempts, setAttempts] = useState(0);
  const [noPos, setNoPos] = useState(null);
  const [isNoGone, setIsNoGone] = useState(false);

  const moveNoButton = useCallback(() => {
    const nextAttempt = attempts + 1;
    setAttempts(nextAttempt);

    if (nextAttempt >= MAX_ESCAPE_ATTEMPTS) {
      setIsNoGone(true);
      return;
    }

    const arena = arenaRef.current;
    const yesEl = yesRef.current;
    const noEl = noRef.current;
    if (!arena || !yesEl || !noEl) return;

    const arenaRect = arena.getBoundingClientRect();
    const yesRect = yesEl.getBoundingClientRect();
    const noWidth = noEl.offsetWidth || 110;
    const noHeight = noEl.offsetHeight || 48;

    const pad = 8;
    const maxX = Math.max(pad, arenaRect.width - noWidth - pad);
    const maxY = Math.max(pad, arenaRect.height - noHeight - pad);

    // Yes button rect relative to arena
    const yesRel = {
      left: yesRect.left - arenaRect.left - 18,
      right: yesRect.right - arenaRect.left + 18,
      top: yesRect.top - arenaRect.top - 16,
      bottom: yesRect.bottom - arenaRect.top + 16,
    };

    let chosen = { x: maxX, y: maxY };

    for (let i = 0; i < 40; i += 1) {
      const candidateX = pad + Math.random() * (maxX - pad);
      const candidateY = pad + Math.random() * (maxY - pad);

      const overlapsYes =
        candidateX < yesRel.right &&
        candidateX + noWidth > yesRel.left &&
        candidateY < yesRel.bottom &&
        candidateY + noHeight > yesRel.top;

      const farFromLast =
        !noPos ||
        Math.hypot(candidateX - noPos.x, candidateY - noPos.y) > 55;

      if (!overlapsYes && farFromLast) {
        chosen = { x: candidateX, y: candidateY };
        break;
      }

      if (!overlapsYes) {
        chosen = { x: candidateX, y: candidateY };
      }
    }

    setNoPos(chosen);
  }, [attempts, noPos]);

  return (
    <section className="page-section" aria-labelledby="welcome-heading">
      <motion.h1
        id="welcome-heading"
        className="page-heading"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        {content.heading}
      </motion.h1>

      <motion.p
        className="page-subtitle"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
      >
        {content.subtitle}
      </motion.p>

      {/* Rounded White Card with Bubu & Dudu Illustration */}
      <motion.div
        className="romantic-card"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.14 }}
        style={{
          width: '100%',
          maxWidth: 400,
          marginBottom: 22,
          padding: '22px 20px 18px',
        }}
      >
        <CustomVisual
          asset={ASSETS.illustrations.birthday}
          fallback={<BubuDuduBirthday />}
          style={{ maxHeight: 240, margin: '0 auto' }}
        />
      </motion.div>

      {/* Playful Yes / Escaping No Button Arena */}
      <div
        ref={arenaRef}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 420,
          minHeight: 132,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div ref={yesRef}>
            <Button
              variant="primary"
              onClick={onStart}
              ariaLabel="Yes, start the birthday surprise"
              style={{ minWidth: 132 }}
            >
              {content.yesLabel}
            </Button>
          </div>

          <AnimatePresence>
            {!isNoGone && !noPos && (
              <motion.button
                ref={noRef}
                type="button"
                className="pill-btn pill-btn-secondary"
                onMouseEnter={moveNoButton}
                onTouchStart={(e) => {
                  e.preventDefault();
                  moveNoButton();
                }}
                onClick={moveNoButton}
                exit={{ scale: 0, opacity: 0 }}
                style={{ minWidth: 120 }}
                aria-label="No button"
              >
                {content.noLabel}
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {!isNoGone && noPos && (
            <motion.button
              ref={noRef}
              type="button"
              className="pill-btn pill-btn-secondary"
              initial={{ left: noPos.x, top: noPos.y, scale: 1, opacity: 1 }}
              animate={{
                left: noPos.x,
                top: noPos.y,
                scale: Math.max(0.76, 1 - attempts * 0.05),
                opacity: 1,
              }}
              exit={{ scale: 0, opacity: 0, rotate: 20 }}
              transition={{ type: 'spring', stiffness: 460, damping: 24 }}
              onMouseEnter={moveNoButton}
              onTouchStart={(e) => {
                e.preventDefault();
                moveNoButton();
              }}
              onClick={moveNoButton}
              style={{
                position: 'absolute',
                minWidth: 112,
                zIndex: 5,
              }}
              aria-label="Playfully escaping No button"
            >
              {content.noLabel}
            </motion.button>
          )}
        </AnimatePresence>

        {/* Gentle playful caption */}
        <div style={{ minHeight: 24, marginTop: 12 }}>
          <AnimatePresence mode="wait">
            {isNoGone ? (
              <motion.p
                key="gone"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{ fontSize: '0.86rem', color: 'var(--rose-deep)', fontWeight: 500 }}
              >
                Hehe, looks like &ldquo;Yes&rdquo; is the only option left 💕
              </motion.p>
            ) : attempts > 0 ? (
              <motion.p
                key={`tease-${attempts}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}
              >
                {TEASE_MESSAGES[attempts] || TEASE_MESSAGES[TEASE_MESSAGES.length - 1]}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
