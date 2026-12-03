import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#05020a',
          900: '#0a0514',
          800: '#120a22',
          700: '#1b1030',
          600: '#251844',
        },
        pumpkin: {
          300: '#ffc078',
          400: '#ffa142',
          500: '#ff7a18',
          600: '#e85d04',
          700: '#b84603',
        },
        toxic: {
          300: '#b6ff9e',
          400: '#8bff6a',
          500: '#5eea3a',
          600: '#2fb50f',
        },
        blood: {
          300: '#ff9aa8',
          400: '#ff5d73',
          500: '#e63950',
          600: '#b91c34',
        },
        witch: {
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#7c3aed',
        },
        bone: '#f4efe6',
      },
      fontFamily: {
        display: ['Creepster', 'Impact', 'Haettenschweiler', 'sans-serif'],
        horror: ['Eater', 'Creepster', 'Impact', 'sans-serif'],
        creep: ['Nosifer', 'Creepster', 'Impact', 'sans-serif'],
        sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow-pumpkin': '0 0 24px rgba(255, 122, 24, 0.35), 0 0 64px rgba(255, 122, 24, 0.12)',
        'glow-witch': '0 0 24px rgba(168, 85, 247, 0.35), 0 0 64px rgba(168, 85, 247, 0.12)',
        'glow-toxic': '0 0 24px rgba(94, 234, 58, 0.3), 0 0 64px rgba(94, 234, 58, 0.1)',
        'glow-blood': '0 0 24px rgba(230, 57, 80, 0.35), 0 0 64px rgba(230, 57, 80, 0.12)',
      },
      keyframes: {
        ghostFloat: {
          '0%, 100%': { transform: 'translateY(0) rotate(-1deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1.5deg)' },
        },
        fogDrift: {
          '0%': { transform: 'translate3d(-6%, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(6%, -2%, 0) scale(1.08)' },
          '100%': { transform: 'translate3d(-6%, 0, 0) scale(1)' },
        },
        batFly: {
          '0%': { transform: 'translate3d(-10vw, 10vh, 0) scale(0.8)', opacity: '0' },
          '10%': { opacity: '0.7' },
          '50%': { transform: 'translate3d(50vw, -4vh, 0) scale(1.05)' },
          '90%': { opacity: '0.65' },
          '100%': { transform: 'translate3d(110vw, 12vh, 0) scale(0.85)', opacity: '0' },
        },
        flicker: {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { opacity: '1' },
          '20%, 22%, 24%, 55%': { opacity: '0.55' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.95', transform: 'scale(1.06)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        scanSweep: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(400%)' },
        },
      },
      animation: {
        ghost: 'ghostFloat 5s ease-in-out infinite',
        fog: 'fogDrift 22s ease-in-out infinite',
        bat: 'batFly 18s linear infinite',
        flicker: 'flicker 6s linear infinite',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        sweep: 'scanSweep 2.2s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
