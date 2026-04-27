/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        // Deep pure black/zinc scale for a premium SaaS feel
        navy: {
          950: '#000000', // Deepest background
          900: '#09090b', // Base card background
          800: '#18181b', // Elevated card
          700: '#27272a', // Borders
          600: '#3f3f46',
          500: '#52525b',
          400: '#a1a1aa', // Muted text
          300: '#d4d4d8', // Normal text
          200: '#e4e4e7', // Bright text
          100: '#f4f4f5',
          50: '#fafafa',
        },
        brand: {
          purple: '#a855f7',
          violet: '#c084fc',
          blue: '#3b82f6',
          electric: '#818cf8',
          cyan: '#22d3ee',
        },
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
      },
      animation: {
        'pulse-slow': 'pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: .5 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      }
    },
  },
  plugins: [],
}
