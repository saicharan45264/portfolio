import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useFinePointer } from '../hooks/useMedia';

export default function CustomCursor() {
  const fine = useFinePointer();
  const [cursorState, setCursorState] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!fine) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        setCursorState(cursorTarget.getAttribute('data-cursor'));
      } else if (target?.closest('button, a, input, [role="button"]')) {
        setCursorState('pointer');
      } else {
        setCursorState(null);
      }
    };

    const handleMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [fine, visible, mouseX, mouseY]);

  if (!fine || !visible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[200] -translate-x-1/2 -translate-y-1/2"
      style={{ x: cursorX, y: cursorY }}
    >
      {cursorState === 'play' && (
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-crimson font-sans text-xs font-bold text-white shadow-[0_0_30px_rgba(229,19,43,0.7)]">
          ▶
        </div>
      )}
      {cursorState === 'view' && (
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-bone font-sans text-[10px] font-bold uppercase tracking-wider text-ink shadow-[0_0_20px_rgba(255,255,255,0.4)]">
          VIEW
        </div>
      )}
      {cursorState === 'close' && (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 font-sans text-sm font-bold text-white backdrop-blur">
          ✕
        </div>
      )}
      {cursorState === 'link' && (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink text-xs font-bold">
          ↗
        </div>
      )}
      {cursorState === 'drag' && (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-bone text-[9px] font-bold uppercase tracking-wider text-ink shadow-lg">
          DRAG
        </div>
      )}
      {!['play', 'view', 'close', 'link', 'drag'].includes(cursorState ?? '') && (
        <div
          className={`rounded-full bg-bone transition-all duration-200 ${
            cursorState === 'pointer' ? 'h-7 w-7 opacity-30 ring-1 ring-white' : 'h-3 w-3 opacity-60'
          }`}
        />
      )}
    </motion.div>
  );
}

