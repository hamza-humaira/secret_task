import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { LETTER_CONTENT } from '../data/letter';
import { PixelButton } from '../components/PixelButton';
import { ArrowLeft, Mail, Heart, Sparkles } from 'lucide-react';

export const LetterScene: React.FC = () => {
  const { goToScene } = useGame();
  const [isOpen, setIsOpen] = useState(false);
  const [displayedTextLength, setDisplayedTextLength] = useState(0);

  const fullLetter = LETTER_CONTENT.paragraphs.join('\n\n');

  useEffect(() => {
    if (!isOpen) return;
    if (displayedTextLength < fullLetter.length) {
      const timer = setTimeout(() => {
        setDisplayedTextLength((prev) => Math.min(prev + 2, fullLetter.length));
      }, 15);
      return () => clearTimeout(timer);
    }
  }, [isOpen, displayedTextLength, fullLetter.length]);

  const handleSkipAnimation = () => {
    setDisplayedTextLength(fullLetter.length);
  };

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto px-2 w-full">
      {/* Top Navigation */}
      <div className="w-full flex justify-between items-center mb-4">
        <PixelButton size="sm" variant="secondary" onClick={() => goToScene('gift_room')}>
          <span className="flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            GIFT ROOM
          </span>
        </PixelButton>
        <span className="font-pixel text-[9px] px-2.5 py-1 bg-white text-[#4A3B32] border-2 border-[#4A3B32] rounded">
          GIFT 01 / 04
        </span>
      </div>

      {!isOpen ? (
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center my-4 text-center"
        >
          <div className="pixel-box-pink p-5 rounded-lg mb-6 max-w-md">
            <h2 className="font-pixel text-xs sm:text-sm text-[#372F2F] mb-2">
              A LETTER FROM MY HEART 💌
            </h2>
            <p className="font-retro text-xl text-[#5D4037]">
              Sealed with love from Humaira. Tap the heart seal to open and read.
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsOpen(true)}
            className="cursor-pointer relative w-64 h-44 bg-[#FFF9C4] border-4 border-[#4A3B32] shadow-[6px_6px_0px_0px_#4A3B32] rounded flex flex-col items-center justify-center p-4 hover:bg-[#FFF59D] transition-colors"
          >
            <Mail className="w-12 h-12 text-[#FF8A80] mb-2" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-rose-400 border-2 border-[#4A3B32] rounded-full flex items-center justify-center shadow">
              <Heart className="w-6 h-6 fill-white text-white animate-pulse" />
            </div>
            <p className="font-pixel text-[9px] text-[#4A3B32] mt-8">
              CLICK TO OPEN 💖
            </p>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full pixel-box rounded-lg p-4 sm:p-8 relative max-h-[72dvh] overflow-y-auto"
        >
          <div className="flex justify-between items-center border-b-2 border-[#4A3B32] pb-3 mb-4">
            <div>
              <p className="font-pixel text-xs text-[#E91E63]">{LETTER_CONTENT.recipient},</p>
              <p className="font-retro text-base text-[#795548]">{LETTER_CONTENT.date}</p>
            </div>
            <Sparkles className="w-5 h-5 text-pastel-gold" />
          </div>

          <div className="font-body text-xs sm:text-sm leading-relaxed text-[#372F2F] whitespace-pre-line min-h-[190px]">
            {fullLetter.slice(0, displayedTextLength)}
            {displayedTextLength < fullLetter.length && (
              <span className="inline-block w-2 h-4 bg-pink-500 animate-pulse ml-0.5" />
            )}
          </div>

          {displayedTextLength >= fullLetter.length && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-5 pt-3 border-t-2 border-[#4A3B32]/30 text-right"
            >
              <p className="font-pixel text-[11px] sm:text-xs text-rose-600 whitespace-pre-line leading-relaxed">
                {LETTER_CONTENT.signature}
              </p>
            </motion.div>
          )}

          <div className="mt-6 flex justify-between items-center pt-3 border-t border-dashed border-[#4A3B32]">
            {displayedTextLength < fullLetter.length ? (
              <button
                onClick={handleSkipAnimation}
                className="font-pixel text-[9px] text-pink-600 underline hover:text-pink-800 cursor-pointer"
              >
                Skip Typewriter ⏩
              </button>
            ) : (
              <div />
            )}

            <PixelButton size="sm" variant="mint" onClick={() => goToScene('gift_room')}>
              BACK TO GIFTS ➜
            </PixelButton>
          </div>
        </motion.div>
      )}
    </div>
  );
};
