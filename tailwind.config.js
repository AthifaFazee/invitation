/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        palace: {
          dark: '#031311',
          emerald: '#062c24',
          'emerald-light': '#0e4a3e',
          teal: '#08252d',
          gold: '#dfb15b',
          'gold-light': '#f5e3ad',
          'gold-dark': '#a37b31',
          ivory: '#fcfbf7',
          'ivory-muted': '#e6e2d8',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['Cinzel', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(223, 177, 91, 0.45)',
        'emerald-glow': '0 0 30px rgba(14, 74, 62, 0.6)',
      }
    },
  },
  plugins: [],
}
