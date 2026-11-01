import type { ReactNode } from 'react';
import type { Project, ProjectPalette } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({
  palette,
  children,
  className = '',
}: {
  palette: ProjectPalette;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.accent}33 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Project, built from the project's own architecture. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      {project.image ? (
        <img src={project.image} alt={project.title} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={a} stopOpacity="0.55" />
              <stop offset="100%" stopColor={a} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />

          {/* Project 1: Campus Knowledge Engine (Graph & Document Knowledge) */}
          {project.id === 'campus-knowledge-engine' && (
            <g fill="none" stroke={a}>
              <circle cx="280" cy="80" r="14" strokeWidth="2.5" fill={a} fillOpacity="0.2" />
              <circle cx="220" cy="150" r="12" strokeWidth="2" fill={a} fillOpacity="0.15" />
              <circle cx="340" cy="140" r="16" strokeWidth="2.5" fill={a} fillOpacity="0.25" />
              <circle cx="250" cy="220" r="10" strokeWidth="2" />
              <circle cx="320" cy="220" r="12" strokeWidth="2" fill={a} fillOpacity="0.15" />
              <line x1="280" y1="80" x2="220" y2="150" strokeWidth="2" strokeOpacity="0.7" />
              <line x1="280" y1="80" x2="340" y2="140" strokeWidth="2.5" strokeOpacity="0.8" />
              <line x1="220" y1="150" x2="250" y2="220" strokeWidth="1.8" strokeOpacity="0.6" />
              <line x1="340" y1="140" x2="320" y2="220" strokeWidth="2" strokeOpacity="0.7" />
              <line x1="220" y1="150" x2="340" y2="140" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.5" />
              <line x1="250" y1="220" x2="320" y2="220" strokeWidth="1.8" strokeOpacity="0.6" />
            </g>
          )}

          {/* Project 2: Smart Cafeteria System (Queues, Tokens & WebSockets) */}
          {project.id === 'smart-cafeteria-system' && (
            <g fill="none" stroke={a}>
              <rect x="200" y="56" width="150" height="94" rx="12" strokeWidth="2" strokeOpacity="0.85" />
              <rect x="214" y="72" width="28" height="20" rx="4" strokeOpacity="0.7" />
              <line x1="214" x2="330" y1="124" y2="124" strokeWidth="3" strokeOpacity="0.4" strokeDasharray="18 8" />
              <g transform="translate(176 196)" fontFamily="Inter" fontSize="10" fill={a} stroke="none" letterSpacing="2">
                <circle cx="16" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" />
                <path d="M34 16 h46" stroke={a} strokeWidth="2" />
                <circle cx="96" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.8" />
                <path d="M112 8 l38 -22 M112 24 l38 22" stroke={a} strokeWidth="2" strokeOpacity="0.6" />
                <circle cx="166" cy="-18" r="10" fill={a} fillOpacity="0.8" />
                <circle cx="166" cy="50" r="10" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.5" />
              </g>
            </g>
          )}

          {/* Project 3: AI Document Reader (Semantic Document Retrieval) */}
          {project.id === 'ai-document-reader' && (
            <g fill="none" stroke={a} transform="translate(220 50)">
              <rect x="0" y="0" width="130" height="170" rx="8" strokeWidth="2" strokeOpacity="0.8" fill={a} fillOpacity="0.08" />
              <path d="M 85 0 L 130 45 L 85 45 Z" fill={a} fillOpacity="0.3" stroke={a} strokeWidth="1.5" />
              <line x1="20" y1="50" x2="70" y2="50" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.7" />
              <line x1="20" y1="75" x2="110" y2="75" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.5" />
              <line x1="20" y1="95" x2="110" y2="95" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.5" />
              <line x1="20" y1="115" x2="90" y2="115" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.5" />
              <circle cx="100" cy="145" r="16" strokeWidth="2" fill="#07070a" />
              <path d="M 94 145 L 98 149 L 107 140" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}

          {/* Project 4: Social Media Platform (Social Graph & Realtime Network) */}
          {project.id === 'social-media-platform' && (
            <g fill="none" stroke={a} transform="translate(190 60)">
              <circle cx="90" cy="70" r="28" strokeWidth="2" strokeOpacity="0.9" fill={a} fillOpacity="0.2" />
              <circle cx="90" cy="70" r="12" fill={a} />
              <circle cx="20" cy="30" r="14" strokeWidth="1.8" strokeOpacity="0.7" />
              <circle cx="160" cy="30" r="14" strokeWidth="1.8" strokeOpacity="0.7" />
              <circle cx="30" cy="120" r="12" strokeWidth="1.8" strokeOpacity="0.7" />
              <circle cx="150" cy="120" r="12" strokeWidth="1.8" strokeOpacity="0.7" />
              <line x1="90" y1="70" x2="20" y2="30" strokeWidth="2" strokeOpacity="0.6" />
              <line x1="90" y1="70" x2="160" y2="30" strokeWidth="2" strokeOpacity="0.6" />
              <line x1="90" y1="70" x2="30" y2="120" strokeWidth="2" strokeOpacity="0.6" />
              <line x1="90" y1="70" x2="150" y2="120" strokeWidth="2" strokeOpacity="0.6" />
            </g>
          )}

          {/* Project 5: E-commerce Search & Recommendation Engine (Search & Catalog) */}
          {project.id === 'ecommerce-search-recommendation' && (
            <g fill="none" stroke={a} transform="translate(200 60)">
              <rect x="10" y="20" width="160" height="40" rx="20" strokeWidth="2" strokeOpacity="0.8" fill={a} fillOpacity="0.1" />
              <circle cx="35" cy="40" r="8" strokeWidth="2" />
              <line x1="41" y1="46" x2="48" y2="53" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="58" y1="40" x2="120" y2="40" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.6" />
              <rect x="20" y="80" width="65" height="75" rx="8" strokeWidth="1.5" strokeOpacity="0.7" fill={a} fillOpacity="0.08" />
              <rect x="95" y="80" width="65" height="75" rx="8" strokeWidth="1.5" strokeOpacity="0.7" fill={a} fillOpacity="0.08" />
              <line x1="30" y1="130" x2="75" y2="130" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5" />
              <line x1="105" y1="130" x2="150" y2="130" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5" />
            </g>
          )}
        </svg>
      )}
    </PosterBackdrop>
  );
}

/** Primary creative identity branding mark used across nav, header, and footer. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="font-display text-lg tracking-wider text-bone sm:text-xl">
        SAI CHARAN
      </span>
      <span className="h-3 w-px bg-white/20" />
      <span className="font-sans text-[0.62em] font-bold tracking-[0.24em] text-crimson-2">
        BUILD. CREATE. EDIT.
      </span>
    </span>
  );
}

