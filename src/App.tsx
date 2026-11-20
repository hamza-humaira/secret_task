import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { AudioController } from './components/AudioController';
import { SceneTransition } from './components/SceneTransition';
import { WelcomeScene } from './scenes/01_WelcomeScene';
import { BirthdayReveal } from './scenes/02_BirthdayReveal';
import { CakeScene } from './scenes/03_CakeScene';
import { GiftRoomScene } from './scenes/04_GiftRoomScene';
import { LetterScene } from './scenes/05_LetterScene';
import { CinemaScene } from './scenes/06_CinemaScene';
import { BouquetScene } from './scenes/07_BouquetScene';
import { GalleryScene } from './scenes/08_GalleryScene';
import { FinaleScene } from './scenes/09_FinaleScene';

const MainGameRouter: React.FC = () => {
  const { currentScene } = useGame();

  const renderScene = () => {
    switch (currentScene) {
      case 'welcome':
        return <WelcomeScene />;
      case 'reveal':
        return <BirthdayReveal />;
      case 'cake':
        return <CakeScene />;
      case 'gift_room':
        return <GiftRoomScene />;
      case 'letter':
        return <LetterScene />;
      case 'cinema':
        return <CinemaScene />;
      case 'bouquet':
        return <BouquetScene />;
      case 'gallery':
        return <GalleryScene />;
      case 'finale':
        return <FinaleScene />;
      default:
        return <WelcomeScene />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] flex flex-col justify-between relative overflow-x-hidden">
      {/* Background Music & Sound Controller */}
      <AudioController />

      {/* Main Active Scene */}
      <main className="flex-1 flex items-center justify-center">
        <SceneTransition sceneKey={currentScene}>
          {renderScene()}
        </SceneTransition>
      </main>

      {/* Gentle Footer */}
      <footer className="w-full py-4 text-center border-t-2 border-[#4A3B32]/10 bg-white/50">
        <p className="font-retro text-base text-[#6D4C41]">
          Made with all my heart 💖 by Humaira for Hamza • Happy Birthday!
        </p>
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <GameProvider>
      <MainGameRouter />
    </GameProvider>
  );
};

export default App;
