import ProfileReveal from './ProfileReveal';
import { type ProfileId } from '../data/portfolio';

export interface HeroProps {
  onPlay: () => void;
  onResume: () => void;
  profileId: ProfileId;
}

/**
 * Hero Component powering the Cinematic Profile Reveal
 * Delegates to reusable ProfileReveal component.
 */
export default function Hero({ onPlay, onResume, profileId }: HeroProps) {
  return <ProfileReveal profileId={profileId} onPlay={onPlay} onResume={onResume} />;
}
