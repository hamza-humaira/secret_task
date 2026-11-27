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
    imageUrl: '/images/photos/1.jpg',
    title: 'Hands in Yours!',
    date: '5th October',
    location: 'Pasta',
    caption: 'Do you remember this special day?',
    rotationDeg: -2,
  },
  {
    id: 2,
    imageUrl: '/images/photos/2.jpg',
    title: 'My Bday',
    date: '21st October',
    location: 'My Heart',
    caption: 'You are the only reason I will cherish this day forever!',
    rotationDeg: 3,
  },
  {
    id: 3,
    imageUrl: '/images/photos/3.jpeg',
    title: "My finger ain't fat",
    date: 'All I remember is You!',
    location: 'MY HEART',
    caption: 'Our silly beginning and your priceless effort! What did I do to get you?',
    rotationDeg: -3,
  },
  {
    id: 4,
    imageUrl: '/images/photos/4.jpg',
    title: 'Silly US',
    date: "Dates ain't imp",
    location: 'DEEP in my heart',
    caption: 'Celebrating you today, tomorrow, and every day to come. Happy Birthday Mahdi!',
    rotationDeg: 1,
  },
];
