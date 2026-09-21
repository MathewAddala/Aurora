/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aurora: {
          950: '#030712',
          900: '#070F26',
          850: '#0B173B',
          800: '#0F2152',
          700: '#18347A',
          600: '#2554B8',
          500: '#3B82F6',
          400: '#60A5FA',
          cyan: '#00F0FF',
          teal: '#0DF5E3',
          ice: '#E0F2FE',
          electric: '#38BDF8',
          navy: '#060B1E'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'aurora-sm': '0 0 15px -3px rgba(0, 240, 255, 0.15)',
        'aurora-md': '0 0 25px -5px rgba(56, 189, 248, 0.25)',
        'aurora-lg': '0 0 40px -10px rgba(0, 240, 255, 0.3)',
        'aurora-glow': '0 0 50px -12px rgba(59, 130, 246, 0.35)',
        'glass-inset': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.1)',
      },
      animation: {
        'aurora-pulse': 'auroraPulse 4s ease-in-out infinite',
        'subtle-drift': 'subtleDrift 10s ease-in-out infinite alternate',
      },
      keyframes: {
        auroraPulse: {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 0.8 },
        },
        subtleDrift: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '100%': { transform: 'translate(-20px, 15px) scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}
