import type { ReactNode } from 'react';
import type { SectionId } from '../data/portfolio';

export default function Scene({ id, className = '', children }: { id: SectionId; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${className}`}>
      {children}
    </section>
  );
}

