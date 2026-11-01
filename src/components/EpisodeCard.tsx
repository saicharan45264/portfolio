import { motion } from 'framer-motion';
import { type AcademicMilestone } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { PosterBackdrop } from './Poster';

export default function EpisodeCard({ episode, index }: { episode: AcademicMilestone; index: number }) {
  return (
    <motion.article
      className="w-full shrink-0 md:flex-1 md:min-w-[280px]"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 0.6, delay: index * 0.14, ease: EASE }}
    >
      <Tilt max={5} className="group h-full rounded-2xl">
        <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/10 transition duration-500 group-hover:ring-white/30 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
          {/* Header Backdrop Banner */}
          <div className="relative h-32 overflow-hidden">
            <PosterBackdrop palette={episode.palette}>
              <div className="absolute inset-0 flex items-center justify-between px-6 opacity-20">
                <span className="font-display text-6xl text-white">{episode.code}</span>
              </div>
            </PosterBackdrop>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/40 to-transparent" />
            <div className="absolute left-4 top-4 flex items-center gap-2">
              <span className="rounded-full bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-bone backdrop-blur ring-1 ring-white/10">
                {episode.code}
              </span>
              <span className="text-xs font-semibold text-mist">{episode.level}</span>
            </div>
            {/* Prominent Score Pill */}
            <div className="absolute right-4 top-4">
              <span
                className="rounded-full px-3.5 py-1 text-xs font-bold tracking-wide text-white shadow-lg backdrop-blur"
                style={{ backgroundColor: `${episode.palette.accent}dd` }}
              >
                {episode.score}
              </span>
            </div>
          </div>

          {/* Card Body */}
          <div className="flex flex-1 flex-col p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">{episode.scoreLabel}</p>
            <h4 className="mt-1 font-display text-2xl tracking-wide text-bone sm:text-3xl">{episode.qualification}</h4>
            <p className="mt-1 text-xs font-semibold text-mist">{episode.institution}</p>
            <p className="mt-1 text-[11px] text-smoke font-mono">{episode.timeline}</p>

            <p className="mt-4 text-xs leading-relaxed text-bone/75">{episode.summary}</p>

            <div className="mt-6 border-t border-white/10 pt-4">
              <ul className="space-y-1.5">
                {episode.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-xs text-bone/85">
                    <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: episode.palette.accent }} />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
              {episode.tags.map((t) => (
                <span key={t} className="rounded bg-white/5 px-2.5 py-1 text-[10px] font-medium text-smoke">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
