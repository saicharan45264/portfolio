import { shortFormVideos, type CreatorVideo } from '../data/creatorVideos';
import VideoCard from './VideoCard';
import { SectionHeading } from './fx';

interface ShortFormSectionProps {
  onOpen: (video: CreatorVideo) => void;
}

export default function ShortFormSection({ onOpen }: ShortFormSectionProps) {
  return (
    <>
      <SectionHeading
        kicker="High-Retention Content"
        title="Short-Format Videos"
        aside={<p className="max-w-xs text-sm text-mist">Vertical 9:16 Instagram Reels edited with dynamic captions and audio beat-sync.</p>}
      />

      <div className="gutter grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shortFormVideos.map((reel, i) => (
          <VideoCard key={reel.id} video={reel} onOpen={onOpen} index={i} />
        ))}
      </div>
    </>
  );
}

