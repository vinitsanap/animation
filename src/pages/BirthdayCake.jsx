import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Button } from '../components/Button';
import { CakeIllustration } from '../components/illustrations/CakeIllustration';
import { PAGE_CONTENT } from '../data/birthdayContent';

/**
 * Page 3: Make a Wish
 * Two-tier pastel birthday cake with 3 clickable striped candles.
 */
export function BirthdayCake({ extinguishedCandles, onExtinguishCandle, onContinue }) {
  const content = PAGE_CONTENT.cake;
  const remainingCount = extinguishedCandles.filter((isOut) => !isOut).length;
  const allExtinguished = remainingCount === 0;

  return (
    <section className="page-section" aria-labelledby="cake-heading">
      <h1 id="cake-heading" className="page-heading">
        {content.heading}
      </h1>

      <p className="page-subtitle">{content.subtitle}</p>

      {/* Cake Card Stage */}
      <motion.div
        className="romantic-card"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        style={{
          width: '100%',
          maxWidth: 420,
          padding: '24px 20px 20px',
          marginBottom: 22,
          position: 'relative',
        }}
      >
        <CakeIllustration
          extinguishedCandles={extinguishedCandles}
          onExtinguishCandle={onExtinguishCandle}
        />

        {!allExtinguished && (
          <p
            style={{
              marginTop: 8,
              fontSize: '0.88rem',
              color: 'var(--text-muted)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Sparkles size={15} color="#E88DA8" />
            <span>
              {remainingCount === 3
                ? content.instruction
                : `${remainingCount} ${remainingCount === 1 ? 'candle' : 'candles'} left to blow out...`}
            </span>
          </p>
        )}
      </motion.div>

      {/* Warm Wish Message + Continue */}
      <AnimatePresence>
        {allExtinguished && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
              maxWidth: 480,
            }}
          >
            <div
              className="romantic-card"
              style={{
                padding: '18px 26px',
                background: 'linear-gradient(135deg, #FFFFFF 0%, #FFF2F6 100%)',
              }}
            >
              <p
                className="font-display"
                style={{
                  fontSize: 'clamp(1.08rem, 2.8vw, 1.28rem)',
                  color: 'var(--rose-deep)',
                  fontStyle: 'italic',
                  fontWeight: 600,
                }}
              >
                {content.wishGrantedMessage}
              </p>
            </div>

            <Button onClick={onContinue} ariaLabel="Continue to why you are so special">
              {content.continueLabel}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
