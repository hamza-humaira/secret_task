/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          cream: '#FFFDF7',
          pink: '#FCE7EC',
          rose: '#F8BBD0',
          lavender: '#EDE7F6',
          purple: '#D1C4E9',
          mint: '#E8F5E9',
          peach: '#FFE0B2',
          yellow: '#FFF9C4',
          gold: '#FFD54F',
          dark: '#372F2F',
          border: '#4A3B32',
        }
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        retro: ['"VT323"', 'monospace'],
        body: ['"Comfortaa"', 'cursive', 'sans-serif'],
      },
      boxShadow: {
        'pixel': '4px 4px 0px 0px rgba(74, 59, 50, 1)',
        'pixel-sm': '2px 2px 0px 0px rgba(74, 59, 50, 1)',
        'pixel-lg': '6px 6px 0px 0px rgba(74, 59, 50, 1)',
        'pixel-inner': 'inset 2px 2px 0px 0px rgba(255, 255, 255, 0.6), inset -2px -2px 0px 0px rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
