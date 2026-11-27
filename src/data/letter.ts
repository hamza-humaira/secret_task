export interface LetterData {
  recipient: string;
  sender: string;
  date: string;
  paragraphs: string[];
  signature: string;
}

export const LETTER_CONTENT: LetterData = {
  recipient: 'My dearest Mahdi',
  sender: 'Humaira',
  date: 'Today & Always',
  paragraphs: [
    'Happy Birthday to the most wonderful, handsome, caring, gentle and kind person in the world!',
    "Every single day with you feels like a dream to me. You bring peace to my heart, and make me feel loved in ways words can barely describe. You are everything I have ever wanted. I have never met a more kind, caring, patient, loving, innocent, empathetic, smart, intelligent, and ofc handsome (🤤) man ever. And ofc I don't want to even meet anyone else ever!",
    "I couldn't think of any gift for you, so I made this, just as a small token of my love. I know it's dumb and lame but just know I love you till the end of infinity.",
    'Thank you for being my anchor, my best friend, my love. I hope this incoming millisecond brings you happiness, peace, prosperity, and all the dreams you have ever wished for, and I cannot wait to stand beside you through every chapter.',
    'Happy Birthday, my love.',
  ],
  signature: 'Forever and always yours,\nHumaira!',
};
