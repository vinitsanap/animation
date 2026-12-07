import { motion, useReducedMotion } from 'framer-motion';

/**
 * Cute animated Bubu & Dudu birthday illustration with party hats,
 * a pink birthday cake, rosy cheeks, and floating hearts & stars.
 */
export function BubuDuduBirthday() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 320, margin: '0 auto' }}>
      <svg
        viewBox="0 0 340 270"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Cute Bubu and Dudu celebrating Khushi's birthday behind a pink cake"
        style={{ width: '100%', height: 'auto', overflow: 'visible' }}
      >
        <defs>
          <radialGradient id="bgAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FCE4EC" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFF8FA" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cakePink" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD6E4" />
            <stop offset="100%" stopColor="#F49CB8" />
          </linearGradient>
          <linearGradient id="hatLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8C8D4" />
            <stop offset="100%" stopColor="#E88DA8" />
          </linearGradient>
          <linearGradient id="hatRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9E7F7" />
            <stop offset="100%" stopColor="#94CBE9" />
          </linearGradient>
        </defs>

        {/* Soft glow behind characters */}
        <circle cx="170" cy="145" r="118" fill="url(#bgAura)" />

        {/* Floating Hearts & Stars */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [-4, 4, -4], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M45 84c-4-7-14-5-14 3 0 6 7 11 14 16 7-5 14-10 14-16 0-8-10-10-14-3z"
            fill="#F48FB1"
          />
          <path
            d="M294 76c-3.5-6-12-4-12 2.5 0 5 6 9.5 12 13.5 6-4 12-8.5 12-13.5 0-6.5-8.5-8.5-12-2.5z"
            fill="#E88DA8"
          />
          <path d="M72 42l2.8 6.8 6.8 2.8-6.8 2.8-2.8 6.8-2.8-6.8-6.8-2.8 6.8-2.8z" fill="#F9C784" />
          <path d="M268 38l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#F9C784" />
          <path d="M36 154l2 4.8 4.8 2-4.8 2-2 4.8-2-4.8-4.8-2 4.8-2z" fill="#F8BBD0" />
          <path d="M304 148l2 4.8 4.8 2-4.8 2-2 4.8-2-4.8-4.8-2 4.8-2z" fill="#D4B8F0" />
        </motion.g>

        {/* Left Character: Bubu (Cream White Bear) */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Ears */}
          <circle cx="88" cy="86" r="16" fill="#FFFFFF" stroke="#5A454E" strokeWidth="3" />
          <circle cx="88" cy="86" r="8" fill="#FAD2DF" />
          <circle cx="144" cy="84" r="16" fill="#FFFFFF" stroke="#5A454E" strokeWidth="3" />
          <circle cx="144" cy="84" r="8" fill="#FAD2DF" />

          {/* Body */}
          <ellipse cx="116" cy="176" rx="44" ry="38" fill="#FFFFFF" stroke="#5A454E" strokeWidth="3" />

          {/* Head */}
          <ellipse cx="116" cy="124" rx="46" ry="40" fill="#FFFFFF" stroke="#5A454E" strokeWidth="3" />

          {/* Party Hat */}
          <path d="M98 86 L116 42 L134 86 Z" fill="url(#hatLeft)" stroke="#5A454E" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M104 74 Q116 70 128 74" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M109 62 Q116 59 123 62" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="116" cy="39" r="6" fill="#FFF1F5" stroke="#5A454E" strokeWidth="2.2" />

          {/* Face */}
          <circle cx="100" cy="122" r="4.3" fill="#4B3840" />
          <circle cx="101.4" cy="120.4" r="1.4" fill="#FFFFFF" />
          <circle cx="132" cy="122" r="4.3" fill="#4B3840" />
          <circle cx="133.4" cy="120.4" r="1.4" fill="#FFFFFF" />
          {/* Rosy Cheeks */}
          <ellipse cx="89" cy="131" rx="8.5" ry="5.5" fill="#F9B8CB" opacity="0.85" />
          <ellipse cx="143" cy="131" rx="8.5" ry="5.5" fill="#F9B8CB" opacity="0.85" />
          {/* Cute nose & smile */}
          <ellipse cx="116" cy="127" rx="4" ry="2.8" fill="#5A454E" />
          <path d="M109 133 Q116 140 123 133" stroke="#5A454E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Paws resting near cake */}
          <ellipse cx="90" cy="166" rx="11" ry="8.5" fill="#FFFFFF" stroke="#5A454E" strokeWidth="2.6" />
          <ellipse cx="140" cy="168" rx="11" ry="8.5" fill="#FFFFFF" stroke="#5A454E" strokeWidth="2.6" />
        </motion.g>

        {/* Right Character: Dudu (Soft Warm Caramel Bear) */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [-2, 2.5, -2] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Ears */}
          <circle cx="196" cy="84" r="16" fill="#E6C2A8" stroke="#5A454E" strokeWidth="3" />
          <circle cx="196" cy="84" r="8" fill="#C99E82" />
          <circle cx="252" cy="86" r="16" fill="#E6C2A8" stroke="#5A454E" strokeWidth="3" />
          <circle cx="252" cy="86" r="8" fill="#C99E82" />

          {/* Body */}
          <ellipse cx="224" cy="176" rx="44" ry="38" fill="#E6C2A8" stroke="#5A454E" strokeWidth="3" />
          <ellipse cx="224" cy="180" rx="25" ry="20" fill="#F7E5D7" />

          {/* Head */}
          <ellipse cx="224" cy="124" rx="46" ry="40" fill="#E6C2A8" stroke="#5A454E" strokeWidth="3" />
          <ellipse cx="224" cy="133" rx="17" ry="12" fill="#F7E5D7" />

          {/* Party Hat */}
          <path d="M206 86 L224 42 L242 86 Z" fill="url(#hatRight)" stroke="#5A454E" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="220" cy="64" r="3" fill="#FFF8FA" />
          <circle cx="230" cy="74" r="3" fill="#FFF8FA" />
          <circle cx="215" cy="76" r="2.8" fill="#FCE4EC" />
          <circle cx="224" cy="39" r="6" fill="#FFF1F5" stroke="#5A454E" strokeWidth="2.2" />

          {/* Happy Eyes */}
          <path d="M203 122 Q208 116 213 122" stroke="#4B3840" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M235 122 Q240 116 245 122" stroke="#4B3840" strokeWidth="2.8" strokeLinecap="round" fill="none" />

          {/* Rosy Cheeks */}
          <ellipse cx="196" cy="131" rx="8.5" ry="5.5" fill="#F49CB8" opacity="0.72" />
          <ellipse cx="252" cy="131" rx="8.5" ry="5.5" fill="#F49CB8" opacity="0.72" />

          {/* Cute nose & smile */}
          <ellipse cx="224" cy="128" rx="4" ry="2.8" fill="#5A454E" />
          <path d="M217 134 Q224 141 231 134" stroke="#5A454E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Paws */}
          <ellipse cx="200" cy="168" rx="11" ry="8.5" fill="#E6C2A8" stroke="#5A454E" strokeWidth="2.6" />
          <ellipse cx="250" cy="166" rx="11" ry="8.5" fill="#E6C2A8" stroke="#5A454E" strokeWidth="2.6" />
        </motion.g>

        {/* Birthday Cake in Front */}
        <g>
          {/* Plate */}
          <ellipse cx="170" cy="236" rx="68" ry="12" fill="#FFFFFF" stroke="#E88DA8" strokeWidth="2.5" />
          {/* Cake base */}
          <rect x="116" y="182" width="108" height="50" rx="14" fill="url(#cakePink)" stroke="#5A454E" strokeWidth="2.6" />
          {/* White cream drip */}
          <path
            d="M116 194 Q126 206 136 195 Q148 209 160 196 Q170 208 182 195 Q194 209 206 196 Q216 204 224 194 L224 186 Q224 176 212 176 L128 176 Q116 176 116 186 Z"
            fill="#FFFDF9"
            stroke="#5A454E"
            strokeWidth="2.2"
          />
          {/* Tiny heart on cake */}
          <path
            d="M170 214c-3-4.8-9.5-3.4-9.5 1.8 0 4.2 5 7.6 9.5 10.6 4.5-3 9.5-6.4 9.5-10.6 0-5.2-6.5-6.6-9.5-1.8z"
            fill="#C45C7A"
          />
          {/* Sprinkles */}
          <circle cx="136" cy="186" r="2.2" fill="#E88DA8" />
          <circle cx="155" cy="184" r="2.2" fill="#94CBE9" />
          <circle cx="186" cy="185" r="2.2" fill="#D4B8F0" />
          <circle cx="204" cy="186" r="2.2" fill="#F9C784" />

          {/* Candle */}
          <rect x="165" y="152" width="10" height="26" rx="4" fill="#FFF3B0" stroke="#5A454E" strokeWidth="2" />
          <path d="M166 160 L174 164 M166 168 L174 172" stroke="#E88DA8" strokeWidth="2" />

          {/* Animated Candle Flame */}
          <motion.g
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.12, 0.96, 1.08, 1], rotate: [-2, 3, -2] }
            }
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '170px', originY: '150px' }}
          >
            <circle cx="170" cy="140" r="12" fill="#FFD57E" opacity="0.35" />
            <path
              d="M170 127 C175 135 177 142 170 148 C163 142 165 135 170 127 Z"
              fill="#FF9F43"
            />
            <path
              d="M170 134 C173 139 173.5 144 170 147 C166.5 144 167 139 170 134 Z"
              fill="#FFF3B0"
            />
          </motion.g>
        </g>
      </svg>
    </div>
  );
}
