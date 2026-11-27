import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGame } from '../context/GameContext';
import { PinkCatSprite } from '../components/CompanionCat';
import { PixelButton } from '../components/PixelButton';
import { ArrowLeft, Sparkles } from 'lucide-react';

type FlowerColor = 'red' | 'pink' | 'orange' | 'purple' | 'yellow' | 'white';

interface MeadowFlower {
  id: number;
  x: number; // 1..99 vw %
  y: number; // 50..97 vh %
  color: FlowerColor;
  scale: number;
  delay: number;
}

const FLOWER_COLORS: FlowerColor[] = ['red', 'pink', 'orange', 'purple', 'yellow', 'white'];

const COLOR_PALETTES: Record<
  FlowerColor,
  { light: string; main: string; dark: string; center: string }
> = {
  red: { light: '#FF5252', main: '#D32F2F', dark: '#8E0000', center: '#FF8A80' },
  pink: { light: '#FFCCE0', main: '#F48FB1', dark: '#C2185B', center: '#FF9800' },
  orange: { light: '#FFB74D', main: '#F57C00', dark: '#BF360C', center: '#FFF176' },
  purple: { light: '#CE93D8', main: '#8E24AA', dark: '#4A148C', center: '#F3E5F5' },
  yellow: { light: '#FFF59D', main: '#FBC02D', dark: '#F57F17', center: '#6D4C41' },
  white: { light: '#FFFFFF', main: '#EFECE6', dark: '#BDB8AE', center: '#FFB300' },
};

// Deterministic lush multi-depth flower meadow covering far, mid, and foreground
const generateInitialMeadow = (): MeadowFlower[] => {
  const list: MeadowFlower[] = [];
  let id = 1;

  // Far horizon row (tiny dense colorful specks, y: 52..60)
  for (let i = 0; i < 24; i++) {
    const x = 2 + (i * 4.1 + ((i * 17) % 3)) % 96;
    const y = 52 + ((i * 7) % 8);
    list.push({
      id: id++,
      x,
      y,
      color: FLOWER_COLORS[i % FLOWER_COLORS.length],
      scale: 0.42 + (y - 52) * 0.03,
      delay: 0.03 * (i % 12),
    });
  }

  // Midground row (medium vibrant blooms, y: 61..76)
  for (let i = 0; i < 22; i++) {
    const x = 3 + ((i * 4.5 + ((i * 13) % 5)) % 94);
    const y = 62 + ((i * 9) % 14);
    list.push({
      id: id++,
      x,
      y,
      color: FLOWER_COLORS[(i + 2) % FLOWER_COLORS.length],
      scale: 0.72 + (y - 62) * 0.025,
      delay: 0.04 * (i % 14),
    });
  }

  // Foreground hero row (large 3D blocky voxel blooms, y: 78..95)
  const heroPositions: Array<{ x: number; y: number; color: FlowerColor; scale: number }> = [
    { x: 10, y: 84, color: 'red', scale: 1.45 },
    { x: 24, y: 92, color: 'white', scale: 1.55 },
    { x: 38, y: 88, color: 'purple', scale: 1.38 },
    { x: 54, y: 83, color: 'orange', scale: 1.32 },
    { x: 74, y: 90, color: 'pink', scale: 1.62 },
    { x: 89, y: 84, color: 'yellow', scale: 1.42 },
    { x: 18, y: 79, color: 'pink', scale: 1.15 },
    { x: 48, y: 94, color: 'red', scale: 1.5 },
    { x: 64, y: 80, color: 'white', scale: 1.22 },
    { x: 82, y: 78, color: 'red', scale: 1.18 },
    { x: 95, y: 92, color: 'purple', scale: 1.48 },
    { x: 4, y: 93, color: 'pink', scale: 1.4 },
  ];

  heroPositions.forEach((h, idx) => {
    list.push({
      id: id++,
      x: h.x,
      y: h.y,
      color: h.color,
      scale: h.scale,
      delay: 0.15 + idx * 0.05,
    });
  });

  return list;
};

// 3D Blocky Voxel-Shaded Pixel Flower (inspired by reference sunset meadow!)
const VoxelFlower: React.FC<{ color: FlowerColor }> = ({ color }) => {
  const c = COLOR_PALETTES[color];
  return (
    <svg
      viewBox="0 0 40 46"
      className="w-12 h-14 sm:w-14 sm:h-16 drop-shadow-[2px_3px_0px_rgba(20,38,12,0.55)]"
      style={{ imageRendering: 'pixelated' }}
    >
      {/* Grass Blades Hugging Base */}
      <rect x="6" y="32" width="4" height="14" fill="#558B2F" />
      <rect x="30" y="30" width="4" height="16" fill="#689F38" />
      <rect x="11" y="36" width="3" height="10" fill="#7CB342" />

      {/* 3D Stem */}
      <rect x="17" y="22" width="6" height="24" fill="#33691E" />
      <rect x="17" y="22" width="3" height="24" fill="#558B2F" />
      {/* Leaves */}
      <rect x="9" y="28" width="8" height="4" fill="#689F38" />
      <rect x="9" y="31" width="8" height="2" fill="#33691E" />
      <rect x="23" y="26" width="8" height="4" fill="#7CB342" />
      <rect x="23" y="29" width="8" height="2" fill="#33691E" />

      {/* 3D Blocky Flower Head (Top Lit, Side Shaded) */}
      {/* Bottom Shadow Layer */}
      <rect x="8" y="13" width="24" height="10" fill={c.dark} />
      <rect x="12" y="19" width="16" height="5" fill={c.dark} />

      {/* Main Petal Blocks */}
      <rect x="12" y="4" width="16" height="8" fill={c.light} />
      <rect x="6" y="9" width="10" height="9" fill={c.main} />
      <rect x="24" y="9" width="10" height="9" fill={c.main} />
      <rect x="11" y="14" width="18" height="7" fill={c.main} />

      {/* Top Sunlit Edge Highlights */}
      <rect x="13" y="4" width="14" height="3" fill={c.light} />
      <rect x="6" y="9" width="8" height="3" fill={c.light} />
      <rect x="26" y="9" width="8" height="3" fill={c.light} />

      {/* Center Core */}
      <rect x="15" y="10" width="10" height="6" fill={c.center} />
      <rect x="16" y="10" width="8" height="2" fill="#FFF9C4" opacity="0.65" />
    </svg>
  );
};

// Blocky 3D Sunset Cloud
const VoxelCloud: React.FC<{ className?: string; width?: number }> = ({
  className = '',
  width = 180,
}) => (
  <svg
    viewBox="0 0 180 60"
    style={{ width: `${width}px`, imageRendering: 'pixelated' }}
    className={`pointer-events-none ${className}`}
  >
    {/* Underside Shadow (Dusty Rose) */}
    <rect x="20" y="34" width="140" height="14" fill="#C4757E" />
    <rect x="44" y="44" width="80" height="10" fill="#B56576" />
    {/* Mid Face (Coral Peach) */}
    <rect x="10" y="20" width="160" height="18" fill="#E8927C" />
    <rect x="38" y="8" width="96" height="16" fill="#F2A485" />
    {/* Warm Sunlit Rim Highlight */}
    <rect x="38" y="8" width="96" height="5" fill="#FFD3A5" />
    <rect x="10" y="20" width="32" height="4" fill="#FFC594" />
    <rect x="134" y="20" width="36" height="4" fill="#FFC594" />
  </svg>
);

// Distant Backlit Blocky Pixel Tree Silhouette
const HorizonTree: React.FC<{ left: string; scale?: number }> = ({ left, scale = 1 }) => (
  <div
    className="absolute bottom-[49%] pointer-events-none"
    style={{ left, transform: `scale(${scale})`, transformOrigin: 'bottom center' }}
  >
    <svg viewBox="0 0 48 56" className="w-12 h-14 sm:w-16 sm:h-20" style={{ imageRendering: 'pixelated' }}>
      {/* Trunk */}
      <rect x="20" y="32" width="8" height="24" fill="#4E342E" />
      {/* Blocky Foliage Crown */}
      <rect x="6" y="12" width="36" height="22" fill="#5D3A24" />
      <rect x="12" y="4" width="24" height="12" fill="#6D452B" />
      {/* Sunset Rim Light */}
      <rect x="12" y="4" width="24" height="3" fill="#B87344" opacity="0.6" />
      <rect x="6" y="12" width="6" height="18" fill="#8C5835" opacity="0.5" />
    </svg>
  </div>
);

export const BouquetScene: React.FC = () => {
  const { goToScene } = useGame();
  const initialFlowers = useMemo(() => generateInitialMeadow(), []);
  const [flowers, setFlowers] = useState<MeadowFlower[]>(initialFlowers);
  const [showSecondLine, setShowSecondLine] = useState(false);

  useEffect(() => {
    confetti({
      particleCount: 85,
      spread: 120,
      origin: { y: 0.65 },
      colors: ['#F48FB1', '#FFD54F', '#FF7043', '#CE93D8', '#FFFFFF'],
    });

    const timer = window.setTimeout(() => {
      setShowSecondLine(true);
    }, 1300);

    return () => window.clearTimeout(timer);
  }, []);

  const handleMeadowClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(2, Math.min(98, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(52, Math.min(96, ((e.clientY - rect.top) / rect.height) * 100));
    const color = FLOWER_COLORS[Math.floor(Math.random() * FLOWER_COLORS.length)];
    // Perspective scaling based on vertical position
    const scale = 0.45 + ((yPct - 50) / 46) * 1.15;

    setFlowers((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        x: xPct,
        y: yPct,
        color,
        scale,
        delay: 0,
      },
    ]);
  };

  return (
    <div
      onClick={handleMeadowClick}
      title="Click anywhere on the meadow to bloom more flowers!"
      className="fixed inset-0 w-screen h-[100dvh] overflow-hidden select-none cursor-crosshair"
    >
      {/* 1. FULL-SCREEN GOLDEN-HOUR SUNSET SKY (Top 52%) */}
      <div
        className="absolute inset-x-0 top-0 h-[53%] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, #B5769F 0%, #D9858A 26%, #F39B72 58%, #FFB76B 82%, #FFE09E 100%)',
        }}
      >
        {/* Drifting 3D Blocky Sunset Clouds */}
        <motion.div
          animate={{ x: [-15, 25, -15] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[5%] left-[4%] opacity-90"
        >
          <VoxelCloud width={200} />
        </motion.div>
        <motion.div
          animate={{ x: [20, -25, 20] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[8%] right-[6%] opacity-95"
        >
          <VoxelCloud width={240} />
        </motion.div>
        <motion.div
          animate={{ x: [-10, 18, -10] }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[28%] left-[14%] opacity-80"
        >
          <VoxelCloud width={145} />
        </motion.div>
        <motion.div
          animate={{ x: [14, -18, 14] }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[25%] right-[16%] opacity-80"
        >
          <VoxelCloud width={160} />
        </motion.div>

        {/* Huge Glowing Blocky Pixel Sun on the Horizon */}
        <div className="absolute bottom-[-14px] left-1/2 -translate-x-1/2 flex items-center justify-center">
          {/* Outer Warm Sunbeam Glow */}
          <div
            className="absolute w-[340px] h-[340px] rounded-full blur-3xl opacity-75"
            style={{
              background:
                'radial-gradient(circle, rgba(255,248,200,0.95) 0%, rgba(255,190,100,0.5) 45%, transparent 72%)',
            }}
          />
          {/* Crisp Square Pixel Sun */}
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 bg-[#FFFDE7] shadow-[0_0_45px_#FFF59D]" />
        </div>
      </div>

      {/* 2. DISTANT BACKLIT PIXEL TREE LINE ON HORIZON */}
      <div className="pointer-events-none">
        <HorizonTree left="2%" scale={1.15} />
        <HorizonTree left="11%" scale={0.85} />
        <HorizonTree left="21%" scale={0.95} />
        <HorizonTree left="31%" scale={0.75} />
        <HorizonTree left="66%" scale={0.82} />
        <HorizonTree left="77%" scale={0.95} />
        <HorizonTree left="88%" scale={1.15} />
      </div>

      {/* 3. FULL-WIDTH SUNLIT PIXEL GRASS MEADOW (Bottom 50%) */}
      <div
        className="absolute inset-x-0 bottom-0 h-[50%] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, #B7BC48 0%, #8FA634 18%, #638828 45%, #3F691F 76%, #264815 100%)',
        }}
      >
        {/* Golden Sunlight Reflection Path from Horizon Sun */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-72 sm:w-96 h-40 opacity-45 blur-xl"
          style={{
            background: 'linear-gradient(180deg, #FFF59D 0%, rgba(255,213,79,0.2) 60%, transparent 100%)',
          }}
        />

        {/* Blocky Pixel Grass Texture Strips for Depth */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,245,157,0.35) 0px, rgba(255,245,157,0.35) 6px, transparent 6px, transparent 14px), repeating-linear-gradient(0deg, rgba(20,45,10,0.25) 0px, rgba(20,45,10,0.25) 6px, transparent 6px, transparent 16px)',
          }}
        />
      </div>

      {/* 4. FLOATING GOLDEN SUN-MOTES / POLLEN SPARKLES */}
      {[8, 19, 32, 46, 58, 72, 85, 93].map((left, idx) => (
        <motion.div
          key={idx}
          animate={{
            y: [0, -24, 6, -18, 0],
            opacity: [0.25, 0.95, 0.4, 0.9, 0.25],
          }}
          transition={{ duration: 3.5 + idx * 0.45, repeat: Infinity }}
          className="absolute w-2 h-2 bg-[#FFF9C4] pointer-events-none z-20"
          style={{
            left: `${left}%`,
            top: `${36 + (idx % 4) * 12}%`,
            boxShadow: '0 0 8px #FFD54F',
          }}
        />
      ))}

      {/* 5. FULL GARDEN OF PERSPECTIVE-SCALED 3D BLOCKY PIXEL FLOWERS */}
      {flowers.map((flower) => (
        <motion.div
          key={flower.id}
          initial={{ scale: 0, y: 26, opacity: 0 }}
          animate={{ scale: flower.scale, y: 0, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 170,
            damping: 13,
            delay: flower.delay,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            left: `${flower.x}%`,
            top: `${flower.y}%`,
            zIndex: Math.floor(flower.y),
          }}
        >
          <div className="animate-sway origin-bottom">
            <VoxelFlower color={flower.color} />
          </div>
        </motion.div>
      ))}

      {/* 6. PINK CAT (HUMAIRA) POPPING UP & JUMPING WITH YOUR EXACT MESSAGE */}
      <div className="absolute top-16 sm:top-12 left-1/2 -translate-x-1/2 z-[110] flex flex-col items-center w-[90%] max-w-lg pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="retro-speech px-3.5 py-2.5 sm:px-5 sm:py-3.5 rounded-lg text-center relative mb-1.5 sm:mb-2"
        >
          <p className="font-pixel text-[9px] sm:text-xs leading-relaxed text-[#372F2F]">
            &ldquo;A small Bouquet is not enough for you, my love.&rdquo;
          </p>
          {showSecondLine && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-pixel text-[9px] sm:text-xs leading-relaxed text-rose-600 mt-1.5 sm:mt-2"
            >
              &ldquo;Here is a full garden and you deserve more&rdquo; ♡
            </motion.p>
          )}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-[#4A3B32]" />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-x-6 border-x-transparent border-t-6 border-t-[#FFFDF7]" />
        </motion.div>

        {/* Pink Cat Pop-up + Happy Little Jump */}
        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.7 }}
          animate={{
            y: [0, -18, 0, -10, 0],
            opacity: 1,
            scale: 1,
          }}
          transition={{
            y: { duration: 1.15, times: [0, 0.3, 0.55, 0.8, 1], delay: 0.25 },
            opacity: { duration: 0.3 },
            scale: { duration: 0.3 },
          }}
        >
          <PinkCatSprite mood="happy" className="w-20 h-20 sm:w-28 sm:h-28" />
        </motion.div>
      </div>

      {/* 7. FLOATING TOP-LEFT BACK BUTTON & BOTTOM HINT */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed top-3 left-3 sm:top-4 sm:left-4 z-[120]"
      >
        <PixelButton size="sm" variant="secondary" onClick={() => goToScene('gift_room')}>
          <span className="flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            GIFT ROOM
          </span>
        </PixelButton>
      </div>

      <div className="fixed bottom-3 left-3 right-3 sm:right-auto z-[120] px-2.5 py-1 bg-[#FFFDF7]/90 border-2 border-[#4A3B32] shadow-[2px_2px_0px_#4A3B32] rounded pointer-events-none text-center sm:text-left">
        <span className="font-retro text-sm sm:text-base text-[#4A3B32] inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          tap anywhere to bloom more flowers ({flowers.length})
        </span>
      </div>
    </div>
  );
};
