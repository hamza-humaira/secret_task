import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { FINALE_CREDITS, FINALE_VIDEO_SRC } from '../data/finale';
import { PixelButton } from '../components/PixelButton';
import { Home, Gift, Volume2, VolumeX, Play, Pause } from 'lucide-react';

export const FinaleScene: React.FC = () => {
  const { goToScene, setIsPlayingReel } = useGame();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Pause BGM & hide roaming cat while the full-screen finale movie plays
  useEffect(() => {
    setIsPlayingReel(true);

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.play().catch(() => {
        // If browser blocks unmuted autoplay, fall back to muted autoplay so it always plays immediately
        videoEl.muted = true;
        setIsMuted(true);
        videoEl.play().catch(() => {});
      });
    }

    return () => {
      setIsPlayingReel(false);
    };
  }, [setIsPlayingReel]);

  const toggleMute = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = !videoEl.muted;
    setIsMuted(videoEl.muted);
  };

  const togglePlayPause = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
      setIsPaused(false);
    } else {
      videoEl.pause();
      setIsPaused(true);
    }
  };

  return (
    <div className="fixed inset-0 w-screen h-[100dvh] overflow-hidden bg-black select-none">
      {/* FULL-SCREEN EDGE-TO-EDGE FINALE VIDEO */}
      <video
        ref={videoRef}
        src={FINALE_VIDEO_SRC}
        autoPlay
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* MOVIE END-CREDITS SLIDING UP — Centered on narrow phones, right side on desktop, NO background */}
      <div className="pointer-events-none fixed top-0 bottom-0 inset-x-4 sm:inset-x-auto sm:right-12 md:right-16 sm:w-[44vw] max-w-md mx-auto sm:mx-0 overflow-hidden z-20">
        <motion.div
          initial={{ y: '105vh' }}
          animate={{ y: '-120%' }}
          transition={{
            duration: 30,
            ease: 'linear',
            repeat: Infinity,
          }}
          className="flex flex-col items-center text-center gap-7 sm:gap-9 py-10"
        >
          {FINALE_CREDITS.map((block, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1.5 sm:gap-2">
              {block.heading && (
                <h3
                  className="font-pixel text-[10px] sm:text-xs text-[#FFF59D] tracking-widest leading-relaxed"
                  style={{
                    textShadow:
                      '0 2px 8px rgba(0,0,0,0.95), 2px 2px 0px rgba(0,0,0,0.85)',
                  }}
                >
                  {block.heading}
                </h3>
              )}
              {block.lines.map((line, lineIdx) => (
                <p
                  key={lineIdx}
                  className="font-retro text-xl sm:text-3xl text-white leading-snug"
                  style={{
                    textShadow:
                      '0 2px 8px rgba(0,0,0,0.95), 2px 2px 0px rgba(0,0,0,0.85)',
                  }}
                >
                  {line || '\u00A0'}
                </p>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* SUBTLE FLOATING CONTROLS & RETURN TO HOME PAGE (BOTTOM-LEFT) */}
      <div className="fixed bottom-3 left-3 right-3 sm:right-auto z-30 flex flex-wrap items-center gap-2">
        <PixelButton size="sm" variant="primary" onClick={() => goToScene('welcome')}>
          <span className="flex items-center gap-1.5">
            <Home className="w-3.5 h-3.5" />
            HOME PAGE
          </span>
        </PixelButton>

        <PixelButton size="sm" variant="secondary" onClick={() => goToScene('gift_room')}>
          <span className="flex items-center gap-1.5">
            <Gift className="w-3.5 h-3.5" />
            GIFT ROOM
          </span>
        </PixelButton>

        <button
          onClick={togglePlayPause}
          title={isPaused ? 'Play video' : 'Pause video'}
          className="p-2 bg-black/55 hover:bg-black/75 text-white border-2 border-white/70 rounded cursor-pointer transition-colors"
        >
          {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        </button>

        <button
          onClick={toggleMute}
          title={isMuted ? 'Unmute video' : 'Mute video'}
          className="p-2 bg-black/55 hover:bg-black/75 text-white border-2 border-white/70 rounded cursor-pointer transition-colors"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Volume2 className="w-4 h-4 text-emerald-300" />}
        </button>
      </div>
    </div>
  );
};
