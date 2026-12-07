import { motion, useReducedMotion } from 'framer-motion';

/**
 * Animated pastel pink striped gift box with satin ribbon and decorative bow.
 * Supports `stage`: 'idle' | 'shaking' | 'opened'
 */
export function GiftBoxVisual({ stage = 'idle' }) {
  const prefersReducedMotion = useReducedMotion();

  const boxAnimate =
    stage === 'shaking'
      ? {
          rotate: [-4, 5, -6, 6, -4, 3, 0],
          scale: [1, 1.05, 1.03, 1.07, 1.04, 1],
        }
      : stage === 'opened'
        ? { scale: 1.04 }
        : prefersReducedMotion
          ? undefined
          : {
              rotate: [-1.4, 1.4, -1.4],
              y: [0, -5, 0],
            };

  const boxTransition =
    stage === 'shaking'
      ? { duration: 0.55, ease: 'easeInOut' }
      : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' };

  return (
    <motion.div
      animate={boxAnimate}
      transition={boxTransition}
      style={{ position: 'relative', width: '100%', maxWidth: 250, margin: '0 auto' }}
    >
      <svg
        viewBox="0 0 260 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Pastel pink striped gift box with a satin ribbon and bow"
        style={{ width: '100%', height: 'auto', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="boxBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE1EC" />
            <stop offset="100%" stopColor="#F5B4C8" />
          </linearGradient>
          <linearGradient id="boxLid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFEAF1" />
            <stop offset="100%" stopColor="#F8C2D4" />
          </linearGradient>
          <linearGradient id="satinRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E67A9B" />
            <stop offset="100%" stopColor="#B84B6B" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="130" cy="228" rx="76" ry="12" fill="#E88DA8" opacity="0.25" />

        {/* Ambient floating hearts around gift */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [-4, 4, -4], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M40 94c-3-5-10-3.5-10 2.2 0 4.2 5 7.8 10 11.2 5-3.4 10-7 10-11.2 0-5.7-7-7.2-10-2.2z" fill="#F48FB1" />
          <path d="M222 86c-3-5-10-3.5-10 2.2 0 4.2 5 7.8 10 11.2 5-3.4 10-7 10-11.2 0-5.7-7-7.2-10-2.2z" fill="#E88DA8" />
          <path d="M54 48l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#F9C784" />
          <path d="M206 44l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#F9C784" />
        </motion.g>

        {/* Glowing light beam when box opens */}
        {stage === 'opened' && (
          <motion.polygon
            points="70,118 190,118 228,16 32,16"
            fill="#FFE2EE"
            initial={{ opacity: 0, scaleY: 0.2 }}
            animate={{ opacity: [0, 0.85, 0.55], scaleY: 1 }}
            transition={{ duration: 0.5 }}
            style={{ originY: '118px' }}
          />
        )}

        {/* Gift Box Base */}
        <g>
          <rect
            x="56"
            y="118"
            width="148"
            height="104"
            rx="14"
            fill="url(#boxBody)"
            stroke="#DC89A4"
            strokeWidth="2.4"
          />
          {/* Subtle pink vertical stripes */}
          <rect x="74" y="120" width="12" height="100" fill="#FFFFFF" opacity="0.35" />
          <rect x="102" y="120" width="12" height="100" fill="#FFFFFF" opacity="0.35" />
          <rect x="146" y="120" width="12" height="100" fill="#FFFFFF" opacity="0.35" />
          <rect x="174" y="120" width="12" height="100" fill="#FFFFFF" opacity="0.35" />

          {/* Vertical Satin Ribbon on Base */}
          <rect x="117" y="118" width="26" height="104" fill="url(#satinRibbon)" />
        </g>

        {/* Animated Lid + Bow */}
        <motion.g
          animate={
            stage === 'opened'
              ? { y: -52, x: 18, rotate: 16, opacity: 0.25 }
              : stage === 'shaking'
                ? { y: [-2, -6, -1] }
                : { y: 0, rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: '190px', originY: '108px' }}
        >
          {/* Lid */}
          <rect
            x="48"
            y="94"
            width="164"
            height="32"
            rx="11"
            fill="url(#boxLid)"
            stroke="#DC89A4"
            strokeWidth="2.4"
          />
          <rect x="117" y="94" width="26" height="32" fill="url(#satinRibbon)" />

          {/* Large Decorative Satin Bow */}
          <motion.g
            animate={
              stage === 'idle' && !prefersReducedMotion
                ? { scale: [1, 1.04, 1] }
                : undefined
            }
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '130px', originY: '88px' }}
          >
            {/* Left loop */}
            <path
              d="M126 90 C96 56 66 64 74 86 C80 99 108 98 126 92 Z"
              fill="url(#satinRibbon)"
              stroke="#A43D5C"
              strokeWidth="1.8"
            />
            <path d="M92 78 C100 76 112 82 120 88" stroke="#F8C8D4" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

            {/* Right loop */}
            <path
              d="M134 90 C164 56 194 64 186 86 C180 99 152 98 134 92 Z"
              fill="url(#satinRibbon)"
              stroke="#A43D5C"
              strokeWidth="1.8"
            />
            <path d="M168 78 C160 76 148 82 140 88" stroke="#F8C8D4" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

            {/* Bow center knot */}
            <rect x="118" y="79" width="24" height="17" rx="8" fill="#C45C7A" stroke="#9B3755" strokeWidth="1.8" />
          </motion.g>
        </motion.g>
      </svg>
    </motion.div>
  );
}
