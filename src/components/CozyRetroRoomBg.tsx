import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type SkyMode = 'sunset' | 'twilight' | 'morning';

const SKY_STYLES: Record<SkyMode, { bg: string; moon: boolean }> = {
  sunset: {
    bg: 'linear-gradient(180deg, #E57399 0%, #FFB74D 55%, #FFF176 100%)',
    moon: false,
  },
  twilight: {
    bg: 'linear-gradient(180deg, #283593 0%, #5E35B1 55%, #EC407A 100%)',
    moon: true,
  },
  morning: {
    bg: 'linear-gradient(180deg, #64B5F6 0%, #B3E5FC 65%, #FFF59D 100%)',
    moon: false,
  },
};

const FAIRY_COLORS = ['#FFD54F', '#F48FB1', '#B39DDB', '#81C784', '#FF8A65', '#FFF176'];

// Cheeky Black Pixel Cat doing the viral "6... 7..." alternating hand-weighing meme once!
const BlackCatSixSeven: React.FC<{ activeNumber: '6' | '7'; compact?: boolean }> = ({
  activeNumber,
  compact = false,
}) => (
  <div className="relative flex flex-col items-center pointer-events-none select-none">
    {/* Viral "6" / "7" Speech Bubble */}
    <motion.div
      key={activeNumber}
      initial={{ scale: 0.75, y: 4 }}
      animate={{ scale: 1.06, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 14 }}
      className={`mb-0.5 bg-[#FFFDF7] border-2 sm:border-[3px] border-[#4A3B32] shadow-[2px_2px_0px_#4A3B32] rounded-lg relative ${
        compact ? 'px-2 py-0.5' : 'px-3 py-1'
      }`}
    >
      <span className={`font-pixel text-[#1E1B2E] ${compact ? 'text-[10px]' : 'text-sm sm:text-base'}`}>
        &ldquo;{activeNumber}&rdquo;
      </span>
      <span className={`ml-1 font-retro text-[#EC407A] ${compact ? 'text-xs' : 'text-sm'}`}>
        {activeNumber === '6' ? '6...' : '7!!'}
      </span>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-x-[5px] border-x-transparent border-t-[6px] border-t-[#4A3B32]" />
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-x-[3px] border-x-transparent border-t-[4px] border-t-[#FFFDF7]" />
    </motion.div>

    {/* Black Cat Head + Alternating Up/Down Moving Paws */}
    <div className={`relative flex items-end justify-center ${compact ? 'w-20 h-12' : 'w-32 h-20'}`}>
      {/* LEFT PAW */}
      <motion.div
        animate={{ y: activeNumber === '6' ? (compact ? -8 : -14) : 3, rotate: activeNumber === '6' ? -10 : 8 }}
        transition={{ type: 'spring', stiffness: 320, damping: 15 }}
        className="absolute left-0 bottom-1 z-30"
      >
        <svg
          viewBox="0 0 28 24"
          className={`${compact ? 'w-5 h-4' : 'w-8 h-7'} drop-shadow-[1px_2px_0px_rgba(0,0,0,0.45)]`}
          style={{ imageRendering: 'pixelated' }}
        >
          <rect x="4" y="10" width="18" height="10" rx="4" fill="#23202E" stroke="#121018" strokeWidth="2" />
          <circle cx="9" cy="14" r="1.8" fill="#F48FB1" />
          <circle cx="14" cy="13" r="1.8" fill="#F48FB1" />
          <circle cx="19" cy="14" r="1.8" fill="#F48FB1" />
          <ellipse cx="14" cy="17.5" rx="3" ry="1.8" fill="#F48FB1" />
        </svg>
      </motion.div>

      {/* BLACK CAT HEAD */}
      <svg
        viewBox="0 0 64 52"
        className={`${compact ? 'w-12 h-10' : 'w-20 h-16'} z-20 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)]`}
        style={{ imageRendering: 'pixelated' }}
      >
        <polygon points="14,20 20,4 28,18" fill="#23202E" stroke="#121018" strokeWidth="2.5" />
        <polygon points="17,18 20,9 25,17" fill="#F48FB1" />
        <polygon points="36,18 44,4 50,20" fill="#23202E" stroke="#121018" strokeWidth="2.5" />
        <polygon points="39,17 44,9 47,18" fill="#F48FB1" />
        <rect x="13" y="16" width="38" height="28" rx="6" fill="#23202E" stroke="#121018" strokeWidth="2.5" />
        <rect x="20" y="24" width="7" height="7" rx="1.5" fill="#FFD54F" />
        <rect x="37" y="24" width="7" height="7" rx="1.5" fill="#FFD54F" />
        <rect x={activeNumber === '6' ? '21' : '24'} y="26" width="3" height="4" fill="#121018" />
        <rect x={activeNumber === '6' ? '38' : '41'} y="26" width="3" height="4" fill="#121018" />
        <rect x="21" y="25" width="1.5" height="1.5" fill="#FFFFFF" />
        <rect x="38" y="25" width="1.5" height="1.5" fill="#FFFFFF" />
        <polygon points="30.5,32 33.5,32 32,34" fill="#F48FB1" />
        <path
          d="M27.5 36 Q30 38.5 32 36 Q34 38.5 36.5 36"
          fill="none"
          stroke="#FFFDF7"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line x1="6" y1="30" x2="14" y2="31" stroke="#FFFDF7" strokeWidth="1.4" opacity="0.85" />
        <line x1="6" y1="35" x2="14" y2="34" stroke="#FFFDF7" strokeWidth="1.4" opacity="0.85" />
        <line x1="50" y1="31" x2="58" y2="30" stroke="#FFFDF7" strokeWidth="1.4" opacity="0.85" />
        <line x1="50" y1="34" x2="58" y2="35" stroke="#FFFDF7" strokeWidth="1.4" opacity="0.85" />
      </svg>

      {/* RIGHT PAW */}
      <motion.div
        animate={{ y: activeNumber === '7' ? (compact ? -8 : -14) : 3, rotate: activeNumber === '7' ? 10 : -8 }}
        transition={{ type: 'spring', stiffness: 320, damping: 15 }}
        className="absolute right-0 bottom-1 z-30"
      >
        <svg
          viewBox="0 0 28 24"
          className={`${compact ? 'w-5 h-4' : 'w-8 h-7'} drop-shadow-[1px_2px_0px_rgba(0,0,0,0.45)]`}
          style={{ imageRendering: 'pixelated' }}
        >
          <rect x="6" y="10" width="18" height="10" rx="4" fill="#23202E" stroke="#121018" strokeWidth="2" />
          <circle cx="9" cy="14" r="1.8" fill="#F48FB1" />
          <circle cx="14" cy="13" r="1.8" fill="#F48FB1" />
          <circle cx="19" cy="14" r="1.8" fill="#F48FB1" />
          <ellipse cx="14" cy="17.5" rx="3" ry="1.8" fill="#F48FB1" />
        </svg>
      </motion.div>
    </div>
  </div>
);

export const CozyRetroRoomBg: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [skyMode, setSkyMode] = useState<SkyMode>('twilight');
  const [lightsOn, setLightsOn] = useState(true);
  const [lampOn, setLampOn] = useState(true);
  const [plantHearts, setPlantHearts] = useState<number[]>([]);

  const [showBlackCat, setShowBlackCat] = useState(false);
  const [sixSevenBeat, setSixSevenBeat] = useState<'6' | '7'>('6');
  const beatTimerRef = useRef<number | null>(null);
  const hideCatTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (beatTimerRef.current) window.clearTimeout(beatTimerRef.current);
      if (hideCatTimerRef.current) window.clearTimeout(hideCatTimerRef.current);
    };
  }, []);

  const handleWindowClick = () => {
    const order: SkyMode[] = ['twilight', 'sunset', 'morning'];
    const next = order[(order.indexOf(skyMode) + 1) % order.length];
    setSkyMode(next);

    if (beatTimerRef.current) window.clearTimeout(beatTimerRef.current);
    if (hideCatTimerRef.current) window.clearTimeout(hideCatTimerRef.current);

    setSixSevenBeat('6');
    setShowBlackCat(true);

    beatTimerRef.current = window.setTimeout(() => {
      setSixSevenBeat('7');
    }, 750);

    hideCatTimerRef.current = window.setTimeout(() => {
      setShowBlackCat(false);
    }, 1650);
  };

  const handleWaterPlant = () => {
    const id = Date.now();
    setPlantHearts((prev) => [...prev.slice(-4), id]);
    window.setTimeout(() => {
      setPlantHearts((prev) => prev.filter((item) => item !== id));
    }, 1200);
  };

  return (
    <div className="min-h-[100dvh] w-full cozy-wallpaper relative overflow-x-hidden flex flex-col justify-between">
      {/* Warm Retro Lamp Ambient Glow Overlay */}
      {lampOn && (
        <div
          className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle at 12% 24%, rgba(255, 213, 79, 0.36) 0%, transparent 46%), radial-gradient(circle at 86% 22%, rgba(244, 143, 177, 0.25) 0%, transparent 45%)',
          }}
        />
      )}

      {/* Subtle Retro CRT Scanlines */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #4A3B32 0px, #4A3B32 1px, transparent 1px, transparent 4px)',
        }}
      />

      {/* Interactive Top Fairy Lights Garland */}
      <div
        onClick={() => setLightsOn((v) => !v)}
        title="Click fairy lights to toggle twinkle ✨"
        className="fixed top-0 inset-x-0 z-10 h-10 sm:h-12 flex items-start justify-around px-4 sm:px-6 pointer-events-auto cursor-pointer select-none"
      >
        <svg
          className="absolute top-0 inset-x-0 w-full h-8 sm:h-10 pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 1200 40"
        >
          <path
            d="M0,4 Q150,36 300,8 T600,10 T900,8 T1200,6"
            fill="none"
            stroke="#4A3B32"
            strokeWidth="3"
            opacity="0.7"
          />
        </svg>
        {[...Array(10)].map((_, idx) => {
          const color = FAIRY_COLORS[idx % FAIRY_COLORS.length];
          return (
            <motion.div
              key={idx}
              animate={lightsOn ? { opacity: [0.65, 1, 0.7], scale: [0.92, 1.15, 0.95] } : { opacity: 0.3 }}
              transition={{ duration: 1.6 + (idx % 4) * 0.35, repeat: Infinity }}
              className="mt-2.5 sm:mt-4 w-3 h-3.5 sm:w-3.5 sm:h-4 rounded-b-full border-2 border-[#4A3B32]"
              style={{
                backgroundColor: lightsOn ? color : '#D7CCC8',
                boxShadow: lightsOn ? `0 0 12px ${color}` : 'none',
              }}
            />
          );
        })}
      </div>

      {/* Rich Retro 16-Bit Caramel Wooden Wainscoting (behind content) */}
      <div className="pointer-events-none fixed bottom-0 inset-x-0 h-14 sm:h-20 z-0 bg-[#E4C2A0] border-t-4 border-[#4A3B32]">
        <div className="w-full h-2 bg-[#F2D9BE] border-b-2 border-[#4A3B32]/50" />
        <div
          className="w-full h-full opacity-45"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, transparent 0px, transparent 54px, #8D6242 54px, #8D6242 58px)',
          }}
        />
      </div>

      {/* MOBILE COMPACT INTERACTIVE WINDOW — sits in normal flow above content so it NEVER overlaps cards or buttons! */}
      <div className="lg:hidden relative z-20 w-full flex justify-start px-3 pt-10 -mb-2 pointer-events-none">
        <button
          onClick={handleWindowClick}
          title="Tap window! 🐱"
          className="pointer-events-auto cursor-pointer group relative block focus:outline-none active:scale-95 transition-transform"
        >
          <div className="w-20 h-16 p-1 bg-[#E8C39E] border-2 border-[#4A3B32] shadow-[3px_3px_0px_rgba(74,59,50,0.5)] relative">
            <div
              className="w-full h-full border border-[#4A3B32] relative overflow-hidden transition-all duration-500"
              style={{ background: SKY_STYLES[skyMode].bg }}
            >
              <div className="absolute top-0 bottom-0 left-0 w-2 bg-[#F8BBD0]/90 border-r border-[#4A3B32] z-10" />
              <div className="absolute top-0 bottom-0 right-0 w-2 bg-[#F8BBD0]/90 border-l border-[#4A3B32] z-10" />
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-[#FFF8EE] z-10" />
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 bg-[#FFF8EE] z-10" />
              {SKY_STYLES[skyMode].moon ? (
                <svg viewBox="0 0 36 36" className="absolute right-2 top-1 w-4 h-4">
                  <path d="M21 5 A10 10 0 1 0 30 22 A8 8 0 1 1 21 5 Z" fill="#FFF9C4" />
                </svg>
              ) : (
                <div className="absolute right-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-[#FFD54F]" />
              )}
            </div>

            <AnimatePresence>
              {showBlackCat && (
                <motion.div
                  initial={{ y: 24, opacity: 0, scale: 0.7 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: 24, opacity: 0, scale: 0.7 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="absolute -bottom-1 inset-x-0 flex justify-center z-30"
                >
                  <BlackCatSixSeven activeNumber={sixSevenBeat} compact />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <span className="block mt-0.5 font-retro text-[11px] text-[#4A3B32] bg-[#FFF8EE]/90 border border-[#4A3B32] px-1 rounded leading-tight">
            tap ✨
          </span>
        </button>
      </div>

      {/* DESKTOP Interactive Cozy Retro Pixel Room Props */}
      <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
        {/* LEFT WALL: Retro Shelf with Clickable Lamp, Books, Rainbow Poster & Framed Pixel Heart */}
        <div className="hidden lg:flex flex-col items-start gap-5 absolute top-16 left-5">
          <div className="flex flex-col items-start">
            <div className="flex items-end gap-2 px-2">
              <button
                onClick={() => setLampOn((v) => !v)}
                title="Click lamp to toggle warm glow 💡"
                className="pointer-events-auto cursor-pointer hover:scale-110 transition-transform focus:outline-none"
              >
                <svg viewBox="0 0 36 44" className="w-11 h-13 drop-shadow-[2px_2px_0px_#4A3B32]">
                  <polygon
                    points="6,18 11,4 25,4 30,18"
                    fill={lampOn ? '#FFD54F' : '#D7CCC8'}
                    stroke="#4A3B32"
                    strokeWidth="2.5"
                  />
                  <rect x="16" y="18" width="4" height="16" fill="#F48FB1" stroke="#4A3B32" strokeWidth="2" />
                  <rect x="10" y="34" width="16" height="5" fill="#EC407A" stroke="#4A3B32" strokeWidth="2" />
                </svg>
              </button>
              <div className="flex items-end gap-0.5 pb-0.5">
                <div className="w-3.5 h-10 bg-[#F48FB1] border-2 border-[#4A3B32]" />
                <div className="w-3.5 h-8 bg-[#B39DDB] border-2 border-[#4A3B32]" />
                <div className="w-3.5 h-11 bg-[#81C784] border-2 border-[#4A3B32]" />
                <div className="w-3.5 h-9 bg-[#FFD54F] border-2 border-[#4A3B32]" />
              </div>
            </div>
            <div className="w-36 h-3.5 bg-[#C89666] border-2 border-[#4A3B32] shadow-[3px_3px_0px_rgba(74,59,50,0.5)]" />
          </div>

          <div className="flex items-center gap-3 ml-1">
            <div className="p-1.5 bg-[#FFF8EE] border-2 border-[#4A3B32] shadow-[3px_3px_0px_rgba(74,59,50,0.45)] -rotate-2">
              <div className="w-14 flex flex-col">
                <div className="h-1.5 bg-[#FF8A65]" />
                <div className="h-1.5 bg-[#FFD54F]" />
                <div className="h-1.5 bg-[#81C784]" />
                <div className="h-1.5 bg-[#64B5F6]" />
                <div className="h-1.5 bg-[#BA68C8]" />
                <div className="h-1.5 bg-[#F48FB1]" />
              </div>
            </div>

            <div className="w-11 h-11 bg-[#FFF8EE] border-2 border-[#4A3B32] shadow-[3px_3px_0px_rgba(74,59,50,0.45)] rotate-3 flex items-center justify-center">
              <span className="text-base text-[#EC407A]">♥</span>
            </div>
          </div>
        </div>

        {/* RIGHT WALL (Desktop): Interactive Cozy Pixel Window + Black Cat "6" "7" Peeping Out */}
        <div className="hidden lg:block absolute top-16 right-6 z-20">
          <button
            onClick={handleWindowClick}
            title="Click the window! 🐱"
            className="pointer-events-auto cursor-pointer group relative block focus:outline-none hover:scale-[1.03] transition-transform"
          >
            <div className="w-44 h-36 p-2 bg-[#E8C39E] border-[3px] border-[#4A3B32] shadow-[5px_5px_0px_rgba(74,59,50,0.55)] relative">
              <div
                className="w-full h-full border-2 border-[#4A3B32] relative overflow-hidden transition-all duration-500"
                style={{ background: SKY_STYLES[skyMode].bg }}
              >
                <div className="absolute top-0 bottom-0 left-0 w-4 bg-[#F8BBD0]/90 border-r-2 border-[#4A3B32] z-10 rounded-br-xl" />
                <div className="absolute top-0 bottom-0 right-0 w-4 bg-[#F8BBD0]/90 border-l-2 border-[#4A3B32] z-10 rounded-bl-xl" />
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1.5 bg-[#FFF8EE] border-x border-[#4A3B32]/60 z-10" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 bg-[#FFF8EE] border-y border-[#4A3B32]/60 z-10" />

                {SKY_STYLES[skyMode].moon ? (
                  <>
                    <svg viewBox="0 0 36 36" className="absolute right-5 top-2 w-8 h-8">
                      <path d="M21 5 A10 10 0 1 0 30 22 A8 8 0 1 1 21 5 Z" fill="#FFF9C4" />
                    </svg>
                    <span className="absolute top-3 left-6 text-[10px] text-[#FFF9C4] animate-twinkle">✦</span>
                    <span className="absolute bottom-4 left-8 text-[9px] text-[#FCE7EC] animate-twinkle">✧</span>
                    <span className="absolute bottom-3 right-6 text-[8px] text-[#FFF9C4] animate-twinkle">✦</span>
                  </>
                ) : (
                  <>
                    <div className="absolute right-6 top-3 w-7 h-7 rounded-full bg-[#FFD54F] border-2 border-[#4A3B32]/40" />
                    <motion.div
                      animate={{ x: [0, 12, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute bottom-3 left-5 w-11 h-4 bg-white/90 rounded-full"
                    />
                  </>
                )}
              </div>

              <AnimatePresence>
                {showBlackCat && (
                  <motion.div
                    initial={{ y: 36, opacity: 0, scale: 0.7 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 36, opacity: 0, scale: 0.7 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="absolute -bottom-1 inset-x-0 flex justify-center z-30"
                  >
                    <BlackCatSixSeven activeNumber={sixSevenBeat} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="absolute -top-2 -left-1.5 flex gap-1 pointer-events-none">
              <span className="w-3 h-3 bg-[#66BB6A] border border-[#4A3B32]" />
              <span className="w-2.5 h-2.5 bg-[#81C784] border border-[#4A3B32] mt-1" />
              <span className="w-3 h-3 bg-[#43A047] border border-[#4A3B32]" />
            </div>
            <div className="absolute -top-2 -right-1.5 flex flex-col gap-0.5 pointer-events-none">
              <span className="w-3 h-3 bg-[#66BB6A] border border-[#4A3B32]" />
              <span className="w-2.5 h-2.5 bg-[#43A047] border border-[#4A3B32] ml-1" />
            </div>

            <span className="block mt-1.5 font-retro text-sm text-[#4A3B32] bg-[#FFF8EE]/90 border border-[#4A3B32] px-2 py-0.5 rounded inline-block">
              click window ✨
            </span>
          </button>
        </div>

        {/* BOTTOM-LEFT: Interactive Potted Pixel Plant */}
        <div className="hidden md:block absolute bottom-12 left-6 z-10">
          <div className="relative flex flex-col items-center">
            <AnimatePresence>
              {plantHearts.map((id) => (
                <motion.span
                  key={id}
                  initial={{ opacity: 1, y: 0, scale: 0.8 }}
                  animate={{ opacity: 0, y: -32, scale: 1.3 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute -top-4 text-sm text-[#EC407A] pointer-events-none"
                >
                  ♡
                </motion.span>
              ))}
            </AnimatePresence>
            <motion.button
              whileHover={{ scale: 1.08, rotate: [-2, 2, 0] }}
              whileTap={{ scale: 0.92 }}
              onClick={handleWaterPlant}
              title="Click the potted plant! 🌱"
              className="pointer-events-auto cursor-pointer focus:outline-none"
            >
              <svg viewBox="0 0 48 56" className="w-16 h-18 drop-shadow-[2px_2px_0px_#4A3B32]">
                <ellipse cx="24" cy="14" rx="5" ry="11" fill="#43A047" stroke="#4A3B32" strokeWidth="2" />
                <ellipse cx="15" cy="19" rx="5" ry="10" transform="rotate(-28 15 19)" fill="#66BB6A" stroke="#4A3B32" strokeWidth="2" />
                <ellipse cx="33" cy="19" rx="5" ry="10" transform="rotate(28 33 19)" fill="#66BB6A" stroke="#4A3B32" strokeWidth="2" />
                <rect x="11" y="28" width="26" height="6" fill="#FFAB91" stroke="#4A3B32" strokeWidth="2" />
                <polygon points="13,34 35,34 32,52 16,52" fill="#FF8A65" stroke="#4A3B32" strokeWidth="2" />
                <circle cx="21" cy="42" r="1.3" fill="#4A3B32" />
                <circle cx="27" cy="42" r="1.3" fill="#4A3B32" />
                <path d="M22 45 Q24 47 26 45" fill="none" stroke="#4A3B32" strokeWidth="1.4" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Active Scene Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center pt-4 lg:pt-12 pb-6 px-3 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto w-full flex justify-center">
          {children}
        </div>
      </main>

      {/* Cozy Footer */}
      <footer className="relative z-10 w-full py-2 px-3 text-center border-t-2 border-[#4A3B32]/35 bg-[#FFF8EE]/90">
        <p className="font-retro text-sm sm:text-lg text-[#4A3B32]">
          Made with all my heart 💖 by Humaira for Mahdi • Happy Birthday!
        </p>
      </footer>
    </div>
  );
};
