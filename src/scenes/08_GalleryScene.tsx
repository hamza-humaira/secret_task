import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { PHOTOS_DATA, PolaroidPhoto } from '../data/photos';
import { PixelButton } from '../components/PixelButton';
import { ArrowLeft, X, Camera, Heart, Calendar, MapPin } from 'lucide-react';

export const GalleryScene: React.FC = () => {
  const { goToScene } = useGame();
  const [selectedPhoto, setSelectedPhoto] = useState<PolaroidPhoto | null>(null);

  return (
    <div className="flex flex-col items-center max-w-4xl mx-auto px-4 w-full">
      {/* Navigation Header */}
      <div className="w-full flex justify-between items-center mb-6">
        <PixelButton size="sm" variant="secondary" onClick={() => goToScene('gift_room')}>
          <span className="flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            GIFT ROOM
          </span>
        </PixelButton>
        <span className="font-pixel text-[10px] text-[#5D4037]">GIFT 04 / 04</span>
      </div>

      {/* Gallery Header */}
      <div className="pixel-box-pink p-5 rounded-lg mb-8 text-center max-w-lg w-full">
        <div className="flex justify-center items-center gap-2 mb-1">
          <Camera className="w-4 h-4 text-rose-600" />
          <h2 className="font-pixel text-sm sm:text-base text-[#372F2F]">
            OUR POLAROID SCRAPBOOK 📸
          </h2>
          <Camera className="w-4 h-4 text-rose-600" />
        </div>
        <p className="font-retro text-lg text-[#5D4037]">
          Frozen in time. Click any photograph to view the memory and caption.
        </p>
      </div>

      {/* Polaroids Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl my-4">
        {PHOTOS_DATA.map((photo) => (
          <motion.div
            key={photo.id}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            whileTap={{ scale: 0.98 }}
            style={{ rotate: `${photo.rotationDeg}deg` }}
            onClick={() => setSelectedPhoto(photo)}
            className="bg-white border-4 border-[#4A3B32] shadow-[6px_6px_0px_#4A3B32] p-3 pb-5 flex flex-col items-center cursor-pointer transition-shadow hover:shadow-[8px_8px_0px_#4A3B32] relative"
          >
            {/* Washi Tape Graphic */}
            <div className="absolute -top-3 w-14 h-4 bg-pastel-rose/80 border border-[#4A3B32] -rotate-3" />

            {/* Photo Image */}
            <div className="w-full aspect-square bg-gray-100 border-2 border-[#4A3B32] overflow-hidden mb-3">
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Polaroid Handwritten Style Caption */}
            <p className="font-retro text-lg text-[#372F2F] text-center font-bold">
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
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="relative w-full max-w-md bg-white border-4 border-[#4A3B32] shadow-[8px_8px_0px_#4A3B32] rounded-lg p-5 flex flex-col items-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 p-1.5 bg-rose-200 border-2 border-[#4A3B32] rounded hover:bg-rose-300"
              >
                <X className="w-4 h-4 text-[#4A3B32]" />
              </button>

              {/* Image */}
              <div className="w-full aspect-[4/3] bg-gray-100 border-3 border-[#4A3B32] overflow-hidden rounded my-3">
                <img
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title & Metadata */}
              <h3 className="font-pixel text-xs text-[#372F2F] mt-1 text-center">
                {selectedPhoto.title}
              </h3>

              <div className="flex gap-4 my-2 text-xs font-retro text-[#795548]">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-rose-500" />
                  {selectedPhoto.date}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  {selectedPhoto.location}
                </span>
              </div>

              {/* Caption */}
              <div className="p-3 bg-pastel-pink border-2 border-[#4A3B32] rounded text-center w-full my-2">
                <p className="font-body text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
                  "{selectedPhoto.caption}"
                </p>
              </div>

              <div className="mt-2 w-full">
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
