// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'pop-in': 'popIn 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards',
        'line-draw': 'lineDraw 0.5s ease-out forwards',
        'flip-over': 'flipOver 0.5s ease-in-out forwards',
      },
      keyframes: {
        popIn: {
          '0%': { transform: 'scale(0) rotate(180deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        flipOver: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
        lineDraw: {
          '0%': { transform: 'scaleX(0)', opacity: '0' },
          '100%': { transform: 'scaleX(1)', opacity: '1' },
        }
      },
      fontFamily: {
        'exo2': ['"Exo 2"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}