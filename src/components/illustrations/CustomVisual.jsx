import { useState } from 'react';

/**
 * Renders an optional custom image/GIF when configured in `src/data/assets.js`,
 * seamlessly falling back to the provided original SVG illustration.
 */
export function CustomVisual({ asset, fallback, className = '', style = {} }) {
  const [hasError, setHasError] = useState(false);

  if (asset?.src && !hasError) {
    return (
      <img
        src={asset.src}
        alt={asset.alt || ''}
        loading="lazy"
        onError={() => setHasError(true)}
        className={className}
        style={{
          maxWidth: '100%',
          height: 'auto',
          objectFit: 'contain',
          borderRadius: 20,
          ...style,
        }}
      />
    );
  }

  return fallback;
}
