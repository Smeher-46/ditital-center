import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.25rem',
      screens: { lg: '1120px', xl: '1200px', '2xl': '1280px' },
    },
    extend: {
      colors: {
        navy: {
          50: '#eef2fa',
          100: '#d6e0f2',
          200: '#aec1e5',
          300: '#7f9dd4',
          400: '#4f74bd',
          500: '#33559f',
          600: '#25417f',
          700: '#1c3266',
          800: '#132247',
          900: '#0b1730',
          950: '#050b19',
        },
        accent: {
          50: '#eaf2ff',
          100: '#d3e5ff',
          200: '#a7caff',
          300: '#71a8ff',
          400: '#3f83fb',
          500: '#2563eb',
          600: '#1a4fd1',
          700: '#153ea3',
          800: '#123480',
          900: '#112c65',
        },
        gold: {
          300: '#f9d689',
          400: '#f6c453',
          500: '#e8a93c',
          600: '#c98f2c',
        },
        paper: '#f6f8fc',
        ink: '#0a1220',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(11,23,48,0.04), 0 8px 24px -8px rgba(11,23,48,0.12)',
        card: '0 1px 1px rgba(11,23,48,0.03), 0 20px 40px -20px rgba(11,23,48,0.25)',
        glow: '0 0 0 1px rgba(37,99,235,0.15), 0 8px 40px -8px rgba(37,99,235,0.35)',
      },
      backgroundImage: {
        'grid-light': 'linear-gradient(rgba(11,23,48,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(11,23,48,0.05) 1px, transparent 1px)',
        'grid-dark': 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
      },
      animation: {
        'scan': 'scan 4.5s ease-in-out infinite',
        'float-slow': 'float 7s ease-in-out infinite',
        'float-slower': 'float 10s ease-in-out infinite',
      },
      keyframes: {
        scan: {
          '0%, 100%': { transform: 'translateY(0%)', opacity: '0.9' },
          '50%': { transform: 'translateY(2200%)', opacity: '0.5' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
