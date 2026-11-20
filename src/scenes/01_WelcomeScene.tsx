import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { CompanionCat } from '../components/CompanionCat';
import { PixelButton } from '../components/PixelButton';
import { Sparkles, Heart } from 'lucide-react';

export const WelcomeScene: React.FC = () => {
  const { goToScene, setIsAudioPlaying, boyfriendName } = useGame();

  const handleStart = () => {
    setIsAudioPlaying(true);
    goToScene('reveal');
  };

  return (
    <div className="flex flex-col items-center max-w-xl mx-auto text-center px-4">
      {/* Floating decorative hearts */}
      <div className="flex items-center gap-3 text-pastel-rose mb-6">
        <Sparkles className="w-5 h-5 text-pastel-gold animate-spin" />
        <span className="font-pixel text-[10px] sm:text-xs tracking-widest text-[#4A3B32] uppercase">
          A Very Special Quest For You
        </span>
        <Heart className="w-5 h-5 fill-pastel-rose text-pastel-rose animate-bounce" />
      </div>

      {/* Main Title Box */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="pixel-box-pink p-6 sm:p-8 rounded-lg mb-8 w-full max-w-md"
      >
        <h1 className="font-pixel text-lg sm:text-xl text-[#372F2F] leading-relaxed mb-3">
          HELLO, {boyfriendName.toUpperCase()}! ✨
        </h1>
        <p className="font-retro text-xl sm:text-2xl text-[#5D4037] leading-tight">
          Someone who loves you dearly left you a surprise world to explore...
        </p>
      </motion.div>

      {/* Companion Cat Greeting */}
      <CompanionCat
        message={`Psst! ${boyfriendName}! Ready to see what Humaira made for your birthday?`}
        mood="happy"
        className="mb-8"
      />

      {/* Start Button */}
      <div className="flex flex-col items-center gap-3">
        <PixelButton size="lg" variant="accent" onClick={handleStart}>
          <span className="flex items-center gap-2">
            PRESS START 🎂
          </span>
        </PixelButton>
        <p className="font-retro text-sm text-[#795548]">
          (🔊 Sound will turn on for a cozy retro experience)
        </p>
      </div>
    </div>
  );
};
