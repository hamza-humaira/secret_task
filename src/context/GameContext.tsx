import React, { createContext, useContext, useState, useEffect } from 'react';

export type SceneType =
  | 'welcome'
  | 'reveal'
  | 'cake'
  | 'gift_room'
  | 'letter'
  | 'cinema'
  | 'bouquet'
  | 'gallery'
  | 'finale';

export type GiftId = 'letter' | 'cinema' | 'bouquet' | 'gallery';

interface GameContextType {
  currentScene: SceneType;
  goToScene: (scene: SceneType) => void;
  openedGifts: Record<GiftId, boolean>;
  markGiftOpened: (giftId: GiftId) => void;
  allGiftsOpened: boolean;
  isAudioPlaying: boolean;
  setIsAudioPlaying: (playing: boolean) => void;
  isAudioMuted: boolean;
  toggleAudioMute: () => void;
  isPlayingReel: boolean;
  setIsPlayingReel: (playing: boolean) => void;
  boyfriendName: string;
  setBoyfriendName: (name: string) => void;
  cakeState: {
    isLit: boolean;
    isBlown: boolean;
    isCut: boolean;
  };
  setCakeState: React.Dispatch<
    React.SetStateAction<{
      isLit: boolean;
      isBlown: boolean;
      isCut: boolean;
    }>
  >;
  resetAll: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const STORAGE_KEY = 'secret_task_birthday_state_v1';

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScene, setCurrentScene] = useState<SceneType>('welcome');
  const [boyfriendName, setBoyfriendName] = useState<string>('Mahdi');
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [isPlayingReel, setIsPlayingReel] = useState<boolean>(false);

  const [cakeState, setCakeState] = useState({
    isLit: false,
    isBlown: false,
    isCut: false,
  });

  const [openedGifts, setOpenedGifts] = useState<Record<GiftId, boolean>>({
    letter: false,
    cinema: false,
    bouquet: false,
    gallery: false,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.openedGifts) setOpenedGifts(parsed.openedGifts);
        if (parsed.cakeState) setCakeState(parsed.cakeState);
      }
    } catch (e) {
      console.warn('Could not read from localStorage', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          openedGifts,
          cakeState,
        })
      );
    } catch (e) {
      console.warn('Could not save to localStorage', e);
    }
  }, [openedGifts, cakeState]);

  const markGiftOpened = (giftId: GiftId) => {
    setOpenedGifts((prev) => ({
      ...prev,
      [giftId]: true,
    }));
  };

  const allGiftsOpened = Object.values(openedGifts).every(Boolean);

  const toggleAudioMute = () => {
    setIsAudioMuted((prev) => !prev);
  };

  const goToScene = (scene: SceneType) => {
    setIsPlayingReel(false);
    if (scene === 'gift_room') {
      setIsAudioPlaying(true);
    }
    setCurrentScene(scene);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetAll = () => {
    setOpenedGifts({
      letter: false,
      cinema: false,
      bouquet: false,
      gallery: false,
    });
    setCakeState({
      isLit: false,
      isBlown: false,
      isCut: false,
    });
    setIsPlayingReel(false);
    setCurrentScene('welcome');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <GameContext.Provider
      value={{
        currentScene,
        goToScene,
        openedGifts,
        markGiftOpened,
        allGiftsOpened,
        isAudioPlaying,
        setIsAudioPlaying,
        isAudioMuted,
        toggleAudioMute,
        isPlayingReel,
        setIsPlayingReel,
        boyfriendName,
        setBoyfriendName,
        cakeState,
        setCakeState,
        resetAll,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
