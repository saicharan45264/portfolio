import { useRef } from 'react';
import { seasons } from '../data/portfolio';
import { SectionHeading } from './fx';
import EpisodeCard from './EpisodeCard';
import { RailButtons } from './Rail';

export default function Seasons() {
  const season = seasons[0];
  const rail = useRef<HTMLDivElement>(null);

  const timelineSteps = [
    { label: 'Secondary Education', milestone: 'Class X', score: '99.16%' },
    { label: 'Higher Secondary', milestone: 'Class XII', score: '98.5%' },
    { label: 'B.Tech in CSE', milestone: 'Amrita Vishwa Vidyapeetham', score: 'CGPA 8.13' },
  ];

  return (
    <>
      <SectionHeading
        kicker="Educational Progression"
        title="My Academic Journey"
        aside={<p className="max-w-xs text-sm text-mist">Three defining milestones: Class X, Class XII, and B.Tech CSE at Amrita Vishwa Vidyapeetham.</p>}
      />

      {/* Visually connected timeline tracker */}
      <div className="gutter mb-8">
        <div className="relative rounded-2xl bg-ink-2/70 p-6 ring-1 ring-white/10">
          <div className="hidden sm:block absolute left-12 right-12 top-11 h-0.5 bg-gradient-to-r from-purple-500/40 via-sky-500/40 to-crimson/50" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
            {timelineSteps.map((step, i) => (
              <div key={step.milestone} className="flex sm:flex-col items-center sm:text-center gap-4 sm:gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink border-2 border-white/30 text-xs font-bold text-bone">
                  0{i + 1}
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-crimson-2">{step.label}</p>
                  <p className="text-sm font-semibold text-bone">{step.milestone}</p>
                  <p className="text-xs font-bold text-mist mt-0.5">{step.score}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Chronological Milestone Cards */}
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-6 overflow-x-auto py-4 md:grid md:grid-cols-3 md:overflow-visible">
          {season.episodes.map((milestone, i) => (
            <EpisodeCard key={milestone.code} episode={milestone} index={i} />
          ))}
        </div>
        <div className="md:hidden">
          <RailButtons rail={rail} />
        </div>
      </div>
    </>
  );
}
