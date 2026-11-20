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
    // Fire pastel confetti shower
    const count = 200;
    const defaults = {
      origin: { y: 0.6 },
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
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  return (
    <div className="flex flex-col items-center max-w-xl mx-auto text-center px-4">
      {/* Banner */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', bounce: 0.5 }}
        className="pixel-box-lavender p-6 sm:p-8 rounded-lg mb-8 w-full"
      >
        <div className="flex justify-center items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-pastel-gold animate-spin" />
          <span className="font-pixel text-[10px] sm:text-xs text-[#5D4037]">LEVEL UP! 🎈</span>
          <Sparkles className="w-5 h-5 text-pastel-gold animate-spin" />
        </div>
        <h1 className="font-pixel text-xl sm:text-2xl text-[#372F2F] leading-tight mb-3">
          HAPPY BIRTHDAY, {boyfriendName.toUpperCase()}! 🎉
        </h1>
        <p className="font-retro text-2xl text-[#6D4C41]">
          Today is all about you! Wishing you endless happiness, warmth, and love!
        </p>
      </motion.div>

      {/* Cat celebrating with party hat */}
      <CompanionCat
        message={`Hooray!! Happy Birthday ${boyfriendName}! The cake is waiting for you!`}
        mood="celebrate"
        className="mb-8"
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
