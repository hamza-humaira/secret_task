import React from 'react';
import { motion } from 'framer-motion';

interface CompanionCatProps {
  message?: string;
  mood?: 'idle' | 'happy' | 'celebrate' | 'sleeping';
  className?: string;
}

export const CompanionCat: React.FC<CompanionCatProps> = ({
  message = "Meow! Happy Birthday, Hamza!",
  mood = 'idle',
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Speech Bubble */}
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative mb-3 max-w-xs sm:max-w-md px-4 py-3 bg-white border-4 border-[#4A3B32] shadow-[4px_4px_0px_0px_#4A3B32] rounded-lg"
        >
          <p className="font-pixel text-[11px] sm:text-xs leading-relaxed text-[#372F2F]">
            {message}
          </p>
          {/* Speech bubble arrow pointer */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-[#4A3B32]" />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-x-6 border-x-transparent border-t-6 border-t-white" />
        </motion.div>
      )}

      {/* Pixel Cat Visual */}
      <motion.div
        animate={
          mood === 'celebrate'
            ? { y: [0, -8, 0], rotate: [-2, 2, -2] }
            : { y: [0, -4, 0] }
        }
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-28 h-28 flex items-center justify-center"
      >
        {/* Pixel Cat Graphic (Cute SVG pixel art) */}
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full drop-shadow-[2px_2px_0px_#4A3B32]"
          style={{ imageRendering: 'pixelated' }}
        >
          {/* Shadow */}
          <ellipse cx="32" cy="58" rx="20" ry="4" fill="#E0D7D0" />

          {/* Tail */}
          <path
            d="M44 48 Q 54 44 52 34 Q 50 30 46 32"
            fill="none"
            stroke="#4A3B32"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M44 48 Q 54 44 52 34 Q 50 30 46 32"
            fill="none"
            stroke="#FFA726"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Body */}
          <rect x="20" y="32" width="24" height="24" rx="4" fill="#FFA726" stroke="#4A3B32" strokeWidth="2" />
          {/* White Belly */}
          <rect x="25" y="38" width="14" height="15" rx="3" fill="#FFF8E1" />

          {/* Head */}
          <rect x="16" y="16" width="32" height="22" rx="4" fill="#FFA726" stroke="#4A3B32" strokeWidth="2" />

          {/* Left Ear */}
          <polygon points="17,16 23,6 27,16" fill="#FFA726" stroke="#4A3B32" strokeWidth="2" />
          <polygon points="19,15 23,9 25,15" fill="#FF8A80" />

          {/* Right Ear */}
          <polygon points="37,16 41,6 47,16" fill="#FFA726" stroke="#4A3B32" strokeWidth="2" />
          <polygon points="39,15 41,9 45,15" fill="#FF8A80" />

          {/* Party Hat (if celebrating) */}
          {mood === 'celebrate' && (
            <g>
              <polygon points="28,16 32,4 36,16" fill="#FF4081" stroke="#4A3B32" strokeWidth="1.5" />
              <circle cx="32" cy="4" r="2" fill="#FFEB3B" />
              <line x1="30" y1="12" x2="34" y2="12" stroke="#FFEB3B" strokeWidth="1.5" />
            </g>
          )}

          {/* Eyes */}
          {mood === 'happy' || mood === 'celebrate' ? (
            <g stroke="#4A3B32" strokeWidth="2" fill="none" strokeLinecap="round">
              <path d="M23 26 Q 26 23 29 26" />
              <path d="M35 26 Q 38 23 41 26" />
            </g>
          ) : (
            <g fill="#4A3B32">
              <rect x="24" y="24" width="4" height="5" rx="1" />
              <rect x="36" y="24" width="4" height="5" rx="1" />
              {/* Eye sparkle */}
              <rect x="24" y="24" width="2" height="2" fill="#FFFFFF" />
              <rect x="36" y="24" width="2" height="2" fill="#FFFFFF" />
            </g>
          )}

          {/* Pink Cheeks */}
          <circle cx="21" cy="30" r="2.5" fill="#FF8A80" opacity="0.8" />
          <circle cx="43" cy="30" r="2.5" fill="#FF8A80" opacity="0.8" />

          {/* Nose & Mouth */}
          <polygon points="31,28 33,28 32,30" fill="#E91E63" />
          <path
            d="M30 31 Q 32 33 34 31"
            fill="none"
            stroke="#4A3B32"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Whiskers */}
          <line x1="12" y1="27" x2="18" y2="28" stroke="#4A3B32" strokeWidth="1.5" />
          <line x1="12" y1="31" x2="18" y2="30" stroke="#4A3B32" strokeWidth="1.5" />
          <line x1="46" y1="28" x2="52" y2="27" stroke="#4A3B32" strokeWidth="1.5" />
          <line x1="46" y1="30" x2="52" y2="31" stroke="#4A3B32" strokeWidth="1.5" />

          {/* Paws */}
          <rect x="22" y="52" width="7" height="5" rx="2" fill="#FFF8E1" stroke="#4A3B32" strokeWidth="1.5" />
          <rect x="35" y="52" width="7" height="5" rx="2" fill="#FFF8E1" stroke="#4A3B32" strokeWidth="1.5" />
        </svg>
      </motion.div>
    </div>
  );
};
