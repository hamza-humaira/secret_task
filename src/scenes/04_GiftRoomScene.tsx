import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGame, GiftId } from '../context/GameContext';
import { GIFTS_DATA } from '../data/gifts';
import { PixelButton } from '../components/PixelButton';
import { Sparkles, CheckCircle2, Heart } from 'lucide-react';

const GiftMatchingIcon: React.FC<{ giftId: GiftId }> = ({ giftId }) => {
  switch (giftId) {
    case 'letter':
      // Retro Pixel Love Letter with Heart Wax Seal
      return (
        <svg viewBox="0 0 64 64" className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[3px_3px_0px_rgba(74,59,50,0.4)]" style={{ imageRendering: 'pixelated' }}>
          <rect x="6" y="10" width="3" height="3" fill="#FFD54F" />
          <rect x="55" y="12" width="3" height="3" fill="#F48FB1" />
          {/* Envelope Body */}
          <rect x="8" y="18" width="48" height="34" rx="2" fill="#FFF9C4" stroke="#4A3B32" strokeWidth="3" />
          {/* Inner Envelope Shading */}
          <rect x="11" y="45" width="42" height="4" fill="#F3E5AB" />
          {/* Envelope Flap Lines */}
          <polyline points="10,20 32,38 54,20" fill="none" stroke="#4A3B32" strokeWidth="3" />
          <line x1="10" y1="50" x2="25" y2="35" stroke="#4A3B32" strokeWidth="2.5" />
          <line x1="54" y1="50" x2="39" y2="35" stroke="#4A3B32" strokeWidth="2.5" />
          {/* Heart Wax Seal */}
          <circle cx="32" cy="36" r="8" fill="#F06292" stroke="#4A3B32" strokeWidth="2.5" />
          <path d="M29 35 C29 33 32 33 32 35 C32 33 35 33 35 35 C35 37.5 32 39.5 32 39.5 C32 39.5 29 37.5 29 35 Z" fill="#FFFDF7" />
        </svg>
      );

    case 'bouquet':
      // Retro Pixel Wrapped Floral Bouquet
      return (
        <svg viewBox="0 0 64 64" className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[3px_3px_0px_rgba(74,59,50,0.4)]" style={{ imageRendering: 'pixelated' }}>
          <rect x="8" y="11" width="3" height="3" fill="#FFD54F" />
          <rect x="53" y="10" width="3" height="3" fill="#F48FB1" />
          {/* Leaves Back */}
          <ellipse cx="20" cy="24" rx="6" ry="10" transform="rotate(-25 20 24)" fill="#66BB6A" stroke="#4A3B32" strokeWidth="2" />
          <ellipse cx="44" cy="24" rx="6" ry="10" transform="rotate(25 44 24)" fill="#66BB6A" stroke="#4A3B32" strokeWidth="2" />
          <ellipse cx="32" cy="18" rx="6" ry="10" fill="#81C784" stroke="#4A3B32" strokeWidth="2" />
          {/* Pixel Flowers */}
          {/* Pink Rose Left */}
          <rect x="14" y="18" width="12" height="12" rx="2" fill="#F48FB1" stroke="#4A3B32" strokeWidth="2" />
          <rect x="18" y="22" width="4" height="4" fill="#FCE4EC" />
          {/* Sunflower Center */}
          <rect x="26" y="11" width="12" height="12" rx="2" fill="#FFD54F" stroke="#4A3B32" strokeWidth="2" />
          <rect x="30" y="15" width="4" height="4" fill="#6D4C41" />
          {/* Lavender Right */}
          <rect x="38" y="18" width="12" height="12" rx="2" fill="#CE93D8" stroke="#4A3B32" strokeWidth="2" />
          <rect x="42" y="22" width="4" height="4" fill="#F3E5F5" />
          {/* Red Rose Front */}
          <rect x="25" y="22" width="14" height="12" rx="2" fill="#EF5350" stroke="#4A3B32" strokeWidth="2" />
          <rect x="30" y="26" width="4" height="4" fill="#FFCDD2" />
          {/* Kraft Pastel Paper Cone Wrap */}
          <polygon points="16,32 48,32 37,56 27,56" fill="#FFE0B2" stroke="#4A3B32" strokeWidth="2.5" />
          {/* Pink Bow Ribbon */}
          <rect x="25" y="40" width="14" height="5" fill="#F06292" stroke="#4A3B32" strokeWidth="2" />
          <circle cx="32" cy="42.5" r="3" fill="#FFD54F" stroke="#4A3B32" strokeWidth="1.5" />
        </svg>
      );

    case 'cinema':
      // Retro Pixel Cassette Tape Player Icon
      return (
        <svg viewBox="0 0 64 64" className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[3px_3px_0px_rgba(74,59,50,0.4)]" style={{ imageRendering: 'pixelated' }}>
          <rect x="7" y="10" width="3" height="3" fill="#FFD54F" />
          <rect x="54" y="12" width="3" height="3" fill="#B39DDB" />
          {/* Cassette Body */}
          <rect x="6" y="16" width="52" height="34" rx="3" fill="#F8BBD0" stroke="#4A3B32" strokeWidth="3" />
          {/* Label */}
          <rect x="11" y="20" width="42" height="18" fill="#FFFDF7" stroke="#4A3B32" strokeWidth="2" />
          <rect x="13" y="22" width="38" height="3" fill="#B39DDB" />
          {/* Reel Window */}
          <rect x="17" y="27" width="30" height="9" fill="#4A3B32" />
          <circle cx="24" cy="31.5" r="3.2" fill="#FFFDF7" />
          <circle cx="24" cy="31.5" r="1.4" fill="#4A3B32" />
          <circle cx="40" cy="31.5" r="3.2" fill="#FFFDF7" />
          <circle cx="40" cy="31.5" r="1.4" fill="#4A3B32" />
          <rect x="28" y="30" width="8" height="3" fill="#A1887F" />
          {/* Bottom Trapezoid */}
          <polygon points="18,50 22,42 42,42 46,50" fill="#4A3B32" />
          <circle cx="26" cy="46.5" r="1.5" fill="#FFFDF7" />
          <circle cx="38" cy="46.5" r="1.5" fill="#FFFDF7" />
        </svg>
      );

    case 'gallery':
      // Retro Pixel Stacked Polaroid Photos
      return (
        <svg viewBox="0 0 64 64" className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[3px_3px_0px_rgba(74,59,50,0.4)]" style={{ imageRendering: 'pixelated' }}>
          <rect x="6" y="10" width="3" height="3" fill="#FFD54F" />
          <rect x="54" y="11" width="3" height="3" fill="#F48FB1" />
          {/* Back Tilted Polaroid */}
          <g transform="rotate(-10 28 32)">
            <rect x="10" y="14" width="32" height="38" fill="#EDE7F6" stroke="#4A3B32" strokeWidth="2.5" />
            <rect x="14" y="18" width="24" height="22" fill="#B3E5FC" stroke="#4A3B32" strokeWidth="1.5" />
          </g>
          {/* Front Polaroid */}
          <g transform="rotate(6 38 34)">
            <rect x="20" y="14" width="34" height="40" fill="#FFFDF7" stroke="#4A3B32" strokeWidth="2.5" />
            {/* Sunset Photo Inside */}
            <rect x="24" y="18" width="26" height="23" fill="#FCE7EC" stroke="#4A3B32" strokeWidth="2" />
            <rect x="25" y="31" width="24" height="9" fill="#A5D6A7" />
            <circle cx="37" cy="26" r="4" fill="#FFD54F" />
            {/* Tiny Heart Caption */}
            <text x="34" y="50" fontSize="9" fill="#EC407A">♥</text>
          </g>
        </svg>
      );
  }
};

export const GiftRoomScene: React.FC = () => {
  const {
    goToScene,
    openedGifts,
    allGiftsOpened,
    markGiftOpened,
    boyfriendName,
    setIsAudioPlaying,
  } = useGame();

  // Ensure background music is active in the Gift Room
  useEffect(() => {
    setIsAudioPlaying(true);
  }, [setIsAudioPlaying]);

  const handleOpenGift = (giftId: GiftId, targetScene: Parameters<typeof goToScene>[0]) => {
    markGiftOpened(giftId);
    goToScene(targetScene);
  };

  const openedCount = Object.values(openedGifts).filter(Boolean).length;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto text-center px-2">
      {/* Compact Pastel Header */}
      <div className="pixel-box-pink px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-lg mb-3.5 sm:mb-5 w-full max-w-2xl flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pastel-gold shrink-0" />
          <h2 className="font-pixel text-[10px] sm:text-sm text-[#372F2F]">
            {boyfriendName.toUpperCase()}&apos;S SECRET GIFT ROOM 🎁
          </h2>
        </div>
        <span className="font-pixel text-[8px] sm:text-[9px] px-2 py-0.5 sm:px-2.5 sm:py-1 bg-white text-[#4A3B32] border-2 border-[#4A3B32] rounded">
          OPENED: {openedCount} / 4
        </span>
      </div>

      {/* ALL 4 GIFTS SIDE-BY-SIDE (2x2 on mobile phones, 4-in-a-row on desktop!) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 w-full">
        {GIFTS_DATA.map((gift) => {
          const isOpened = openedGifts[gift.id];
          return (
            <motion.button
              key={gift.id}
              whileHover={{ y: -6, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleOpenGift(gift.id, gift.targetScene)}
              className="pixel-box cursor-pointer p-2.5 sm:p-4 flex flex-col items-center justify-between rounded-lg hover:bg-[#FFF0F5] transition-colors text-center group"
            >
              {/* Badge & Open Status */}
              <div className="w-full flex justify-between items-center mb-1 sm:mb-2">
                <span className="font-pixel text-[7px] sm:text-[8px] px-1.5 py-0.5 bg-pastel-lavender border border-[#4A3B32] rounded text-[#4A3B32]">
                  #{gift.badge}
                </span>
                {isOpened ? (
                  <span className="inline-flex items-center gap-0.5 text-[7px] sm:text-[8px] font-pixel text-emerald-700 bg-emerald-100 px-1 sm:px-1.5 py-0.5 rounded border border-emerald-500">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    DONE
                  </span>
                ) : (
                  <span className="text-[7px] sm:text-[8px] font-pixel text-pink-600 animate-pulse">
                    ★ NEW
                  </span>
                )}
              </div>

              {/* Matching Bespoke Retro Pixel Icon */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="my-1 sm:my-2 scale-90 sm:scale-100"
              >
                <GiftMatchingIcon giftId={gift.id} />
              </motion.div>

              {/* Title & Tagline */}
              <div className="mt-0.5 sm:mt-1">
                <h3 className="font-pixel text-[8px] sm:text-[10px] text-[#372F2F] leading-snug sm:leading-relaxed mb-1">
                  {gift.title}
                </h3>
                <p className="font-retro text-xs sm:text-base text-[#6D4C41] leading-tight hidden sm:block">
                  {gift.tagline}
                </p>
              </div>

              {/* Hover Prompt */}
              <div className="mt-2 sm:mt-3 w-full py-1 bg-pastel-pink text-[#4A3B32] font-pixel text-[7px] sm:text-[8px] border-2 border-[#4A3B32] rounded group-hover:bg-pastel-rose transition-colors">
                OPEN GIFT ➜
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Hint / Finale Trigger */}
      <div className="mt-5 flex flex-col items-center gap-3">
        {!allGiftsOpened ? (
          <p className="font-retro text-lg sm:text-xl text-[#3D2C4D] bg-[#FFFDF9]/92 border-2 border-[#3D2C4D] px-4 py-1 rounded shadow-[2px_2px_0px_rgba(61,44,77,0.85)]">
            Pick any gift above to open your surprise, {boyfriendName} ♡
          </p>
        ) : (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <PixelButton size="lg" variant="accent" onClick={() => goToScene('finale')}>
              <span className="flex items-center gap-2">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                LEAVE THE ROOM 🚪✨
              </span>
            </PixelButton>
          </motion.div>
        )}
      </div>
    </div>
  );
};
