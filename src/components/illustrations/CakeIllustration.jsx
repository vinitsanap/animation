import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const CANDLES = [
  { id: 0, x: 118, stripeColor: '#E88DA8', baseColor: '#FFF4F7' },
  { id: 1, x: 160, stripeColor: '#B594E0', baseColor: '#F6F0FF' },
  { id: 2, x: 202, stripeColor: '#F39CB7', baseColor: '#FFF6E8' },
];

/**
 * Two-tier pastel pink & lavender birthday cake on a scalloped stand
 * with three individually clickable striped candles.
 */
export function CakeIllustration({ extinguishedCandles, onExtinguishCandle }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ position: 'relative', width: '100%', maxWidth: 320, margin: '0 auto' }}
    >
      <svg
        viewBox="0 0 320 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Two-tier pastel pink and lavender birthday cake with three candles"
        style={{ width: '100%', height: 'auto', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="tierBottomGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FBD5E1" />
            <stop offset="100%" stopColor="#F2A4BE" />
          </linearGradient>
          <linearGradient id="tierTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EDE1FB" />
            <stop offset="100%" stopColor="#D7BDF5" />
          </linearGradient>
          <linearGradient id="standGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F7DCE6" />
          </linearGradient>
        </defs>

        {/* Occasional twinkling sparkles */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { opacity: [0.35, 1, 0.35], scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M44 124l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#F9C784" />
          <path d="M276 112l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#F49CB8" />
          <path d="M62 56l2 4.8 4.8 2-4.8 2-2 4.8-2-4.8-4.8-2 4.8-2z" fill="#D3B8EE" />
          <path d="M254 58l2 4.8 4.8 2-4.8 2-2 4.8-2-4.8-4.8-2 4.8-2z" fill="#F9C784" />
        </motion.g>

        {/* Cake Stand */}
        <ellipse cx="160" cy="276" rx="58" ry="11" fill="#F3C1D1" opacity="0.4" />
        <path d="M142 246 L134 272 Q160 280 186 272 L178 246 Z" fill="url(#standGrad)" stroke="#E5A5BA" strokeWidth="2.2" />
        <ellipse cx="160" cy="244" rx="108" ry="16" fill="#FFFFFF" stroke="#E5A5BA" strokeWidth="2.4" />

        {/* Bottom Tier (Pastel Pink) */}
        <rect x="76" y="170" width="168" height="72" rx="18" fill="url(#tierBottomGrad)" stroke="#D97B9B" strokeWidth="2.2" />
        {/* Lavender Scalloped Frosting Drip on Bottom Tier */}
        <path
          d="M76 184 Q88 202 100 186 Q114 206 128 186 Q144 206 160 186 Q176 206 192 186 Q206 206 220 186 Q232 200 244 184 L244 176 Q244 166 230 166 L90 166 Q76 166 76 176 Z"
          fill="#EFE5FC"
          stroke="#C8A9EA"
          strokeWidth="2"
        />
        {/* Decorative pearl icing trim at base */}
        {[86, 102, 118, 134, 150, 166, 182, 198, 214, 230].map((cx) => (
          <circle key={cx} cx={cx} cy="240" r="5" fill="#FFF9FB" stroke="#E8A2BA" strokeWidth="1.4" />
        ))}
        {/* Small heart & dot decorations */}
        <path
          d="M160 212c-3.5-5.2-10.5-3.6-10.5 2 0 4.4 5.5 8 10.5 11.4 5-3.4 10.5-7 10.5-11.4 0-5.6-7-7.2-10.5-2z"
          fill="#C45C7A"
          opacity="0.9"
        />
        <circle cx="110" cy="216" r="3" fill="#FFF8FA" />
        <circle cx="210" cy="216" r="3" fill="#FFF8FA" />
        <circle cx="132" cy="224" r="2.4" fill="#D3B8EE" />
        <circle cx="188" cy="224" r="2.4" fill="#D3B8EE" />

        {/* Top Tier (Pastel Lavender) */}
        <rect x="102" y="106" width="116" height="62" rx="16" fill="url(#tierTopGrad)" stroke="#B794E0" strokeWidth="2.2" />
        {/* Pink Cream Frosting Drip on Top Tier */}
        <path
          d="M102 120 Q114 136 126 121 Q140 139 154 122 Q168 139 182 122 Q196 138 218 120 L218 112 Q218 102 204 102 L116 102 Q102 102 102 112 Z"
          fill="#FFF8FB"
          stroke="#F0AEC3"
          strokeWidth="2"
        />
        {/* Sprinkles on top icing */}
        <circle cx="122" cy="112" r="2.3" fill="#E88DA8" />
        <circle cx="144" cy="110" r="2.3" fill="#94CBE9" />
        <circle cx="168" cy="113" r="2.3" fill="#F9C784" />
        <circle cx="192" cy="110" r="2.3" fill="#B2E4C6" />

        {/* Mini rosettes between tiers */}
        {[112, 131, 150, 169, 188, 207].map((cx) => (
          <circle key={cx} cx={cx} cy="166" r="4.5" fill="#FFFDF9" stroke="#E89CB5" strokeWidth="1.3" />
        ))}

        {/* Three Clickable Striped Candles */}
        {CANDLES.map((candle) => {
          const isOut = extinguishedCandles[candle.id];
          return (
            <g
              key={candle.id}
              onClick={() => onExtinguishCandle(candle.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onExtinguishCandle(candle.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={
                isOut
                  ? `Candle ${candle.id + 1} extinguished`
                  : `Blow out candle ${candle.id + 1}`
              }
              style={{ cursor: isOut ? 'default' : 'pointer', outline: 'none' }}
            >
              {/* Generous invisible hit area for easy touch interaction */}
              <rect x={candle.x - 18} y="32" width="36" height="72" fill="transparent" />

              {/* Candle body */}
              <rect
                x={candle.x - 6}
                y="64"
                width="12"
                height="38"
                rx="4"
                fill={candle.baseColor}
                stroke="#B88FA2"
                strokeWidth="1.8"
              />
              {/* Diagonal stripes */}
              <path
                d={`M${candle.x - 5} 74 L${candle.x + 5} 79 M${candle.x - 5} 84 L${candle.x + 5} 89 M${candle.x - 5} 94 L${candle.x + 5} 99`}
                stroke={candle.stripeColor}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Wick */}
              <line x1={candle.x} y1="58" x2={candle.x} y2="64" stroke="#5A454E" strokeWidth="2" strokeLinecap="round" />

              {/* Lit Flame OR Gentle Smoke Wisp */}
              <AnimatePresence mode="wait">
                {!isOut ? (
                  <motion.g
                    key="flame"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={
                      prefersReducedMotion
                        ? { scale: 1, opacity: 1 }
                        : {
                            scale: [1, 1.12, 0.94, 1.07, 1],
                            rotate: [-3, 3, -2, 2, 0],
                            opacity: 1,
                          }
                    }
                    exit={{ scale: 0.2, opacity: 0, y: -6 }}
                    transition={{
                      scale: { duration: 1.3 + candle.id * 0.2, repeat: Infinity, ease: 'easeInOut' },
                      rotate: { duration: 1.5 + candle.id * 0.15, repeat: Infinity, ease: 'easeInOut' },
                      opacity: { duration: 0.25 },
                    }}
                    style={{ originX: `${candle.x}px`, originY: '58px' }}
                  >
                    <circle cx={candle.x} cy="48" r="13" fill="#FFD57E" opacity="0.34" />
                    <path
                      d={`M${candle.x} 34 C${candle.x + 6} 43 ${candle.x + 7} 52 ${candle.x} 58 C${candle.x - 7} 52 ${candle.x - 6} 43 ${candle.x} 34 Z`}
                      fill="#FF9F43"
                    />
                    <path
                      d={`M${candle.x} 42 C${candle.x + 3} 47 ${candle.x + 3.5} 53 ${candle.x} 57 C${candle.x - 3.5} 53 ${candle.x - 3} 47 ${candle.x} 42 Z`}
                      fill="#FFF6B8"
                    />
                  </motion.g>
                ) : (
                  <motion.path
                    key="smoke"
                    d={`M${candle.x} 56 Q${candle.x - 5} 46 ${candle.x + 3} 37 Q${candle.x + 8} 28 ${candle.x} 20`}
                    stroke="#BFA9B3"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ opacity: 0, y: 4, pathLength: 0.2 }}
                    animate={{ opacity: [0, 0.75, 0], y: -12, pathLength: 1 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                  />
                )}
              </AnimatePresence>
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}
