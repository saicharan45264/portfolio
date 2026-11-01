import { useRef } from 'react';
import { motion } from 'framer-motion';
import { certifications } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';
import { RailButtons } from './Rail';

export default function Credentials() {
  const rail = useRef<HTMLDivElement>(null);

  return (
    <>
      <SectionHeading
        kicker="Official Documentation"
        title="Verified Credentials"
        aside={<p className="max-w-xs text-sm text-mist">{certifications.length} verified credentials across problem solving, SQL, and full-stack engineering.</p>}
      />

      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x gap-4 overflow-x-auto py-5">
          {certifications.map((c, i) => (
            <motion.div
              key={c.name}
              className="group relative flex w-[320px] shrink-0 snap-start flex-col justify-between rounded-xl bg-ink-2 p-6 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-white/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">{c.issuer}</span>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-bone">VERIFIED</span>
                </div>
                <p className="mt-5 text-lg font-medium leading-snug text-bone">{c.name}</p>
                <p className="mt-1 text-xs text-smoke">Official Document Verification</p>
              </div>
              {c.link && (
                <div className="mt-6 pt-4 border-t border-white/10">
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-bone backdrop-blur transition hover:bg-bone hover:text-ink w-full"
                  >
                    View Certificate ↗
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </>
  );
}

