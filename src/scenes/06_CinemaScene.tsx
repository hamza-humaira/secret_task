import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { VIDEOS_DATA, VideoSurprise } from '../data/videos';
import { PixelButton } from '../components/PixelButton';
import { ArrowLeft, Play, X, Disc3 } from 'lucide-react';

const PixelCassetteSprite: React.FC<{ tapeColor: string; labelColor: string }> = ({
  tapeColor,
  labelColor,
}) => (
  <svg
    viewBox="0 0 80 54"
    className="w-20 h-14 sm:w-28 sm:h-20 drop-shadow-[2px_2px_0px_#4A3B32]"
    style={{ imageRendering: 'pixelated' }}
  >
    {/* Cassette Outer Shell */}
    <rect x="2" y="2" width="76" height="50" rx="3" fill={tapeColor} stroke="#4A3B32" strokeWidth="3" />
    {/* Corner Screws */}
    <rect x="6" y="6" width="3" height="3" fill="#4A3B32" />
    <rect x="71" y="6" width="3" height="3" fill="#4A3B32" />
    <rect x="6" y="45" width="3" height="3" fill="#4A3B32" />
    <rect x="71" y="45" width="3" height="3" fill="#4A3B32" />
    {/* Cream Paper Label */}
    <rect x="9" y="8" width="62" height="28" fill={labelColor} stroke="#4A3B32" strokeWidth="2" />
    {/* Pastel Top Stripe */}
    <rect x="11" y="10" width="58" height="4" fill="#F48FB1" />
    {/* Cassette Reel Window */}
    <rect x="18" y="18" width="44" height="14" fill="#4A3B32" />
    {/* Left & Right Spools */}
    <circle cx="28" cy="25" r="4.5" fill="#FFFDF7" />
    <circle cx="28" cy="25" r="2" fill="#4A3B32" />
    <circle cx="52" cy="25" r="4.5" fill="#FFFDF7" />
    <circle cx="52" cy="25" r="2" fill="#4A3B32" />
    {/* Tape Strip Between Spools */}
    <rect x="33" y="23" width="14" height="4" fill="#8D6E63" />
    {/* Bottom Mechanical Notch */}
    <polygon points="18,52 24,41 56,41 62,52" fill="#4A3B32" />
    <circle cx="29" cy="47" r="2" fill="#FFFDF7" />
    <circle cx="51" cy="47" r="2" fill="#FFFDF7" />
  </svg>
);

export const CinemaScene: React.FC = () => {
  const { goToScene, setIsPlayingReel } = useGame();
  const [selectedVideo, setSelectedVideo] = useState<VideoSurprise | null>(null);
  const [videoError, setVideoError] = useState(false);

  const handleOpenTape = (video: VideoSurprise) => {
    setVideoError(false);
    setSelectedVideo(video);
    setIsPlayingReel(true);
  };

  const handleCloseTape = () => {
    setSelectedVideo(null);
    setIsPlayingReel(false);
  };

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
          GIFT 03 / 04
        </span>
      </div>

      {/* Retro Cassette Deck Header */}
      <div className="pixel-box-lavender px-5 py-3.5 rounded-lg mb-5 text-center max-w-xl w-full">
        <div className="flex justify-center items-center gap-2 mb-1">
          <Disc3 className="w-4 h-4 text-purple-600 animate-spin" />
          <h2 className="font-pixel text-xs sm:text-sm text-[#372F2F]">
            CASSETTE PLAYER 📼
          </h2>
          <Disc3 className="w-4 h-4 text-pink-500 animate-spin" />
        </div>
        <p className="font-retro text-lg sm:text-xl text-[#5D4037]">
          Pick a retro cassette tape below to pop it into the player and watch!
        </p>
      </div>

      {/* 5 Retro Pixel Cassette Tapes Side by Side */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 w-full mb-4">
        {VIDEOS_DATA.map((video) => (
          <motion.button
            key={video.id}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleOpenTape(video)}
            className="pixel-box p-3 rounded-lg flex flex-col items-center justify-between cursor-pointer hover:bg-pastel-pink transition-colors text-center"
          >
            <span className="font-pixel text-[7px] px-1.5 py-0.5 bg-pastel-lavender border border-[#4A3B32] rounded text-[#4A3B32] mb-2">
              {video.tapeCode}
            </span>

            <PixelCassetteSprite tapeColor={video.tapeColor} labelColor={video.labelColor} />

            <p className="font-pixel text-[8px] text-[#372F2F] mt-2 leading-relaxed">
              TAPE 0{video.id}
            </p>
            <p className="font-retro text-sm text-[#6D4C41] leading-tight">
              {video.subtitle}
            </p>

            <span className="mt-2 px-2 py-0.5 bg-pastel-pink border border-[#4A3B32] rounded text-[8px] font-pixel text-[#372F2F] flex items-center gap-1">
              <Play className="w-2.5 h-2.5 fill-[#372F2F]" /> PLAY
            </span>
          </motion.button>
        ))}
      </div>

      {/* Cassette Deck / 9:16 Vertical Reel Player Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg pixel-box rounded-lg p-3.5 sm:p-5 flex flex-col items-center max-h-[90dvh] overflow-y-auto"
            >
              <button
                onClick={handleCloseTape}
                className="absolute top-3 right-3 p-1.5 bg-rose-200 border-2 border-[#4A3B32] rounded hover:bg-rose-300 cursor-pointer"
              >
                <X className="w-4 h-4 text-[#4A3B32]" />
              </button>

              <div className="text-center mb-2 pr-8">
                <span className="font-pixel text-[9px] text-pink-600">
                  📼 {selectedVideo.tapeCode}
                </span>
                <h3 className="font-pixel text-[10px] sm:text-xs text-[#372F2F] mt-1">
                  {selectedVideo.title}
                </h3>
              </div>

              {/* Adaptive CRT Video Frame — hugs every video's natural ratio without cropping */}
              <div className="relative max-w-full bg-[#2B2129] border-4 border-[#4A3B32] rounded-lg overflow-hidden flex items-center justify-center crt-overlay my-1.5 sm:my-2">
                {!videoError ? (
                  <video
                    src={selectedVideo.videoSrc}
                    controls
                    autoPlay
                    playsInline
                    onError={() => setVideoError(true)}
                    className="max-h-[48dvh] sm:max-h-[56vh] max-w-full w-auto h-auto object-contain block"
                  />
                ) : (
                  <div className="p-6 text-center flex flex-col items-center gap-3 w-[240px]">
                    <PixelCassetteSprite
                      tapeColor={selectedVideo.tapeColor}
                      labelColor={selectedVideo.labelColor}
                    />
                    <p className="font-pixel text-[9px] text-[#FFD54F] leading-relaxed">
                      TAPE 0{selectedVideo.id} READY!
                    </p>
                    <p className="font-retro text-base text-[#FCE7EC] leading-snug">
                      Add your reel file at:<br />
                      <code className="text-[#FFD54F]">public{selectedVideo.videoSrc}</code>
                    </p>
                  </div>
                )}
              </div>

              {/* Caption */}
              <div className="mt-2 p-2.5 bg-pastel-pink border-2 border-[#4A3B32] rounded text-center w-full">
                <p className="font-retro text-base text-[#4A3B32]">
                  &ldquo;{selectedVideo.caption}&rdquo;
                </p>
              </div>

              <div className="mt-3 w-full">
                <PixelButton
                  size="sm"
                  variant="primary"
                  className="w-full"
                  onClick={handleCloseTape}
                >
                  EJECT TAPE ⏏
                </PixelButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
