import { longFormVideos, type CreatorVideo } from '../data/creatorVideos';
import VideoCard from './VideoCard';
import { SectionHeading } from './fx';

interface LongFormSectionProps {
  onOpen: (video: CreatorVideo) => void;
}

export default function LongFormSection({ onOpen }: LongFormSectionProps) {
  return (
    <>
      <SectionHeading
        kicker="Extended Productions"
        title="Long-Format Videos"
        aside={<p className="max-w-xs text-sm text-mist">Structured YouTube and presentation edits featuring chapter pacing and normalized audio.</p>}
      />

      <div className="gutter grid gap-6 md:grid-cols-3">
        {longFormVideos.map((video, i) => (
          <VideoCard key={video.id} video={video} onOpen={onOpen} index={i} />
        ))}
      </div>
    </>
  );
}

