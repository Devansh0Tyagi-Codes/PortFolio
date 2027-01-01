/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#121212',
        surface: {
          DEFAULT: '#18181A',
          elevated: '#1E1E21',
          hover: '#242428',
        },
        accent: {
          DEFAULT: '#F97316',
          bright: '#FB923C',
          deep: '#EA580C',
          amber: '#F59E0B',
        },
        ink: {
          DEFAULT: '#F5F5F5',
          secondary: '#A3A3A3',
          muted: '#737373',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        serif: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(249, 115, 22, 0.32)',
        'glow-sm': '0 0 22px -6px rgba(249, 115, 22, 0.38)',
        card: '0 24px 60px -28px rgba(0, 0, 0, 0.72)',
        glass: 'inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 18px 42px -26px rgba(0, 0, 0, 0.75)',
      },
      backgroundImage: {
        'accent-gradient':
          'linear-gradient(95deg, #EA580C 0%, #F97316 48%, #F59E0B 100%)',
        'accent-soft':
          'radial-gradient(circle, rgba(249,115,22,0.16) 0%, rgba(234,88,12,0.05) 42%, transparent 72%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'eq-bounce': {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'orbit-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        marquee: 'marquee 22s linear infinite',
        'eq-1': 'eq-bounce 0.9s ease-in-out infinite',
        'eq-2': 'eq-bounce 0.7s ease-in-out 0.15s infinite',
        'eq-3': 'eq-bounce 0.85s ease-in-out 0.3s infinite',
        'orbit-slow': 'orbit-slow 38s linear infinite',
      },
    },
  },
  plugins: [],
};
