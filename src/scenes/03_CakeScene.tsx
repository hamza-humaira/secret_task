import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGame } from '../context/GameContext';
import { CompanionCat } from '../components/CompanionCat';
import { PixelButton } from '../components/PixelButton';
import { Sparkles, Wind, Gift } from 'lucide-react';

const CANDLE_X = [74, 92, 110, 128, 146];
const CANDLE_COLORS = ['#F8BBD0', '#FFE082', '#D1C4E9', '#C8E6C9', '#FFAB91'];

export const CakeScene: React.FC = () => {
  const { goToScene, cakeState, setCakeState, boyfriendName } = useGame();
  const [blowingProgress, setBlowingProgress] = useState(0);
  const [isHoldingBlow, setIsHoldingBlow] = useState(false);

  const handleLightCandles = () => {
    setCakeState((prev) => ({ ...prev, isLit: true }));
  };

  const handleBlowOut = () => {
    setCakeState((prev) => ({ ...prev, isBlown: true }));
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.5 },
      colors: ['#FFF9C4', '#FFD54F', '#F8BBD0', '#D1C4E9'],
    });
  };

  const handleCutCake = () => {
    setCakeState((prev) => ({ ...prev, isCut: true }));
    confetti({
      particleCount: 110,
      spread: 95,
      origin: { y: 0.55 },
      colors: ['#F8BBD0', '#F48FB1', '#FFD54F', '#C8E6C9'],
    });
  };

  useEffect(() => {
    if (!isHoldingBlow || !cakeState.isLit || cakeState.isBlown) {
      setBlowingProgress(0);
      return;
    }

    const interval = window.setInterval(() => {
      setBlowingProgress((prev) => Math.min(100, prev + 8));
    }, 80);

    return () => window.clearInterval(interval);
  }, [isHoldingBlow, cakeState.isLit, cakeState.isBlown]);

  // Trigger blow-out cleanly when progress reaches 100%
  useEffect(() => {
    if (blowingProgress >= 100 && cakeState.isLit && !cakeState.isBlown) {
      setIsHoldingBlow(false);
      setBlowingProgress(0);
      handleBlowOut();
    }
  }, [blowingProgress, cakeState.isLit, cakeState.isBlown]);

  const catDialog = !cakeState.isLit
    ? `Light the candles first, ${boyfriendName}! 🕯️`
    : !cakeState.isBlown
    ? 'Close your eyes, make a birthday wish, and blow them out~ 💨'
    : !cakeState.isCut
    ? 'Yay! Wish made! Now slice the cake, my love! 🍰'
    : 'So sweet!! Ready to step into your secret gift room? 🎁';

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto text-center px-2 w-full">
      {/* Compact Pastel Header */}
      <div className="pixel-box px-5 py-2.5 rounded-lg mb-3 flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
        <h2 className="font-pixel text-xs sm:text-sm text-[#372F2F]">
          THE BIRTHDAY CAKE 🎂
        </h2>
        <span className="font-retro text-lg text-[#6D4C41]">
          {!cakeState.isLit
            ? '• Step 1: Light the 5 candles'
            : !cakeState.isBlown
            ? '• Step 2: Make a wish & blow!'
            : !cakeState.isCut
            ? '• Step 3: Cut a slice!'
            : '• Ready for gifts! ♡'}
        </span>
      </div>

      {/* Detailed Multi-Tier Pastel Retro Pixel Cake */}
      <div className="relative flex items-center justify-center my-1">
        {/* Warm Candlelight Glow */}
        {cakeState.isLit && !cakeState.isBlown && (
          <motion.div
            animate={{ opacity: [0.45, 0.8, 0.55], scale: [0.96, 1.05, 0.98] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-5 w-64 h-40 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,213,79,0.55) 0%, rgba(248,187,208,0.3) 55%, transparent 75%)',
            }}
          />
        )}

        <svg
          viewBox="0 0 220 185"
          className="w-52 sm:w-80 h-auto drop-shadow-[4px_4px_0px_rgba(74,59,50,0.55)] relative z-10"
          style={{ imageRendering: 'pixelated' }}
        >
          {/* Pedestal Cake Stand */}
          <rect x="86" y="160" width="48" height="10" fill="#F3E5AB" stroke="#4A3B32" strokeWidth="3" />
          <rect x="64" y="168" width="92" height="10" rx="2" fill="#FFFDF7" stroke="#4A3B32" strokeWidth="3" />
          <rect x="24" y="148" width="172" height="13" rx="3" fill="#FFFDF7" stroke="#4A3B32" strokeWidth="3" />
          <rect x="30" y="152" width="160" height="4" fill="#FCE7EC" />

          {/* Bottom Tier — Vanilla Cream & Berry Sponge */}
          <rect x="38" y="100" width="144" height="50" fill="#FFF9C4" stroke="#4A3B32" strokeWidth="3" />
          <rect x="40" y="122" width="140" height="8" fill="#F8BBD0" />
          <rect x="40" y="130" width="140" height="4" fill="#F48FB1" />
          {/* Lavender Frosting Drips */}
          <path
            d="M38 100 H182 V112 H170 V118 H158 V110 H144 V116 H130 V109 H114 V117 H100 V110 H84 V118 H70 V110 H54 V116 H38 Z"
            fill="#E1D5F5"
            stroke="#4A3B32"
            strokeWidth="2.5"
          />
          {/* Piped Icing Pearls & Sprinkles */}
          {[50, 66, 82, 98, 114, 130, 146, 162, 172].map((x) => (
            <circle key={x} cx={x} cy="145" r="3.5" fill="#F8BBD0" stroke="#4A3B32" strokeWidth="1.5" />
          ))}
          <rect x="52" y="136" width="5" height="2.5" fill="#FFD54F" />
          <rect x="92" y="136" width="5" height="2.5" fill="#A5D6A7" />
          <rect x="134" y="135" width="5" height="2.5" fill="#90CAF9" />
          <rect x="160" y="137" width="5" height="2.5" fill="#F48FB1" />

          {/* Top Tier — Sakura Pink Frosted Tier */}
          <rect x="60" y="56" width="100" height="44" fill="#FCE7EC" stroke="#4A3B32" strokeWidth="3" />
          <rect x="62" y="78" width="96" height="6" fill="#F48FB1" />
          {/* Cream Icing Drips */}
          <path
            d="M60 56 H160 V67 H150 V73 H138 V66 H124 V72 H112 V65 H98 V73 H84 V66 H72 V71 H60 Z"
            fill="#FFFDF7"
            stroke="#4A3B32"
            strokeWidth="2.5"
          />
          {/* Cute Pixel Hearts on Top Tier */}
          <text x="74" y="94" fontSize="10" fill="#EC407A">♥</text>
          <text x="106" y="94" fontSize="10" fill="#FFD54F">★</text>
          <text x="138" y="94" fontSize="10" fill="#EC407A">♥</text>

          {/* Glossy Pixel Cherries */}
          {[68, 152].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="52" r="5" fill="#EF5350" stroke="#4A3B32" strokeWidth="2" />
              <rect x={cx - 2} y="49" width="2" height="2" fill="#FFFFFF" />
            </g>
          ))}

          {/* 5 Striped Pixel Candles */}
          {CANDLE_X.map((cx, i) => (
            <g key={cx}>
              <rect
                x={cx - 4}
                y="30"
                width="8"
                height="26"
                fill={CANDLE_COLORS[i]}
                stroke="#4A3B32"
                strokeWidth="2"
              />
              <rect x={cx - 3} y="36" width="6" height="3" fill="#FFFFFF" opacity="0.75" />
              <rect x={cx - 3} y="45" width="6" height="3" fill="#FFFFFF" opacity="0.75" />
              <rect x={cx - 1} y="25" width="2" height="5" fill="#4A3B32" />

              {/* Animated Multi-Layer Pixel Flame */}
              {cakeState.isLit && !cakeState.isBlown && (
                <motion.g
                  animate={{ y: [0, -2, 0.5, -1.5, 0], scaleY: [1, 1.12, 0.94, 1.08, 1] }}
                  transition={{ duration: 0.45 + i * 0.08, repeat: Infinity }}
                  style={{ originX: `${cx}px`, originY: '25px' }}
                >
                  <polygon
                    points={`${cx},7 ${cx - 6},19 ${cx - 3},25 ${cx + 3},25 ${cx + 6},19`}
                    fill="#FF9800"
                    stroke="#4A3B32"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points={`${cx},12 ${cx - 3.5},20 ${cx},24 ${cx + 3.5},20`}
                    fill="#FFEB3B"
                  />
                  <rect x={cx - 1.5} y="19" width="3" height="3" fill="#FFFFFF" />
                </motion.g>
              )}

              {/* Pixel Smoke Wisps when Blown Out */}
              {cakeState.isBlown && (
                <motion.g
                  initial={{ opacity: 0.85, y: 0 }}
                  animate={{ opacity: 0, y: -22 }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
                >
                  <rect x={cx - 2} y="16" width="4" height="4" fill="#B0BEC5" opacity="0.75" />
                  <rect x={cx} y="10" width="3" height="3" fill="#CFD8DC" opacity="0.6" />
                </motion.g>
              )}
            </g>
          ))}

          {/* Cut Slice Reveal */}
          {cakeState.isCut && (
            <motion.g
              initial={{ x: 0, opacity: 0 }}
              animate={{ x: 10, opacity: 1 }}
              transition={{ type: 'spring', bounce: 0.4 }}
            >
              <polygon
                points="110,102 152,102 152,148 110,148"
                fill="#4A3B32"
                opacity="0.25"
              />
              <rect x="116" y="108" width="60" height="36" fill="#FFFDF7" stroke="#4A3B32" strokeWidth="3" />
              <rect x="118" y="118" width="56" height="7" fill="#F8BBD0" />
              <rect x="118" y="129" width="56" height="6" fill="#F48FB1" />
              <text x="124" y="116" fontSize="7" fill="#4A3B32" fontFamily="monospace" fontWeight="bold">
                YUM! 🍰
              </text>
            </motion.g>
          )}
        </svg>
      </div>

      {/* Blowing Progress Bar — fixed reserved height so pressing HOLD TO BLOW never shifts the button! */}
      {cakeState.isLit && !cakeState.isBlown && (
        <div
          className={`w-60 max-w-full my-1.5 transition-opacity duration-150 ${
            isHoldingBlow ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="w-full bg-white border-2 border-[#4A3B32] h-4 p-0.5 rounded">
            <div
              className="bg-pastel-rose h-full transition-all duration-75"
              style={{ width: `${blowingProgress}%` }}
            />
          </div>
          <p className="font-pixel text-[9px] text-rose-500 mt-1">BLOWING... 💨</p>
        </div>
      )}

      {/* Pink Cat Helper */}
      <CompanionCat
        message={catDialog}
        mood={cakeState.isCut ? 'celebrate' : 'happy'}
        size="sm"
        className="my-2"
      />

      {/* Action Controls */}
      <div className="flex flex-wrap justify-center gap-3 mt-1">
        {!cakeState.isLit && (
          <PixelButton variant="accent" onClick={handleLightCandles}>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              LIGHT CANDLES 🔥
            </span>
          </PixelButton>
        )}

        {cakeState.isLit && !cakeState.isBlown && (
          <div className="flex flex-wrap justify-center gap-2">
            <PixelButton
              variant="secondary"
              className="touch-none select-none"
              onContextMenu={(e) => e.preventDefault()}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setIsHoldingBlow(true);
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
                setIsHoldingBlow(false);
              }}
              onPointerCancel={() => setIsHoldingBlow(false)}
              onLostPointerCapture={() => setIsHoldingBlow(false)}
            >
              <span className="flex items-center gap-2">
                <Wind className="w-4 h-4 text-sky-500" />
                HOLD TO BLOW 💨
              </span>
            </PixelButton>
            <PixelButton variant="primary" size="sm" onClick={handleBlowOut}>
              (Quick Blow)
            </PixelButton>
          </div>
        )}

        {cakeState.isBlown && !cakeState.isCut && (
          <PixelButton variant="primary" onClick={handleCutCake}>
            <span>SLICE THE CAKE 🍰</span>
          </PixelButton>
        )}

        {cakeState.isCut && (
          <PixelButton size="lg" variant="mint" onClick={() => goToScene('gift_room')}>
            <span className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-emerald-800" />
              ENTER THE GIFT ROOM 🎁
            </span>
          </PixelButton>
        )}
      </div>
    </div>
  );
};
