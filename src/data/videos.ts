export interface VideoSurprise {
  id: number;
  iconType: 'ticket' | 'clapper' | 'tv' | 'reel' | 'popcorn';
  iconEmoji: string;
  title: string;
  subtitle: string;
  caption: string;
  videoSrc: string; // URL or local path under /videos/video1.mp4
  placeholderThumbnail?: string;
}

export const VIDEOS_DATA: VideoSurprise[] = [
  {
    id: 1,
    iconType: 'ticket',
    iconEmoji: '🎟️',
    title: 'Reel 01: The Sweetest Smile',
    subtitle: 'Golden Ticket Moment',
    caption: 'This reel reminded me of the way your eyes light up when you are genuinely happy.',
    videoSrc: '/videos/reel1.mp4',
  },
  {
    id: 2,
    iconType: 'clapper',
    iconEmoji: '🎬',
    title: 'Reel 02: Our Dynamic',
    subtitle: 'Director\'s Cut',
    caption: 'If someone asked what you and I are like when we are together, this is literally it!',
    videoSrc: '/videos/reel2.mp4',
  },
  {
    id: 3,
    iconType: 'tv',
    iconEmoji: '📺',
    title: 'Reel 03: Late Night Thoughts',
    subtitle: 'Vintage Broadcast',
    caption: 'Every time I watch this, my heart feels full and warm. You mean the world to me.',
    videoSrc: '/videos/reel3.mp4',
  },
  {
    id: 4,
    iconType: 'reel',
    iconEmoji: '🎞️',
    title: 'Reel 04: Pure Comfort',
    subtitle: 'Special Reel',
    caption: 'A little reminder that wherever you go, I am always cheering for you.',
    videoSrc: '/videos/reel4.mp4',
  },
  {
    id: 5,
    iconType: 'popcorn',
    iconEmoji: '🍿',
    title: 'Reel 05: To Our Future',
    subtitle: 'The Grand Finale',
    caption: 'To many more birthdays, silly laughs, adventures, and endless memories ahead!',
    videoSrc: '/videos/reel5.mp4',
  },
];
