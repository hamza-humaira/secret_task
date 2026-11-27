import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { PHOTOS_DATA, PolaroidPhoto } from '../data/photos';
import { PixelButton } from '../components/PixelButton';
import { ArrowLeft, X, Camera, Calendar, MapPin } from 'lucide-react';

export const GalleryScene: React.FC = () => {
  const { goToScene } = useGame();
  const [selectedPhoto, setSelectedPhoto] = useState<PolaroidPhoto | null>(null);

  return (
    <div className="flex flex-col items-center max-w-4xl mx-auto px-2 w-full">
      {/* Top Bar */}
      <div className="w-full flex justify-between items-center mb-4">
        <PixelButton size="sm" variant="secondary" onClick={() => goToScene('gift_room')}>
          <span className="flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            GIFT ROOM
          </span>
        </PixelButton>
        <span className="font-pixel text-[9px] px-2.5 py-1 bg-white text-[#4A3B32] border-2 border-[#4A3B32] rounded">
          GIFT 04 / 04
        </span>
      </div>

      {/* Header */}
      <div className="pixel-box-pink px-5 py-3 rounded-lg mb-5 text-center max-w-lg w-full">
        <div className="flex justify-center items-center gap-2 mb-1">
          <Camera className="w-4 h-4 text-rose-500" />
          <h2 className="font-pixel text-xs sm:text-sm text-[#372F2F]">
            OUR POLAROID MEMORIES 📸
          </h2>
          <Camera className="w-4 h-4 text-rose-500" />
        </div>
        <p className="font-retro text-lg text-[#5D4037]">
          Click any polaroid to zoom in and read the memory caption.
        </p>
      </div>

      {/* 4 Polaroids Side-by-Side */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full my-2">
        {PHOTOS_DATA.map((photo) => (
          <motion.div
            key={photo.id}
            whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
            whileTap={{ scale: 0.97 }}
            style={{ rotate: `${photo.rotationDeg}deg` }}
            onClick={() => setSelectedPhoto(photo)}
            className="bg-white border-4 border-[#4A3B32] shadow-[5px_5px_0px_#4A3B32] p-2.5 pb-4 flex flex-col items-center cursor-pointer relative"
          >
            {/* Pastel Washi Tape */}
            <div className="absolute -top-2.5 w-12 h-3.5 bg-pastel-rose/85 border border-[#4A3B32] -rotate-2" />

            <div className="w-full aspect-square bg-[#FFF9F2] border-2 border-[#4A3B32] overflow-hidden mb-2 flex items-center justify-center p-1">
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="max-w-full max-h-full w-auto h-auto object-contain"
              />
            </div>

            <p className="font-retro text-base sm:text-lg text-[#372F2F] text-center font-bold leading-tight">
              {photo.title}
            </p>
            <p className="font-retro text-sm text-[#795548] text-center">
              {photo.date}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Enlarged Photo Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              className="relative w-full max-w-md pixel-box rounded-lg p-3.5 sm:p-5 flex flex-col items-center max-h-[90dvh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 p-1.5 bg-rose-200 border-2 border-[#4A3B32] rounded hover:bg-rose-300 cursor-pointer"
              >
                <X className="w-4 h-4 text-[#4A3B32]" />
              </button>

              <div className="max-w-full bg-[#FFFDF7] border-[3px] border-[#4A3B32] overflow-hidden rounded my-2 flex items-center justify-center">
                <img
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.title}
                  className="max-h-[45dvh] sm:max-h-[52vh] max-w-full w-auto h-auto object-contain block"
                />
              </div>

              <h3 className="font-pixel text-xs text-[#372F2F] mt-1 text-center">
                {selectedPhoto.title}
              </h3>

              <div className="flex gap-4 my-2 text-sm font-retro text-[#795548]">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-rose-500" />
                  {selectedPhoto.date}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  {selectedPhoto.location}
                </span>
              </div>

              <div className="p-3 bg-pastel-pink border-2 border-[#4A3B32] rounded text-center w-full my-1">
                <p className="font-body text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                  &ldquo;{selectedPhoto.caption}&rdquo;
                </p>
              </div>

              <div className="mt-3 w-full">
                <PixelButton
                  size="sm"
                  variant="primary"
                  className="w-full"
                  onClick={() => setSelectedPhoto(null)}
                >
                  CLOSE MEMORY ✖
                </PixelButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
