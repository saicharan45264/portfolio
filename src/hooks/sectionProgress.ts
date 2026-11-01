import { useEffect, useState } from 'react';
import type { SectionId } from '../data/portfolio';

export function useWatchProgress(): Record<SectionId, number> {
  const [progress, setProgress] = useState<Record<SectionId, number>>({
    about: 0,
    services: 0,
    journey: 0,
    originals: 0,
    longform: 0,
    shortform: 0,
    thumbnails: 0,
    skills: 0,
    moments: 0,
    credentials: 0,
    story: 0,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      const ids: SectionId[] = [
        'about',
        'services',
        'journey',
        'originals',
        'longform',
        'shortform',
        'thumbnails',
        'skills',
        'moments',
        'credentials',
        'story',
      ];
      const newProgress: Record<SectionId, number> = { ...progress };

      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const top = rect.top + scrollY;
        const height = rect.height;

        if (scrollY + windowHeight < top) {
          newProgress[id] = 0;
        } else if (scrollY > top + height) {
          newProgress[id] = 1;
        } else {
          const current = (scrollY + windowHeight - top) / (height + windowHeight * 0.5);
          newProgress[id] = Math.max(0, Math.min(1, current));
        }
      });

      setProgress(newProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return progress;
}

