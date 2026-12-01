/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        // Mandatory Color Palette
        // Dark Navy: #0A1D2A
        // Teal: #197D8B
        // Light Cyan: #B9E5E8
        // Light Gray: #EEEEEE
        // White: #FFFFFF
        ssi: {
          // Core palette
          'dark-navy': '#0A1D2A',
          teal: '#197D8B',
          'light-cyan': '#B9E5E8',
          'light-gray': '#EEEEEE',
          white: '#FFFFFF',

          // Semantic aliases
          primary: '#0A1D2A',      // Dark Navy - primary dark surface
          secondary: '#197D8B',    // Teal - primary interactive
          accent: '#B9E5E8',       // Light Cyan - background info, selected
          surface: '#FFFFFF',       // White - cards, forms, modals
          background: '#EEEEEE',    // Light Gray - page background
          border: '#D5D5D5',        // Slightly darker gray for borders

          // Text colors
          'text-primary': '#0A1D2A',   // Dark Navy on white/light cyan
          'text-secondary': '#3A4A4C', // Muted dark navy
          'text-muted': '#5A6A6C',     // Even more muted
          'text-inverse': '#FFFFFF',   // White on dark navy/teal

          // Legacy aliases for backward compatibility
          ocean: '#0A1D2A',
          steel: '#197D8B',
          sky: '#B9E5E8',
          cream: '#B9E5E8',
          paper: '#FFFFFF',
          wash: '#EEEEEE',
          line: '#D5D5D5',
          ink: '#0A1D2A',
          muted: '#3A4A4C',
          faint: '#5A6A6C',
          indigo: '#0A1D2A',
          'indigo-light': '#1A8A9C',
          'teal-light': '#B9E5E8',
          'teal-dark': '#125D6B',
          mist: '#D5D5D5',
          'mist-dark': '#C5C5C5',
          alabaster: '#EEEEEE',
          text: '#0A1D2A',
          'text-muted': '#3A4A4C',
          'text-light': '#5A6A6C',
        }
      },
      fontFamily: {
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'fluid-xs': ['clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)', { lineHeight: '1.5' }],
        'fluid-sm': ['clamp(0.875rem, 0.825rem + 0.25vw, 1rem)', { lineHeight: '1.5' }],
        'fluid-base': ['clamp(1rem, 0.925rem + 0.375vw, 1.125rem)', { lineHeight: '1.6' }],
        'fluid-lg': ['clamp(1.125rem, 1.025rem + 0.5vw, 1.25rem)', { lineHeight: '1.6' }],
        'fluid-xl': ['clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem)', { lineHeight: '1.5' }],
        'fluid-2xl': ['clamp(1.5rem, 1.25rem + 1.25vw, 2rem)', { lineHeight: '1.4' }],
        'fluid-3xl': ['clamp(1.875rem, 1.5rem + 1.875vw, 2.5rem)', { lineHeight: '1.3' }],
        'fluid-4xl': ['clamp(2.25rem, 1.75rem + 2.5vw, 3.5rem)', { lineHeight: '1.2' }],
        'fluid-5xl': ['clamp(3rem, 2rem + 5vw, 5rem)', { lineHeight: '1.1' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        '4xl': '1.5rem',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(10, 29, 42, 0.06), 0 0 0 1px rgba(213, 213, 213, 0.9)',
        'card-hover': '0 12px 40px rgba(10, 29, 42, 0.1), 0 0 0 1px rgba(25, 125, 139, 0.25)',
        'nav': '0 1px 3px rgba(10, 29, 42, 0.04)',
        'nav-scrolled': '0 4px 20px rgba(10, 29, 42, 0.08)',
        'modal': '0 24px 64px rgba(10, 29, 42, 0.15)',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '250ms',
        'slow': '400ms',
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
        'slide-down': 'slideDown 0.3s ease-out forwards',
        'scale-in': 'scaleIn 0.2s ease-out forwards',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}