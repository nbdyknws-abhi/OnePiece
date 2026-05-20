/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          500: '#1a3a5a',
          900: '#0a192f',
        },
        crimson: '#dc143c',
        gold: '#ffd700',
        burntOrange: '#cc5500',
        parchment: '#f5deb3',
      },
      fontFamily: {
        pirate: ['"Cinzel Decorative"', 'serif'],
        anime: ['"Outfit"', 'sans-serif'],
      },
      backgroundImage: {
        'ocean-dark': 'linear-gradient(to bottom, #0a192f, #020c1b)',
      }
    },
  },
  plugins: [],
}
