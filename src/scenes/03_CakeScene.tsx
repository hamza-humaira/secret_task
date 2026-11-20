import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGame } from '../context/GameContext';
import { CompanionCat } from '../components/CompanionCat';
import { PixelButton } from '../components/PixelButton';
import { Sparkles, Flame, Wind, Gift } from 'lucide-react';

export const CakeScene: React.FC = () => {
  const { goToScene, cakeState, setCakeState } = useGame();
  const [blowingProgress, setBlowingProgress] = useState(0);
  const [isHoldingBlow, setIsHoldingBlow] = useState(false);

  const handleLightCandles = () => {
    setCakeState((prev) => ({ ...prev, isLit: true }));
  };

  const handleBlowOut = () => {
    setCakeState((prev) => ({ ...prev, isBlown: true }));
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#FFF9C4', '#FFD54F', '#FFFDF7'],
    });
  };

  const handleCutCake = () => {
    setCakeState((prev) => ({ ...prev, isCut: true }));
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#F8BBD0', '#FF8A80', '#D1C4E9'],
    });
  };

  // Blow progress timer
  React.useEffect(() => {
    let interval: number;
    if (isHoldingBlow && cakeState.isLit && !cakeState.isBlown) {
      interval = window.setInterval(() => {
        setBlowingProgress((prev) => {
          if (prev >= 100) {
            handleBlowOut();
            setIsHoldingBlow(false);
            return 0;
          }
          return prev + 10;
        });
      }, 100);
    } else {
      setBlowingProgress(0);
    }
    return () => clearInterval(interval);
  }, [isHoldingBlow, cakeState.isLit, cakeState.isBlown]);

  const catDialog = !cakeState.isLit
    ? 'First, let us strike a match and light up the birthday candles! 🕯️'
    : !cakeState.isBlown
    ? 'Close your eyes, make a secret birthday wish, and blow out the candles!'
    : !cakeState.isCut
    ? 'Your wish has been cast! Now let us slice the delicious cake! 🍰'
    : 'Yum! That looks so sweet. Ready to explore your secret gift room?';

  return (
    <div className="flex flex-col items-center max-w-xl mx-auto text-center px-4">
      {/* Header */}
      <div className="pixel-box p-4 rounded-lg mb-6 w-full max-w-md bg-white">
        <h2 className="font-pixel text-sm sm:text-base text-[#372F2F] mb-1">
          THE BIRTHDAY CAKE 🎂
        </h2>
        <p className="font-retro text-lg text-[#6D4C41]">
          {!cakeState.isLit
            ? 'Step 1: Light the candles'
            : !cakeState.isBlown
            ? 'Step 2: Make a wish and blow!'
            : !cakeState.isCut
            ? 'Step 3: Cut the cake'
            : 'Celebration Complete!'}
        </p>
      </div>

      {/* Pixel Cake Graphic */}
      <div className="relative my-4 flex flex-col items-center select-none">
        {/* Floating candles flames */}
        <div className="flex justify-center gap-6 mb-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col items-center">
              {cakeState.isLit && !cakeState.isBlown && (
                <motion.div
                  animate={{ scale: [1, 1.2, 0.9, 1.1], y: [0, -2, 0] }}
                  transition={{ repeat: Infinity, duration: 0.5 + i * 0.1 }}
                  className="text-amber-500 mb-0.5"
                >
                  <Flame className="w-6 h-6 fill-amber-400 stroke-amber-600 drop-shadow-[0_0_6px_#FFD54F]" />
                </motion.div>
              )}
              {cakeState.isBlown && (
                <motion.div
                  initial={{ opacity: 0.8, y: 0 }}
                  animate={{ opacity: 0, y: -16 }}
                  transition={{ duration: 1.2 }}
                  className="font-pixel text-[9px] text-gray-400"
                >
                  💨
                </motion.div>
              )}
              {/* Candle Stick */}
              <div className="w-3 h-8 bg-gradient-to-r from-pink-300 via-rose-200 to-pink-300 border-2 border-[#4A3B32] rounded-t-sm" />
            </div>
          ))}
        </div>

        {/* Pixel Cake Tier */}
        <div className="w-56 sm:w-64 bg-[#FFF9C4] border-4 border-[#4A3B32] shadow-[4px_4px_0px_0px_#4A3B32] rounded-lg p-3 flex flex-col items-center relative overflow-hidden">
          {/* Strawberry frosting dripping */}
          <div className="w-full flex justify-between px-2 -mt-3 mb-2">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="w-5 h-5 bg-[#F8BBD0] border-b-2 border-x-2 border-[#4A3B32] rounded-b-full shadow-sm"
              />
            ))}
          </div>

          {/* Cake Middle & Berries */}
          <div className="flex justify-center gap-4 my-1">
            <span className="text-xl">🍓</span>
            <span className="text-xl">💖</span>
            <span className="text-xl">🍓</span>
          </div>

          {cakeState.isCut && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute inset-0 bg-[#FCE7EC]/90 flex items-center justify-center border-2 border-dashed border-[#4A3B32]"
            >
              <span className="font-pixel text-xs text-[#4A3B32]">
                🍰 SLICE ENJOYED!
              </span>
            </motion.div>
          )}

          {/* Plate */}
          <div className="w-64 sm:w-72 h-4 bg-white border-4 border-[#4A3B32] rounded-full -mb-4 mt-2" />
        </div>
      </div>

      {/* Blowing Progress Bar */}
      {isHoldingBlow && (
        <div className="w-64 max-w-full my-3">
          <div className="w-full bg-gray-200 border-2 border-[#4A3B32] h-4 rounded">
            <div
              className="bg-sky-400 h-full transition-all duration-100"
              style={{ width: `${blowingProgress}%` }}
            />
          </div>
          <p className="font-pixel text-[9px] text-sky-600 mt-1">HOLDING TO BLOW... 💨</p>
        </div>
      )}

      {/* Cat Companion helper */}
      <CompanionCat
        message={catDialog}
        mood={cakeState.isCut ? 'celebrate' : 'happy'}
        className="my-5"
      />

      {/* Action Controls */}
      <div className="flex flex-wrap justify-center gap-3">
        {!cakeState.isLit && (
          <PixelButton variant="accent" onClick={handleLightCandles}>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              LIGHT CANDLES 🔥
            </span>
          </PixelButton>
        )}

        {cakeState.isLit && !cakeState.isBlown && (
          <div className="flex flex-col sm:flex-row gap-2">
            <PixelButton
              variant="secondary"
              onMouseDown={() => setIsHoldingBlow(true)}
              onMouseUp={() => setIsHoldingBlow(false)}
              onTouchStart={() => setIsHoldingBlow(true)}
              onTouchEnd={() => setIsHoldingBlow(false)}
            >
              <span className="flex items-center gap-2">
                <Wind className="w-4 h-4 text-sky-500" />
                HOLD TO BLOW 💨
              </span>
            </PixelButton>
            <PixelButton variant="primary" size="sm" onClick={handleBlowOut}>
              (Quick Blow)
            </PixelButton>
          </div>
        )}

        {cakeState.isBlown && !cakeState.isCut && (
          <PixelButton variant="primary" onClick={handleCutCake}>
            <span className="flex items-center gap-2">
              SLICE THE CAKE 🍰
            </span>
          </PixelButton>
        )}

        {cakeState.isCut && (
          <PixelButton size="lg" variant="mint" onClick={() => goToScene('gift_room')}>
            <span className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-emerald-800" />
              ENTER THE GIFT ROOM 🎁
            </span>
          </PixelButton>
        )}
      </div>
    </div>
  );
};
