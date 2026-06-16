/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F4ECDD',
          light: '#F7F0E1',
          deep: '#ECE0C9',
        },
        panel: '#FAF6EF',
        ink: {
          DEFAULT: '#2B2420',
          soft: '#5A4A3A',
        },
        brown: '#8A5A2B',
        gold: {
          DEFAULT: '#B08A52',
          deep: '#A9772F',
        },
        // Joy & life accents — used in balance (harmony), never one dominant.
        marigold: '#E8A02D',
        terracotta: '#D2683F',
        sage: '#7E8C53',
        lagoon: '#3F8C8A',
        plum: '#8A4F6D',
        sky: '#6E86C4',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        sans: ['Figtree', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(120, 80, 30, 0.22)',
        warm: '0 18px 50px -18px rgba(160, 110, 40, 0.30)',
        glow: '0 0 40px -8px rgba(232, 160, 45, 0.45)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.92' },
          '50%': { transform: 'scale(1.04)', opacity: '1' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        breathe: 'breathe 6s ease-in-out infinite',
        floaty: 'floaty 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
