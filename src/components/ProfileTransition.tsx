import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { type ProfileId } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE } from './fx';

interface ProfileTransitionProps {
  profileId: ProfileId;
  onComplete: () => void;
}

export default function ProfileTransition({ profileId, onComplete }: ProfileTransitionProps) {
  const reduced = useReducedMotionPref();

  useEffect(() => {
    if (reduced) {
      onComplete();
      return;
    }
    const timer = setTimeout(() => {
      onComplete();
    }, 1800);
    return () => clearTimeout(timer);
  }, [reduced, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[160] flex flex-col items-center justify-center overflow-hidden bg-[#07070a] px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(12px)' }}
      transition={{ duration: 0.45, ease: EASE }}
      role="status"
      aria-live="polite"
    >
      {/* Background Ambience */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            profileId === 'software'
              ? 'radial-gradient(circle at 50% 40%, rgba(37,99,235,0.18), transparent 70%)'
              : 'radial-gradient(circle at 50% 40%, rgba(147,51,234,0.18), transparent 70%)',
        }}
      />

      {/* Skip Button */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute right-6 top-6 z-20 rounded-full border border-white/20 px-3.5 py-1 text-[11px] font-semibold tracking-widest text-mist hover:border-white/50 hover:text-bone transition"
      >
        SKIP
      </button>

      {profileId === 'software' ? <SoftwareEnvironment /> : <CreatorEnvironment />}
    </motion.div>
  );
}

/** Developer Workspace Transition */
function SoftwareEnvironment() {
  const techPills = ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'ChromaDB', 'REST APIs'];

  return (
    <div className="relative z-10 flex flex-col items-center text-center max-w-xl w-full">
      {/* Stylized Developer Laptop / Workstation Container */}
      <motion.div
        className="relative mb-6 w-full max-w-md rounded-2xl bg-black/80 p-5 ring-1 ring-blue-500/30 shadow-[0_0_60px_rgba(37,99,235,0.25)] backdrop-blur-xl"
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

        {/* Code & Terminal Snippet */}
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

      {/* Floating Tech Badges */}
      <motion.div
        className="flex flex-wrap justify-center gap-2 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        {techPills.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-blue-500/10 px-3 py-1 text-[11px] font-medium text-blue-300 ring-1 ring-blue-500/30 backdrop-blur"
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

/** Video Editing Studio Transition */
function CreatorEnvironment() {
  const tools = ['DaVinci Resolve', 'CapCut', 'VN', 'Filmora'];

  return (
    <div className="relative z-10 flex flex-col items-center text-center max-w-xl w-full">
      {/* Video Viewfinder & Timeline Container */}
      <motion.div
        className="relative mb-6 w-full max-w-md rounded-2xl bg-black/80 p-5 ring-1 ring-purple-500/30 shadow-[0_0_60px_rgba(147,51,234,0.25)] backdrop-blur-xl"
        initial={{ scale: 0.85, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {/* Shutter / Frame Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-crimson animate-pulse" />
            <span className="text-[10px] font-mono tracking-wider text-crimson-2 font-bold">● REC</span>
          </div>
          <span className="text-[10px] font-mono text-mist">TC: 00:00:14:28 · 4K 60FPS</span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-mono text-purple-300">9:16 / 16:9</span>
        </div>

        {/* Video Canvas Simulation */}
        <div className="relative aspect-video rounded-lg bg-neutral-900 overflow-hidden flex flex-col justify-end p-3 ring-1 ring-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.2),transparent_70%)]" />

          {/* Sound Waveform Visualization */}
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

          {/* Simulated Multi-Track Timeline */}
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

      {/* Floating Tools Badges */}
      <motion.div
        className="flex flex-wrap justify-center gap-2 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        {tools.map((tool) => (
          <span
            key={tool}
            className="rounded-full bg-purple-500/10 px-3 py-1 text-[11px] font-medium text-purple-300 ring-1 ring-purple-500/30 backdrop-blur"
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
