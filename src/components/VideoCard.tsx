import { motion } from 'framer-motion';
import { type CreatorVideo } from '../data/creatorVideos';
import { EASE } from './fx';

interface VideoCardProps {
  video: CreatorVideo;
  onOpen: (video: CreatorVideo) => void;
  index?: number;
}

export default function VideoCard({ video, onOpen, index = 0 }: VideoCardProps) {
  const isShort = video.category === 'short-form';
  const isYoutube = video.platform === 'youtube';
  const isDrive = video.platform === 'drive';
  const isInstagram = video.platform === 'instagram';

  const badgeColor = isYoutube
    ? 'bg-red-500/20 text-red-400 ring-red-500/40'
    : isDrive
      ? 'bg-blue-500/20 text-blue-400 ring-blue-500/40'
      : 'bg-purple-500/20 text-purple-300 ring-purple-500/40';

  const platformName = isYoutube ? 'YouTube' : isDrive ? 'Google Drive' : 'Instagram Reel';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1.5 hover:ring-white/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)] ${
        isShort ? 'aspect-[9/16] max-w-[280px] mx-auto w-full' : 'w-full'
      }`}
    >
      {/* Top Media / Thumbnail Container */}
      <div
        className={`relative w-full overflow-hidden bg-black/60 ${
          isShort ? 'h-full flex flex-col justify-between p-4' : 'aspect-video'
        }`}
      >
        {/* Background Thumbnail or Graphic */}
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#1b0a1f] via-ink-2 to-black flex items-center justify-center">
            <div className="h-32 w-32 rounded-full bg-purple-600/10 blur-2xl" />
            <span className="font-display text-4xl text-white/10 tracking-widest uppercase">
              {isInstagram ? 'REEL' : isDrive ? 'DRIVE' : 'VIDEO'}
            </span>
          </div>
        )}

        {/* Readability Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-black/60 pointer-events-none" />

        {/* Header Badges */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ring-1 backdrop-blur ${badgeColor}`}>
            {platformName}
          </span>
          <span className="rounded bg-black/70 px-2 py-0.5 text-[11px] font-mono font-medium text-bone backdrop-blur ring-1 ring-white/10">
            {video.duration}
          </span>
        </div>

        {/* Play Overlay Button */}
        <div className="relative z-10 my-auto flex justify-center py-6">
          <button
            type="button"
            onClick={() => onOpen(video)}
            data-cursor="play"
            aria-label={`Play ${video.title}`}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-bone backdrop-blur-md ring-1 ring-white/40 shadow-xl transition duration-300 group-hover:scale-110 group-hover:bg-crimson group-hover:ring-crimson group-hover:shadow-[0_0_30px_rgba(229,19,43,0.5)]"
          >
            <span className="text-xl ml-0.5">▶</span>
          </button>
        </div>

        {/* Card info if short-form */}
        {isShort && (
          <div className="relative z-10 mt-auto pt-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400">Reel ID: {video.id}</p>
            <h4 className="font-sans text-base font-semibold text-bone mt-1 leading-snug line-clamp-1">{video.title}</h4>
            <p className="text-xs text-mist mt-1 line-clamp-2 leading-relaxed">{video.description}</p>
            <div className="mt-3 flex items-center gap-2 pt-2 border-t border-white/10">
              <a
                href={video.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="flex-1 rounded-lg bg-white/10 px-3 py-1.5 text-center text-xs font-semibold text-bone backdrop-blur transition hover:bg-white/25 hover:text-white"
              >
                Watch on Instagram ↗
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Card Info if Long-Form */}
      {!isShort && (
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 bg-ink-2">
          <div>
            <div className="flex items-center justify-between text-xs text-mist">
              <span className="font-mono text-[11px] tracking-wider uppercase text-crimson-2">16:9 Long-Form</span>
              <span>Duration: {video.duration}</span>
            </div>
            <h4 className="mt-2 font-sans text-lg font-semibold text-bone leading-snug group-hover:text-white transition">
              {video.title}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-mist line-clamp-2">{video.description}</p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => onOpen(video)}
              className="flex-1 rounded-lg bg-crimson px-4 py-2 text-center text-xs font-bold text-white transition hover:bg-crimson-2 shadow-[0_0_20px_rgba(229,19,43,0.3)]"
            >
              ▶ Watch Preview
            </button>
            <a
              href={video.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-medium text-bone transition hover:bg-white/15"
            >
              {isDrive ? 'Open Drive ↗' : 'YouTube ↗'}
            </a>
          </div>
        </div>
      )}
    </motion.article>
  );
}

