import { motion } from 'framer-motion';

/**
 * Reusable pill-shaped interactive button with gentle tactile motion.
 */
export function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
  disabled = false,
  ...rest
}) {
  const variantClass =
    variant === 'secondary'
      ? 'pill-btn-secondary'
      : variant === 'ghost'
        ? 'pill-btn-ghost'
        : 'pill-btn-primary';

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.04, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className={`pill-btn ${variantClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
