import { longFormVideos, shortFormVideos, type CreatorVideo } from '../data/creatorVideos';
import CreatorHero from './CreatorHero';
import VideoCard from './VideoCard';
import ThumbnailGallery from './ThumbnailGallery';

interface VideoPortfolioProps {
  onOpen: (video: CreatorVideo) => void;
}

/**
 * Creator Profile Main Portfolio
 * Strict Layout Order:
 * 1. Creator Introduction
 * 2. Creator Photograph
 * 3. Long-Form Video Editing
 * 4. Short-Form Video Editing
 * 5. YouTube Thumbnail Design
 * (Followed by 6. Video Editing Skills in Scene flow)
 */
export default function VideoPortfolio({ onOpen }: VideoPortfolioProps) {
  return (
    <div className="space-y-20 sm:space-y-28">
      {/* 1. CREATOR INTRODUCTION & 2. CREATOR PHOTOGRAPH */}
      <CreatorHero />

      {/* 3. LONG-FORM VIDEO EDITING */}
      <section id="long-form-editing" className="relative">
        <div className="gutter mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">Extended Productions</p>
            <h3 className="font-display text-3xl tracking-wide text-bone sm:text-4xl">Long-Form Video Editing</h3>
          </div>
          <p className="text-xs text-smoke">Structured YouTube and presentation edits featuring chapter pacing and normalized audio</p>
        </div>

        <div className="gutter grid gap-6 md:grid-cols-3">
          {longFormVideos.map((video, i) => (
            <VideoCard key={video.id} video={video} onOpen={onOpen} index={i} />
          ))}
        </div>
      </section>

      {/* 4. SHORT-FORM VIDEO EDITING */}
      <section id="short-form-editing" className="relative">
        <div className="gutter mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-purple-400">High-Retention Content</p>
            <h3 className="font-display text-3xl tracking-wide text-bone sm:text-4xl">Short-Form Video Editing</h3>
          </div>
          <p className="text-xs text-smoke">Vertical 9:16 Instagram Reels edited with dynamic captions and audio beat-sync</p>
        </div>

        <div className="gutter grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {shortFormVideos.map((reel, i) => (
            <VideoCard key={reel.id} video={reel} onOpen={onOpen} index={i} />
          ))}
        </div>
      </section>

      {/* 5. YOUTUBE THUMBNAIL DESIGN */}
      <section id="thumbnail-design">
        <ThumbnailGallery />
      </section>
    </div>
  );
}
