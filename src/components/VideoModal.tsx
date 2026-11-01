import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { type CreatorVideo } from '../data/creatorVideos';
import { type VideoItem } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';

interface VideoModalProps {
  video: CreatorVideo | VideoItem;
  onClose: () => void;
}

export default function VideoModal({ video, onClose }: VideoModalProps) {
  useScrollLock(true);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // Keyboard accessibility
  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  // Normalize properties across CreatorVideo and VideoItem
  const isShort =
    ('category' in video && video.category === 'short-form') ||
    ('aspect' in video && video.aspect === '9/16');

  const platform = 'platform' in video ? video.platform : 'youtube';
  const duration = video.duration ?? '';
  const embedUrl = 'embedUrl' in video ? video.embedUrl : undefined;
  const externalUrl = 'videoUrl' in video ? video.videoUrl : undefined;

  const isYoutube = platform === 'youtube';
  const isDrive = platform === 'drive';
  const isInstagram = platform === 'instagram';

  return (
    <motion.div
      className="fixed inset-0 z-[160] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`video-title-${video.id}`}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <motion.div
        className={`relative mx-auto flex max-h-[94vh] w-full flex-col overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/15 shadow-2xl ${
          isShort ? 'max-w-md' : 'max-w-4xl'
        }`}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        {/* Header bar */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-5 sm:px-6 bg-ink">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-mist">
            <span className="font-display text-lg text-crimson-2">▶</span>
            <span>{isYoutube ? 'YouTube' : isDrive ? 'Google Drive' : 'Instagram Reel'}</span>
            {duration && <span className="text-smoke">· {duration}</span>}
          </div>
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            data-cursor="close"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20 transition"
          >
            ✕
          </button>
        </div>

        {/* Scrollable content & Embed canvas */}
        <div data-lenis-prevent className="overflow-y-auto p-4 sm:p-6">
          {/* Embed Container */}
          <div
            className={`relative mx-auto overflow-hidden rounded-xl bg-black ring-1 ring-white/10 shadow-lg ${
              isShort ? 'aspect-[9/16] max-h-[60vh] w-full' : 'aspect-video w-full max-h-[50vh]'
            }`}
          >
            {embedUrl ? (
              <iframe
                title={video.title}
                src={embedUrl}
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-ink-3">
                <span className="font-display text-4xl text-purple-400">▶</span>
                <p className="mt-3 text-sm font-semibold text-bone">{video.title}</p>
                <p className="mt-1 text-xs text-mist max-w-xs">
                  {isInstagram ? 'Direct Instagram Reel playback' : 'Direct video link available'}
                </p>
                {externalUrl && (
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 rounded-lg bg-crimson px-5 py-2 text-xs font-bold text-white transition hover:bg-crimson-2"
                  >
                    Watch on {isInstagram ? 'Instagram' : isDrive ? 'Google Drive' : 'YouTube'} ↗
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Video Metadata & Actions */}
          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 id={`video-title-${video.id}`} className="font-sans text-lg font-semibold text-bone sm:text-xl">
                {video.title}
              </h3>
              {duration && (
                <span className="rounded bg-white/10 px-2.5 py-1 text-xs font-mono font-medium text-bone">
                  Duration: {duration}
                </span>
              )}
            </div>

            <p className="mt-2 text-xs leading-relaxed text-mist sm:text-sm">{video.description}</p>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
              {externalUrl && (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-bone backdrop-blur transition hover:bg-bone hover:text-ink"
                >
                  Open in {isDrive ? 'Google Drive' : isInstagram ? 'Instagram' : 'YouTube'} ↗
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/20 px-4 py-2 text-xs font-medium text-mist hover:text-bone hover:border-white/40 transition"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
