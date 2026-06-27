/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        accent: ['"Dancing Script"', 'cursive'],
      },
      colors: {
        ink: '#1a1a2e',
        charcoal: '#16213e',
        graphite: '#2d2d44',
        blush: '#e8c5a0',
        ochre: '#c9a84c',
        papyrus: '#f5f0e8',
        mist: '#e8e4dc',
        stroke: '#8b7355',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'draw': 'draw 2s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        draw: {
          from: { strokeDashoffset: '1000' },
          to: { strokeDashoffset: '0' },
        }
      }
    },
  },
  plugins: [],
}
