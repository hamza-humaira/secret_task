export interface FlowerItem {
  id: string;
  name: string;
  emoji: string;
  color: string;
  meaning: string;
  romanticNote: string;
}

export const FLOWERS_DATA: FlowerItem[] = [
  {
    id: 'red_rose',
    name: 'Red Rose',
    emoji: '🌹',
    color: '#E53935',
    meaning: 'Deep Love & Passion',
    romanticNote: 'For the love that grows deeper with every passing day.',
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    emoji: '🌻',
    color: '#FBC02D',
    meaning: 'Warmth & Adoration',
    romanticNote: 'Because you are my brightest sunshine on rainy days.',
  },
  {
    id: 'tulip',
    name: 'Pink Tulip',
    emoji: '🌷',
    color: '#F48FB1',
    meaning: 'Affection & Care',
    romanticNote: 'A gentle reminder of how soft and comforting your presence is.',
  },
  {
    id: 'daisy',
    name: 'White Daisy',
    emoji: '🌼',
    color: '#FFF59D',
    meaning: 'Purity & Joy',
    romanticNote: 'For all the genuine, goofy smiles and simple moments together.',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    emoji: '🪻',
    color: '#BA68C8',
    meaning: 'Peace & Serenity',
    romanticNote: 'You bring quiet calm and serenity to my busy world.',
  },
  {
    id: 'cherry_blossom',
    name: 'Cherry Blossom',
    emoji: '🌸',
    color: '#F8BBD0',
    meaning: 'Grace & New Beginnings',
    romanticNote: 'Every year with you feels like a beautiful new spring.',
  },
];
