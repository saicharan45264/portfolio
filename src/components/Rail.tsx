import type { RefObject } from 'react';

export function RailButtons({ rail }: { rail: RefObject<HTMLDivElement | null> }) {
  const scroll = (direction: 'left' | 'right') => {
    if (!rail.current) return;
    const amount = rail.current.clientWidth * 0.75;
    rail.current.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <>
      <button
        type="button"
        aria-label="Scroll left"
        onClick={() => scroll('left')}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 hidden md:flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-bone backdrop-blur border border-white/10 opacity-0 group-hover/rail:opacity-100 transition hover:bg-black hover:border-white/30"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Scroll right"
        onClick={() => scroll('right')}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 hidden md:flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-bone backdrop-blur border border-white/10 opacity-0 group-hover/rail:opacity-100 transition hover:bg-black hover:border-white/30"
      >
        ›
      </button>
    </>
  );
}

