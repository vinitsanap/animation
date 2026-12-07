import { motion, useReducedMotion } from 'framer-motion';

/**
 * High-detail pink tulip bouquet wrapped in soft pink paper with a dark elegant ribbon.
 */
export function PinkTulipBouquet() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      style={{ width: '100%', maxWidth: 250, margin: '0 auto' }}
    >
      <svg
        viewBox="0 0 260 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Pink tulip bouquet wrapped in soft pink paper with a dark elegant ribbon"
        style={{ width: '100%', height: 'auto', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="paperOuter" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFEBF1" />
            <stop offset="100%" stopColor="#F5C3D2" />
          </linearGradient>
          <linearGradient id="paperInner" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF7FA" />
            <stop offset="100%" stopColor="#FCE4EC" />
          </linearGradient>
          <linearGradient id="ribbonDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C2D49" />
            <stop offset="100%" stopColor="#4F1B2E" />
          </linearGradient>
          <linearGradient id="tulipRose" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F9B4C9" />
            <stop offset="100%" stopColor="#DF6D91" />
          </linearGradient>
          <linearGradient id="tulipSoft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD8E4" />
            <stop offset="100%" stopColor="#F194B2" />
          </linearGradient>
        </defs>

        {/* Soft bottom shadow */}
        <ellipse cx="130" cy="264" rx="54" ry="8" fill="#E88DA8" opacity="0.22" />

        {/* Back wrapping paper */}
        <path
          d="M52 106 L130 56 L208 106 L160 205 L100 205 Z"
          fill="url(#paperInner)"
          stroke="#EBB2C4"
          strokeWidth="2"
        />

        {/* Stems & Lush Tulip Leaves */}
        <g strokeLinecap="round">
          <path d="M130 90 L130 185" stroke="#76A989" strokeWidth="4.5" />
          <path d="M98 100 L122 185" stroke="#6E9E7F" strokeWidth="4" />
          <path d="M162 100 L138 185" stroke="#6E9E7F" strokeWidth="4" />
          <path d="M78 122 L116 188" stroke="#84B596" strokeWidth="3.8" />
          <path d="M182 122 L144 188" stroke="#84B596" strokeWidth="3.8" />

          {/* Leaves */}
          <path d="M94 162 C68 134 62 108 70 92 C86 106 100 134 108 164 Z" fill="#82B696" />
          <path d="M166 162 C192 134 198 108 190 92 C174 106 160 134 152 164 Z" fill="#82B696" />
          <path d="M114 154 C104 126 106 102 115 90 C124 106 126 130 124 156 Z" fill="#95C7A8" />
          <path d="M146 154 C156 126 154 102 145 90 C136 106 134 130 136 156 Z" fill="#70A383" />
        </g>

        {/* Tulip Blooms */}
        {/* Top Center Tulip */}
        <g transform="translate(130, 62)">
          <path d="M-18 14 C-22 -8 -10 -24 0 -28 C10 -24 22 -8 18 14 C14 26 -14 26 -18 14 Z" fill="url(#tulipRose)" />
          <path d="M-10 18 C-14 -4 -4 -22 0 -28 C6 -18 8 4 0 22 Z" fill="#F8B5CA" opacity="0.85" />
          <path d="M10 18 C14 -2 6 -20 0 -26 C-4 -14 -2 6 4 21 Z" fill="#E37B9D" opacity="0.55" />
        </g>

        {/* Left Upper Tulip */}
        <g transform="translate(94, 78) rotate(-14)">
          <path d="M-16 12 C-20 -7 -9 -22 0 -25 C9 -22 20 -7 16 12 C12 23 -12 23 -16 12 Z" fill="url(#tulipSoft)" />
          <path d="M-8 16 C-11 -3 -3 -19 0 -24 C5 -14 6 4 0 19 Z" fill="#FFE6EE" opacity="0.8" />
        </g>

        {/* Right Upper Tulip */}
        <g transform="translate(166, 78) rotate(14)">
          <path d="M-16 12 C-20 -7 -9 -22 0 -25 C9 -22 20 -7 16 12 C12 23 -12 23 -16 12 Z" fill="url(#tulipSoft)" />
          <path d="M8 16 C11 -3 3 -19 0 -24 C-5 -14 -6 4 0 19 Z" fill="#FFE6EE" opacity="0.8" />
        </g>

        {/* Far Left Tulip */}
        <g transform="translate(72, 108) rotate(-25)">
          <path d="M-14 10 C-17 -6 -8 -19 0 -22 C8 -19 17 -6 14 10 C10 20 -10 20 -14 10 Z" fill="url(#tulipRose)" />
          <path d="M-5 14 C-8 -2 -2 -16 0 -21 C4 -12 4 3 0 16 Z" fill="#FBBED1" opacity="0.8" />
        </g>

        {/* Far Right Tulip */}
        <g transform="translate(188, 108) rotate(25)">
          <path d="M-14 10 C-17 -6 -8 -19 0 -22 C8 -19 17 -6 14 10 C10 20 -10 20 -14 10 Z" fill="url(#tulipRose)" />
          <path d="M5 14 C8 -2 2 -16 0 -21 C-4 -12 -4 3 0 16 Z" fill="#FBBED1" opacity="0.8" />
        </g>

        {/* Front Center-Left & Center-Right Tulips */}
        <g transform="translate(110, 106) rotate(-7)">
          <path d="M-15 11 C-18 -6 -8 -20 0 -23 C8 -20 18 -6 15 11 C11 21 -11 21 -15 11 Z" fill="url(#tulipRose)" />
          <path d="M-6 14 C-9 -3 -2 -17 0 -22 C4 -13 5 3 0 17 Z" fill="#FFD1E0" opacity="0.75" />
        </g>
        <g transform="translate(150, 106) rotate(7)">
          <path d="M-15 11 C-18 -6 -8 -20 0 -23 C8 -20 18 -6 15 11 C11 21 -11 21 -15 11 Z" fill="url(#tulipSoft)" />
          <path d="M6 14 C9 -3 2 -17 0 -22 C-4 -13 -5 3 0 17 Z" fill="#FFF0F5" opacity="0.75" />
        </g>

        {/* Tiny filler baby's breath dots */}
        <circle cx="88" cy="126" r="3" fill="#FFF8FA" />
        <circle cx="130" cy="124" r="3.2" fill="#FFF8FA" />
        <circle cx="172" cy="126" r="3" fill="#FFF8FA" />
        <circle cx="116" cy="86" r="2.6" fill="#FFF8FA" />
        <circle cx="144" cy="86" r="2.6" fill="#FFF8FA" />

        {/* Front Wrapping Paper Cone */}
        <path
          d="M58 134 C82 146 106 154 130 156 C154 154 178 146 202 134 L154 248 C147 258 113 258 106 248 Z"
          fill="url(#paperOuter)"
          stroke="#E6A6B9"
          strokeWidth="2"
        />
        {/* Paper wrap fold lines */}
        <path d="M62 138 L128 214" stroke="#E59EB4" strokeWidth="1.5" opacity="0.6" />
        <path d="M198 138 L132 214" stroke="#E59EB4" strokeWidth="1.5" opacity="0.6" />

        {/* Dark Elegant Satin Ribbon */}
        <rect x="106" y="188" width="48" height="13" rx="6" fill="url(#ribbonDark)" />
        {/* Ribbon Bow Loops */}
        <path
          d="M126 194 C104 180 88 184 92 198 C96 209 114 205 126 197 Z"
          fill="url(#ribbonDark)"
        />
        <path
          d="M134 194 C156 180 172 184 168 198 C164 209 146 205 134 197 Z"
          fill="url(#ribbonDark)"
        />
        {/* Ribbon Tails */}
        <path d="M125 200 L110 238 L120 232 L128 200 Z" fill="#5D2036" />
        <path d="M135 200 L150 238 L140 232 L132 200 Z" fill="#5D2036" />
        {/* Ribbon Center Knot */}
        <ellipse cx="130" cy="195" rx="7" ry="6.5" fill="#8C3755" stroke="#4F1B2E" strokeWidth="1.5" />
      </svg>
    </motion.div>
  );
}
