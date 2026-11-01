import { motion } from 'framer-motion';
import { services } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

export default function Services() {
  return (
    <>
      <SectionHeading
        kicker="Client Services"
        title="What I Deliver"
        aside={<p className="max-w-xs text-sm text-mist">Available for software contracts, freelance video editing &amp; direct hire.</p>}
      />

      <div className="gutter">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Software Development Card */}
          <motion.div
            className="group relative overflow-hidden rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10 transition duration-500 hover:ring-crimson-2/50 sm:p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-crimson/15 blur-3xl transition duration-500 group-hover:bg-crimson/25"
            />
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl tracking-wide text-bone">A. {services.software.title}</span>
              <span className="rounded-full bg-crimson/20 px-3 py-1 text-[10px] font-bold tracking-wider text-crimson-2 ring-1 ring-crimson/40">
                DEV
              </span>
            </div>
            <p className="mt-2 text-xs text-mist">{services.software.subtitle}</p>
            <ul className="mt-6 space-y-2.5">
              {services.software.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-bone/85 sm:text-sm">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-2" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Video Editing Card */}
          <motion.div
            className="group relative overflow-hidden rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10 transition duration-500 hover:ring-[#4cc9ff]/50 sm:p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          >
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#0f4c6e]/20 blur-3xl transition duration-500 group-hover:bg-[#4cc9ff]/25"
            />
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl tracking-wide text-bone">B. {services.video.title}</span>
              <span className="rounded-full bg-[#0f4c6e]/30 px-3 py-1 text-[10px] font-bold tracking-wider text-[#4cc9ff] ring-1 ring-[#4cc9ff]/40">
                CREATIVE
              </span>
            </div>
            <p className="mt-2 text-xs text-mist">{services.video.subtitle}</p>
            <ul className="mt-6 space-y-2.5">
              {services.video.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-bone/85 sm:text-sm">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4cc9ff]" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </>
  );
}

