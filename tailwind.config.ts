import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'hachi-bg-primary': '#0D150D',
        'hachi-bg-secondary': '#162016',
        'hachi-border': '#2E4A2E',
        'hachi-text-primary': '#F5F0E8',
        'hachi-text-secondary': '#C4B99A',
        'hachi-accent': '#D4A840',
        'hachi-green': '#4A8C5C',
        'hachi-red': '#C0392B',
      },
      fontFamily: {
        serif: ['Noto Serif JP', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      fontSize: {
        'hero': ['8rem', { lineHeight: '1' }],
        'hero-md': ['6rem', { lineHeight: '1' }],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s ease-out',
        'petal-fall': 'petalFall 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { opacity: '1', textShadow: '0 0 20px rgba(212, 168, 64, 0.5)' },
          '50%': { opacity: '0.8', textShadow: '0 0 40px rgba(212, 168, 64, 0.8)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10px) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
export default config
