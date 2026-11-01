import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { thumbnailGallery, type ThumbnailItem } from '../data/creatorVideos';
import { EASE } from './fx';

export default function ThumbnailGallery() {
  const [selected, setSelected] = useState<ThumbnailItem | null>(null);

  return (
    <section className="relative">
      <div className="gutter mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">Visual Packaging &amp; CTR</p>
          <h3 className="font-display text-2xl tracking-wide text-bone sm:text-3xl">YouTube Thumbnail Design</h3>
        </div>
        <p className="text-xs text-smoke">Custom high-contrast 16:9 designs built for maximum viewer curiosity</p>
      </div>

      {/* 2-Column Grid */}
      <div className="gutter grid gap-6 sm:grid-cols-2">
        {thumbnailGallery.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
            onClick={() => setSelected(item)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-ink-2 p-2 ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1 hover:ring-white/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-5">
                <div>
                  <span className="rounded bg-crimson px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Preview Design
                  </span>
                  <p className="mt-2 text-sm font-semibold text-bone">{item.title}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 text-xs text-mist">
              <span className="font-medium text-bone">{item.title}</span>
              <span className="font-mono text-[11px] text-smoke">1280 × 720 (16:9)</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal Preview */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-w-5xl w-full overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/20 shadow-2xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-crimson-2">Thumbnail Preview</p>
                  <h4 className="text-base font-semibold text-bone">{selected.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20 transition"
                  aria-label="Close thumbnail preview"
                >
                  ✕
                </button>
              </div>

              <div className="p-4 sm:p-6 bg-black flex justify-center">
                <img
                  src={selected.src}
                  alt={selected.title}
                  className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

