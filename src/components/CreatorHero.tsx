import { motion } from 'framer-motion';
import { creatorIntroduction } from '../data/creatorVideos';
import { EASE } from './fx';

export default function CreatorHero() {
  const highlights = [
    { title: 'DaVinci Resolve & CapCut', desc: 'Primary post-production suites' },
    { title: 'High-Retention Pacing', desc: 'Kinetic visual hooks, cuts & punch-ins' },
    { title: 'Sound Design & Beat-Sync', desc: 'Audio normalization & music alignment' },
    { title: 'Subtitles & Motion Graphics', desc: 'Dynamic text captions & callouts' },
  ];

  return (
    <section className="relative overflow-hidden pt-4 pb-8">
      <div className="gutter grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        {/* Creator Photograph Card */}
        <motion.div
          className="mx-auto w-full max-w-md lg:max-w-none"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-2 p-2 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] transition-all duration-500 hover:ring-purple-500/40">
            {/* Ambient Lighting */}
            <div
              aria-hidden
              className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-purple-600/15 blur-3xl transition duration-500 group-hover:bg-purple-600/25"
            />
            <div
              aria-hidden
              className="absolute -left-20 -bottom-20 h-56 w-56 rounded-full bg-crimson/15 blur-3xl transition duration-500 group-hover:bg-crimson/25"
            />

            {/* Main Photograph: Preserved Original Creator Photo */}
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-black">
              <img
                src={creatorIntroduction.image}
                alt="Sai Charan Boddeti — Creative Video Editor"
                loading="eager"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient Vignette & Title */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-6">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-purple-400">
                    PROFESSIONAL VIDEO EDITOR
                  </p>
                  <p className="font-display text-3xl text-bone leading-none mt-1">Sai Charan Boddeti</p>
                  <p className="text-xs text-mist mt-1 font-mono">Shorts · Reels · Long-Form YouTube</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Creator Introduction Text */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-300">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span>Post-Production Specialist</span>
          </div>

          <h2 className="mt-4 font-display text-4xl tracking-wide text-bone sm:text-5xl lg:text-6xl leading-[0.9]">
            {creatorIntroduction.heading}
          </h2>

          <blockquote className="mt-5 border-l-2 border-purple-500/80 pl-5 text-base sm:text-lg italic text-bone/90 leading-relaxed">
            “{creatorIntroduction.supportingText}”
          </blockquote>

          {/* Highlights Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                className="rounded-xl bg-ink-2/80 p-4 ring-1 ring-white/10"
              >
                <p className="text-sm font-semibold text-bone">{h.title}</p>
                <p className="text-xs text-mist mt-1">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

