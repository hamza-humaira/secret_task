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
    <div className="flex flex-col items-center max-w-xl mx-auto text-center px-3">
      {/* Decorative Header Tag */}
      <div className="flex items-center gap-2.5 mb-3 px-3 py-1 bg-[#FFFDF7]/90 border-2 border-[#4A3B32] rounded shadow-[2px_2px_0px_#4A3B32]">
        <Sparkles className="w-4 h-4 text-pastel-gold" />
        <span className="font-pixel text-[9px] sm:text-[10px] tracking-widest text-[#4A3B32] uppercase">
          For {boyfriendName} ♡ From Humaira
        </span>
        <Heart className="w-4 h-4 fill-pastel-rose text-pastel-rose" />
      </div>

      {/* Main Title Box */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="pixel-box-pink p-5 sm:p-6 rounded-lg mb-4 w-full max-w-md"
      >
        <h1 className="font-pixel text-base sm:text-xl text-[#372F2F] leading-relaxed mb-2">
          HELLO, {boyfriendName.toUpperCase()}! ✨
        </h1>
        <p className="font-retro text-xl sm:text-2xl text-[#5D4037] leading-tight">
          A virtual gift from someone who loves you dearly...
        </p>
      </motion.div>

      {/* Pink Companion Cat Greeting */}
      <CompanionCat
        message={`Psst! ${boyfriendName}! Ready to see?`}
        mood="cozy"
        size="md"
        className="mb-4"
      />

      {/* Start Button & Clean Readable Sound Hint */}
      <div className="flex flex-col items-center gap-2.5">
        <PixelButton size="lg" variant="accent" onClick={handleStart}>
          <span className="flex items-center gap-2">
            PRESS START 🎂
          </span>
        </PixelButton>
        <p className="font-retro text-base text-[#3D2C4D] bg-[#FFFDF9]/92 border-2 border-[#3D2C4D] px-3 py-0.5 rounded shadow-[2px_2px_0px_rgba(61,44,77,0.85)]">
          🔊 Sound will turn on for a cozy retro experience
        </p>
      </div>
    </div>
  );
};
