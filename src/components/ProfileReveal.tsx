import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { profile, projects, videoProjects, type ProfileId } from '../data/portfolio';
import { useDesktop, useFinePointer, useReducedMotionPref } from '../hooks/useMedia';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

export type RevealPhase = 'phase1' | 'phase2' | 'phase3' | 'settled';

interface ProfileRevealProps {
  profileId: ProfileId;
  onPlay: () => void;
  onResume: () => void;
}

/**
 * Reusable Cinematic Profile Reveal Component
 * Sequence:
 * Phase 1: Profile-Specific Transition (Me / Software / Creator)
 * Phase 2: Centered Portrait Reveal (with subtle red rim light & scale-up)
 * Phase 3: Portrait moves to the RIGHT + Text cascades from far LEFT
 * Phase 5: Final Settled Hero Composition
 */
export default function ProfileReveal({ profileId, onPlay, onResume }: ProfileRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const isDesktop = useDesktop();
  const reduced = useReducedMotionPref();
  const { scrollTo } = useSmoothScroll();

  const [phase, setPhase] = useState<RevealPhase>(reduced ? 'settled' : 'phase1');

  // Parallax & Scroll transforms
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imgScrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const blackout = useTransform(scrollYProgress, [0.35, 1], [0, 1]);

  // Pointer Parallax (active when settled on desktop)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const imgRotY = useTransform(px, [-1, 1], [-4, 4]);
  const imgRotX = useTransform(py, [-1, 1], [3, -3]);
  const imgShiftX = useTransform(px, [-1, 1], [-10, 10]);
  const chipX = useTransform(px, [-1, 1], [18, -18]);
  const chipY = useTransform(py, [-1, 1], [12, -12]);
  const glowX = useTransform(px, [-1, 1], ['-6%', '6%']);

  // Skip handler
  const handleSkip = useCallback(() => {
    setPhase('settled');
  }, []);

  // Sequence state machine orchestrator
  useEffect(() => {
    if (reduced) {
      setPhase('settled');
      return;
    }

    setPhase('phase1');

    // Phase 1 -> Phase 2 (Center Portrait Reveal after ~1.6s)
    const t1 = window.setTimeout(() => {
      setPhase('phase2');
    }, 1600);

    // Phase 2 -> Phase 3 (Portrait moves right + Text enters far left after ~0.8s, total 2400ms)
    const t2 = window.setTimeout(() => {
      setPhase('phase3');
    }, 2400);

    // Phase 3 -> Settled (Final Hero Interactive after ~1.1s, total 3500ms)
    const t3 = window.setTimeout(() => {
      setPhase('settled');
    }, 3500);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [profileId, reduced]);

  // Floating UI badges for settled state
  const floating =
    profileId === 'software'
      ? [
          { text: 'BACKEND & APIS', sub: 'FastAPI & Python', pos: 'left-[2%] top-[30%]', depth: 1 },
          { text: 'FRONTEND REACT', sub: 'Modern Web UI', pos: 'right-[0%] top-[18%]', depth: -1 },
          { text: 'FASTAPI × POSTGRESQL', sub: 'Primary Stack', pos: 'right-[4%] bottom-[24%]', depth: 0.6 },
        ]
      : profileId === 'creator'
        ? [
            { text: 'DAVINCI RESOLVE', sub: 'Post-Production', pos: 'left-[2%] top-[30%]', depth: 1 },
            { text: 'PACING & SOUND', sub: 'Audio Beat-Sync', pos: 'right-[0%] top-[18%]', depth: -1 },
            { text: 'HIGH-RETENTION CUTS', sub: 'Shorts & Reels', pos: 'right-[4%] bottom-[24%]', depth: 0.6 },
          ]
        : [
            { text: 'SOFTWARE ENGINEER', sub: 'Full-Stack & AI', pos: 'left-[2%] top-[30%]', depth: 1 },
            { text: 'VIDEO EDITOR', sub: 'Shorts · Reels · YouTube', pos: 'right-[0%] top-[18%]', depth: -1 },
            { text: 'SOFTWARE DEVELOPMENT × VIDEO EDITING', sub: 'Dual Discipline', pos: 'right-[4%] bottom-[24%]', depth: 0.6 },
          ];

  // Profile-specific Text & Hierarchy
  const headline =
    profileId === 'software'
      ? 'SOFTWARE ENGINEERING'
      : profileId === 'creator'
        ? 'CREATIVE VIDEO EDITOR'
        : 'SAI CHARAN BODDETI';

  const subtitle =
    profileId === 'software'
      ? 'Building digital experiences.'
      : profileId === 'creator'
        ? 'Visual storytelling through editing.'
        : 'Software Engineer | Video Editor';

  const introText =
    profileId === 'software'
      ? 'Designing high-throughput asynchronous backend APIs with Python and FastAPI, reactive frontend interfaces in React.js, and intelligent RAG architectures.'
      : profileId === 'creator'
        ? 'Turning raw footage into engaging visual stories through thoughtful editing, creative transitions and compelling storytelling.'
        : 'A Computer Science student at Amrita Vishwa Vidyapeetham with an 8.13 CGPA, building full-stack web applications, scalable backends, and high-retention video content.';

  const metaChips =
    profileId === 'software'
      ? ['Full-Stack & Systems', `${projects.length} Productions`, 'FastAPI & React']
      : profileId === 'creator'
        ? ['Post-Production', `${videoProjects.length} Video Cuts`, 'Shorts, Reels & YouTube']
        : [
            'Amrita Vishwa Vidyapeetham',
            'B.Tech in Computer Science & Engineering',
            `${projects.length} Software Projects`,
            `${videoProjects.length} Video Productions`,
          ];

  // Motion coordinates for portrait:
  // Phase 1/Phase 2: Exact horizontal center (x = 0)
  // Phase 3/Settled:
  //   Desktop: Slides smoothly to the right (x = 25vw)
  //   Mobile: Stays centered horizontally above text (x = 0)
  const targetX = phase === 'phase1' || phase === 'phase2' ? 0 : isDesktop ? '25vw' : 0;
  const isSettled = phase === 'settled';

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      onPointerMove={(e) => {
        if (!fine || !isSettled) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      {/* Atmosphere & Lighting */}
      <motion.div aria-hidden className="absolute inset-0" style={{ x: isSettled ? glowX : 0 }}>
        <div
          className={`absolute right-[-10%] top-[-10%] h-[90vh] w-[80vw] rounded-full blur-2xl lg:right-[-4%] lg:w-[60vw] ${
            profileId === 'software'
              ? 'bg-[radial-gradient(closest-side,rgba(37,99,235,0.32),rgba(37,99,235,0.06)_55%,transparent)]'
              : 'bg-[radial-gradient(closest-side,rgba(229,19,43,0.38),rgba(229,19,43,0.08)_55%,transparent)]'
          }`}
        />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.25),transparent)] blur-2xl" />
      </motion.div>

      <Particles className="z-[1]" />
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[40%] top-[22%] w-[50vw]" style={{ animationDelay: '1.2s' }} />
        <span className="light-streak left-[30%] top-[64%] w-[40vw]" style={{ animationDelay: '3.6s' }} />
        <span className="light-streak left-[55%] top-[44%] w-[30vw]" style={{ animationDelay: '5.2s' }} />
      </div>

      {/* PHASE 1 OVERLAY: Profile-Specific Transition */}
      <AnimatePresence>
        {phase === 'phase1' && (
          <motion.div
            key="phase1-overlay"
            className="fixed inset-0 z-[150] flex flex-col items-center justify-center overflow-hidden bg-[#07070a]/95 px-4 backdrop-blur-md"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: EASE } }}
          >
            {/* Skip Button */}
            <button
              type="button"
              onClick={handleSkip}
              className="absolute right-6 top-6 z-30 rounded-full border border-white/20 bg-black/40 px-3.5 py-1 text-[11px] font-semibold tracking-widest text-mist hover:border-white/50 hover:text-bone transition"
            >
              SKIP ⏭
            </button>

            {profileId === 'software' ? (
              <SoftwareEnvironment />
            ) : profileId === 'creator' ? (
              <CreatorEnvironment />
            ) : (
              <MeEnvironment />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* PORTRAIT CONTAINER: Center Reveal (Phase 2) -> Glide Right (Phase 3) -> Settled (Phase 5) */}
      <motion.div
        className="absolute inset-x-0 bottom-0 top-12 z-[2] flex h-[62svh] items-end justify-center sm:h-[68svh] lg:top-14 lg:h-auto lg:bottom-0 pointer-events-none"
        style={{ y: imgY, scale: imgScrollScale, opacity: fade }}
      >
        <motion.div
          className="relative h-full w-full max-w-sm sm:max-w-md lg:h-[86vh] lg:max-w-[44vw] xl:max-w-[40vw]"
          animate={{
            x: targetX,
            scale: phase === 'phase2' ? [0.88, 1] : phase === 'phase3' ? [1, 1.04, 1] : 1,
            opacity: phase === 'phase1' ? 0 : 1,
          }}
          transition={{
            x: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: phase === 'phase2' ? 0.8 : 1.15, ease: [0.16, 1, 0.3, 1] },
            opacity: { duration: 0.5 },
          }}
        >
          <motion.div
            className="relative h-full w-full flex items-end justify-center"
            style={isSettled ? { rotateY: imgRotY, rotateX: imgRotX, x: imgShiftX, transformPerspective: 1200 } : {}}
          >
            {/* Subtle Red Rim Light Behind Portrait */}
            <div
              aria-hidden
              className="absolute bottom-[8%] left-1/2 h-[78%] w-[78%] -translate-x-1/2 rounded-full border border-crimson-2/30 shadow-[0_0_120px_rgba(229,19,43,0.45),inset_0_0_80px_rgba(229,19,43,0.2)] transition-opacity duration-700"
            />

            {/* Profile Photograph / Portrait Asset */}
            <img
              src={profileId === 'creator' ? '/images/creator-transparent.webp' : profile.portrait.src}
              srcSet={profileId === 'creator' ? undefined : profile.portrait.srcSet}
              sizes="(max-width: 1024px) 100vw, 44vw"
              alt={profileId === 'creator' ? 'Sai Charan Boddeti — Creative Video Editor' : profile.portrait.alt}
              className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)] [mask-image:linear-gradient(to_bottom,black_62%,transparent_97%)]"
            />

            {/* Rim light shimmer */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_30%,rgba(255,61,90,0.18),transparent_70%)] mix-blend-screen"
            />

            {/* Floating UI Badges — Fade in upon settling */}
            {isSettled &&
              floating.map((f, i) => (
                <FloatChip key={f.text} {...f} index={i} mx={chipX} my={chipY} />
              ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Readability Gradients */}
      <div aria-hidden className="absolute inset-x-0 top-[40svh] z-[3] h-[36svh] bg-gradient-to-b from-transparent via-ink/70 to-ink lg:hidden" />
      <div aria-hidden className="absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,rgba(7,7,10,0.7)_32%,transparent_58%)] lg:block" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-[3] h-48 bg-gradient-to-t from-ink to-transparent" />

      {/* PHASE 4: Profile-Specific Text Cascading in from Far LEFT */}
      <motion.div
        className="gutter relative z-[4] flex min-h-[100svh] flex-col justify-end pb-16 pt-[52svh] sm:pb-20 lg:max-w-[52vw] lg:justify-center lg:pb-0 lg:pt-24"
        style={{ y: textY, opacity: fade }}
        variants={{
          hidden: { x: '-100vw', opacity: 0 },
          show: {
            x: 0,
            opacity: 1,
            transition: {
              duration: 1.15,
              ease: [0.22, 1, 0.36, 1],
              staggerChildren: 0.09,
              delayChildren: 0.12,
            },
          },
        }}
        initial="hidden"
        animate={phase === 'phase1' || phase === 'phase2' ? 'hidden' : 'show'}
      >
        {/* Kicker / Monogram */}
        <motion.div
          variants={{
            hidden: { x: -60, opacity: 0 },
            show: { x: 0, opacity: 1, transition: { duration: 0.7, ease: EASE } },
          }}
          className="mb-3 text-lg"
        >
          <SeriesMark />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={{
            hidden: { x: -60, opacity: 0 },
            show: { x: 0, opacity: 1, transition: { duration: 0.8, ease: EASE } },
          }}
          className="font-display leading-[0.82] tracking-[0.02em] text-bone"
          style={{ fontSize: 'clamp(3.4rem, 9.5vw, 8.5rem)' }}
        >
          <span className="shimmer-text">{headline}</span>
        </motion.h1>

        {/* Profile Subtitle */}
        <motion.p
          variants={{
            hidden: { x: -50, opacity: 0 },
            show: { x: 0, opacity: 1, transition: { duration: 0.7, ease: EASE } },
          }}
          className="mt-2 font-sans text-sm font-bold tracking-[0.35em] text-crimson-2 uppercase sm:text-base"
        >
          {subtitle}
        </motion.p>

        {/* Meta Chips */}
        <motion.div
          variants={{
            hidden: { x: -40, opacity: 0 },
            show: { x: 0, opacity: 1, transition: { duration: 0.6, ease: EASE } },
          }}
          className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-mist"
        >
          <span className="rounded border border-white/25 px-2 py-0.5 text-[10px] font-bold tracking-wider text-bone">
            {profileId === 'software' ? 'ENGINEERING' : profileId === 'creator' ? 'PRODUCTION' : 'OVERVIEW'}
          </span>
          {metaChips.map((m, i) => (
            <span key={m} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-smoke" />}
              {m}
            </span>
          ))}
        </motion.div>

        {/* Short Profile Introduction */}
        <motion.p
          variants={{
            hidden: { x: -40, opacity: 0 },
            show: { x: 0, opacity: 1, transition: { duration: 0.7, ease: EASE } },
          }}
          className="mt-4 max-w-xl text-[15px] leading-relaxed text-bone/85 sm:text-base"
        >
          {introText}
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          variants={{
            hidden: { x: -30, opacity: 0 },
            show: { x: 0, opacity: 1, transition: { duration: 0.7, ease: EASE } },
          }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onPlay}
              className="flex min-h-12 items-center gap-3 rounded-md bg-bone px-6 py-3 text-[15px] font-bold text-ink transition hover:bg-white sm:px-8 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              <span className="text-lg">▶</span> Play Intro
            </button>
          </Magnetic>

          {profileId === 'software' ? (
            <>
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollTo('#originals')}
                  className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8"
                >
                  <span className="text-xl leading-none">＋</span> Software Projects
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollTo('#credentials')}
                  className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8"
                >
                  <span className="text-lg">★</span> Credentials
                </button>
              </Magnetic>
            </>
          ) : profileId === 'creator' ? (
            <>
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollTo('#longform')}
                  className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8"
                >
                  <span className="text-xl leading-none">▶</span> Long Videos
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollTo('#shortform')}
                  className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8"
                >
                  <span>▶</span> Short Videos
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollTo('#thumbnails')}
                  className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8"
                >
                  <span>🖼</span> Thumbnails
                </button>
              </Magnetic>
            </>
          ) : (
            <>
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollTo('#originals')}
                  className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8"
                >
                  <span className="text-xl leading-none">＋</span> My Work
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  onClick={onResume}
                  className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8"
                >
                  <span className="text-lg">⤓</span> Resume
                </button>
              </Magnetic>
              <button
                type="button"
                onClick={() => scrollTo('#about')}
                aria-label="More info"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-lg text-bone transition hover:border-bone hover:bg-white/10"
              >
                ⓘ
              </button>
            </>
          )}
        </motion.div>
      </motion.div>

      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[5] bg-ink" style={{ opacity: blackout }} />
    </section>
  );
}

// ---------------------------------------------------------------------------
// Phase 1 Transition Environments
// ---------------------------------------------------------------------------

/** ME PROFILE: Cinematic Personal & Identity Reveal */
function MeEnvironment() {
  const pills = ['Software Engineer', 'Video Editor', 'Full-Stack & AI', 'Amrita B.Tech CSE'];

  return (
    <div className="relative z-10 flex flex-col items-center text-center max-w-xl w-full">
      <motion.div
        className="relative mb-6 w-full max-w-md rounded-2xl bg-black/85 p-6 ring-1 ring-crimson/40 shadow-[0_0_80px_rgba(229,19,43,0.35)] backdrop-blur-xl overflow-hidden"
        initial={{ scale: 0.85, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div aria-hidden className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-crimson/25 blur-2xl animate-pulse" />
        <div aria-hidden className="absolute -left-12 -bottom-12 h-36 w-36 rounded-full bg-[#ff3d5a]/20 blur-2xl" />

        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-crimson-2 animate-ping" />
            <span className="text-[10px] font-mono tracking-widest text-crimson-2 font-bold">CINEMATIC REVEAL</span>
          </div>
          <span className="text-[10px] font-mono text-mist">SERIES S01 · PREMIERE</span>
        </div>

        {/* Monogram & Mark */}
        <div className="my-3 flex flex-col items-center">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-crimson/40 via-black to-ink-2 p-1 ring-1 ring-white/20 shadow-[0_0_35px_rgba(229,19,43,0.5)]">
            <span className="font-display text-2xl tracking-widest text-bone">SCB</span>
          </div>
          <p className="mt-3 text-xs font-semibold tracking-[0.3em] uppercase text-crimson-2">BODDETI PREM SAI CHARAN</p>
          <p className="text-[11px] font-mono text-mist mt-1">Dual Discipline — Engineering &amp; Visual Storytelling</p>
        </div>
      </motion.div>

      {/* Floating Badges */}
      <motion.div
        className="flex flex-wrap justify-center gap-2 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        {pills.map((pill) => (
          <span
            key={pill}
            className="rounded-full bg-crimson/15 px-3 py-1 text-[11px] font-medium text-bone ring-1 ring-crimson/35 backdrop-blur"
          >
            {pill}
          </span>
        ))}
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
      >
        <h2 className="font-display text-4xl tracking-wider text-bone sm:text-5xl">SAI CHARAN BODDETI</h2>
        <p className="mt-1 font-sans text-xs font-bold tracking-[0.4em] text-crimson-2 uppercase sm:text-sm">
          BUILD. CREATE. EDIT.
        </p>
      </motion.div>
    </div>
  );
}

/** SOFTWARE PROFILE: Developer Workspace Reveal */
function SoftwareEnvironment() {
  const techPills = ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'ChromaDB', 'REST APIs'];

  return (
    <div className="relative z-10 flex flex-col items-center text-center max-w-xl w-full">
      <motion.div
        className="relative mb-6 w-full max-w-md rounded-2xl bg-black/85 p-5 ring-1 ring-blue-500/35 shadow-[0_0_70px_rgba(37,99,235,0.3)] backdrop-blur-xl"
        initial={{ scale: 0.85, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
          </div>
          <span className="text-[10px] font-mono tracking-wider text-mist">workspace: main.py — fastapi</span>
          <span className="text-[10px] font-mono text-blue-400">● LIVE</span>
        </div>

        {/* Code Snippet */}
        <div className="text-left font-mono text-[11px] leading-relaxed text-bone/90 space-y-1">
          <p className="text-blue-300">
            <span className="text-purple-400">from</span> fastapi <span className="text-purple-400">import</span> FastAPI
          </p>
          <p className="text-blue-300">
            <span className="text-purple-400">from</span> core.systems <span className="text-purple-400">import</span> KnowledgeEngine, SmartCafe
          </p>
          <p className="text-emerald-400 pt-1">
            app = FastAPI(title=<span className="text-amber-300">&quot;Sai Charan Engineering&quot;</span>)
          </p>
          <div className="pt-2 flex items-center gap-2 text-smoke text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span>Compiling production architectures... [OK]</span>
          </div>
        </div>
      </motion.div>

      {/* Floating Badges */}
      <motion.div
        className="flex flex-wrap justify-center gap-2 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        {techPills.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-blue-500/10 px-3 py-1 text-[11px] font-medium text-blue-300 ring-1 ring-blue-500/35 backdrop-blur"
          >
            {tech}
          </span>
        ))}
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
      >
        <h2 className="font-display text-4xl tracking-wider text-bone sm:text-5xl">SOFTWARE ENGINEERING</h2>
        <p className="mt-1 font-sans text-xs font-bold tracking-[0.4em] text-blue-400 uppercase sm:text-sm">
          BUILDING DIGITAL EXPERIENCES
        </p>
      </motion.div>
    </div>
  );
}

/** CREATOR PROFILE: Video Editing Studio Reveal */
function CreatorEnvironment() {
  const tools = ['DaVinci Resolve', 'CapCut', 'VN', 'Filmora'];

  return (
    <div className="relative z-10 flex flex-col items-center text-center max-w-xl w-full">
      <motion.div
        className="relative mb-6 w-full max-w-md rounded-2xl bg-black/85 p-5 ring-1 ring-purple-500/35 shadow-[0_0_70px_rgba(147,51,234,0.3)] backdrop-blur-xl"
        initial={{ scale: 0.85, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {/* Shutter Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-crimson animate-pulse" />
            <span className="text-[10px] font-mono tracking-wider text-crimson-2 font-bold">● REC</span>
          </div>
          <span className="text-[10px] font-mono text-mist">TC: 00:00:14:28 · 4K 60FPS</span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-mono text-purple-300">9:16 / 16:9</span>
        </div>

        {/* Viewfinder simulation */}
        <div className="relative aspect-video rounded-lg bg-neutral-900 overflow-hidden flex flex-col justify-end p-3 ring-1 ring-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.2),transparent_70%)]" />

          {/* Audio Waveforms */}
          <div className="relative z-10 flex items-end justify-center gap-1 h-10 mb-2">
            {[40, 75, 55, 90, 60, 100, 45, 80, 65, 95, 50, 70, 85, 40].map((h, i) => (
              <motion.span
                key={i}
                className="w-1 rounded-full bg-purple-400/80"
                style={{ height: `${h}%` }}
                animate={{ height: [`${h * 0.4}%`, `${h}%`, `${h * 0.6}%`] }}
                transition={{ duration: 0.8 + (i % 3) * 0.2, repeat: Infinity, repeatType: 'reverse' }}
              />
            ))}
          </div>

          {/* Timeline scrubbing */}
          <div className="relative z-10 space-y-1">
            <div className="h-2 rounded bg-purple-600/60 w-3/4 relative overflow-hidden">
              <motion.div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_white]"
                animate={{ left: ['0%', '100%'] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
              />
            </div>
            <div className="h-2 rounded bg-sky-600/50 w-full" />
          </div>
        </div>
      </motion.div>

      {/* Floating Badges */}
      <motion.div
        className="flex flex-wrap justify-center gap-2 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        {tools.map((tool) => (
          <span
            key={tool}
            className="rounded-full bg-purple-500/10 px-3 py-1 text-[11px] font-medium text-purple-300 ring-1 ring-purple-500/35 backdrop-blur"
          >
            {tool}
          </span>
        ))}
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
      >
        <h2 className="font-display text-4xl tracking-wider text-bone sm:text-5xl">VIDEO EDITING</h2>
        <p className="mt-1 font-sans text-xs font-bold tracking-[0.4em] text-purple-400 uppercase sm:text-sm">
          VISUAL STORYTELLING
        </p>
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Floating Glassmorphism Chip
// ---------------------------------------------------------------------------

type MV = ReturnType<typeof useTransform<number, number>>;

function FloatChip({
  text,
  sub,
  pos,
  depth,
  index,
  mx,
  my,
}: {
  text: string;
  sub: string;
  pos: string;
  depth: number;
  index: number;
  mx: MV;
  my: MV;
}) {
  const x = useTransform(mx, (n: number) => n * depth);
  const y = useTransform(my, (n: number) => n * depth);

  return (
    <motion.div
      className={`glass absolute hidden rounded-xl px-4 py-2.5 md:block pointer-events-auto ${pos}`}
      style={{ x, y }}
      initial={{ opacity: 0, filter: 'blur(6px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.8, delay: 0.2 + index * 0.15, ease: EASE }}
    >
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}>
        <p className="text-sm font-semibold tracking-wide text-bone">{text}</p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-mist">{sub}</p>
      </motion.div>
    </motion.div>
  );
}
