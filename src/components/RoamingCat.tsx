import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PinkCatSprite } from './CompanionCat';

type CatBehavior =
  | 'roam-bottom-right'
  | 'roam-bottom-left'
  | 'roam-top-left'
  | 'peek-left'
  | 'peek-right'
  | 'peek-bottom'
  | 'cozy-sip';

const RANDOM_THOUGHTS = [
  'drink water, Mahdi! :3c',
  'rest your eyes~ ♡',
  'psst... i love you so much',
  'happy birthday, my love!!',
  'you are my favorite person ♡',
  'made this just for u :3',
  'boop me for birthday luck!',
  'thinking about you always~',
  'you are so cute hehe ♡',
  'take a break & smile :3c',
  'humaira loves mahdi!! ♡',
];

const BEHAVIORS: CatBehavior[] = [
  'roam-bottom-right',
  'peek-left',
  'roam-bottom-left',
  'cozy-sip',
  'peek-right',
  'peek-bottom',
  'roam-top-left',
];

export const RoamingCat: React.FC = () => {
  const [behavior, setBehavior] = useState<CatBehavior>('roam-bottom-right');
  const [thought, setThought] = useState<string | null>('psst... happy birthday Mahdi! :3c');
  const [hopCount, setHopCount] = useState(0);

  useEffect(() => {
    const behaviorInterval = window.setInterval(() => {
      const next = BEHAVIORS[Math.floor(Math.random() * BEHAVIORS.length)];
      setBehavior(next);

      if (Math.random() < 0.8) {
        const msg = RANDOM_THOUGHTS[Math.floor(Math.random() * RANDOM_THOUGHTS.length)];
        setThought(msg);
      } else {
        setThought(null);
      }
    }, 6800);

    return () => window.clearInterval(behaviorInterval);
  }, []);

  useEffect(() => {
    if (!thought) return;
    const hideTimer = window.setTimeout(() => {
      setThought(null);
    }, 4400);
    return () => window.clearTimeout(hideTimer);
  }, [thought]);

  const handleCatClick = () => {
    setHopCount((c) => c + 1);
    const msg = RANDOM_THOUGHTS[Math.floor(Math.random() * RANDOM_THOUGHTS.length)];
    setThought(msg);
  };

  // Keep peeking flush against the exact outer edge of the browser viewport!
  const getContainerClasses = (): string => {
    switch (behavior) {
      case 'roam-bottom-right':
      case 'cozy-sip':
        return 'bottom-10 right-3 sm:right-6 flex-col items-end';
      case 'roam-bottom-left':
        return 'bottom-10 left-3 sm:left-6 flex-col items-start';
      case 'roam-top-left':
        return 'top-20 left-3 sm:left-6 flex-col items-start';
      case 'peek-left':
        return 'top-1/2 -translate-y-1/2 left-0 flex-row items-center';
      case 'peek-right':
        return 'top-1/2 -translate-y-1/2 right-0 flex-row-reverse items-center';
      case 'peek-bottom':
        return 'bottom-0 left-1/2 -translate-x-1/2 flex-col items-center';
      default:
        return 'bottom-10 right-4 flex-col items-end';
    }
  };

  const getSpriteRotation = (): number => {
    if (behavior === 'peek-left') return 90;
    if (behavior === 'peek-right') return -90;
    return 0;
  };

  const getPeekEdgeOffset = (): string => {
    if (behavior === 'peek-left') return '-ml-6';
    if (behavior === 'peek-right') return '-mr-6';
    if (behavior === 'peek-bottom') return '-mb-5';
    return '';
  };

  const getMood = () => {
    if (behavior === 'cozy-sip') return 'cozy' as const;
    if (behavior.startsWith('peek')) return 'peek' as const;
    return hopCount % 2 === 1 ? ('happy' as const) : ('idle' as const);
  };

  const isSidePeek = behavior === 'peek-left' || behavior === 'peek-right';

  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 75, damping: 14 }}
      className={`fixed z-40 pointer-events-none flex ${getContainerClasses()}`}
    >
      {/* Thought bubble renders ABOVE when not side-peeking */}
      {!isSidePeek && (
        <AnimatePresence>
          {thought && (
            <motion.div
              key={thought}
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="mb-1.5 px-2 py-1 retro-speech rounded max-w-[135px] sm:max-w-[175px] text-center"
            >
              <p className="font-retro text-sm sm:text-base leading-tight text-[#372F2F]">
                {thought}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Interactive Pink Cat flush to the edge when peeking */}
      <motion.button
        key={hopCount}
        onClick={handleCatClick}
        title="Humaira's pink cat! Click me ♡"
        initial={{ scale: 0.95 }}
        animate={{
          y: behavior.startsWith('peek') ? [0, -2, 0] : [0, -8, 0],
          rotate: getSpriteRotation(),
          scale: 1,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        transition={{
          y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 0.35 },
        }}
        className={`pointer-events-auto cursor-pointer focus:outline-none relative group shrink-0 ${getPeekEdgeOffset()}`}
      >
        <PinkCatSprite mood={getMood()} className="w-12 h-12 sm:w-20 sm:h-20" />
        <span className="absolute -top-2 right-0 text-xs text-[#F06292] opacity-0 group-hover:opacity-100 transition-opacity font-pixel">
          ♡
        </span>
      </motion.button>

      {/* Thought bubble renders BESIDE the cat when peeking from left or right edge */}
      {isSidePeek && (
        <AnimatePresence>
          {thought && (
            <motion.div
              key={thought}
              initial={{ opacity: 0, x: behavior === 'peek-left' ? -6 : 6, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className={`px-2.5 py-1.5 retro-speech rounded max-w-[165px] text-center ${
                behavior === 'peek-left' ? 'ml-1.5' : 'mr-1.5'
              }`}
            >
              <p className="font-retro text-base leading-tight text-[#372F2F]">
                {thought}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  );
};
