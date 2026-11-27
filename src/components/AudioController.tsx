import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { getSharedAudioContext } from '../utils/audio';

// Accurate 3/4 time "Happy Birthday" melody in C major: [frequencyHz, durationSec]
const MELODY: Array<[number, number]> = [
  [392.0, 0.34], [392.0, 0.22], [440.0, 0.56], [392.0, 0.56], [523.25, 0.56], [493.88, 1.02],
  [392.0, 0.34], [392.0, 0.22], [440.0, 0.56], [392.0, 0.56], [587.33, 0.56], [523.25, 1.02],
  [392.0, 0.34], [392.0, 0.22], [783.99, 0.56], [659.25, 0.56], [523.25, 0.56], [493.88, 0.56], [440.0, 0.96],
  [698.46, 0.34], [698.46, 0.22], [659.25, 0.56], [523.25, 0.56], [587.33, 0.56], [523.25, 1.15],
  [0, 0.7],
];

function createMusicBoxBuffer(ctx: AudioContext): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const totalSec = MELODY.reduce((acc, [, dur]) => acc + dur, 0);
  const totalSamples = Math.ceil(totalSec * sampleRate);
  const buffer = ctx.createBuffer(1, totalSamples, sampleRate);
  const channel = buffer.getChannelData(0);

  let offsetSec = 0;

  for (const [freq, dur] of MELODY) {
    if (freq > 0) {
      const startSample = Math.floor(offsetSec * sampleRate);
      const noteLenSec = dur * 0.94;
      const noteSamples = Math.min(Math.floor(noteLenSec * sampleRate), totalSamples - startSample);

      for (let i = 0; i < noteSamples; i++) {
        const t = i / sampleRate;
        const attack = Math.min(1, t / 0.012);
        const decay = Math.exp(-3.4 * t);
        const release = i > noteSamples - 400 ? (noteSamples - i) / 400 : 1;
        const env = attack * decay * release;

        const wave =
          Math.sin(2 * Math.PI * freq * t) * 0.78 +
          Math.sin(2 * Math.PI * freq * 2 * t) * 0.16 +
          Math.sin(2 * Math.PI * freq * 3 * t) * 0.04;

        channel[startSample + i] += wave * env * 0.26;
      }
    }
    offsetSec += dur;
  }

  return buffer;
}

export const AudioController: React.FC = () => {
  const { isAudioPlaying, isAudioMuted, toggleAudioMute, isPlayingReel } = useGame();
  const bufferRef = useRef<AudioBuffer | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    const shouldPlay = isAudioPlaying && !isAudioMuted && !isPlayingReel;

    if (!shouldPlay) {
      if (sourceRef.current) {
        try {
          sourceRef.current.stop();
          sourceRef.current.disconnect();
        } catch {
          // ignore
        }
        sourceRef.current = null;
      }
      return;
    }

    const ctx = getSharedAudioContext();
    if (!ctx) return;

    try {
      if (!bufferRef.current) {
        bufferRef.current = createMusicBoxBuffer(ctx);
      }

      if (sourceRef.current) {
        try {
          sourceRef.current.stop();
          sourceRef.current.disconnect();
        } catch {
          // ignore
        }
      }

      const source = ctx.createBufferSource();
      source.buffer = bufferRef.current;
      source.loop = true;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.85, ctx.currentTime);

      source.connect(masterGain);
      masterGain.connect(ctx.destination);
      source.start(0);

      sourceRef.current = source;
    } catch {
      // ignore
    }

    return () => {
      if (sourceRef.current) {
        try {
          sourceRef.current.stop();
          sourceRef.current.disconnect();
        } catch {
          // ignore
        }
        sourceRef.current = null;
      }
    };
  }, [isAudioPlaying, isAudioMuted, isPlayingReel]);

  if (!isAudioPlaying) return null;

  return (
    <button
      onClick={toggleAudioMute}
      title={isAudioMuted ? 'Unmute cozy music' : 'Mute music'}
      className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 px-2.5 py-1.5 sm:px-3 sm:py-2 bg-[#FFFDF7] border-2 sm:border-[3px] border-[#4A3B32] shadow-[2px_2px_0px_0px_#4A3B32] sm:shadow-[3px_3px_0px_0px_#4A3B32] hover:bg-pastel-pink active:translate-x-[1px] active:translate-y-[1px] rounded transition-all cursor-pointer flex items-center gap-1.5 font-pixel text-[9px]"
    >
      {isAudioMuted ? (
        <>
          <VolumeX className="w-3.5 h-3.5 text-rose-500" />
          <span className="hidden sm:inline text-rose-500">MUTED</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span className="hidden sm:inline text-emerald-700">MUSIC ON</span>
        </>
      )}
    </button>
  );
};
