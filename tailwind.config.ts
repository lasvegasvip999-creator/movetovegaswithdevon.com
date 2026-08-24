import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F1',
        'ivory-warm': '#F4EDE1',
        charcoal: '#2B2825',
        graphite: '#46403A',
        sand: '#E4D5BE',
        'sand-light': '#EFE5D4',
        champagne: '#B08D57',
        'champagne-light': '#CBAA76',
        'champagne-dark': '#8C6E3F',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      maxWidth: {
        content: '1240px',
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(43, 40, 37, 0.18)',
        card: '0 2px 20px -4px rgba(43, 40, 37, 0.10)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        fadeIn: 'fadeIn 0.8s ease-out forwards',
      },
    },
  },
  plugins: [],
};

export default config;
