import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, Smile, Sparkles, Star, X } from 'lucide-react';
import { Button } from '../components/Button';
import { CustomVisual } from '../components/illustrations/CustomVisual';
import { PinkTulipBouquet } from '../components/illustrations/PinkTulipBouquet';
import { ASSETS } from '../data/assets';
import { PAGE_CONTENT } from '../data/birthdayContent';

const ICON_MAP = {
  Heart,
  Sparkles,
  Smile,
  Star,
};

/**
 * Page 4: Why You Are So Special
 * 4 circular interactive buttons + Pink Tulip Bouquet + single floating white message card.
 */
export function Reasons({ openedReasons, onOpenReason, onContinue }) {
  const content = PAGE_CONTENT.reasons;
  const [activeId, setActiveId] = useState(null);

  const activeReason = content.items.find((item) => item.id === activeId) || null;
  const allOpened = content.items.every((item) => openedReasons.includes(item.id));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activeId) {
        setActiveId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeId]);

  const handleSelectReason = (id) => {
    setActiveId(id);
    onOpenReason(id);
  };

  return (
    <section className="page-section" aria-labelledby="reasons-heading">
      <h1 id="reasons-heading" className="page-heading">
        {content.heading}
      </h1>

      <p className="page-subtitle">{content.subtitle}</p>

      {/* Four Circular Interactive Buttons */}
      <div
        role="group"
        aria-label="Special reasons"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 18,
          marginBottom: 14,
          maxWidth: 440,
        }}
      >
        {content.items.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Heart;
          const isOpened = openedReasons.includes(item.id);
          const isActive = activeId === item.id;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => handleSelectReason(item.id)}
              aria-label={item.buttonLabel}
              aria-pressed={isActive}
              whileHover={{ scale: 1.08, y: -3 }}
              whileTap={{ scale: 0.94 }}
              style={{
                position: 'relative',
                width: 66,
                height: 66,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isActive
                  ? 'linear-gradient(135deg, #e88da8 0%, #c45c7a 100%)'
                  : isOpened
                    ? 'linear-gradient(135deg, #fff0f5 0%, #fce4ec 100%)'
                    : '#FFFFFF',
                color: isActive ? '#FFFFFF' : 'var(--rose-deep)',
                border: isOpened
                  ? '2px solid #e88da8'
                  : '1.5px solid rgba(248, 200, 212, 0.9)',
                boxShadow: isActive
                  ? '0 12px 26px rgba(196, 92, 122, 0.34)'
                  : '0 8px 20px rgba(196, 92, 122, 0.14)',
                transition: 'background 0.25s ease, color 0.25s ease',
              }}
            >
              <IconComponent size={24} strokeWidth={2.1} />

              {isOpened && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: -2,
                    right: -2,
                    width: 21,
                    height: 21,
                    borderRadius: '50%',
                    background: '#C45C7A',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #FFFFFF',
                  }}
                >
                  <Check size={11} strokeWidth={3} />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Subtle Progress Indicator */}
      <p
        style={{
          fontSize: '0.84rem',
          color: 'var(--text-muted)',
          marginBottom: 16,
        }}
      >
        {allOpened
          ? 'All four reasons opened 🌷'
          : `Tap each icon (${openedReasons.length} of ${content.items.length} opened)`}
      </p>

      {/* Pink Tulip Bouquet */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ width: '100%', maxWidth: 270, marginBottom: 20 }}
      >
        <CustomVisual
          asset={ASSETS.illustrations.bouquet}
          fallback={<PinkTulipBouquet />}
          style={{ maxHeight: 260, margin: '0 auto' }}
        />
      </motion.div>

      {/* Continue Button once all 4 reasons have been explored */}
      <AnimatePresence>
        {allOpened && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Button onClick={onContinue} ariaLabel="Continue to your birthday letter">
              {content.continueLabel}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating White Reason Card Overlay (Only One At A Time) */}
      <AnimatePresence>
        {activeReason && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveId(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 60,
              background: 'rgba(81, 67, 74, 0.28)',
              backdropFilter: 'blur(5px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
            }}
          >
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-labelledby="reason-card-title"
              initial={{ opacity: 0, scale: 0.88, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="romantic-card"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: 430,
                padding: '32px 26px 28px',
                textAlign: 'center',
                background: '#FFFFFF',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Close message card"
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 14,
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: '#FCE4EC',
                  color: 'var(--rose-deep)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} strokeWidth={2.4} />
              </button>

              <h2
                id="reason-card-title"
                className="font-display"
                style={{
                  fontSize: 'clamp(1.35rem, 3.5vw, 1.65rem)',
                  color: 'var(--rose-deep)',
                  marginBottom: 14,
                  paddingRight: 20,
                  paddingLeft: 20,
                }}
              >
                {activeReason.title}
              </h2>

              <p
                style={{
                  fontSize: '1rem',
                  color: 'var(--text-main)',
                  lineHeight: 1.75,
                }}
              >
                {activeReason.message}
              </p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
