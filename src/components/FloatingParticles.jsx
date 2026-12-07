import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Ambient romantic background layer with subtle floating hearts, stars, and glowing bokeh particles.
 */
export function FloatingParticles() {
  const prefersReducedMotion = useReducedMotion();

  const particles = useMemo(
    () => [
      { id: 1, kind: 'heart', left: '6%', top: '16%', size: 15, duration: 9.5, delay: 0.2, opacity: 0.38 },
      { id: 2, kind: 'star', left: '14%', top: '68%', size: 12, duration: 7.5, delay: 1.1, opacity: 0.45 },
      { id: 3, kind: 'glow', left: '22%', top: '34%', size: 10, duration: 8.2, delay: 0.6, opacity: 0.35 },
      { id: 4, kind: 'heart', left: '30%', top: '82%', size: 13, duration: 10.5, delay: 1.9, opacity: 0.3 },
      { id: 5, kind: 'star', left: '42%', top: '14%', size: 11, duration: 8.8, delay: 0.4, opacity: 0.4 },
      { id: 6, kind: 'glow', left: '56%', top: '76%', size: 12, duration: 9.0, delay: 2.1, opacity: 0.35 },
      { id: 7, kind: 'heart', left: '68%', top: '20%', size: 16, duration: 11.0, delay: 0.8, opacity: 0.32 },
      { id: 8, kind: 'star', left: '78%', top: '58%', size: 13, duration: 7.8, delay: 1.5, opacity: 0.42 },
      { id: 9, kind: 'heart', left: '88%', top: '80%', size: 14, duration: 10.0, delay: 0.3, opacity: 0.35 },
      { id: 10, kind: 'glow', left: '91%', top: '28%', size: 11, duration: 8.6, delay: 1.7, opacity: 0.38 },
      { id: 11, kind: 'star', left: '10%', top: '44%', size: 9, duration: 9.4, delay: 2.4, opacity: 0.35 },
      { id: 12, kind: 'heart', left: '82%', top: '12%', size: 12, duration: 10.2, delay: 1.3, opacity: 0.3 },
    ],
    []
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {particles.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: 0, opacity: item.opacity * 0.6 }}
          animate={
            prefersReducedMotion
              ? { opacity: item.opacity * 0.7 }
              : {
                  y: [-14, 14, -14],
                  x: [-6, 6, -6],
                  opacity: [item.opacity * 0.55, item.opacity, item.opacity * 0.55],
                  scale: [0.95, 1.08, 0.95],
                }
          }
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: item.left,
            top: item.top,
          }}
        >
          {item.kind === 'heart' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="#E88DA8">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {item.kind === 'star' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="#F4B6C8">
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>
          )}
          {item.kind === 'glow' && (
            <div
              style={{
                width: item.size,
                height: item.size,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(248, 200, 212, 0.9) 0%, rgba(248, 200, 212, 0) 75%)',
                boxShadow: '0 0 12px rgba(232, 141, 168, 0.45)',
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
