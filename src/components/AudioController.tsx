import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useGame } from '../context/GameContext';

export const AudioController: React.FC = () => {
  const { isAudioPlaying, isAudioMuted, toggleAudioMute } = useGame();
  const synthIntervalRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Play a soft, cozy chiptune birthday melody on loop using Web Audio API
  useEffect(() => {
    if (!isAudioPlaying || isAudioMuted) {
      if (synthIntervalRef.current) {
        window.clearInterval(synthIntervalRef.current);
        synthIntervalRef.current = null;
      }
      return;
    }

    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      // Cozy nostalgic melody notes (frequencies in Hz)
      const notes = [
        261.63, 261.63, 293.66, 261.63, 349.23, 329.63, // Happy birthday to you...
        261.63, 261.63, 293.66, 261.63, 392.00, 349.23,
        261.63, 261.63, 523.25, 440.00, 349.23, 329.63, 293.66,
        466.16, 466.16, 440.00, 349.23, 392.00, 349.23,
      ];
      const durations = [
        300, 300, 600, 600, 600, 1000,
        300, 300, 600, 600, 600, 1000,
        300, 300, 600, 600, 600, 600, 1000,
        300, 300, 600, 600, 600, 1200,
      ];

      let noteIndex = 0;

      const playNextNote = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // 8-bit soft triangle wave
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(notes[noteIndex], ctx.currentTime);

        const dur = (durations[noteIndex] || 500) / 1000;
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + dur);

        noteIndex = (noteIndex + 1) % notes.length;
      };

      synthIntervalRef.current = window.setInterval(playNextNote, 520);
    } catch {
      // AudioContext not supported
    }

    return () => {
      if (synthIntervalRef.current) {
        window.clearInterval(synthIntervalRef.current);
        synthIntervalRef.current = null;
      }
    };
  }, [isAudioPlaying, isAudioMuted]);

  if (!isAudioPlaying) return null;

  return (
    <button
      onClick={toggleAudioMute}
      title={isAudioMuted ? 'Unmute cozy music' : 'Mute music'}
      className="fixed top-4 right-4 z-50 p-2.5 bg-white border-2 border-[#4A3B32] shadow-[2px_2px_0px_0px_#4A3B32] hover:bg-pastel-pink active:translate-x-[1px] active:translate-y-[1px] rounded transition-all cursor-pointer flex items-center gap-1.5 font-pixel text-[10px]"
    >
      {isAudioMuted ? (
        <>
          <VolumeX className="w-4 h-4 text-rose-500" />
          <span className="hidden sm:inline text-rose-500">MUTED</span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 text-emerald-600 animate-pulse" />
          <span className="hidden sm:inline text-emerald-700">MUSIC ON</span>
        </>
      )}
    </button>
  );
};
