import { motion, useReducedMotion } from 'framer-motion';

/**
 * Cute Bubu & Dudu illustration showing the two characters hugging affectionately.
 */
export function BubuDuduHug() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 280, margin: '0 auto' }}>
      <svg
        viewBox="0 0 300 245"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Cute Bubu and Dudu hugging affectionately with floating hearts"
        style={{ width: '100%', height: 'auto', overflow: 'visible' }}
      >
        <defs>
          <radialGradient id="hugGlow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FCE4EC" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFF8FA" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="150" cy="135" r="105" fill="url(#hugGlow)" />

        {/* Pulsing Center Love Heart */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.15, 1], y: [0, -4, 0] }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '150px', originY: '48px' }}
        >
          <path
            d="M150 66 C150 66 126 50 126 35 C126 26 133 20 141 20 C146 20 148.5 23 150 26 C151.5 23 154 20 159 20 C167 20 174 26 174 35 C174 50 150 66 150 66 Z"
            fill="#E88DA8"
          />
          <path
            d="M134 32 C134 28 137 26 140 26"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />
        </motion.g>

        {/* Small floating side hearts */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [-3, 4, -3], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M52 94c-3.5-6-11.5-4-11.5 2.5 0 4.8 5.8 9 11.5 13 5.7-4 11.5-8.2 11.5-13 0-6.5-8-8.5-11.5-2.5z" fill="#F8BBD0" />
          <path d="M248 88c-3.5-6-11.5-4-11.5 2.5 0 4.8 5.8 9 11.5 13 5.7-4 11.5-8.2 11.5-13 0-6.5-8-8.5-11.5-2.5z" fill="#F48FB1" />
        </motion.g>

        {/* Hugging Bears Group */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.018, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '150px', originY: '160px' }}
        >
          {/* Ground shadow */}
          <ellipse cx="150" cy="218" rx="84" ry="11" fill="#F8C8D4" opacity="0.45" />

          {/* Dudu (Right, Warm Caramel) */}
          <circle cx="154" cy="86" r="14" fill="#E6C2A8" stroke="#5A454E" strokeWidth="2.8" />
          <circle cx="154" cy="86" r="7" fill="#C99E82" />
          <circle cx="212" cy="92" r="14" fill="#E6C2A8" stroke="#5A454E" strokeWidth="2.8" />
          <circle cx="212" cy="92" r="7" fill="#C99E82" />

          <ellipse cx="182" cy="176" rx="44" ry="40" fill="#E6C2A8" stroke="#5A454E" strokeWidth="2.8" />
          <ellipse cx="182" cy="126" rx="44" ry="38" fill="#E6C2A8" stroke="#5A454E" strokeWidth="2.8" />
          <ellipse cx="180" cy="135" rx="16" ry="11" fill="#F7E5D7" />

          {/* Dudu happy closed eyes & blush */}
          <path d="M161 124 Q166 118 171 124" stroke="#4B3840" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M191 124 Q196 118 201 124" stroke="#4B3840" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <ellipse cx="156" cy="134" rx="7.5" ry="4.5" fill="#F49CB8" opacity="0.7" />
          <ellipse cx="206" cy="134" rx="7.5" ry="4.5" fill="#F49CB8" opacity="0.7" />
          <ellipse cx="180" cy="130" rx="3.8" ry="2.6" fill="#5A454E" />
          <path d="M174 136 Q180 141 186 136" stroke="#5A454E" strokeWidth="2.4" strokeLinecap="round" fill="none" />

          {/* Bubu (Left, Cream White, leaning in) */}
          <circle cx="88" cy="92" r="14" fill="#FFFFFF" stroke="#5A454E" strokeWidth="2.8" />
          <circle cx="88" cy="92" r="7" fill="#FAD2DF" />
          <circle cx="144" cy="86" r="14" fill="#FFFFFF" stroke="#5A454E" strokeWidth="2.8" />
          <circle cx="144" cy="86" r="7" fill="#FAD2DF" />

          <ellipse cx="118" cy="176" rx="44" ry="40" fill="#FFFFFF" stroke="#5A454E" strokeWidth="2.8" />
          <ellipse cx="118" cy="128" rx="44" ry="38" fill="#FFFFFF" stroke="#5A454E" strokeWidth="2.8" />

          {/* Bubu happy closed eyes & blush */}
          <path d="M98 126 Q103 120 108 126" stroke="#4B3840" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M128 126 Q133 120 138 126" stroke="#4B3840" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <ellipse cx="92" cy="135" rx="8" ry="5" fill="#F9B8CB" opacity="0.85" />
          <ellipse cx="143" cy="135" rx="8" ry="5" fill="#F9B8CB" opacity="0.85" />
          <ellipse cx="119" cy="131" rx="3.8" ry="2.6" fill="#5A454E" />
          <path d="M113 137 Q119 142 125 137" stroke="#5A454E" strokeWidth="2.4" strokeLinecap="round" fill="none" />

          {/* Wrapping Arms (Hug!) */}
          <path
            d="M90 168 C110 156 144 162 166 174 C172 178 168 190 158 188 C138 184 114 182 94 184"
            fill="#FFFFFF"
            stroke="#5A454E"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M208 164 C192 152 162 154 142 165 C134 169 138 180 148 179 C164 177 186 175 204 178"
            fill="#E6C2A8"
            stroke="#5A454E"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    </div>
  );
}
