import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGame } from '../context/GameContext';
import { FLOWERS_DATA, FlowerItem } from '../data/flowers';
import { PixelButton } from '../components/PixelButton';
import { ArrowLeft, Sparkles, Heart, RotateCcw } from 'lucide-react';

export const BouquetScene: React.FC = () => {
  const { goToScene } = useGame();
  const [selectedFlowers, setSelectedFlowers] = useState<FlowerItem[]>([]);
  const [activeMeaning, setActiveMeaning] = useState<FlowerItem | null>(null);

  const handleAddFlower = (flower: FlowerItem) => {
    if (selectedFlowers.length >= 6) return;
    setSelectedFlowers((prev) => [...prev, flower]);
    setActiveMeaning(flower);

    if (selectedFlowers.length + 1 === 5) {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#F8BBD0', '#BA68C8', '#FFD54F'],
      });
    }
  };

  const handleReset = () => {
    setSelectedFlowers([]);
    setActiveMeaning(null);
  };

  const isCompleted = selectedFlowers.length >= 4;

  return (
    <div className="flex flex-col items-center max-w-3xl mx-auto px-4 w-full">
      {/* Navigation Header */}
      <div className="w-full flex justify-between items-center mb-6">
        <PixelButton size="sm" variant="secondary" onClick={() => goToScene('gift_room')}>
          <span className="flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            GIFT ROOM
          </span>
        </PixelButton>
        <span className="font-pixel text-[10px] text-[#5D4037]">GIFT 03 / 04</span>
      </div>

      {/* Title */}
      <div className="pixel-box-pink p-5 rounded-lg mb-6 text-center max-w-lg w-full">
        <div className="flex justify-center items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 text-pastel-gold" />
          <h2 className="font-pixel text-sm sm:text-base text-[#372F2F]">
            BUILD YOUR BOUQUET 🌸
          </h2>
          <Sparkles className="w-4 h-4 text-pastel-gold" />
        </div>
        <p className="font-retro text-lg text-[#5D4037]">
          Pick your favorite blossoms to arrange into the vase! (Pick up to 6)
        </p>
      </div>

      {/* Main Layout: Flower Picker + Vase Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full items-center my-4">
        {/* Flower Selection Palette */}
        <div className="pixel-box p-5 rounded-lg bg-white">
          <h3 className="font-pixel text-xs text-[#372F2F] mb-3 text-center">
            FLOWER PALETTE 🌷
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {FLOWERS_DATA.map((flower) => {
              const count = selectedFlowers.filter((f) => f.id === flower.id).length;
              return (
                <button
                  key={flower.id}
                  onClick={() => handleAddFlower(flower)}
                  onMouseEnter={() => setActiveMeaning(flower)}
                  className="p-3 border-2 border-[#4A3B32] shadow-[2px_2px_0px_#4A3B32] rounded hover:bg-pastel-pink active:translate-x-[1px] active:translate-y-[1px] flex flex-col items-center text-center transition-all cursor-pointer relative"
                >
                  <span className="text-3xl mb-1">{flower.emoji}</span>
                  <span className="font-pixel text-[9px] text-[#4A3B32]">
                    {flower.name}
                  </span>
                  {count > 0 && (
                    <span className="absolute top-1 right-1 bg-rose-400 text-white font-pixel text-[8px] w-4 h-4 rounded-full flex items-center justify-center">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex justify-between items-center pt-3 border-t border-dashed border-[#4A3B32]">
            <span className="font-pixel text-[9px] text-[#6D4C41]">
              In Vase: {selectedFlowers.length} / 6
            </span>
            {selectedFlowers.length > 0 && (
              <button
                onClick={handleReset}
                className="text-[9px] font-pixel text-rose-600 flex items-center gap-1 hover:underline"
              >
                <RotateCcw className="w-3 h-3" /> RESET
              </button>
            )}
          </div>
        </div>

        {/* Vase & Bouquet Visual */}
        <div className="flex flex-col items-center justify-center relative min-h-[300px] pixel-box-lavender p-6 rounded-lg">
          {/* Bouquet Blossoms in Vase */}
          <div className="relative w-48 h-48 flex items-center justify-center mb-2">
            {selectedFlowers.length === 0 ? (
              <p className="font-retro text-lg text-gray-500 text-center animate-pulse">
                (Click flowers to add them here!)
              </p>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                {selectedFlowers.map((flower, idx) => {
                  const angle = (idx / selectedFlowers.length) * 360;
                  const radius = 35;
                  const x = Math.cos((angle * Math.PI) / 180) * radius;
                  const y = Math.sin((angle * Math.PI) / 180) * radius - 15;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0, y: -20 }}
                      animate={{ scale: 1, x, y }}
                      transition={{ type: 'spring', bounce: 0.6 }}
                      className="absolute text-4xl"
                    >
                      {flower.emoji}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* The Ceramic Vase */}
          <div className="relative w-28 h-28 bg-[#FFF9C4] border-4 border-[#4A3B32] shadow-[4px_4px_0px_#4A3B32] rounded-b-3xl rounded-t-lg flex flex-col items-center justify-center -mt-8 z-10">
            <div className="w-16 h-2 bg-[#F8BBD0] border-y-2 border-[#4A3B32] mb-1" />
            <span className="text-xl">🌸</span>
            <div className="w-16 h-2 bg-[#F8BBD0] border-y-2 border-[#4A3B32] mt-1" />
          </div>
        </div>
      </div>

      {/* Meaning Card */}
      <AnimatePresence>
        {activeMeaning && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-lg p-4 bg-white border-3 border-[#4A3B32] shadow-[3px_3px_0px_#4A3B32] rounded-lg text-center my-3"
          >
            <div className="font-pixel text-[11px] text-[#E91E63] mb-1 flex items-center justify-center gap-2">
              <span>{activeMeaning.emoji}</span>
              <span>{activeMeaning.name}: {activeMeaning.meaning}</span>
            </div>
            <p className="font-retro text-base text-[#5D4037]">
              "{activeMeaning.romanticNote}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completed Love Note Ribbon */}
      {isCompleted && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="pixel-box-pink p-5 rounded-lg my-4 text-center max-w-lg w-full"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
            <span className="font-pixel text-xs text-rose-700">A GIFT FROM HUMAIRA</span>
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
          </div>
          <p className="font-retro text-xl text-[#372F2F]">
            "Like each blossom in this bouquet, every moment with you is something I treasure. Happy Birthday Hamza!"
          </p>
          <div className="mt-4">
            <PixelButton size="sm" variant="mint" onClick={() => goToScene('gift_room')}>
              RETURN TO GIFT ROOM ➜
            </PixelButton>
          </div>
        </motion.div>
      )}
    </div>
  );
};
