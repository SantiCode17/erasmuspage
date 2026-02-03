/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Colores Primarios Erasmus+ (Oficial EU)
        'eu-blue': {
          DEFAULT: '#003399',
          light: '#0066CC',
          dark: '#002266',
        },
        'eu-yellow': {
          DEFAULT: '#FFCC00',
          light: '#FFD633',
          dark: '#CCa300',
        },
        // Paleta Gen Z Vibrante
        'cyber-pink': {
          DEFAULT: '#FF006E',
          light: '#FF3390',
          dark: '#CC0058',
        },
        'neon-purple': '#8338EC',
        'neon-green': '#39FF14',
        'neon-blue': {
          DEFAULT: '#00D9FF',
          light: '#06FFA5',
        },
        'neon-pink': '#FF10F0',
        'sunset-orange': '#FF6B35',
        'sunset-yellow': '#F7931E',
        // Colores de fondo
        'dark-bg': '#0A0E27',
        'dark-card': '#1A1F3A',
        'light-bg': '#F8F9FA',
        // Textos
        'text-primary': '#1A1A1A',
        'text-secondary': '#6B7280',
      },
      fontFamily: {
        'inter': ['Inter', 'system-ui', 'sans-serif'],
        'montserrat': ['Montserrat', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'h1-desktop': ['48px', { lineHeight: '56px', fontWeight: '900' }],
        'h1-mobile': ['32px', { lineHeight: '40px', fontWeight: '900' }],
        'h2-desktop': ['36px', { lineHeight: '44px', fontWeight: '700' }],
        'h2-mobile': ['28px', { lineHeight: '36px', fontWeight: '700' }],
        'h3-desktop': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'h3-mobile': ['20px', { lineHeight: '28px', fontWeight: '600' }],
      },
      borderRadius: {
        'bento': '24px',
        'button': '12px',
      },
      boxShadow: {
        'bento': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'bento-hover': '0 12px 24px rgba(0, 0, 0, 0.12)',
        'button': '0 4px 12px rgba(0, 51, 153, 0.3)',
        'button-hover': '0 6px 20px rgba(0, 51, 153, 0.4)',
        'neon-green': '0 0 20px rgba(57, 255, 20, 0.3)',
        'neon-pink': '0 0 20px rgba(255, 16, 240, 0.3)',
        'neon-blue': '0 0 20px rgba(0, 217, 255, 0.3)',
      },
      backgroundImage: {
        'gradient-cyber-pink': 'linear-gradient(135deg, #FF006E 0%, #8338EC 100%)',
        'gradient-neon-blue': 'linear-gradient(135deg, #06FFA5 0%, #00D9FF 100%)',
        'gradient-sunset': 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)',
        'gradient-eu': 'linear-gradient(135deg, #0066CC 0%, #003399 100%)',
        'gradient-dark': 'linear-gradient(180deg, #0A0E27 0%, #1A1F3A 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'spin-slow': 'spin 20s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px currentColor, 0 0 10px currentColor' },
          '100%': { boxShadow: '0 0 20px currentColor, 0 0 30px currentColor' },
        },
      },
      backdropBlur: {
        'glass': '16px',
      },
    },
  },
  plugins: [],
}
