import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Film, Play, X } from 'lucide-react';
import { ASSETS } from '../data/assets';

const VIDEO_EXT_RE = /\.(mp4|mov|webm|m4v)(\?.*)?$/i;

function isVideoItem(item) {
  if (!item) return false;
  if (item.type === 'video') return true;
  if (item.type === 'image') return false;
  return Boolean(item.src && VIDEO_EXT_RE.test(item.src));
}

/**
 * Reusable media gallery for displaying personal photos and videos with captions.
 * Includes filter tabs (All / Photos / Videos), a lightbox viewer, and automatic
 * background-music coordination while videos play.
 */
export function PhotoMemories({
  memories = ASSETS.memories,
  title = 'Little Moments Together 📸',
  onVideoPlay,
  onVideoStop,
}) {
  const [failedIds, setFailedIds] = useState(() => new Set());
  const [filter, setFilter] = useState('all'); // 'all' | 'image' | 'video'
  const [activeIndex, setActiveIndex] = useState(null);

  const validMemories = useMemo(
    () => (memories || []).filter((item) => item && item.src && !failedIds.has(item.id)),
    [memories, failedIds]
  );

  const photoCount = useMemo(
    () => validMemories.filter((item) => !isVideoItem(item)).length,
    [validMemories]
  );
  const videoCount = useMemo(
    () => validMemories.filter((item) => isVideoItem(item)).length,
    [validMemories]
  );

  const filteredMemories = useMemo(() => {
    if (filter === 'image') return validMemories.filter((item) => !isVideoItem(item));
    if (filter === 'video') return validMemories.filter((item) => isVideoItem(item));
    return validMemories;
  }, [validMemories, filter]);

  const activeItem =
    activeIndex !== null && filteredMemories[activeIndex]
      ? filteredMemories[activeIndex]
      : null;

  const closeLightbox = () => {
    setActiveIndex(null);
    onVideoStop?.();
  };

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredMemories.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredMemories.length) % filteredMemories.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredMemories.length]);

  // If switching items inside lightbox to a photo, allow background music to resume
  useEffect(() => {
    if (activeItem && !isVideoItem(activeItem)) {
      onVideoStop?.();
    }
  }, [activeItem, onVideoStop]);

  if (validMemories.length === 0) {
    return null;
  }

  const showFilterTabs = photoCount > 0 && videoCount > 0;

  return (
    <section
      aria-label="Photo and video memories"
      style={{
        width: '100%',
        marginTop: 28,
        paddingTop: 22,
        borderTop: '1px dashed rgba(232, 141, 168, 0.45)',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          color: 'var(--rose-deep)',
          fontFamily: 'var(--font-display)',
          fontSize: '1.18rem',
          fontWeight: 600,
          marginBottom: 14,
        }}
      >
        <Camera size={18} />
        <span>{title}</span>
      </div>

      {/* Filter Tabs when both photos and videos are present */}
      {showFilterTabs && (
        <div
          role="tablist"
          aria-label="Filter memories"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 8,
            flexWrap: 'wrap',
            marginBottom: 16,
          }}
        >
          {[
            { key: 'all', label: `All (${validMemories.length})` },
            { key: 'image', label: `Photos (${photoCount})` },
            { key: 'video', label: `Videos (${videoCount})` },
          ].map((tab) => {
            const selected = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setFilter(tab.key);
                  setActiveIndex(null);
                }}
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  background: selected
                    ? 'linear-gradient(135deg, #e88da8 0%, #c45c7a 100%)'
                    : '#FFF0F5',
                  color: selected ? '#FFFFFF' : 'var(--rose-deep)',
                  border: selected
                    ? '1px solid transparent'
                    : '1px solid rgba(232, 141, 168, 0.45)',
                  transition: 'all 0.2s ease',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Responsive Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))',
          gap: 12,
        }}
      >
        {filteredMemories.map((item, index) => {
          const isVideo = isVideoItem(item);
          const itemKey = item.id || item.src || index;

          return (
            <motion.figure
              key={itemKey}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.05, 0.35) }}
              style={{
                background: '#FFFFFF',
                borderRadius: 16,
                padding: 8,
                border: '1px solid rgba(248, 200, 212, 0.78)',
                boxShadow: '0 8px 20px rgba(196, 92, 122, 0.1)',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open ${isVideo ? 'video' : 'photo'}: ${item.caption || `Memory ${index + 1}`}`}
                style={{
                  position: 'relative',
                  display: 'block',
                  width: '100%',
                  borderRadius: 11,
                  overflow: 'hidden',
                  aspectRatio: '1 / 1',
                  background: '#FCE4EC',
                }}
              >
                {isVideo ? (
                  <>
                    <video
                      src={item.src}
                      poster={item.poster || undefined}
                      muted
                      playsInline
                      preload="metadata"
                      onError={() =>
                        setFailedIds((prev) => new Set([...prev, item.id || item.src]))
                      }
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                    {/* Play Overlay Badge */}
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(81, 67, 74, 0.22)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: '50%',
                          background: 'rgba(255, 255, 255, 0.92)',
                          color: 'var(--rose-deep)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 6px 16px rgba(196, 92, 122, 0.25)',
                        }}
                      >
                        <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        padding: '3px 7px',
                        borderRadius: 999,
                        background: 'rgba(81, 67, 74, 0.65)',
                        color: '#FFFFFF',
                        fontSize: '0.68rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 3,
                      }}
                    >
                      <Film size={11} />
                      <span>Video</span>
                    </span>
                  </>
                ) : (
                  <img
                    src={item.src}
                    alt={item.caption || 'Memory photo'}
                    loading="lazy"
                    onError={() =>
                      setFailedIds((prev) => new Set([...prev, item.id || item.src]))
                    }
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                )}
              </button>

              {item.caption && (
                <figcaption
                  style={{
                    marginTop: 7,
                    fontSize: '0.8rem',
                    color: 'var(--text-main)',
                    fontStyle: 'italic',
                    lineHeight: 1.35,
                  }}
                >
                  {item.caption}
                </figcaption>
              )}
            </motion.figure>
          );
        })}
      </div>

      {/* Lightbox Modal for Enlarged Photo & Video Playback */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(42, 30, 36, 0.78)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 16,
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeItem.caption || 'Memory preview'}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: 540,
                background: '#FFFFFF',
                borderRadius: 24,
                padding: '16px 16px 18px',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
              }}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close memory preview"
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  zIndex: 5,
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.94)',
                  color: 'var(--rose-deep)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.16)',
                }}
              >
                <X size={18} strokeWidth={2.4} />
              </button>

              <div
                style={{
                  borderRadius: 16,
                  overflow: 'hidden',
                  background: '#1F161A',
                  maxHeight: '68dvh',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {isVideoItem(activeItem) ? (
                  <video
                    key={activeItem.src}
                    src={activeItem.src}
                    poster={activeItem.poster || undefined}
                    controls
                    autoPlay
                    playsInline
                    onPlay={() => onVideoPlay?.()}
                    onPause={() => onVideoStop?.()}
                    onEnded={() => onVideoStop?.()}
                    style={{
                      width: '100%',
                      maxHeight: '68dvh',
                      display: 'block',
                    }}
                  />
                ) : (
                  <img
                    src={activeItem.src}
                    alt={activeItem.caption || 'Memory photo'}
                    style={{
                      width: '100%',
                      maxHeight: '68dvh',
                      objectFit: 'contain',
                      display: 'block',
                      background: '#FFF8FA',
                    }}
                  />
                )}
              </div>

              <div
                style={{
                  marginTop: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                {filteredMemories.length > 1 ? (
                  <button
                    type="button"
                    aria-label="Previous memory"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filteredMemories.length) %
                          filteredMemories.length
                      )
                    }
                    className="icon-circle-btn"
                    style={{ width: 38, height: 38, flexShrink: 0 }}
                  >
                    <ChevronLeft size={18} />
                  </button>
                ) : (
                  <span />
                )}

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'var(--text-main)',
                    fontStyle: 'italic',
                    textAlign: 'center',
                    flex: 1,
                  }}
                >
                  {activeItem.caption || `${activeIndex + 1} / ${filteredMemories.length}`}
                </p>

                {filteredMemories.length > 1 ? (
                  <button
                    type="button"
                    aria-label="Next memory"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % filteredMemories.length)
                    }
                    className="icon-circle-btn"
                    style={{ width: 38, height: 38, flexShrink: 0 }}
                  >
                    <ChevronRight size={18} />
                  </button>
                ) : (
                  <span />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
