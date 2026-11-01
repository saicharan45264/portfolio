import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';
import { ResumeSheet } from './ResumeViewer';

/** Full-screen resume overlay. Renders the interactive designed resume sheet with print and download support. */
export default function ResumeModal({ onClose }: { onClose: () => void }) {
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[140] flex flex-col bg-black/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Resume"
    >
      <div className="gutter flex h-16 shrink-0 items-center justify-between gap-3 pt-[env(safe-area-inset-top)]">
        <p className="truncate font-display text-2xl tracking-wide text-bone">The Full Story</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="rounded-md border border-white/20 px-3.5 py-2 text-xs font-semibold text-bone hover:bg-white/10 transition"
          >
            ⎙ Print / Save PDF
          </button>
          <a
            href={profile.resumePdf}
            download="Sai_Charan_Boddeti_Resume.pdf"
            className="rounded-md bg-bone px-4 py-2 text-xs font-bold text-ink hover:bg-white transition"
          >
            ⤓ Download
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            data-cursor="close"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20 transition"
          >
            ✕
          </button>
        </div>
      </div>
      <motion.div
        className="gutter flex-1 overflow-y-auto pb-10"
        data-lenis-prevent
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="mx-auto max-w-4xl py-4">
          <ResumeSheet />
        </div>
      </motion.div>
    </motion.div>
  );
}

