import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGame } from '../context/GameContext';
import { CompanionCat } from '../components/CompanionCat';
import { PixelButton } from '../components/PixelButton';
import { Cake, Sparkles } from 'lucide-react';

export const BirthdayReveal: React.FC = () => {
  const { goToScene, boyfriendName } = useGame();

  useEffect(() => {
    const count = 180;
    const defaults = {
      origin: { y: 0.58 },
      colors: ['#F8BBD0', '#D1C4E9', '#FFD54F', '#FFF9C4', '#E8F5E9', '#FF8A80'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.85 });
    fire(0.15, { spread: 120, startVelocity: 35 });
  }, []);

  return (
    <div className="flex flex-col items-center max-w-xl mx-auto text-center px-3">
      {/* Banner */}
      <motion.div
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', bounce: 0.45 }}
        className="pixel-box-lavender p-4 sm:p-7 rounded-lg mb-4 sm:mb-6 w-full"
      >
        <div className="flex justify-center items-center gap-2 mb-1.5 sm:mb-2">
          <Sparkles className="w-4 h-4 text-pastel-gold animate-spin" />
          <span className="font-pixel text-[9px] sm:text-xs text-[#5D4037]">LEVEL UP! 🎈</span>
          <Sparkles className="w-4 h-4 text-pastel-gold animate-spin" />
        </div>
        <h1 className="font-pixel text-sm sm:text-2xl text-[#372F2F] leading-snug mb-2 sm:mb-3">
          HAPPY BIRTHDAY, {boyfriendName.toUpperCase()}! 🎉
        </h1>
        <p className="font-retro text-lg sm:text-2xl text-[#6D4C41]">
          Today is all about you! Wishing you endless happiness, warmth, and love!
        </p>
      </motion.div>

      {/* Pink Cat celebrating with party hat */}
      <CompanionCat
        message={`Hooray!! Happy Birthday ${boyfriendName}! Your cake is waiting for you!`}
        mood="celebrate"
        size="md"
        className="mb-4 sm:mb-6"
      />

      {/* Action to go to cake */}
      <PixelButton size="lg" variant="primary" onClick={() => goToScene('cake')}>
        <span className="flex items-center gap-2">
          <Cake className="w-4 h-4" />
          BLOW OUT THE CANDLES ➜
        </span>
      </PixelButton>
    </div>
  );
};
