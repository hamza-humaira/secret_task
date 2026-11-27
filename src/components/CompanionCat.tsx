import React from 'react';
import { motion } from 'framer-motion';

interface CompanionCatProps {
  message?: string;
  secondaryMessage?: string;
  mood?: 'idle' | 'happy' | 'celebrate' | 'cozy' | 'peek';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const PinkCatSprite: React.FC<{
  mood?: 'idle' | 'happy' | 'celebrate' | 'cozy' | 'peek';
  className?: string;
}> = ({ mood = 'idle', className = 'w-28 h-28' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} drop-shadow-[3px_3px_0px_#0D1526]`}
      style={{ imageRendering: 'pixelated' }}
    >
      {/* Ground Shadow */}
      {mood !== 'peek' && (
        <ellipse cx="32" cy="59" rx="19" ry="3.5" fill="rgba(8,14,26,0.45)" />
      )}

      {/* Pink Tail */}
      {mood !== 'peek' && (
        <>
          <path
            d="M45 49 Q 56 44 53 33 Q 51 28 47 31"
            fill="none"
            stroke="#1E1B2E"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M45 49 Q 56 44 53 33 Q 51 28 47 31"
            fill="none"
            stroke="#F9A8C9"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Body */}
      {mood !== 'peek' && (
        <>
          <rect
            x="19"
            y="34"
            width="26"
            height="22"
            rx="5"
            fill="#F9A8C9"
            stroke="#1E1B2E"
            strokeWidth="2.5"
          />
          {/* Soft Cream Belly */}
          <rect x="24" y="40" width="16" height="14" rx="4" fill="#FFF0F5" />
        </>
      )}

      {/* Head */}
      <rect
        x="14"
        y="16"
        width="36"
        height="24"
        rx="6"
        fill="#F9A8C9"
        stroke="#1E1B2E"
        strokeWidth="2.5"
      />

      {/* Left Ear */}
      <polygon points="15,18 21,5 28,17" fill="#F9A8C9" stroke="#1E1B2E" strokeWidth="2.5" />
      <polygon points="18,16 21,9 25,16" fill="#F06292" />

      {/* Right Ear */}
      <polygon points="36,17 43,5 49,18" fill="#F9A8C9" stroke="#1E1B2E" strokeWidth="2.5" />
      <polygon points="39,16 43,9 46,16" fill="#F06292" />

      {/* Cute Tiny Pink/Gold Bow on Left Ear */}
      {mood !== 'celebrate' && (
        <g>
          <polygon points="14,15 19,17 15,20" fill="#FFD54F" stroke="#1E1B2E" strokeWidth="1.2" />
          <polygon points="22,14 19,17 23,19" fill="#FFD54F" stroke="#1E1B2E" strokeWidth="1.2" />
          <circle cx="19" cy="17" r="1.8" fill="#F06292" stroke="#1E1B2E" strokeWidth="1" />
        </g>
      )}

      {/* Party Hat (celebrating) */}
      {mood === 'celebrate' && (
        <g>
          <polygon points="27,16 32,3 37,16" fill="#1028A8" stroke="#1E1B2E" strokeWidth="1.8" />
          <line x1="29" y1="11" x2="35" y2="11" stroke="#FFD54F" strokeWidth="2" />
          <circle cx="32" cy="3" r="2.3" fill="#FFD54F" stroke="#1E1B2E" strokeWidth="1" />
        </g>
      )}

      {/* Eyes */}
      {mood === 'cozy' ? (
        <g stroke="#1E1B2E" strokeWidth="2.5" fill="none" strokeLinecap="round">
          <path d="M21 27 L 28 27" />
          <path d="M36 27 L 43 27" />
        </g>
      ) : mood === 'happy' || mood === 'celebrate' ? (
        <g stroke="#1E1B2E" strokeWidth="2.4" fill="none" strokeLinecap="round">
          <path d="M21 28 Q 24.5 23.5 28 28" />
          <path d="M36 28 Q 39.5 23.5 43 28" />
        </g>
      ) : (
        <g fill="#1E1B2E">
          <rect x="22" y="24" width="4.5" height="5.5" rx="1.5" />
          <rect x="37.5" y="24" width="4.5" height="5.5" rx="1.5" />
          <rect x="22.8" y="24.8" width="2" height="2" fill="#FFFFFF" />
          <rect x="38.3" y="24.8" width="2" height="2" fill="#FFFFFF" />
        </g>
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="19" cy="31" rx="3" ry="2" fill="#F06292" opacity="0.65" />
      <ellipse cx="45" cy="31" rx="3" ry="2" fill="#F06292" opacity="0.65" />

      {/* Cute Triangle Nose & :3 Mouth */}
      <polygon points="30.5,29 33.5,29 32,31.2" fill="#AD1457" />
      <path
        d="M28.5 32.5 Q 30.2 34.5 32 32.5 Q 33.8 34.5 35.5 32.5"
        fill="none"
        stroke="#1E1B2E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Whiskers */}
      <line x1="9" y1="28" x2="15" y2="29" stroke="#1E1B2E" strokeWidth="1.6" />
      <line x1="9" y1="32" x2="15" y2="31" stroke="#1E1B2E" strokeWidth="1.6" />
      <line x1="49" y1="29" x2="55" y2="28" stroke="#1E1B2E" strokeWidth="1.6" />
      <line x1="49" y1="31" x2="55" y2="32" stroke="#1E1B2E" strokeWidth="1.6" />

      {/* Cozy Purple Mug (nod to reference image!) */}
      {mood === 'cozy' && (
        <g>
          <rect x="27" y="40" width="11" height="10" rx="1.5" fill="#7E57C2" stroke="#1E1B2E" strokeWidth="1.8" />
          <path d="M38 42 Q 42 42 42 45 Q 42 48 38 48" fill="none" stroke="#1E1B2E" strokeWidth="1.8" />
          <rect x="28.5" y="41" width="8" height="2" fill="#311B92" />
        </g>
      )}

      {/* Paws */}
      {mood === 'peek' ? (
        <>
          <rect x="18" y="37" width="8" height="6" rx="3" fill="#FFF0F5" stroke="#1E1B2E" strokeWidth="2" />
          <rect x="38" y="37" width="8" height="6" rx="3" fill="#FFF0F5" stroke="#1E1B2E" strokeWidth="2" />
        </>
      ) : (
        <>
          <rect x="20" y="52" width="8" height="5.5" rx="2.5" fill="#FFF0F5" stroke="#1E1B2E" strokeWidth="2" />
          <rect x="36" y="52" width="8" height="5.5" rx="2.5" fill="#FFF0F5" stroke="#1E1B2E" strokeWidth="2" />
        </>
      )}
    </svg>
  );
};

export const CompanionCat: React.FC<CompanionCatProps> = ({
  message,
  secondaryMessage,
  mood = 'idle',
  size = 'md',
  className = '',
}) => {
  const sizeClass = {
    sm: 'w-20 h-20',
    md: 'w-28 h-28',
    lg: 'w-32 h-32',
  }[size];

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Retro Cream Speech Bubble */}
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative mb-3 max-w-xs sm:max-w-md px-4 py-3 retro-speech rounded-[2px] text-center"
        >
          <p className="font-pixel text-[10px] sm:text-xs leading-relaxed text-[#1E1B2E]">
            {message}
          </p>
          {secondaryMessage && (
            <p className="font-pixel text-[10px] sm:text-xs leading-relaxed text-[#D81B60] mt-2">
              {secondaryMessage}
            </p>
          )}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-[#4A3B32]" />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-x-6 border-x-transparent border-t-6 border-t-[#FFFDF7]" />
        </motion.div>
      )}

      {/* Pink Cat Visual */}
      <motion.div
        animate={
          mood === 'celebrate'
            ? { y: [0, -10, 0], rotate: [-3, 3, -3] }
            : { y: [0, -4, 0] }
        }
        transition={{ duration: mood === 'celebrate' ? 1.2 : 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex items-center justify-center"
      >
        <PinkCatSprite mood={mood} className={sizeClass} />
      </motion.div>
    </div>
  );
};
