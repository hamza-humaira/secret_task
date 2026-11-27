import { GiftId, SceneType } from '../context/GameContext';

export interface GiftItem {
  id: GiftId;
  targetScene: SceneType;
  title: string;
  tagline: string;
  badge: string;
}

export const GIFTS_DATA: GiftItem[] = [
  {
    id: 'letter',
    targetScene: 'letter',
    title: 'A Letter from My Heart',
    tagline: 'Words written just for you...',
    badge: '01',
  },
  {
    id: 'bouquet',
    targetScene: 'bouquet',
    title: 'A Bouquet for You',
    tagline: 'Something blooming for my love...',
    badge: '02',
  },
  {
    id: 'cinema',
    targetScene: 'cinema',
    title: 'Cassette Player',
    tagline: '5 special tapes saved for us.',
    badge: '03',
  },
  {
    id: 'gallery',
    targetScene: 'gallery',
    title: 'Our Polaroid Memories',
    tagline: 'Snapshots we cherish forever.',
    badge: '04',
  },
];
