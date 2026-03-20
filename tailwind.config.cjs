/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#04030f',
        aurora: '#78f7ff',
        plasma: '#726bff',
        pulse: '#fb4cff',
        haze: '#121232',
      },
      boxShadow: {
        neon: '0 0 30px rgba(120, 247, 255, 0.25)',
        panel: '0 24px 80px rgba(7, 10, 30, 0.55)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(120,247,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(120,247,255,0.08) 1px, transparent 1px)',
      },
      animation: {
        drift: 'drift 14s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
        spinSlow: 'spinSlow 18s linear infinite',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -18px, 0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
