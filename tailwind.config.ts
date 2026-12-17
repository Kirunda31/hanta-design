import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'deep-maroon': '#8E1F1F',
        'dark-charcoal': '#2D2D2D',
        'pure-white': '#FFFFFF',
        'warm-grey': '#F5F3F2',
        'soft-border-grey': '#E2DEDC',
        maroon: '#8E1F1F',
        charcoal: '#2D2D2D',
        warm: '#F5F3F2',
        border: '#E2DEDC',
        muted: '#686565',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      maxWidth: { site: '1280px' },
      boxShadow: { card: '0 12px 36px rgba(45, 45, 45, 0.08)' },
    },
  },
  plugins: [],
} satisfies Config
