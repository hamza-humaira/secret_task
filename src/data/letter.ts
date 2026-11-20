export interface LetterData {
  recipient: string;
  sender: string;
  date: string;
  paragraphs: string[];
  signature: string;
}

export const LETTER_CONTENT: LetterData = {
  recipient: 'My dearest Hamza',
  sender: 'Humaira',
  date: 'Today & Always',
  paragraphs: [
    'Happy Birthday to the most wonderful, handsome, and caring person in the world!',
    'Every single day with you feels like a warm cup of coffee on a cold morning, or finding a rare secret level in our favorite game. You make me laugh when I least expect it, bring peace to my heart, and inspire me in ways words can barely describe.',
    'I built this little digital world for you because a regular gift could never hold all the love, memories, and goofy smiles we share together. Every pixel, every melody, and every little surprise here was chosen thinking of you.',
    'Thank you for being my anchor, my best friend, and my greatest adventure. I hope this year brings you all the dreams you have ever wished for, and I cannot wait to stand beside you through every chapter.',
    'Happy Birthday, my love. Forever and always yours,'
  ],
  signature: 'With all my love, Humaira 💖'
};
