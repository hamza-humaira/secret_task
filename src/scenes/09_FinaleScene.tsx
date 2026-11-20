import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGame } from '../context/GameContext';
import { CompanionCat } from '../components/CompanionCat';
import { PixelButton } from '../components/PixelButton';
import { Heart, Sparkles, RotateCcw } from 'lucide-react';

export const FinaleScene: React.FC = () => {
  const { goToScene, boyfriendName, resetAll } = useGame();

  useEffect(() => {
    // Grand celebration confetti burst
    const end = Date.now() + 2.5 * 1000;
    const colors = ['#F8BBD0', '#FFD54F', '#D1C4E9', '#FF8A80', '#E8F5E9'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto text-center px-4">
      {/* Decorative Hearts */}
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="mb-4 text-4xl"
      >
        💖✨💖
      </motion.div>

      {/* Finale Box */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="pixel-box-pink p-6 sm:p-10 rounded-lg mb-8 w-full"
      >
        <div className="flex justify-center items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-pastel-gold" />
          <span className="font-pixel text-[11px] text-rose-600">QUEST COMPLETED</span>
          <Sparkles className="w-5 h-5 text-pastel-gold" />
        </div>

        <h1 className="font-pixel text-lg sm:text-xl text-[#372F2F] leading-tight mb-4">
          HAPPY BIRTHDAY, {boyfriendName.toUpperCase()}! 🎂
        </h1>

        <p className="font-retro text-2xl text-[#5D4037] leading-relaxed mb-4">
          You have unlocked every memory, letter, and gift Humaira prepared for you.
        </p>

        <p className="font-body text-sm sm:text-base text-[#4A3B32] leading-relaxed bg-white/70 p-4 rounded border-2 border-dashed border-[#4A3B32]">
          "No matter how many levels we beat or how fast time flies, having you by my side is my favorite part of life. Here is to another beautiful year of laughter, growth, and love."
        </p>
      </motion.div>

      {/* Happy Cat with party hat */}
      <CompanionCat
        message={`Purrr! You are the best, ${boyfriendName}! Humaira loves you so very much!`}
        mood="celebrate"
        className="mb-8"
      />

      {/* Navigation Options */}
      <div className="flex flex-wrap justify-center gap-4">
        <PixelButton variant="primary" onClick={() => goToScene('gift_room')}>
          REVISIT THE GIFT ROOM 🎁
        </PixelButton>
        <PixelButton variant="secondary" size="sm" onClick={resetAll}>
          <span className="flex items-center gap-1.5">
            <RotateCcw className="w-3.5 h-3.5" />
            REPLAY FROM START
          </span>
        </PixelButton>
      </div>
    </div>
  );
};
