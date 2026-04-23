/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#081425',
        'surface-low': '#111c2d',
        'surface-container': '#152031',
        'surface-high': '#1f2a3c',
        'surface-bright': '#2f3a4c',
        'surface-variant': '#2a3548',
        'surface-dim': '#081425',
        primary: '#ffc174',
        'primary-container': '#f59e0b',
        'on-primary': '#1a0a00',
        'on-surface': '#e8ddd0',
        'on-surface-variant': '#d8c3ad',
        'outline-variant': '#534434',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
      },
      boxShadow: {
        ambient: '0px 24px 48px rgba(0, 0, 0, 0.4)',
        glow: '0 0 12px rgba(245, 158, 11, 0.2)',
      },
      backdropBlur: {
        glass: '24px',
      },
      animation: {
        shimmer: 'shimmer 1.8s infinite linear',
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        pulse: 'pulse 0.3s ease-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(16px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
