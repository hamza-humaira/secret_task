import { GiftId, SceneType } from '../context/GameContext';

export interface GiftItem {
  id: GiftId;
  targetScene: SceneType;
  title: string;
  tagline: string;
  badge: string;
  iconSymbol: string;
}

export const GIFTS_DATA: GiftItem[] = [
  {
    id: 'letter',
    targetScene: 'letter',
    title: 'A Letter from My Heart',
    tagline: 'Words I wanted to write just for you...',
    badge: 'Gift 01',
    iconSymbol: '💌',
  },
  {
    id: 'cinema',
    targetScene: 'cinema',
    title: 'Our Cinema Reel Box',
    tagline: '5 reels that remind me of us!',
    badge: 'Gift 02',
    iconSymbol: '🎬',
  },
  {
    id: 'bouquet',
    targetScene: 'bouquet',
    title: 'Make a Floral Bouquet',
    tagline: 'Pick your favorite blossoms into a vase.',
    badge: 'Gift 03',
    iconSymbol: '🌸',
  },
  {
    id: 'gallery',
    targetScene: 'gallery',
    title: 'Polaroid Memories',
    tagline: 'A scrapbook of moments we cherish.',
    badge: 'Gift 04',
    iconSymbol: '📸',
  },
];
