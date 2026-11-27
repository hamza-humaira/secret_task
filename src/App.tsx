import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { AudioController } from './components/AudioController';
import { CozyRetroRoomBg } from './components/CozyRetroRoomBg';
import { RoamingCat } from './components/RoamingCat';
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
  const { currentScene, isPlayingReel } = useGame();

  // Show the hovering/roaming pink cat in Gift Room and inside each gift,
  // EXCEPT on the landing page, birthday reveal, cake cutting page, garden, or while playing a reel!
  const showRoamingCat =
    (currentScene === 'gift_room' ||
      currentScene === 'letter' ||
      currentScene === 'cinema' ||
      currentScene === 'gallery' ||
      currentScene === 'finale') &&
    !isPlayingReel;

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
    <>
      {/* Background Chiptune Music Controller (auto-pauses when playing reels) */}
      <AudioController />

      {/* Full-bleed Garden and Full-bleed Finale Video take over the entire viewport */}
      {currentScene === 'bouquet' ? (
        <BouquetScene />
      ) : currentScene === 'finale' ? (
        <FinaleScene />
      ) : (
        <CozyRetroRoomBg>
          <SceneTransition sceneKey={currentScene}>
            {renderScene()}
          </SceneTransition>
        </CozyRetroRoomBg>
      )}

      {/* Autonomous Pink Companion Cat (Humaira) in Gift Room & Gifts (hidden on welcome, cake & during reels) */}
      {showRoamingCat && <RoamingCat />}
    </>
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
