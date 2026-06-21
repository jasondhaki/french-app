/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        shake: 'shake 0.35s ease-in-out',
        'pop': 'pop 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
        'float': 'float 5s ease-in-out infinite',
        'glow-drift': 'glowDrift 9s ease-in-out infinite alternate',
        'glow-drift-2': 'glowDrift2 12s ease-in-out infinite alternate',
        'letter-rise': 'letterRise 0.55s cubic-bezier(0.16, 1, 0.3, 1) both',
        'stat-rise': 'statRise 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'pulse-ring': 'pulseRing 2.5s ease-out infinite',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-5px)' },
          '40%': { transform: 'translateX(5px)' },
          '60%': { transform: 'translateX(-3px)' },
          '80%': { transform: 'translateX(3px)' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowDrift: {
          '0%':   { transform: 'translate(0px, 0px) scale(1)',    opacity: '0.2' },
          '33%':  { transform: 'translate(30px, -20px) scale(1.08)', opacity: '0.28' },
          '66%':  { transform: 'translate(-20px, 15px) scale(0.95)', opacity: '0.18' },
          '100%': { transform: 'translate(15px, -10px) scale(1.05)', opacity: '0.25' },
        },
        glowDrift2: {
          '0%':   { transform: 'translate(0px, 0px) scale(1)',    opacity: '0.15' },
          '50%':  { transform: 'translate(-25px, 20px) scale(1.1)', opacity: '0.22' },
          '100%': { transform: 'translate(20px, -15px) scale(0.9)', opacity: '0.12' },
        },
        letterRise: {
          '0%':   { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        statRise: {
          '0%':   { opacity: '0', transform: 'translateY(12px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        pulseRing: {
          '0%':   { transform: 'scale(1)',    opacity: '0.5' },
          '70%':  { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
