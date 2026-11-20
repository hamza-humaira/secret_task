import React from 'react';

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'mint' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const PixelButton: React.FC<PixelButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  onClick,
  ...props
}) => {
  const variantStyles = {
    primary: 'bg-pastel-pink hover:bg-pastel-rose text-pastel-dark',
    secondary: 'bg-pastel-lavender hover:bg-pastel-purple text-pastel-dark',
    accent: 'bg-pastel-gold hover:bg-yellow-400 text-pastel-dark',
    mint: 'bg-pastel-mint hover:bg-emerald-200 text-pastel-dark',
    danger: 'bg-rose-200 hover:bg-rose-300 text-pastel-dark',
  }[variant];

  const sizeStyles = {
    sm: 'text-[10px] px-3 py-2 border-2',
    md: 'text-xs px-4 py-3 border-[3px]',
    lg: 'text-sm px-6 py-4 border-4',
  }[size];

  const playClickSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch {
      // AudioContext unavailable or blocked
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClickSound();
    if (onClick) onClick(e);
  };

  return (
    <button
      onClick={handleClick}
      className={`
        inline-flex items-center justify-center gap-2
        font-pixel tracking-wider
        border-[#4A3B32] shadow-[3px_3px_0px_0px_#4A3B32]
        hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#4A3B32]
        active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#4A3B32]
        transition-all duration-75 select-none cursor-pointer
        ${variantStyles}
        ${sizeStyles}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};
