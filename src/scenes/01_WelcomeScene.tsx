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
    <div className="flex flex-col items-center max-w-xl mx-auto text-center px-2 w-full">
      {/* Decorative Header Tag */}
      <div className="flex items-center gap-2 mb-2.5 sm:mb-3 px-2.5 py-1 bg-[#FFFDF7]/95 border-2 border-[#4A3B32] rounded shadow-[2px_2px_0px_#4A3B32]">
        <Sparkles className="w-3.5 h-3.5 text-pastel-gold shrink-0" />
        <span className="font-pixel text-[8px] sm:text-[10px] tracking-wider text-[#4A3B32] uppercase">
          For {boyfriendName} ♡ From Humaira
        </span>
        <Heart className="w-3.5 h-3.5 fill-pastel-rose text-pastel-rose shrink-0" />
      </div>

      {/* Main Title Box */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="pixel-box-pink p-4 sm:p-6 rounded-lg mb-3 sm:mb-4 w-full max-w-md"
      >
        <h1 className="font-pixel text-sm sm:text-xl text-[#372F2F] leading-relaxed mb-1.5 sm:mb-2">
          HELLO, {boyfriendName.toUpperCase()}! ✨
        </h1>
        <p className="font-retro text-lg sm:text-2xl text-[#5D4037] leading-tight">
          A virtual gift from someone who loves you dearly...
        </p>
      </motion.div>

      {/* Pink Companion Cat Greeting */}
      <CompanionCat
        message={`Psst! ${boyfriendName}! Ready to see?`}
        mood="cozy"
        size="sm"
        className="mb-3 sm:mb-4"
      />

      {/* Start Button & Clean Readable Sound Hint */}
      <div className="flex flex-col items-center gap-2">
        <PixelButton size="md" variant="accent" onClick={handleStart} className="sm:text-sm sm:px-6 sm:py-3.5">
          <span className="flex items-center gap-2">
            PRESS START 🎂
          </span>
        </PixelButton>
        <p className="font-retro text-sm sm:text-base text-[#3D2C4D] bg-[#FFFDF9]/92 border-2 border-[#4A3B32] px-2.5 py-0.5 rounded shadow-[2px_2px_0px_#4A3B32]">
          🔊 Sound will turn on for a cozy retro experience
        </p>
      </div>
    </div>
  );
};
