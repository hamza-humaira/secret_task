import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SceneTransitionProps {
  children: React.ReactNode;
  sceneKey: string;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({ children, sceneKey }) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={sceneKey}
        initial={{ opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.985 }}
        transition={{ duration: 0.28, ease: 'easeInOut' }}
        className="w-full flex flex-col items-center justify-center"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
