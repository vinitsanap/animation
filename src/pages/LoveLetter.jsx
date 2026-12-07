import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '../components/Button';
import { PAGE_CONTENT } from '../data/birthdayContent';

/**
 * Page 5: A Letter From The Heart
 * Soft pink envelope with heart seal that opens to slide out a letter
 * revealed with a paragraph-by-paragraph typewriter animation.
 */
export function LoveLetter({ isCompleted, onCompleteLetter, onContinue }) {
  const content = PAGE_CONTENT.letter;
  const fullText = useMemo(() => content.paragraphs.join('\n\n'), [content.paragraphs]);

  const [isOpened, setIsOpened] = useState(isCompleted);
  const [flapOpen, setFlapOpen] = useState(isCompleted);
  const [charCount, setCharCount] = useState(isCompleted ? fullText.length : 0);

  const scrollBoxRef = useRef(null);
  const userScrolledRef = useRef(false);

  const isTypingDone = charCount >= fullText.length;

  useEffect(() => {
    if (!isOpened || isTypingDone) return undefined;

    // Slight pause after envelope opens before typing begins
    const startDelay = charCount === 0 ? 520 : 22;
    const currentChar = fullText[charCount];
    const extraPause =
      currentChar === '\n' ? 140 : currentChar === '.' || currentChar === '!' ? 85 : 0;

    const timer = window.setTimeout(() => {
      setCharCount((prev) => Math.min(fullText.length, prev + 1));
    }, startDelay + extraPause);

    return () => window.clearTimeout(timer);
  }, [isOpened, charCount, fullText, isTypingDone]);

  useEffect(() => {
    if (isTypingDone && isOpened && !isCompleted) {
      onCompleteLetter();
    }
  }, [isTypingDone, isOpened, isCompleted, onCompleteLetter]);

  // Gently keep latest typed line visible unless reader manually scrolls up
  useEffect(() => {
    const box = scrollBoxRef.current;
    if (!box || userScrolledRef.current || isTypingDone) return;
    box.scrollTop = box.scrollHeight;
  }, [charCount, isTypingDone]);

  const handleOpenEnvelope = () => {
    if (isOpened) return;
    setFlapOpen(true);
    window.setTimeout(() => {
      setIsOpened(true);
    }, 340);
  };

  const handleRevealAll = () => {
    setCharCount(fullText.length);
    onCompleteLetter();
  };

  const handleScroll = () => {
    const box = scrollBoxRef.current;
    if (!box) return;
    const distanceFromBottom = box.scrollHeight - box.scrollTop - box.clientHeight;
    userScrolledRef.current = distanceFromBottom > 36;
  };

  const visibleText = fullText.slice(0, charCount);
  const visibleParagraphs = visibleText.split('\n\n');

  return (
    <section className="page-section" aria-labelledby="letter-heading">
      <h1 id="letter-heading" className="page-heading" style={{ marginBottom: 20 }}>
        {content.heading}
      </h1>

      <AnimatePresence mode="wait">
        {!isOpened ? (
          /* Closed Soft Pink Envelope with Heart Seal & Floral Accents */
          <motion.div
            key="envelope"
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.94 }}
            transition={{ duration: 0.4 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
              width: '100%',
            }}
          >
            <motion.button
              type="button"
              onClick={handleOpenEnvelope}
              aria-label="Open birthday love letter envelope"
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: 330,
                padding: 8,
                borderRadius: 24,
              }}
            >
              <svg
                viewBox="0 0 320 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: 'auto', overflow: 'visible' }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="envBody" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE8F0" />
                    <stop offset="100%" stopColor="#F8C8D4" />
                  </linearGradient>
                  <linearGradient id="envFlap" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FCE4EC" />
                    <stop offset="100%" stopColor="#F4B2C7" />
                  </linearGradient>
                </defs>

                {/* Drop shadow */}
                <rect x="24" y="34" width="272" height="170" rx="18" fill="#E88DA8" opacity="0.18" />

                {/* Floral corner decorations */}
                <g opacity="0.9">
                  <circle cx="34" cy="40" r="8" fill="#F8BBD0" />
                  <circle cx="46" cy="34" r="6" fill="#F48FB1" />
                  <circle cx="38" cy="52" r="5.5" fill="#FCE4EC" />
                  <path d="M26 52 Q36 44 48 48" stroke="#82B696" strokeWidth="2.5" strokeLinecap="round" />

                  <circle cx="286" cy="184" r="8" fill="#F8BBD0" />
                  <circle cx="274" cy="190" r="6" fill="#F48FB1" />
                  <circle cx="282" cy="172" r="5.5" fill="#FCE4EC" />
                  <path d="M270 176 Q282 180 294 172" stroke="#82B696" strokeWidth="2.5" strokeLinecap="round" />
                </g>

                {/* Envelope Base */}
                <rect
                  x="20"
                  y="28"
                  width="280"
                  height="170"
                  rx="18"
                  fill="url(#envBody)"
                  stroke="#E59BB3"
                  strokeWidth="2.2"
                />

                {/* Envelope Left/Right/Bottom Folds */}
                <path
                  d="M22 36 L160 124 L298 36"
                  stroke="#E8A2B8"
                  strokeWidth="1.8"
                  fill="none"
                />
                <path
                  d="M22 192 L122 108 M298 192 L198 108"
                  stroke="#E8A2B8"
                  strokeWidth="1.8"
                  opacity="0.7"
                />

                {/* Animated Top Flap */}
                <motion.path
                  d="M22 34 Q160 132 298 34 L290 28 L30 28 Z"
                  fill="url(#envFlap)"
                  stroke="#E59BB3"
                  strokeWidth="2"
                  animate={
                    flapOpen
                      ? { scaleY: -0.9, opacity: 0.4 }
                      : { scaleY: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  style={{ originX: '160px', originY: '30px' }}
                />

                {/* Heart-Shaped Wax Seal */}
                <motion.g
                  animate={
                    flapOpen
                      ? { scale: 1.25, opacity: 0, y: -10 }
                      : { scale: [1, 1.06, 1] }
                  }
                  transition={
                    flapOpen
                      ? { duration: 0.28 }
                      : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                  style={{ originX: '160px', originY: '112px' }}
                >
                  <circle cx="160" cy="112" r="24" fill="#C45C7A" opacity="0.2" />
                  <path
                    d="M160 129 C160 129 138 115 138 102 C138 94 144 89 151 89 C155.5 89 158.5 92 160 95 C161.5 92 164.5 89 169 89 C176 89 182 94 182 102 C182 115 160 129 160 129 Z"
                    fill="#C45C7A"
                    stroke="#FFF4F7"
                    strokeWidth="2"
                  />
                </motion.g>
              </svg>
            </motion.button>

            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--rose-deep)',
                fontWeight: 500,
              }}
            >
              {content.tapPrompt}
            </p>
          </motion.div>
        ) : (
          /* Opened Handwritten-Style White Letter Card */
          <motion.div
            key="letter-card"
            initial={{ opacity: 0, y: 42, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%',
              maxWidth: 620,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <div
              className="romantic-card"
              style={{
                width: '100%',
                padding: '26px 22px 22px',
                background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF9FB 100%)',
                textAlign: 'left',
                position: 'relative',
              }}
            >
              {/* Top tiny stationery accent */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 14,
                  paddingBottom: 10,
                  borderBottom: '1px solid rgba(248, 200, 212, 0.65)',
                }}
              >
                <span
                  className="font-script"
                  style={{ fontSize: '1.75rem', color: 'var(--rose-deep)', lineHeight: 1 }}
                >
                  For Khushi 💌
                </span>

                {!isTypingDone && (
                  <button
                    type="button"
                    onClick={handleRevealAll}
                    className="pill-btn pill-btn-ghost"
                    style={{ minHeight: 34, padding: '6px 14px', fontSize: '0.8rem' }}
                  >
                    {content.skipLabel}
                  </button>
                )}
              </div>

              {/* Scrollable Typewriter Letter Body */}
              <div
                ref={scrollBoxRef}
                onScroll={handleScroll}
                style={{
                  maxHeight: '52dvh',
                  overflowY: 'auto',
                  paddingRight: 6,
                }}
              >
                {visibleParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    style={{
                      fontFamily:
                        idx === 0 || idx === visibleParagraphs.length - 1
                          ? 'var(--font-display)'
                          : 'var(--font-body)',
                      fontSize: idx === 0 ? '1.08rem' : '0.98rem',
                      fontWeight: idx === 0 || idx === 1 ? 500 : 400,
                      color: idx === 0 ? 'var(--rose-deep)' : 'var(--text-main)',
                      lineHeight: 1.8,
                      marginBottom: idx === visibleParagraphs.length - 1 ? 0 : 14,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {para}
                    {!isTypingDone && idx === visibleParagraphs.length - 1 && (
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.75, repeat: Infinity }}
                        style={{
                          display: 'inline-block',
                          width: 2,
                          height: '1em',
                          backgroundColor: 'var(--rose-deep)',
                          marginLeft: 3,
                          verticalAlign: 'text-bottom',
                        }}
                      />
                    )}
                  </p>
                ))}
              </div>
            </div>

            <AnimatePresence>
              {isTypingDone && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Button onClick={onContinue} ariaLabel="Continue to final surprise gift">
                    {content.continueLabel}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
