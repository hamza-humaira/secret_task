export interface VideoSurprise {
  id: number;
  tapeCode: string;
  tapeColor: string;
  labelColor: string;
  title: string;
  subtitle: string;
  caption: string;
  videoSrc: string; // Place your mp4 reels in public/videos/reel1.mp4 .. reel5.mp4
}

export const VIDEOS_DATA: VideoSurprise[] = [
  {
    id: 1,
    tapeCode: 'SIDE A • 01',
    tapeColor: '#F9A8C9',
    labelColor: '#FBF5E6',
    title: 'Tape 01: I love you Baby.',
    subtitle: 'Reel #1',
    caption: 'This reel sparkled the aggresive love in me for you.',
    videoSrc: '/videos/1.mp4',
  },
  {
    id: 2,
    tapeCode: 'SIDE A • 02',
    tapeColor: '#C5B4E3',
    labelColor: '#FBF5E6',
    title: 'Tape 02: My heart belongs to YOU',
    subtitle: 'Reel #2',
    caption: 'This reel reminded me how close you have become to my heart.',
    videoSrc: '/videos/2.mp4',
  },
  {
    id: 3,
    tapeCode: 'SIDE A • 03',
    tapeColor: '#64B5F6',
    labelColor: '#FBF5E6',
    title: 'Tape 03: My Star',
    subtitle: 'Reel #3',
    caption: 'Since the day I saw you, everyone else is invisible to me.',
    videoSrc: '/videos/3.mp4',
  },
  {
    id: 4,
    tapeCode: 'SIDE B • 04',
    tapeColor: '#A8E6CF',
    labelColor: '#FBF5E6',
    title: 'Tape 04: Comfort',
    subtitle: 'Reel #4',
    caption: 'You are my cute little baby!',
    videoSrc: '/videos/4.mp4',
  },
  {
    id: 5,
    tapeCode: 'SIDE B • 05',
    tapeColor: '#FFD54F',
    labelColor: '#FBF5E6',
    title: 'Tape 05: My Future',
    subtitle: 'Reel #5',
    caption: 'This life should end with you, my love!',
    videoSrc: '/videos/5.mp4',
  },
];
