import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { VIDEOS_DATA, VideoSurprise } from '../data/videos';
import { PixelButton } from '../components/PixelButton';
import { ArrowLeft, Play, X, Film, Volume2, Sparkles } from 'lucide-react';

export const CinemaScene: React.FC = () => {
  const { goToScene } = useGame();
  const [selectedVideo, setSelectedVideo] = useState<VideoSurprise | null>(null);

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
        <span className="font-pixel text-[10px] text-[#5D4037]">GIFT 02 / 04</span>
      </div>

      {/* Cinema Screen Header */}
      <div className="pixel-box-lavender p-5 rounded-lg mb-8 text-center max-w-lg w-full">
        <div className="flex justify-center items-center gap-2 mb-1">
          <Film className="w-4 h-4 text-purple-600" />
          <h2 className="font-pixel text-sm sm:text-base text-[#372F2F]">
            RETRO CINEMA ROOM 🎬
          </h2>
          <Film className="w-4 h-4 text-purple-600" />
        </div>
        <p className="font-retro text-lg text-[#5D4037]">
          5 special movie props. Click any icon to play the reel surprise!
        </p>
      </div>

      {/* 5 Retro Movie Icons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 w-full max-w-3xl mb-8">
        {VIDEOS_DATA.map((video) => (
          <motion.div
            key={video.id}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedVideo(video)}
            className="pixel-box p-4 rounded-lg bg-white flex flex-col items-center justify-between cursor-pointer hover:bg-pastel-pink transition-colors text-center"
          >
            <div className="text-3xl my-2">{video.iconEmoji}</div>
            <span className="font-pixel text-[9px] text-[#4A3B32] mb-1">
              REEL {video.id}
            </span>
            <p className="font-retro text-sm text-[#795548] leading-tight">
              {video.subtitle}
            </p>
            <span className="mt-3 text-[8px] font-pixel text-pink-600 flex items-center gap-1">
              <Play className="w-2.5 h-2.5 fill-pink-600" /> WATCH
            </span>
          </motion.div>
        ))}
      </div>

      {/* Video Player Modal (Retro Vertical 9:16 CRT / Smartphone Frame) */}
      <AnimatePresence>
        {selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm bg-[#FFFDF7] border-4 border-[#4A3B32] shadow-[8px_8px_0px_0px_#4A3B32] rounded-lg p-5 flex flex-col items-center"
            >
              {/* Modal Close Button */}
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-3 right-3 p-1.5 bg-rose-200 border-2 border-[#4A3B32] rounded hover:bg-rose-300"
              >
                <X className="w-4 h-4 text-[#4A3B32]" />
              </button>

              {/* Title Header */}
              <div className="text-center mb-3 pr-8">
                <span className="font-pixel text-[10px] text-pink-600">
                  {selectedVideo.iconEmoji} {selectedVideo.subtitle}
                </span>
                <h3 className="font-pixel text-xs text-[#372F2F] mt-1">
                  {selectedVideo.title}
                </h3>
              </div>

              {/* 9:16 Vertical Video Frame */}
              <div className="relative w-full max-w-[260px] aspect-[9/16] bg-black border-4 border-[#4A3B32] rounded-lg overflow-hidden flex items-center justify-center crt-overlay shadow-inner my-2">
                <video
                  src={selectedVideo.videoSrc}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <p className="text-white text-xs font-pixel p-4 text-center">
                    Video placeholder for Reel {selectedVideo.id}.<br />
                    Place your video at <code>{selectedVideo.videoSrc}</code>
                  </p>
                </video>
              </div>

              {/* Caption & Romantic Note */}
              <div className="mt-3 p-3 bg-pastel-pink border-2 border-[#4A3B32] rounded text-center w-full">
                <p className="font-retro text-base text-[#4A3B32]">
                  "{selectedVideo.caption}"
                </p>
              </div>

              <div className="mt-4 w-full">
                <PixelButton
                  size="sm"
                  variant="primary"
                  className="w-full"
                  onClick={() => setSelectedVideo(null)}
                >
                  CLOSE REEL ✖
                </PixelButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
