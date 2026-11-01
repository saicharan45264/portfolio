import { useEffect, useState } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);

  return matches;
}

export function useFinePointer(): boolean {
  return useMediaQuery('(pointer: fine)');
}

export function useDesktop(): boolean {
  return useMediaQuery('(min-width: 1024px)');
}

export function useReducedMotionPref(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

