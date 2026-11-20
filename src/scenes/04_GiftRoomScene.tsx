import React from 'react';
import { motion } from 'framer-motion';
import { useGame, GiftId } from '../context/GameContext';
import { GIFTS_DATA } from '../data/gifts';
import { CompanionCat } from '../components/CompanionCat';
import { PixelButton } from '../components/PixelButton';
import { Sparkles, CheckCircle2, Heart } from 'lucide-react';

export const GiftRoomScene: React.FC = () => {
  const { goToScene, openedGifts, allGiftsOpened, markGiftOpened } = useGame();

  const handleOpenGift = (giftId: GiftId, targetScene: Parameters<typeof goToScene>[0]) => {
    markGiftOpened(giftId);
    goToScene(targetScene);
  };

  const openedCount = Object.values(openedGifts).filter(Boolean).length;

  return (
    <div className="flex flex-col items-center max-w-4xl mx-auto text-center px-4">
      {/* Room Header */}
      <div className="pixel-box-pink p-5 rounded-lg mb-6 w-full max-w-lg">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 text-pastel-gold" />
          <h2 className="font-pixel text-sm sm:text-base text-[#372F2F]">
            THE SECRET GIFT ROOM 🎁
          </h2>
          <Sparkles className="w-4 h-4 text-pastel-gold" />
        </div>
        <p className="font-retro text-lg sm:text-xl text-[#5D4037]">
          Four mystery boxes crafted just for you. Which one will you open first?
        </p>
        <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#4A3B32] rounded text-[11px] font-pixel text-[#4A3B32]">
          Progress: {openedCount} / 4 Surprises Explored
        </div>
      </div>

      {/* 2x2 Symmetrical Grid of Matching Mystery Gift Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl my-4">
        {GIFTS_DATA.map((gift) => {
          const isOpened = openedGifts[gift.id];
          return (
            <motion.div
              key={gift.id}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleOpenGift(gift.id, gift.targetScene)}
              className="pixel-box cursor-pointer p-6 flex flex-col items-center justify-between rounded-lg bg-[#FFFDF7] hover:bg-[#FFF8E7] transition-colors"
            >
              {/* Badge & Open Status */}
              <div className="w-full flex justify-between items-center mb-3">
                <span className="font-pixel text-[10px] px-2.5 py-1 bg-pastel-lavender border border-[#4A3B32] rounded text-[#4A3B32]">
                  {gift.badge}
                </span>
                {isOpened ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-pixel text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-500">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    OPENED
                  </span>
                ) : (
                  <span className="text-[10px] font-pixel text-pink-600 animate-pulse">
                    ★ UNOPENED
                  </span>
                )}
              </div>

              {/* Pixel Gift Box Sprite Graphic */}
              <div className="relative my-3 w-24 h-24 flex items-center justify-center">
                <svg
                  viewBox="0 0 64 64"
                  className="w-full h-full drop-shadow-[2px_2px_0px_#4A3B32]"
                  style={{ imageRendering: 'pixelated' }}
                >
                  {/* Box Base */}
                  <rect
                    x="12"
                    y="24"
                    width="40"
                    height="32"
                    fill="#F8BBD0"
                    stroke="#4A3B32"
                    strokeWidth="3"
                  />
                  {/* Box Shading */}
                  <rect x="14" y="26" width="36" height="4" fill="#FF80AB" />

                  {/* Vertical Ribbon */}
                  <rect
                    x="28"
                    y="24"
                    width="8"
                    height="32"
                    fill="#FFD54F"
                    stroke="#4A3B32"
                    strokeWidth="2"
                  />

                  {/* Lid */}
                  <rect
                    x="8"
                    y="18"
                    width="48"
                    height="10"
                    rx="1"
                    fill="#F48FB1"
                    stroke="#4A3B32"
                    strokeWidth="3"
                  />
                  {/* Lid Ribbon */}
                  <rect
                    x="28"
                    y="18"
                    width="8"
                    height="10"
                    fill="#FFD54F"
                    stroke="#4A3B32"
                    strokeWidth="2"
                  />

                  {/* Bow */}
                  <ellipse cx="26" cy="14" rx="6" ry="4" fill="#FFE082" stroke="#4A3B32" strokeWidth="2" />
                  <ellipse cx="38" cy="14" rx="6" ry="4" fill="#FFE082" stroke="#4A3B32" strokeWidth="2" />
                  <circle cx="32" cy="15" r="3" fill="#FFCA28" stroke="#4A3B32" strokeWidth="2" />
                </svg>

                {/* Sub-scene emoji icon tag */}
                <div className="absolute -bottom-1 -right-1 text-2xl bg-white/90 rounded-full p-1 border border-[#4A3B32]">
                  {gift.iconSymbol}
                </div>
              </div>

              {/* Title & Tagline */}
              <div className="mt-2 text-center">
                <h3 className="font-pixel text-xs sm:text-sm text-[#372F2F] mb-1">
                  {gift.title}
                </h3>
                <p className="font-retro text-base sm:text-lg text-[#6D4C41]">
                  {gift.tagline}
                </p>
              </div>

              {/* Action Hint */}
              <div className="mt-4">
                <span className="font-pixel text-[9px] text-pink-600 group-hover:underline">
                  CLICK TO UNWRAP 🎁
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Cat Companion */}
      <CompanionCat
        message={
          allGiftsOpened
            ? 'Meow! You explored every single surprise! Are you ready for the final message?'
            : 'Take your time and open whichever box you are curious about first!'
        }
        mood={allGiftsOpened ? 'celebrate' : 'idle'}
        className="my-6"
      />

      {/* Grand Finale Button if all opened */}
      {allGiftsOpened && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-8"
        >
          <PixelButton size="lg" variant="accent" onClick={() => goToScene('finale')}>
            <span className="flex items-center gap-2">
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-pulse" />
              VIEW THE GRAND FINALE 💖
            </span>
          </PixelButton>
        </motion.div>
      )}
    </div>
  );
};
