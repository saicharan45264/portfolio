export interface CreatorVideo {
  id: string;
  title: string;
  description: string;
  category: 'long-form' | 'short-form';
  platform: 'youtube' | 'drive' | 'instagram';
  duration: string;
  thumbnail: string;
  videoUrl: string;
  embedUrl?: string;
  aspectRatio: '16:9' | '9:16';
  sourceType: 'youtube' | 'drive' | 'instagram';
}

export interface ThumbnailItem {
  id: string;
  title: string;
  src: string;
  aspectRatio: string;
}

export const creatorIntroduction = {
  heading: 'CREATIVE VIDEO EDITOR',
  supportingText:
    'Turning raw footage into engaging visual stories through thoughtful editing, creative transitions and compelling storytelling.',
  image: '/images/creator.jpeg',
};

export const longFormVideos: CreatorVideo[] = [
  {
    id: '1S6GA5NAEAc3hqCGVPg9i8gCG-pD359ur',
    title: 'Long-Form Video Edit 01',
    description: '5-minute long-form sequence featuring narrative pacing, sound design, and color grading.',
    category: 'long-form',
    platform: 'drive',
    sourceType: 'drive',
    duration: '5:00',
    thumbnail: '',
    videoUrl: 'https://drive.google.com/file/d/1S6GA5NAEAc3hqCGVPg9i8gCG-pD359ur/view?usp=share_link',
    embedUrl: 'https://drive.google.com/file/d/1S6GA5NAEAc3hqCGVPg9i8gCG-pD359ur/preview',
    aspectRatio: '16:9',
  },
  {
    id: 'FsY-9GNDeWE',
    title: 'Long-Form Video Edit 02',
    description: '11-minute structured YouTube video production with multi-camera cuts and audio synchronization.',
    category: 'long-form',
    platform: 'youtube',
    sourceType: 'youtube',
    duration: '11:00',
    thumbnail: 'https://img.youtube.com/vi/FsY-9GNDeWE/maxresdefault.jpg',
    videoUrl: 'https://youtu.be/FsY-9GNDeWE',
    embedUrl: 'https://www.youtube-nocookie.com/embed/FsY-9GNDeWE',
    aspectRatio: '16:9',
  },
  {
    id: 'FOqVzHNHsrE',
    title: 'Long-Form Video Edit 03',
    description: '8-minute comprehensive video edit featuring dynamic pacing, custom lower thirds, and audio mastering.',
    category: 'long-form',
    platform: 'youtube',
    sourceType: 'youtube',
    duration: '8:00',
    thumbnail: 'https://img.youtube.com/vi/FOqVzHNHsrE/maxresdefault.jpg',
    videoUrl: 'https://youtu.be/FOqVzHNHsrE',
    embedUrl: 'https://www.youtube-nocookie.com/embed/FOqVzHNHsrE',
    aspectRatio: '16:9',
  },
];

export const shortFormVideos: CreatorVideo[] = [
  {
    id: 'DDjxuZnzfIf',
    title: 'Short-Form Reel 01',
    description: 'High-retention 9:16 vertical edit with animated subtitles, kinetic cuts, and sound effects.',
    category: 'short-form',
    platform: 'instagram',
    sourceType: 'instagram',
    duration: '1:30',
    thumbnail: '',
    videoUrl: 'https://www.instagram.com/reel/DDjxuZnzfIf/',
    embedUrl: 'https://www.instagram.com/reel/DDjxuZnzfIf/embed',
    aspectRatio: '9:16',
  },
  {
    id: 'C81WtEwyGmo',
    title: 'Short-Form Reel 02',
    description: 'Dynamic Instagram reel featuring rhythmic punch-ins, audio beat-sync, and retention hooks.',
    category: 'short-form',
    platform: 'instagram',
    sourceType: 'instagram',
    duration: '1:30',
    thumbnail: '',
    videoUrl: 'https://www.instagram.com/reel/C81WtEwyGmo/',
    embedUrl: 'https://www.instagram.com/reel/C81WtEwyGmo/embed',
    aspectRatio: '9:16',
  },
  {
    id: 'CvwDik1AQ7e',
    title: 'Short-Form Reel 03',
    description: 'Extended vertical narrative edit with storytelling structure, color grade, and pacing control.',
    category: 'short-form',
    platform: 'instagram',
    sourceType: 'instagram',
    duration: '3:00',
    thumbnail: '',
    videoUrl: 'https://www.instagram.com/reel/CvwDik1AQ7e/',
    embedUrl: 'https://www.instagram.com/reel/CvwDik1AQ7e/embed',
    aspectRatio: '9:16',
  },
  {
    id: 'Cu4i7X1g2qF',
    title: 'Short-Form Reel 04',
    description: 'High-impact short-form cut with speed ramping, dynamic captions, and crisp audio mixing.',
    category: 'short-form',
    platform: 'instagram',
    sourceType: 'instagram',
    duration: '1:30',
    thumbnail: '',
    videoUrl: 'https://www.instagram.com/reel/Cu4i7X1g2qF/',
    embedUrl: 'https://www.instagram.com/reel/Cu4i7X1g2qF/embed',
    aspectRatio: '9:16',
  },
];

export const allCreatorVideos: CreatorVideo[] = [...longFormVideos, ...shortFormVideos];

export const thumbnailGallery: ThumbnailItem[] = [
  {
    id: 'thumb-1',
    title: 'YouTube Thumbnail Design 01',
    src: '/images/thumbnails/thumbnail-1.jpg',
    aspectRatio: '16:9',
  },
  {
    id: 'thumb-2',
    title: 'YouTube Thumbnail Design 02',
    src: '/images/thumbnails/thumbnail-2.jpg',
    aspectRatio: '16:9',
  },
];

