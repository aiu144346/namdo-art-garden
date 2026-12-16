/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FFFAF0', // Warm White
        surface: '#F5F5DC',    // Beige
        primary: {
          DEFAULT: '#1B5E3A',  // Refined Deep Botanical Green
          light: '#52B788',    // High-contrast fresh botanical mint for dark surfaces
          foreground: '#FFFFFF',
          dark: '#14452B',     // Deep Forest hover
        },
        botanical: {
          deep: '#133223',
          forest: '#1B4332',
          emerald: '#2D6A4F',
          mist: '#EDF5F0',
        },
        gold: {
          DEFAULT: '#B8925A',
          light: '#D9BC8C',
          soft: '#F7F1E6',
        },
        ivory: '#FAF8F2',
        muted: '#A9A9A9',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Gowun Batang"', '"Noto Serif KR"', 'serif'],
        editorial: ['"Gowun Batang"', '"Noto Serif KR"', 'serif'],
        serif: ['"Gowun Batang"', '"Noto Serif KR"', '"Nanum Myeongjo"', 'serif'],
        sans: ['"Pretendard"', '"Inter"', '"Noto Sans KR"', 'sans-serif'],
      },
      animation: {
        'slow-zoom': 'slow-zoom 20s ease-in-out infinite alternate',
      },
      keyframes: {
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
