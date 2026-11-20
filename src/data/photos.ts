export interface PolaroidPhoto {
  id: number;
  imageUrl: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  rotationDeg: number;
}

export const PHOTOS_DATA: PolaroidPhoto[] = [
  {
    id: 1,
    imageUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80',
    title: 'The Best Day Ever',
    date: 'Day 1 of Us',
    location: 'Our Favorite Spot',
    caption: 'I remember this day like it was yesterday. My favorite place is anywhere next to you.',
    rotationDeg: -2,
  },
  {
    id: 2,
    imageUrl: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80',
    title: 'Warm Coffee & Laughs',
    date: 'Autumn Afternoon',
    location: 'Cozy Corner Cafe',
    caption: 'You said the silliest joke and made me laugh so hard I spilled my drink!',
    rotationDeg: 3,
  },
  {
    id: 3,
    imageUrl: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=600&q=80',
    title: 'Golden Hour Walks',
    date: 'Summer Sunset',
    location: 'By the Water',
    caption: 'Holding hands while the sky turned pastel pink and gold.',
    rotationDeg: -3,
  },
  {
    id: 4,
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80',
    title: 'Birthday Boy Magic',
    date: 'Today',
    location: 'In My Heart',
    caption: 'Celebrating you today, tomorrow, and every day to come. Happy Birthday Hamza!',
    rotationDeg: 1,
  },
];
